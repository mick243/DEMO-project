import Reveal from "./Reveal";
import Icon from "./Icons";
import { skillGroups, skillColors, skillUsedIn } from "../data/portfolioData";

// 분류마다 한 줄: 왼쪽에 아이콘과 분류 이름, 오른쪽에 기술별 색 배지를 둡니다.
// 배지 아래에는 그 기술을 어디에서 썼는지 한 줄을 붙입니다(skillUsedIn).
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
                  const usedIn = skillUsedIn[item];
                  return (
                    <li key={item} className="skill-item">
                      <span
                        className="skill-badge"
                        style={bg ? { "--badge-bg": bg, "--badge-ink": ink } : undefined}
                      >
                        {item}
                      </span>
                      {usedIn?.length > 0 && <span className="skill-used">{usedIn.join(" · ")}</span>}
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
