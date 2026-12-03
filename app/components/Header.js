"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Folder from "./Folder";
import { navItems as NAV } from "../data/portfolioData";


export default function Header() {
  const pathname = usePathname();
  // 지금 보고 있는 페이지 메뉴에 표시를 답니다(상세 페이지는 프로젝트).
  const current = (href) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo">
          강정민
        </Link>
        <nav className="nav-desktop">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
    {/* 모바일은 ☰ 메뉴 대신 화면 아래 고정 탭입니다(12-03). */}
    <nav className="tabbar" aria-label="페이지">
      {NAV.map((n) => (
        <Link key={n.href} href={n.href} className="tabbar-item" aria-current={current(n.href) ? "page" : undefined}>
          <Folder className="tabbar-folder" />
          <span>{n.short || n.label}</span>
        </Link>
      ))}
    </nav>
    </>
  );
}
