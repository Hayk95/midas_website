import React from 'react'
import Header from "../components/Header.js";
import Footer from "../components/Footer.js";
import Link from "next/link";
import { getLatestArticles, formatDate } from "../lib/articles.js";
import Image from "next/image";
import { apiUrl, resolveFileUrl } from "@/lib/api";
import StatesWeOperateSection from "../components/StatesWeOperateSection.jsx";

export const metadata = {
    title: "Midas Way | Reliable Shipping & Transport Across the USA",
    description: "Get instant quotes for vehicles, freight, and more. Fast, affordable, and secure shipping nationwide. FMCSA licensed and insured — we ship more than just vehicles.",
    keywords: [
        "shipping",
        "transport",
        "vehicle shipping",
        "freight shipping",
        "car shipping",
        "auto transport",
        "nationwide shipping",
        "logistics USA",
        "shipping all 50 states",
        "USA state to state transport"
    ],
    openGraph: {
        title: "Midas Way | Reliable Shipping & Transport Across the USA",
        description: "Get instant quotes for car, motorcycle, and freight transport. Fast, affordable, and secure auto shipping tailored to your needs.",
        url: "https://midaswaylogistics.com",
        siteName: "Midas Way",
        type: "website",
    },
    alternates: {
        canonical: "https://midaswaylogistics.com"
    }
};

function nwFormatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

const  Home  = async () => {
  const latestArticles = getLatestArticles(3);
  let newsArticles = [];
  try {
    const res = await fetch(apiUrl('/api/news?limit=3'), { next: { revalidate: 60 } });
    const data = await res.json().catch(() => ({}));
    const raw = data?.articles || [];
    newsArticles = raw.map(a => ({
      _id: (a._id || a.id || '').toString(),
      title: a.title,
      slug: a.slug,
      excerpt: a.excerpt,
      coverImage: a.coverImage,
      author: a.author,
      tags: a.tags || [],
      createdAt: a.createdAt ? (typeof a.createdAt === 'string' ? a.createdAt : a.createdAt.toISO?.()) : null,
    }));
  } catch (err) { console.error('Home news fetch error:', err); }
  
  return (
      <>
        <section className="hero">
          <div className="hero__bg">
            {/* Same background treatment as service pages (sp-hero) */}
            <div className="sp-hero__orb sp-hero__orb--1" aria-hidden />
            <div className="sp-hero__orb sp-hero__orb--2" aria-hidden />
            <div className="sp-hero__orb sp-hero__orb--3" aria-hidden />
            <div className="sp-hero__grid-bg" aria-hidden />
            <div className="sp-hero__vignette" aria-hidden />
          </div>

          <Header />

          <div className="hero__wrap">
            {/* Left: text */}
            <div className="hero__text">
              <div className="hero__badge">
                <span className="hero__badge-dot" />
                FMCSA Licensed & Insured
              </div>

              <h1 className="hero__title">
                Shipping & Transport{' '}
                <span className="hero__title--accent">Nationwide</span>
              </h1>

              <p className="hero__sub">
                Full-service logistics for vehicles and freight. Transparent pricing, dedicated support, and reliable delivery across all 50 states.
              </p>

              <div className="hero__ctas">
                <Link href="/quote" className="hero__btn hero__btn--fill">
                  Request a Quote
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
                <Link href="tel:+17472228870" className="hero__btn hero__btn--outline">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    (747) 281-3174
                </Link>
              </div>

              <div className="hero__proof">
                <div className="hero__proof-item">
                  <strong>10K+</strong><span>Shipments Delivered</span>
                </div>
                <div className="hero__proof-sep" />
                <div className="hero__proof-item">
                  <strong>50</strong><span>States Covered</span>
                </div>
                <div className="hero__proof-sep" />
                <div className="hero__proof-item">
                  <strong>4.9</strong><span>Customer Rating</span>
                </div>
              </div>
            </div>

            {/* Right: quote flow */}
            <div className="hero__visual">
              <div className="qf">
                {/* Animated connector line */}
                <div className="qf__line" />

                {/* Step 1 — Send */}
                <div className="qf__step qf__step--1">
                  <div className="qf__dot">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>
                  </div>
                  <div className="qf__panel qf__panel--send">
                    <div className="qf__panel-head">
                      <span className="qf__step-badge">Step 1</span>
                      <span className="qf__step-title">Quote Request Sent</span>
                    </div>
                    <div className="qf__details">
                      <div className="qf__row"><span className="qf__label">Vehicle</span><span className="qf__value">2024 Tesla Model 3</span></div>
                      <div className="qf__row"><span className="qf__label">From</span><span className="qf__value">Los Angeles, CA</span></div>
                      <div className="qf__row"><span className="qf__label">To</span><span className="qf__value">New York, NY</span></div>
                      <div className="qf__row"><span className="qf__label">Type</span><span className="qf__value">Open Transport</span></div>
                    </div>
                    <span className="qf__time">Just now</span>
                  </div>
                </div>

                {/* Step 2 — Processing */}
                <div className="qf__step qf__step--2">
                  <div className="qf__dot qf__dot--processing">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                  </div>
                  <div className="qf__panel qf__panel--timer">
                    <div className="qf__timer-content">
                      <span className="qf__timer-label">Average response time</span>
                      <span className="qf__timer-value">Under 5 minutes</span>
                    </div>
                    <div className="qf__progress">
                      <div className="qf__progress-bar" />
                    </div>
                  </div>
                </div>

                {/* Step 3 — Quote returned */}
                <div className="qf__step qf__step--3">
                  <div className="qf__dot qf__dot--done">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <div className="qf__panel qf__panel--quote">
                    <div className="qf__panel-head">
                      <div className="qf__avatar">M</div>
                      <div className="qf__sender">
                        <span className="qf__sender-name">Midas Way</span>
                        <span className="qf__sender-badge">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
                          Verified
                        </span>
                      </div>
                    </div>
                    <div className="qf__quote-card">
                      <div className="qf__quote-top">
                        <span className="qf__quote-label">Your Quote</span>
                        <span className="qf__quote-price">$1,249</span>
                      </div>
                      <div className="qf__quote-items">
                        <div className="qf__quote-row">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                          <span>Door-to-door delivery</span>
                        </div>
                        <div className="qf__quote-row">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                          <span>Full insurance coverage</span>
                        </div>
                        <div className="qf__quote-row">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                          <span>4-6 business days</span>
                        </div>
                      </div>
                    </div>
                    <span className="qf__time">3 min ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ========== WHY CHOOSE US ========== */}
        <section className="sec sec--why">
          <div className="sec__inner">
            <div className="sec__header">
              <span className="sec__badge">Why Midas Way</span>
              <h2 className="sec__title">Why Choose Midas Way for Your Shipping &amp; Transport Needs?</h2>
            </div>

            <div className="why__grid">
              <div className="why__card why__card--1">
                <div className="why__glow" />
                <div className="why__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 12l2 2 4-4"/><path d="M12 2a10 10 0 100 20 10 10 0 000-20z"/></svg>
                </div>
                <h3 className="why__name">FMCSA Licensed & Insured</h3>
                <p className="why__desc">Fully licensed and insured by the Federal Motor Carrier Safety Administration, ensuring your shipment is protected throughout the entire process.</p>
                <div className="why__shine" />
              </div>

              <div className="why__card why__card--2">
                <div className="why__glow" />
                <div className="why__icon why__icon--green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                </div>
                <h3 className="why__name">Fast & Reliable Delivery</h3>
                <p className="why__desc">Our network of professional carriers ensures your shipment arrives on time. Most deliveries are completed within 1-7 business days depending on distance.</p>
                <div className="why__shine" />
              </div>

              <div className="why__card why__card--3">
                <div className="why__glow" />
                <div className="why__icon why__icon--amber">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                </div>
                <h3 className="why__name">24/7 Customer Support</h3>
                <p className="why__desc">Our dedicated team is available around the clock to answer your questions and provide updates on your shipment status.</p>
                <div className="why__shine" />
              </div>

              <div className="why__card why__card--4">
                <div className="why__glow" />
                <div className="why__icon why__icon--pink">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>
                </div>
                <h3 className="why__name">Nationwide Coverage</h3>
                <p className="why__desc">We provide shipping and transport services to all 50 states, including Alaska and Hawaii, with door-to-door delivery options available.</p>
                <div className="why__shine" />
              </div>
            </div>
          </div>
        </section>

        {/* ========== HOW IT WORKS ========== */}
        <section id="how-it-works" className="sec sec--how">
          <div className="sec__inner">
            <div className="sec__header">
              <span className="sec__badge">How It Works</span>
              <h2 className="sec__title">How Our Shipping Process Works</h2>
            </div>

            <div className="how__timeline">
              <div className="how__line"><div className="how__line-fill" /></div>

              <div className="how__step how__step--1">
                <div className="how__dot" />
                <div className="how__content">
                  <span className="how__num">01</span>
                  <div className="how__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                  </div>
                  <h3>Get Your Free Quote</h3>
                  <p>Fill out our quick online form with your shipment details. Receive an instant, transparent quote with no hidden fees.</p>
                </div>
              </div>

              <div className="how__step how__step--2">
                <div className="how__dot" />
                <div className="how__content">
                  <span className="how__num">02</span>
                  <div className="how__icon how__icon--purple">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>
                  </div>
                  <h3>Schedule Pickup</h3>
                  <p>We'll match you with a licensed carrier and schedule a convenient pickup time that works for your schedule.</p>
                </div>
              </div>

              <div className="how__step how__step--3">
                <div className="how__dot" />
                <div className="how__content">
                  <span className="how__num">03</span>
                  <div className="how__icon how__icon--blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"/><path d="M8 2v16"/><path d="M16 6v16"/></svg>
                  </div>
                  <h3>Inspection</h3>
                  <p>Our carrier conducts a thorough inspection and documents the condition of your shipment before loading.</p>
                </div>
              </div>

              <div className="how__step how__step--4">
                <div className="how__dot" />
                <div className="how__content">
                  <span className="how__num">04</span>
                  <div className="how__icon how__icon--green">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                  </div>
                  <h3>Safe Delivery</h3>
                  <p>Your shipment is safely transported and delivered. Final inspection ensures everything arrives in perfect condition.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== SERVICES ========== */}
        <section id="services" className="sec sec--services">
          <div className="sec__inner">
            <div className="sec__header">
              <span className="sec__badge">Our Services</span>
              <h2 className="sec__title">Comprehensive Shipping &amp; Transport Services Across America</h2>
              <p className="sec__sub">Midas Way offers vehicle transport, freight, and more — a full range of solutions for your shipping needs.</p>
            </div>

            <div className="svc__grid">
              <div className="svc__card svc__card--1">
                <div className="svc__accent" />
                <div className="svc__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                </div>
                <div className="svc__body">
                  <h3>Open Auto Transport</h3>
                  <p>Our most popular and cost-effective option. Open carriers can transport up to 10 vehicles at once, making it the most affordable choice for standard vehicles.</p>
                  <span className="svc__tag">Most Popular</span>
                </div>
              </div>

              <div className="svc__card svc__card--2">
                <div className="svc__accent" />
                <div className="svc__icon svc__icon--purple">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><path d="M12 12v.01"/></svg>
                </div>
                <div className="svc__body">
                  <h3>Enclosed Auto Transport</h3>
                  <p>Premium protection for luxury, classic, or exotic vehicles. Complete protection from weather, road debris, and other elements.</p>
                  <span className="svc__tag svc__tag--purple">Premium</span>
                </div>
              </div>

              <div className="svc__card svc__card--3">
                <div className="svc__accent" />
                <div className="svc__icon svc__icon--amber">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>
                </div>
                <div className="svc__body">
                  <h3>Motorcycle & Powersports</h3>
                  <p>Specialized transport for motorcycles, ATVs, UTVs, scooters, and other powersports vehicles with proper tie-down equipment.</p>
                  <span className="svc__tag svc__tag--amber">Specialized</span>
                </div>
              </div>

              <div className="svc__card svc__card--4">
                <div className="svc__accent" />
                <div className="svc__icon svc__icon--red">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </div>
                <div className="svc__body">
                  <h3>Expedited Shipping</h3>
                  <p>Need something shipped urgently? Our expedited service guarantees faster pickup and delivery times for time-sensitive moves.</p>
                  <span className="svc__tag svc__tag--red">Fast</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <StatesWeOperateSection carShippingPartnerBase="https://midaswaylogistics.com/" />

        {/* ========== FAQ ========== */}
        <section id="faq" className="sec sec--faq sec--faq-v2">
          <div className="sec__inner fq-v2__inner">
            <div className="fq-v2__content">
              <span className="sec__badge">FAQ</span>
              <h2 className="fq-v2__title">Frequently Asked Questions About Shipping &amp; Transport</h2>
              <p className="fq-v2__sub">Find answers to the most common questions about our shipping services.</p>
              <div className="fq-v2__accordion">
                <details className="fq-v2__item">
                  <summary>How much does it cost to ship a car?</summary>
                  <p>Car shipping costs vary based on distance, vehicle size, transport type (open or enclosed), and season. On average, expect to pay between $500-$1,500 for cross-country shipping. Get an instant free quote to see your exact price.</p>
                </details>
                <details className="fq-v2__item">
                  <summary>How long does shipping take?</summary>
                  <p>Shipping times depend on distance. Local moves (under 500 miles) typically take 1-3 days, while cross-country shipments (2,000+ miles) usually take 5-7 business days. Expedited options are available.</p>
                </details>
                <details className="fq-v2__item">
                  <summary>Is my shipment insured during transport?</summary>
                  <p>Yes, all our carriers are required to carry cargo insurance. We verify each carrier&apos;s insurance through FMCSA. Your shipment is protected from pickup to delivery.</p>
                </details>
                <details className="fq-v2__item">
                  <summary>Can I track my shipment?</summary>
                  <p>Our team provides regular updates via phone, email, or SMS. You&apos;ll be notified when your shipment is picked up, in transit, and delivered.</p>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* ========== DOWNLOAD APP ========== */}
        <section className="sec sec--app">
          <div className="app__bg">
            <div className="app__glow app__glow--1" />
            <div className="app__glow app__glow--2" />
          </div>
          <div className="app__inner">
            <div className="app__text">
              <span className="sec__badge">Mobile App</span>
              <h2 className="app__title">Track Your Shipment <span className="app__title--accent">On The Go</span></h2>
              <p className="app__desc">Get real-time updates, manage your shipments, and receive instant quotes — all from the palm of your hand.</p>

              <div className="app__features">
                <div className="app__feat app__feat--1">
                  <div className="app__feat-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  </div>
                  <div className="app__feat-body">
                    <h4>Real-Time Tracking</h4>
                    <p>Follow your shipment every mile of the journey with live GPS tracking.</p>
                  </div>
                </div>
                <div className="app__feat app__feat--2">
                  <div className="app__feat-icon app__feat-icon--green">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                  </div>
                  <div className="app__feat-body">
                    <h4>Instant Quotes</h4>
                    <p>Request and receive shipping quotes in under 5 minutes, anytime.</p>
                  </div>
                </div>
                <div className="app__feat app__feat--3">
                  <div className="app__feat-icon app__feat-icon--purple">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                  </div>
                  <div className="app__feat-body">
                    <h4>Push Notifications</h4>
                    <p>Get alerts for pickup, transit updates, and delivery confirmation.</p>
                  </div>
                </div>
              </div>

              <div className="app__buttons">
                <a href="#" className="app__store-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  <div className="app__store-info">
                    <span className="app__store-small">Download on the</span>
                    <span className="app__store-name">App Store</span>
                  </div>
                </a>
                <a href="#" className="app__store-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>
                  <div className="app__store-info">
                    <span className="app__store-small">Get it on</span>
                    <span className="app__store-name">Google Play</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="app__visual">
              {/* Glow behind phone */}
              <div className="app__phone-glow" />

              {/* Phone mockup */}
              <div className="app__phone">
                <div className="app__phone-edge" />
                <div className="app__phone-btn app__phone-btn--vol1" />
                <div className="app__phone-btn app__phone-btn--vol2" />
                <div className="app__phone-btn app__phone-btn--power" />
                <div className="app__phone-screen">
                  {/* Dynamic Island */}
                  <div className="app__di">
                    <div className="app__di-cam" />
                  </div>

                  {/* Time bar */}
                  <div className="app__sb">
                    <span className="app__sb-time">9:41</span>
                    <div className="app__sb-right">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.24 4.24 0 00-6 0zm-4-4l2 2a7.07 7.07 0 0110 0l2-2C15.14 9.14 8.87 9.14 5 13z"/></svg>
                      <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.34C7 21.4 7.6 22 8.33 22h7.34c.73 0 1.33-.6 1.33-1.33V5.33C17 4.6 16.4 4 15.67 4z"/></svg>
                    </div>
                  </div>

                  {/* App header */}
                  <div className="app__ui-header">
                    <div className="app__ui-avatar">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    </div>
                    <div className="app__ui-greet">
                      <span className="app__ui-greet-sub">Good morning</span>
                      <span className="app__ui-greet-name">Alex Johnson</span>
                    </div>
                    <div className="app__ui-bell">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
                      <span className="app__ui-bell-dot" />
                    </div>
                  </div>

                  {/* Live tracking card */}
                  <div className="app__ui-card">
                    <div className="app__ui-card-top">
                      <div className="app__ui-card-badge">
                        <span className="app__ui-card-badge-dot" />In Transit
                      </div>
                      <span className="app__ui-card-id">#MW-4821</span>
                    </div>
                    <div className="app__ui-card-vehicle">2024 Tesla Model 3</div>
                    <div className="app__ui-map">
                      <div className="app__ui-map-path">
                        <div className="app__ui-map-car">
                          <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/></svg>
                        </div>
                      </div>
                      <div className="app__ui-map-from">LA</div>
                      <div className="app__ui-map-to">NY</div>
                    </div>
                    <div className="app__ui-card-meta">
                      <div className="app__ui-card-meta-item">
                        <span className="app__ui-card-meta-label">Progress</span>
                        <span className="app__ui-card-meta-val">65%</span>
                      </div>
                      <div className="app__ui-card-meta-item">
                        <span className="app__ui-card-meta-label">ETA</span>
                        <span className="app__ui-card-meta-val">3 days</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick actions */}
                  <div className="app__ui-actions">
                    <div className="app__ui-action">
                      <div className="app__ui-action-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>
                      </div>
                      <span>Quote</span>
                    </div>
                    <div className="app__ui-action">
                      <div className="app__ui-action-icon app__ui-action-icon--green">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      </div>
                      <span>Track</span>
                    </div>
                    <div className="app__ui-action">
                      <div className="app__ui-action-icon app__ui-action-icon--purple">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                      </div>
                      <span>Chat</span>
                    </div>
                    <div className="app__ui-action">
                      <div className="app__ui-action-icon app__ui-action-icon--amber">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                      </div>
                      <span>Safety</span>
                    </div>
                  </div>

                  {/* Bottom nav */}
                  <div className="app__ui-nav">
                    <div className="app__ui-nav-item app__ui-nav-item--active">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
                    </div>
                    <div className="app__ui-nav-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                    </div>
                    <div className="app__ui-nav-item app__ui-nav-item--center">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                    </div>
                    <div className="app__ui-nav-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                    </div>
                    <div className="app__ui-nav-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="app__float app__float--notif">
                <div className="app__float-icon app__float-icon--green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7"/></svg>
                </div>
                <div className="app__float-text">
                  <span className="app__float-title">Delivered!</span>
                  <span className="app__float-sub">BMW X5 · Miami, FL</span>
                </div>
              </div>
              <div className="app__float app__float--rating">
                <div className="app__float-icon app__float-icon--amber">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                </div>
                <div className="app__float-text">
                  <span className="app__float-title">4.9 Rating</span>
                  <span className="app__float-sub">2,400+ reviews</span>
                </div>
              </div>
              <div className="app__float app__float--shield">
                <div className="app__float-icon app__float-icon--indigo">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div className="app__float-text">
                  <span className="app__float-title">Fully Insured</span>
                  <span className="app__float-sub">FMCSA Licensed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== NEWS ========== */}
        {newsArticles.length > 0 && (
          <section className="sec sec--news">
            <div className="sec__inner">
              <div className="sec__header">
                <span className="sec__badge">News & Updates</span>
                <h2 className="sec__title">Latest from Midas Way</h2>
                <p className="sec__sub">Stay up to date with industry news, shipping tips, and company updates</p>
              </div>
              <div className="nw-grid nw-grid--3">
                {newsArticles.map(a => (
                  <Link key={a._id} href={`/news/${a.slug}`} className="nw-card">
                    {a.coverImage ? (
                      <div className="nw-card__img" style={{ backgroundImage: `url(${resolveFileUrl(a.coverImage)})` }} />
                    ) : (
                      <div className="nw-card__img nw-card__img--placeholder">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2" /></svg>
                      </div>
                    )}
                    <div className="nw-card__body">
                      <div className="nw-card__meta">
                        <span className="nw-card__date">{nwFormatDate(a.createdAt)}</span>
                        {a.tags?.[0] && <span className="nw-card__tag">{a.tags[0]}</span>}
                      </div>
                      <h3 className="nw-card__title">{a.title}</h3>
                      {a.excerpt && <p className="nw-card__excerpt">{a.excerpt}</p>}
                      <span className="nw-card__link">
                        Read More
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: 32 }}>
                <Link href="/news" className="hero__btn hero__btn--outline">
                  View All News
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* ========== CTA ========== */}
        <section className="sec sec--cta">
          <div className="cta__bg">
            <div className="cta__orb cta__orb--1" />
            <div className="cta__orb cta__orb--2" />
            <div className="cta__orb cta__orb--3" />
            <div className="cta__grid-bg" />
          </div>
          <div className="cta__inner">
            <h2 className="cta__title">Ready to Ship?</h2>
            <p className="cta__desc">Get an instant, free quote today. No credit card required. Our team is standing by to help with your shipping and transport needs.</p>
            <Link href="/quote" className="cta__btn">
              <span>Get Your Free Quote Now</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <div className="cta__chips">
              <div className="cta__chip">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                <span>100% Free Quote</span>
              </div>
              <div className="cta__chip">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                <span>No Credit Card</span>
              </div>
              <div className="cta__chip">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                <span>Instant Response</span>
              </div>
            </div>
          </div>
        </section>
        <Footer/>
      </>
  )
}

export default Home
