import TabBar from "./TabBar";
import Footer from "./Footer";
import { navItems } from "../data/portfolioData";

// 홈의 폴더 하나가 여는 페이지의 틀입니다. 섹션(기술 스택과 교육은 둘) · 푸터 · 아래 탭(12-03 A').
export function subPageMetadata(href) {
  const item = navItems.find((n) => n.href === href);
  return { title: `${item.label} | 강정민` };
}

export default function SubPage({ children }) {
  return (
    <>
      <TabBar />
      <main className="subpage">{children}</main>
      <Footer />
    </>
  );
}
