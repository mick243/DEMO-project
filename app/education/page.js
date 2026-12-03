import SubPage, { subPageMetadata } from "../components/SubPage";
import Education from "../components/Education";

export const metadata = subPageMetadata("/education");

export default function EducationPage() {
  return (
    <SubPage>
      <Education />
    </SubPage>
  );
}
