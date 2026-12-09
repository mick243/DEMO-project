import { skillIcons } from "../data/skillIcons";

// 기술 이름 앞 작은 로고입니다. 글자와 같은 색(currentColor)으로 칠하고, 읽는 사람에게는 이름만 읽히게 숨깁니다.
// 기술 스택 배지와 프로젝트 카드 태그가 함께 씁니다. 아이콘이 없는 이름이면 아무것도 그리지 않습니다.
export default function SkillLogo({ name, className = "skill-badge-logo" }) {
  const ic = skillIcons[name];
  if (!ic) return null;
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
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
