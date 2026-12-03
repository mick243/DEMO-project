"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems as NAV } from "../data/portfolioData";


export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // 지금 보고 있는 페이지 메뉴에 표시를 답니다(상세 페이지는 프로젝트).
  const current = (href) => pathname === href || pathname.startsWith(href + "/");

  return (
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
        <button
          className="nav-toggle"
          aria-label="메뉴 열기"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      <nav className={`nav-mobile ${open ? "open" : ""}`}>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} aria-current={current(n.href) ? "page" : undefined} onClick={() => setOpen(false)}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
