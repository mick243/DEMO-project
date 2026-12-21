import Link from "next/link";
import { notFound } from "next/navigation";
import TabBar from "../../components/TabBar";
import Footer from "../../components/Footer";
import TechTag from "../../components/TechTag";
import { projects, detailCopy } from "../../data/projects";
import DataFlowViews from "../../components/DataFlowViews";
import TroubleVisual from "../../components/TroubleVisual";
import { highlightLines } from "../../components/highlight";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: `${project.name} | 강정민`,
    description: project.summary,
  };
}

/**
 * 기술 설명을 온점 기준으로 문장 단위로 끊습니다. 문장 사이는 CSS 가 빈 줄 하나로 띄웁니다.
 *
 * "마침표 + 공백" 에서만 나눕니다. naver.maps.Marker 나 lib/recommend.ts,
 * .mk-label 처럼 식별자 안에 있는 점은 뒤에 공백이 없으므로 걸리지 않습니다.
 *
 * split 은 끊은 자리의 마침표를 함께 먹으므로, 마지막 조각을 뺀 각 조각에
 * 다시 붙여 줍니다 (마지막 조각의 마침표는 잘리지 않고 그대로 남습니다).
 */
function sentences(text) {
  const parts = text.split(/\.\s+/);
  return parts.map((part, i) => (i < parts.length - 1 ? part + "." : part)).filter(Boolean);
}

/**
 * 구현 메모를 줄 목록으로. 배열이면 { text, code } 한 줄씩, 문자열이면 문장마다 한 줄(code 없음).
 * code 가 문자열이면 기능을 움직이는 코드 한 줄, 배열이면 개선 전 > 개선 후 > … 순서의 코드입니다.
 */
function techLines(tech) {
  if (Array.isArray(tech)) return tech.map((line) => (typeof line === "string" ? { text: line } : line));
  return sentences(tech).map((text) => ({ text }));
}

/** SQL 로 시작하는 한 줄이면 sql, 아니면 ts 로 칠합니다. */
const SQL_START = /^\s*(SELECT|ORDER BY|HAVING|WHERE|WITH|UPDATE|INSERT|DELETE|FROM|JOIN|LEFT JOIN|CREATE|ALTER)\b/;

/**
 * 구현 메모 한 줄의 코드. 딥다이브 코드 블록과 같은 VS Code 다크 테마로 칠합니다.
 * 개선 단계가 둘 이상이면 단계마다 한 줄로 쌓고, 앞 단계는 지운 줄(빨강 · −), 마지막 단계는 더한 줄(초록 · +)로 표시합니다.
 */
function TechCode({ code }) {
  if (!code) return null;
  const steps = Array.isArray(code) ? code : [code];
  const diff = steps.length > 1;
  return (
    <pre className="shot-tech-code vsc">
      <code>
        {steps.map((step, i) => {
          const mark = diff ? (i === steps.length - 1 ? " is-add" : " is-del") : "";
          const tokens = highlightLines(step, SQL_START.test(step) ? "sql" : "ts").flat();
          return (
            <span key={i} className={`code-line${mark}`}>
              {tokens.map(([kind, text], j) => (
                <span key={j} className={`tk-${kind}`}>
                  {text}
                </span>
              ))}
              {"\n"}
            </span>
          );
        })}
      </code>
    </pre>
  );
}

/** 상세 페이지의 큰 섹션 머리. 눈썹(mono) · 제목 · 한 줄 설명을 같은 모양으로 맞춥니다. */
// eyebrow 는 예전 호출과 맞추려고 받기만 하고 그리지 않습니다(영문 머리말 대신 한글 제목이 섹션 이름입니다).
function SectionHead({ id, eyebrow, title, desc }) {
  return (
    <header id={id} className="dsec-head">
      <h2 className="dsec-title">{title}</h2>
      {desc && <p className="dsec-desc">{desc}</p>}
    </header>
  );
}

/**
 * 성능 표. `href` 가 있으면 제목 옆에 딥다이브로 가는 배지가 붙습니다.
 *
 * 지금은 Result 에서 표를 주석 처리해 쓰이지 않습니다(StarBlock 참고). 되살릴 때 그대로 씁니다.
 * 딥다이브 페이지(components/DeepDive.js)는 같은 project.perf 데이터를 따로 그리므로 영향이 없습니다.
 *
 * 누를 곳은 배지 하나입니다. 제목까지 링크로 묶으면 어디까지가 누르는 자리인지
 * 흐려지고, 표 제목을 읽는 동안에도 호버 표시가 따라붙습니다.
 */
function PerfTable({ perf }) {
  return (
    <div className="perf">
      <h3 className="star-group-title perf-title">
        {perf.title}
        {perf.href && (
          <Link href={perf.href} className="perf-title-badge">
            {perf.badge ?? "자세히"}
          </Link>
        )}
      </h3>
      <div className="perf-table-wrap">
        <table className="perf-table">
          <thead>
            <tr>
              <th scope="col">측정 항목</th>
              <th scope="col">이전</th>
              <th scope="col">이후</th>
              <th scope="col">증감</th>
            </tr>
          </thead>
          <tbody>
            {perf.rows.map((r) => (
              <tr key={r.what + r.sub}>
                <th scope="row">
                  {r.what}
                  <em>{r.sub}</em>
                </th>
                <td className="was">{r.was}</td>
                <td className="now">{r.now}</td>
                <td className="delta">{r.delta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {perf.extra && <p className="perf-extra">{perf.extra}</p>}
    </div>
  );
}

function StarBlock({ step, project }) {
  // 성능 표는 일단 숨겨 둡니다(데이터 project.perf 는 그대로 있습니다).
  // 되살릴 때는 이 줄과 아래 Result 의 PerfTable 줄 주석을 함께 풉니다.
  // const perfs = Array.isArray(project.perf) ? project.perf : project.perf ? [project.perf] : [];

  return (
    <section className="star-step">
      <div className="star-mark">
        <span className="star-key" aria-hidden="true">{step.key}</span>
        {step.en && <span className="star-en" aria-hidden="true">{step.en}</span>}
        <span className="star-label">{step.label}</span>
      </div>
      <div className="star-body">
        {step.title && <h2 className="star-title">{step.title}</h2>}
        {/* body 는 문장 하나이거나, 문단마다 한 줄씩 담은 배열입니다. */}
        {[step.body].flat().filter(Boolean).map((para) => (
          <p key={para} className="detail-text">
            {para}
          </p>
        ))}

        {step.points && (
          <ul className="star-points">
            {step.points.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}

        {step.groups?.map((g) => (
          <div key={g.title} className="star-group">
            <h3 className="star-group-title">{g.title}</h3>
            <ul className="star-points">
              {g.points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}

        {/* 성능 표 — 일단 숨겨 둡니다.
        {step.key === "R" && perfs.map((perf) => <PerfTable key={perf.title} perf={perf} />)}
        */}

        {step.note && <p className="star-note">{step.note}</p>}

        {/* 결과 아래에서 바로 이어지는 트러블슈팅으로 보냅니다. */}
        {step.key === "R" && project.troubles?.length > 0 && (
          <a href="#troubles" className="star-more">
            {detailCopy.troublesLink(project.troubles.length)}
          </a>
        )}
      </div>
    </section>
  );
}

/** 트러블슈팅 한 건을 이 순서로 보여 줍니다. 값이 없는 칸은 건너뜁니다. */
const TROUBLE_STEPS = [
  ["problem", "문제"],
  ["cause", "원인"],
  ["fix", "해결"],
  ["result", "결과"],
];

export default function ProjectDetail({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  // 작업 기록은 일단 숨겨 둡니다. 되살릴 때는 이 줄, 목차의 "작업 기록" 줄, 본문의 작업 기록 블록 주석을 함께 풉니다.
  // const commitCount = project.timeline?.reduce((n, ph) => n + ph.entries.length, 0) ?? 0;

  // 이 페이지에 실제로 있는 섹션만, 본문과 같은 순서로 목차에 올립니다.
  // 트러블슈팅은 STAR 바로 아래에 둡니다.
  const toc = [
    project.star && { href: "#star", label: detailCopy.starToc },
    project.troubles?.length > 0 && { href: "#troubles", label: detailCopy.troublesTitle },
    project.dataflow && { href: "#dataflow", label: "데이터 흐름" },
    // project.timeline?.length > 0 && { href: "#timeline", label: "작업 기록" },
    project.items?.length > 0 && { href: "#items", label: "진행한 작업" },
    project.gallery?.length > 0 && { href: "#screens", label: "작동 화면" },
    project.learned?.length > 0 && { href: "#lessons", label: "배운 것과 남은 것" },
  ].filter(Boolean);

  return (
    <>
      <TabBar />
      <main>
        <article className="section detail" style={{ borderTop: "none" }}>
          <div className="container">
            <Link href="/projects" className="detail-back">
              프로젝트 목록
            </Link>

            <h1 className="detail-title">{project.name}</h1>
            {project.type && <p className="detail-kind">{project.type}</p>}
            <p className="detail-lede">{project.summary}</p>

            {/* 이 프로젝트에서 가장 중요하게 본 것 — 본문을 읽기 전에 한 문장으로 먼저 보여 줍니다. */}
            {project.focus && (
              <aside className="detail-focus" aria-label={detailCopy.focusLabel}>
                <span className="detail-focus-label">{detailCopy.focusLabel}</span>
                <p className="detail-focus-title">{project.focus.title}</p>
                <p className="detail-focus-body">{project.focus.body}</p>
              </aside>
            )}

            <dl className="detail-meta">
              <div>
                <dt>기간</dt>
                <dd>{project.period}</dd>
              </div>
              <div>
                <dt>역할</dt>
                <dd>{project.role}</dd>
              </div>
              {project.updated && (
                <div>
                  <dt>기준일</dt>
                  <dd>{project.updated}</dd>
                </div>
              )}
              <div className="detail-meta-wide">
                <dt>사용 기술</dt>
                <dd>
                  <div className="detail-tags">
                    {project.tags.map((t) => (
                      <TechTag key={t} name={t} />
                    ))}
                  </div>
                </dd>
              </div>
              {/* 화면을 만들 때 쓴 UI 라이브러리와 쓴 자리. 쓰지 않은 프로젝트는 note 한 줄로 적습니다. */}
              {project.ui && (
                <div className="detail-meta-wide">
                  <dt>{detailCopy.uiLabel}</dt>
                  <dd>
                    {project.ui.libs?.length > 0 && (
                      <ul className="detail-libs">
                        {project.ui.libs.map((lib) => (
                          <li key={lib.name}>
                            <TechTag name={lib.name} />
                            <span className="detail-lib-use">{lib.use}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {project.ui.note && <p className="detail-libs-note">{project.ui.note}</p>}
                  </dd>
                </div>
              )}
              {project.links?.length > 0 && (
                <div>
                  <dt>링크</dt>
                  <dd>
                    <div className="detail-meta-links">
                      {project.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                          {l.label}
                        </a>
                      ))}
                    </div>
                  </dd>
                </div>
              )}
            </dl>

            <div className="detail-media">
              <img src={project.hero || project.thumbnail} alt={`${project.name} 미리보기`} />
            </div>

            {toc.length > 1 && (
              <nav className="detail-toc" aria-label="이 페이지의 목차">
                {toc.map((t) => (
                  <a key={t.href} href={t.href}>
                    {t.label}
                  </a>
                ))}
              </nav>
            )}

            {project.star && (
              <div className="star" id="star">
                {project.star.map((step) => (
                  <StarBlock key={step.label} step={step} project={project} />
                ))}
              </div>
            )}

            {/* 트러블슈팅 — STAR 바로 아래에 둡니다. 문제 · 원인 · 해결 · 결과 순서이고, more 가 있으면 자세한 정리로 보냅니다. */}
            {project.troubles?.length > 0 && (
              <>
                <SectionHead id="troubles" title={detailCopy.troublesTitle} />
                {/* Healthcare Analytics 양식 — 왼쪽 작은 번호 라벨, 오른쪽 큰 제목 + 문제 · 원인 · 해결 · 결과 네 칸 + 그래프. 내용은 그대로입니다. */}
                <ol className="hc-list">
                  {project.troubles.map((t, i) => (
                    <li key={t.title} className="hc-item">
                      <span className="hc-label">{String(i + 1).padStart(2, "0")}</span>
                      <div className="hc-main">
                        <h3 className="hc-title">{t.title}</h3>
                        <dl className="hc-cols">
                          {TROUBLE_STEPS.filter(([key]) => t[key]).map(([key, label]) => (
                            <div key={key}>
                              <dt>{label}</dt>
                              <dd>{t[key]}</dd>
                            </div>
                          ))}
                        </dl>
                        <div className="hc-visual">
                          <TroubleVisual visual={t.visual} />
                        </div>
                        {t.more && (
                          <Link href={t.more.href} className="trouble-more">
                            {t.more.label}
                          </Link>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </>
            )}

            {project.dataflow && (
              <>
                <SectionHead id="dataflow" eyebrow="Data Flow" title="데이터 흐름" desc={project.dataflow.desc} />
                <DataFlowViews flow={project.dataflow} id={project.slug} />
              </>
            )}

            {/* 작업 기록 — 일단 숨겨 둡니다(데이터 project.timeline 은 그대로 있습니다).
            {project.timeline?.length > 0 && (
              <>
                <SectionHead
                  id="timeline"
                  eyebrow="Worklog"
                  title="작업 기록"
                  desc={`저장소 커밋 로그를 날짜순으로 묶었습니다. ${project.timeline.length}단계, ${commitCount}개 항목.`}
                />
                <ol className="tl">
                  {project.timeline.map((ph, i) => (
                    <li key={ph.phase} className="tl-phase">
                      <div className="tl-phase-head">
                        <span className="tl-phase-no">{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <h3 className="tl-phase-title">{ph.phase}</h3>
                          <span className="tl-phase-range">{ph.range}</span>
                          {ph.summary && <p className="tl-phase-summary">{ph.summary}</p>}
                        </div>
                      </div>
                      <ol className="tl-entries">
                        {ph.entries.map((e) => (
                          <li key={e.date + e.title} className="tl-item">
                            <time className="tl-date">{e.date}</time>
                            <div className="tl-body">
                              <h4 className="tl-title">{e.title}</h4>
                              <p className="tl-desc">{e.desc}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </li>
                  ))}
                </ol>
              </>
            )}
            */}

            {project.items?.length > 0 && (
              <>
                <SectionHead id="items" eyebrow="Work" title="진행한 작업" />
                <ul className="detail-items">
                  {project.items.map((item) => (
                    <li key={item.name} className="detail-item">
                      <span className="detail-item-period">{item.period}</span>
                      <h3 className="detail-item-name">{item.name}</h3>
                      <p className="detail-item-desc">{item.desc}</p>
                      {item.link && (
                        <a href={item.link.href} target="_blank" rel="noreferrer" className="detail-item-link">
                          {item.link.label}
                        </a>
                      )}
                      <div className="detail-tags">
                        {item.tags.map((t) => (
                          <TechTag key={t} name={t} />
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {project.gallery?.length > 0 && (
              <>
                <SectionHead
                  id="screens"
                  eyebrow="Screens"
                  title="작동 화면"
                  desc={detailCopy.screensDesc}
                />
                {/* Kolo 양식 — 큰 둥근 패널. 가로 화면은 캡션 → 화면 → 구현 메모로 쌓고, 세로 화면(portrait)은 화면 옆에 캡션 · 구현 메모를 두고 좌우를 번갈아 놓습니다(배치는 globals.css). 구현 메모는 접지 않고 펼쳐 둡니다. */}
                <div className="kp-list">
                  {project.gallery.map((g, idx) => (
                    <figure key={g.src} className={`kp-panel${idx % 2 ? " flip" : ""}${project.galleryPortrait ? " portrait" : ""}`}>
                      <div className="kp-media">
                        {/* anim 이 있으면 실제 작동을 녹화한 움직이는 WebP 를 보여 주고, 움직임 줄이기를 켠 사람에게는 src(정지 화면)를 줍니다. */}
                        {g.anim ? (
                          <picture>
                            <source srcSet={g.src} media="(prefers-reduced-motion: reduce)" />
                            <img src={g.anim} alt={g.caption} loading="lazy" />
                          </picture>
                        ) : (
                          <img src={g.src} alt={g.caption} loading="lazy" />
                        )}
                      </div>
                      <figcaption className="kp-text">
                        <p className="shot-caption">{g.caption}</p>
                      </figcaption>
                      {/* 구현 메모는 화면 · 캡션 아래 줄로 내려 패널 가로 전체를 씁니다. 코드가 좁은 칸에 갇히지 않게 합니다. */}
                      {g.tech && (
                        <div className="kp-memo kp-memo-wide">
                          <h4 className="kp-memo-label">구현 메모</h4>
                          <div className="shot-tech">
                            {techLines(g.tech).map((line, i) => (
                              <div key={i} className="shot-tech-line">
                                <p>{line.text}</p>
                                <TechCode code={line.code} />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </figure>
                  ))}
                </div>
              </>
            )}

            {project.learned?.length > 0 && (
              <>
                <SectionHead
                  id="lessons"
                  eyebrow="Retrospective"
                  title="배운 것과 남은 것"
                />
                {/* Portfolio site 양식 — 얇은 선 아래 2열 카드, 카드마다 제목 · 설명 · 아래 모노체 캡션(배운 것 / 남은 것). 내용은 그대로입니다. */}
                <ul className="pl-grid">
                  {project.learned.map((l) => (
                    <li key={l.title} className={`pl-card ${l.kind}`}>
                      <h3 className="pl-title">{l.title}</h3>
                      <p className="pl-desc">{l.desc}</p>
                      <span className="pl-flag">{l.kind === "open" ? "남은 것" : "배운 것"}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {project.links?.length > 0 && (
              <div className="detail-links">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    {l.label}
                  </a>
                ))}
                <Link href="/projects" className="btn btn-ghost">
                  프로젝트 목록
                </Link>
              </div>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
