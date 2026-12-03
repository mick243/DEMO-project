import { Fragment } from "react";
import Link from "next/link";
import Icon from "./Icons";
import Folder from "./Folder";
import { profile, heroChecklist, navItems, heroFoldersLabel } from "../data/portfolioData";

// 홈 첫 화면 전체입니다. 큰 직무명과 이름, 아래에 네 페이지로 가는 폴더(12-03 A').
export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-board container">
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
              <Link key={n.href} href={n.href} className="folder-link hero-folder">
                <Folder />
                <span className="folder-name">{n.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
