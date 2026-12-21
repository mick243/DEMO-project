"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Folder from "./Folder";
import HomeIcon from "./HomeIcon";
import { homeItem, navItems } from "../data/portfolioData";

// 위쪽 헤더 대신, 모든 하위 페이지 아래에 붙는 탭입니다(12-03).
// 맨 앞은 홈, 그 뒤로 홈 폴더와 같은 칸(지금 셋). PC 에서는 가운데에 뜬 막대, 모바일에서는 아래에 꽉 찬 줄입니다.
export default function TabBar() {
  const pathname = usePathname();
  // 프로젝트 상세 · 딥다이브는 '프로젝트' 에 표시를 답니다.
  const current = (href) => pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="tabbar" aria-label="페이지">
      <Link href={homeItem.href} className="tabbar-item">
        <HomeIcon className="tabbar-folder" />
        <span>{homeItem.label}</span>
      </Link>
      {navItems.map((n) => (
        <Link key={n.href} href={n.href} className="tabbar-item" aria-current={current(n.href) ? "page" : undefined}>
          <Folder className="tabbar-folder" />
          <span className="tabbar-long">{n.label}</span>
          <span className="tabbar-short">{n.short || n.label}</span>
        </Link>
      ))}
    </nav>
  );
}
