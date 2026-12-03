import SubPage, { subPageMetadata } from "../components/SubPage";
import About from "../components/About";

export const metadata = subPageMetadata("/about");

export default function AboutPage() {
  return (
    <SubPage>
      <About />
    </SubPage>
  );
}
