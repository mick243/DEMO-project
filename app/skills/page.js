import SubPage, { subPageMetadata } from "../components/SubPage";
import Skills from "../components/Skills";

export const metadata = subPageMetadata("/skills");

export default function SkillsPage() {
  return (
    <SubPage>
      <Skills />
    </SubPage>
  );
}
