import { Fragment } from "react";
import Icon from "./Icons";
import { profile, heroChecklist, navItems, heroFoldersLabel } from "../data/portfolioData";

// 폴더 그림은 직접 그린 것입니다. 마우스를 올리면 앞판이 살짝 젖혀져 안의 종이가 보입니다.
function Folder() {
  return (
    <svg className="hero-folder-svg" viewBox="0 0 120 96" aria-hidden="true" focusable="false">
      <path className="hero-folder-back" d="M4 12a6 6 0 0 1 6-6h30l10 10h60a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6Z" />
      <rect className="hero-folder-paper" x="16" y="22" width="88" height="56" rx="3" />
      <path className="hero-folder-front" d="M4 34a6 6 0 0 1 6-6h100a6 6 0 0 1 6 6v52a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6Z" />
    </svg>
  );
}

// 히어로: 큰 직무명과 이름, 아래에 헤더 메뉴와 같은 네 곳을 폴더로 둡니다(12-03 A').
export default function Hero() {
  return (
    <section id="top" className="hero" style={{ borderTop: "none" }}>
      <div className="hero-board">
        <div>
          <h1 className="hero-title">
            <span className="hero-role">{profile.role}</span>
            <span className="hero-name">
              {profile.tagline.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </span>
          </h1>
          {heroChecklist.length > 0 && (
            <ul className="hero-checklist">
              {heroChecklist.map((item) => (
                <li key={item}>
                  <Icon name="check" className="hero-check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hero-bottom">
          <p className="hero-folders-label">
            {heroFoldersLabel}
            <span aria-hidden="true"> ››</span>
          </p>
          <nav className="hero-folders" aria-label="바로 가기">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} className="hero-folder">
                <Folder />
                <span className="hero-folder-name">{n.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
