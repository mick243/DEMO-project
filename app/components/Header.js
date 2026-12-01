"use client";

import { useState } from "react";

// 프로젝트 상세 페이지에서도 동작하도록 루트 기준 앵커를 씁니다.
const NAV = [
  { href: "/#skills", label: "기술 스택" },
  { href: "/#projects", label: "프로젝트" },
  // { href: "/#process", label: "진행 방식" },
  { href: "/#education", label: "교육" },
  { href: "/#about", label: "이력서와 연락처" },
  // 연락처는 11-30 에 소개 섹션 안으로 합쳐 '소개' 가 함께 맡습니다.
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        <a href="/#top" className="logo">
          강정민
        </a>
        <nav className="nav-desktop">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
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
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
