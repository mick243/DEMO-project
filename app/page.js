import Hero from "./components/Hero";

// 홈은 첫 화면 하나입니다. 헤더 없이 폴더 셋이 각 페이지(기술 스택과 교육 · 프로젝트 · 이력서와 연락처)를 엽니다(12-03 A', 12-21 에 넷 → 셋).
// 이전의 한 페이지 구성(히어로 → 기술 스택 → 프로젝트 → 교육 → 이력서와 연락처)은 claude/portfolio-homepage-pdf-audit-82a280 에 있습니다.
export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  );
}
