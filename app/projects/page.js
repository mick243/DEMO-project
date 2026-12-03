import SubPage, { subPageMetadata } from "../components/SubPage";
import Projects from "../components/Projects";

export const metadata = subPageMetadata("/projects");

export default function ProjectsPage() {
  return (
    <SubPage>
      <Projects />
    </SubPage>
  );
}
