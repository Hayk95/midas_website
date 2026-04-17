import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import Link from "next/link";
import StatesWeOperateSection from "@/components/StatesWeOperateSection";

const SVC_ICONS = {
  open: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="1" y="3" width="15" height="13" rx="2" />
      <path d="M16 8h4l3 3v5h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  enclosed: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      <path d="M12 12v.01" />
    </svg>
  ),
  expedited: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  motorcycle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="18.5" cy="17.5" r="3.5" />
      <circle cx="5.5" cy="17.5" r="3.5" />
      <circle cx="15" cy="5" r="1" />
      <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
    </svg>
  ),
  freight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h1" />
      <path d="M15 18h2" />
      <path d="M19 18h2a2 2 0 0 0 2-2v-3.5a2 2 0 0 0-.73-1.54l-1.5-1.5a2 2 0 0 0-1.54-.46H15" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </svg>
  ),
};

const iconWrap = (key, iconClass) => (
  <div className={`svc__icon${iconClass ? ` ${iconClass}` : ""}`}>{SVC_ICONS[key]}</div>
);

export default function ServiceQuoteLanding({ config }) {
  const {
    hero,
    infoSection,
    servicesSection,
    serviceCards,
    factors,
    includedItems,
    cta,
    statesWeOperate,
  } = config;

  return (
    <>
      <section className="sp-hero">
        <div className="sp-hero__bg">
          <div className="sp-hero__orb sp-hero__orb--1" />
          <div className="sp-hero__orb sp-hero__orb--2" />
          <div className="sp-hero__orb sp-hero__orb--3" />
          <div className="sp-hero__grid-bg" />
          <div className="sp-hero__vignette" />
        </div>
        <Header />
        <div className="sp-hero__inner">
          <div className="sp-hero__content">
            <span className="sec__badge sp-hero__badge">{hero.badge}</span>
            <h1 className="sp-hero__title">
              {hero.titleBefore ? (
                <>
                  {hero.titleBefore}{" "}
                </>
              ) : null}
              <span className="sp-hero__accent">{hero.titleAccent}</span>
              {hero.titleAfter ? ` ${hero.titleAfter}` : ""}
            </h1>
            <p className="sp-hero__sub">{hero.sub}</p>
            <div className="sp-hero__ctas">
              <Link href="/quote" className="hero__btn hero__btn--fill">
                Get Your Free Quote
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link href="tel:+17472228870" className="hero__btn hero__btn--outline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                (747) 281-3174
              </Link>
            </div>
          </div>
          <div className="sp-hero__visual">
            <div className="sp-hero__card sp-hero__card--float1">
              <div className="sp-hero__card-icon sp-hero__card-icon--indigo">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <path d="M14 2v6h6" />
                  <path d="M16 13H8" />
                  <path d="M16 17H8" />
                </svg>
              </div>
              <span>Instant Quote</span>
            </div>
            <div className="sp-hero__card sp-hero__card--float2">
              <div className="sp-hero__card-icon sp-hero__card-icon--green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <span>Fully Insured</span>
            </div>
            <div className="sp-hero__card sp-hero__card--float3">
              <div className="sp-hero__card-icon sp-hero__card-icon--amber">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span>No Hidden Fees</span>
            </div>
          </div>
        </div>
      </section>

      {infoSection && (
        <section className="sec sp-info" aria-labelledby="sp-info-heading">
          <div className="sec__inner">
            <div className="sec__header">
              <span className="sec__badge">{infoSection.badge}</span>
              <h2 id="sp-info-heading" className="sec__title">
                {infoSection.title}
              </h2>
              {infoSection.sub ? <p className="sec__sub">{infoSection.sub}</p> : null}
            </div>
            <div className="sp-info__prose">
              {infoSection.paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
              {infoSection.bullets?.length ? (
                <ul className="sp-info__list">
                  {infoSection.bullets.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>
      )}

      <section id="services" className="sec sec--services">
        <div className="sec__inner">
          <div className="sec__header">
            <span className="sec__badge">{servicesSection.badge}</span>
            <h2 className="sec__title">{servicesSection.title}</h2>
            <p className="sec__sub">{servicesSection.sub}</p>
          </div>
          <div className="svc__grid">
            {serviceCards.map((card, i) => (
              <div className={`svc__card svc__card--${card.tone ?? i + 1}`} key={i}>
                <div className="svc__accent" />
                {iconWrap(card.iconKey, card.iconClass)}
                <div className="svc__body">
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  <span className={`svc__tag${card.tagClass ? ` ${card.tagClass}` : ""}`}>{card.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sp-factors">
        <div className="sec__inner">
          <div className="sec__header">
            <span className="sec__badge">Pricing</span>
            <h2 className="sec__title">Factors That Affect Shipping Cost</h2>
          </div>
          <div className="sp-factors__grid">
            {factors.map((item, i) => (
              <div className="sp-factors__card" key={i}>
                <div className="sp-factors__card-num">{String(i + 1).padStart(2, "0")}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--why">
        <div className="sec__inner">
          <div className="sec__header">
            <span className="sec__badge">Included</span>
            <h2 className="sec__title">What&apos;s Included in Your Quote</h2>
          </div>
          <div className="why__grid">
            {includedItems.map((item, i) => (
              <div className={`why__card why__card--${i + 1}`} key={i}>
                <div className="why__glow" />
                <div
                  className={`why__icon${
                    i === 1 ? " why__icon--green" : i === 2 ? " why__icon--amber" : i === 3 ? " why__icon--pink" : ""
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={item.icon} />
                  </svg>
                </div>
                <h3 className="why__name">{item.label}</h3>
                <p className="why__desc">{item.desc}</p>
                <div className="why__shine" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {statesWeOperate ? <StatesWeOperateSection /> : null}

      <QuoteForm form={true} />

      <section className="sec sec--cta">
        <div className="cta__bg">
          <div className="cta__orb cta__orb--1" />
          <div className="cta__orb cta__orb--2" />
          <div className="cta__orb cta__orb--3" />
          <div className="cta__grid-bg" />
        </div>
        <div className="cta__inner">
          <h2 className="cta__title">{cta.title}</h2>
          <p className="cta__desc">{cta.desc}</p>
          <Link href="/quote" className="cta__btn">
            <span>{cta.buttonLabel}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
