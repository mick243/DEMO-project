import Link from "next/link";
import Reveal from "./Reveal";
import Icon from "./Icons";
import { aboutCards, aboutIntro, aboutContact, profile } from "../data/portfolioData";

/** 카드 안쪽. 두 카드가 같은 모양이라 링크 종류(사이트 안 · 밖)만 다릅니다. */
function CardBody({ card }) {
  return (
    <>
      <span className="about-card-icon">
        <Icon name={card.icon} />
      </span>
      <span className="about-card-label">{card.eyebrow}</span>
      <span className="about-card-title">{card.title}</span>
      <span className="about-card-desc">{card.desc}</span>
    </>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">{aboutIntro.title}</h2>
        </Reveal>
        {/* 이력서 · GitHub 두 카드를 같은 크기로 나란히 둡니다(1:1). */}
        <div className="about-grid">
          {aboutCards.map((card, i) => (
            <Reveal key={card.href} delay={80 * (i + 1)}>
              {card.external ? (
                <a href={card.href} target="_blank" rel="noreferrer" className="about-card card">
                  <CardBody card={card} />
                </a>
              ) : (
                <Link href={card.href} className="about-card card">
                  <CardBody card={card} />
                </Link>
              )}
            </Reveal>
          ))}
        </div>
        {/* 연락처 줄. 따로 있던 연락처 섹션을 여기로 합쳤고, 머리글 · 히어로의 #contact 링크가 이 줄로 옵니다. */}
        <Reveal delay={240}>
          <div id="contact" className="about-contact card">
            <dl className="about-contact-items">
              <div>
                <dt className="about-contact-label">{aboutContact.emailLabel}</dt>
                <dd className="about-contact-value">
                  <a className="about-contact-value" href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div>
                <dt className="about-contact-label">{aboutContact.locationLabel}</dt>
                <dd className="about-contact-value">{profile.location}</dd>
              </div>
            </dl>
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {aboutContact.action}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
