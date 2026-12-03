import Reveal from "./Reveal";
import Icon from "./Icons";
import { skillGroups, skillColors } from "../data/portfolioData";
import { skillIcons } from "../data/skillIcons";

// 배지 앞 작은 로고입니다. 글자와 같은 색(currentColor)으로 칠하고, 읽는 사람에게는 이름만 읽히게 숨깁니다.
function SkillLogo({ name }) {
  const ic = skillIcons[name];
  if (!ic) return null;
  return (
    <svg className="skill-badge-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {ic.d ? (
        <path d={ic.d} fill="currentColor" />
      ) : (
        ic.stroke.map((d) => (
          <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        ))
      )}
    </svg>
  );
}

// 분류마다 한 줄: 왼쪽에 아이콘과 분류 이름, 오른쪽에 기술별 색 배지를 둡니다.
export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">기술 스택</h2>
        </Reveal>
        <Reveal className="skills-board card">
          {skillGroups.map((g, i) => (
            <div key={g.title} className={`skill-row skill-row-${i % 3}`}>
              <div className="skill-row-head">
                <span className="skill-row-icon">
                  <Icon name={g.icon} />
                </span>
                <div>
                  <div className="skill-row-title">{g.title}</div>
                  {g.sub && <div className="skill-row-sub">{g.sub}</div>}
                </div>
              </div>
              <ul className="skill-badges">
                {g.items.map((item) => {
                  const [bg, ink] = skillColors[item] || [];
                  return (
                    <li
                      key={item}
                      className="skill-badge"
                      style={bg ? { "--badge-bg": bg, "--badge-ink": ink } : undefined}
                    >
                      <SkillLogo name={item} />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
