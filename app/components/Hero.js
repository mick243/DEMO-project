import { Fragment } from "react";
import Link from "next/link";
import Icon from "./Icons";
import { profile, profileJson, heroActions, heroChecklist } from "../data/portfolioData";

function renderJson(json) {
  // 아주 단순한 하이라이팅: 키는 cyan, 문자열 값은 amber 톤
  return json.split("\n").map((line, i) => {
    const match = line.match(/^(\s*)"([^"]+)":\s*(.*)$/);
    if (match) {
      const [, indent, key, rest] = match;
      return (
        <div key={i}>
          {indent}
          <span className="k">&quot;{key}&quot;</span>: {renderValue(rest)}
        </div>
      );
    }
    return <div key={i}>{line}</div>;
  });
}

function renderValue(rest) {
  if (rest.startsWith('"')) {
    return <span className="s">{rest}</span>;
  }
  return rest;
}

export default function Hero() {
  return (
    <section id="top" className="section hero" style={{ borderTop: "none" }}>
      <div>
        <h1 className="hero-title">
          {profile.role}
          <br />
          <span className="accent">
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
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            {heroActions.primary}
          </a>
          <Link href="/resume" className="btn btn-ghost">
            {heroActions.secondary}
          </Link>
        </div>
      </div>

      <figure className="terminal">
        <figcaption className="terminal-filename">profile.json</figcaption>
        <div className="terminal-body">{renderJson(profileJson)}</div>
      </figure>
    </section>
  );
}
