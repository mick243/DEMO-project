import SkillLogo from "./SkillLogo";
import { skillColors } from "../data/portfolioData";

// 프로젝트 카드와 상세 페이지의 기술 태그입니다. 기술 스택 배지와 같은 색(skillColors)·로고를 입히고,
// 색이 정해지지 않은 이름은 기본 회색 태그로 둡니다.
export default function TechTag({ name }) {
  const [bg, ink] = skillColors[name] || [];
  return (
    <span
      className={bg ? "tag tag-skill" : "tag"}
      style={bg ? { "--badge-bg": bg, "--badge-ink": ink } : undefined}
    >
      <SkillLogo name={name} className="tag-logo" />
      {name}
    </span>
  );
}
