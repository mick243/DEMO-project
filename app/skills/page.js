import SubPage, { subPageMetadata } from "../components/SubPage";
import Skills from "../components/Skills";
import Education from "../components/Education";

export const metadata = subPageMetadata("/skills");

// 기술 스택과 교육을 한 페이지에 묶었습니다(12-21). 교육은 #education 으로 바로 갈 수 있습니다.
export default function SkillsPage() {
  return (
    <SubPage>
      <Skills />
      <Education />
    </SubPage>
  );
}
