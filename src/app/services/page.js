import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Services | Midas Way',
  description:
    'Nationwide vehicle, freight, and specialty transport. Car shipping, motorcycle transport, enclosed carriers, freight, and door-to-door delivery — insured and FMCSA licensed.',
  keywords: [
    'Midas Way',
    'car shipping',
    'auto transport',
    'motorcycle shipping',
    'freight shipping',
    'enclosed transport',
    'door to door delivery',
  ],
  openGraph: {
    title: 'Services | Midas Way',
    description:
      'Explore shipping services across the USA: vehicles, freight, enclosed transport, and more.',
    url: 'https://midaswaylogistics.com/services',
    siteName: 'Midas Way',
    type: 'website',
  },
  alternates: { canonical: 'https://midaswaylogistics.com/services' },
};

const SERVICES = [
  {
    href: '/car-shipping',
    title: 'Car Shipping',
    desc: 'Open and enclosed auto transport for sedans, SUVs, and trucks — transparent pricing and insured carriers.',
    tag: 'View details',
    tone: 1,
    iconClass: '',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    href: '/motorcycle-transport',
    title: 'Motorcycle Transport',
    desc: 'Dedicated handling for bikes and powersports with proper tie-downs and experienced carriers.',
    tag: 'View details',
    tone: 2,
    iconClass: 'svc__icon--purple',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <circle cx="18.5" cy="17.5" r="3.5" />
        <circle cx="5.5" cy="17.5" r="3.5" />
        <circle cx="15" cy="5" r="1" />
        <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
      </svg>
    ),
  },
  {
    href: '/freight-shipping',
    title: 'Freight Shipping',
    desc: 'Pallets, partial loads, and commercial freight moved safely across the country.',
    tag: 'View details',
    tone: 3,
    iconClass: 'svc__icon--amber',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h1" />
        <path d="M15 18h2" />
        <path d="M19 18h2a2 2 0 0 0 2-2v-3.5a2 2 0 0 0-.73-1.54l-1.5-1.5a2 2 0 0 0-1.54-.46H15" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    ),
  },
  {
    href: '/enclosed-transport',
    title: 'Enclosed Transport',
    desc: 'Maximum protection for luxury, classic, and high-value vehicles in fully enclosed trailers.',
    tag: 'View details',
    tone: 4,
    iconClass: 'svc__icon--red',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
        <path d="M12 12v.01" />
      </svg>
    ),
  },
  {
    href: '/door-to-door',
    title: 'Door-to-Door',
    desc: 'Pickup and delivery at addresses you choose, wherever carriers can legally access.',
    tag: 'View details',
    tone: 5,
    iconClass: '',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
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
            <span className="sec__badge sp-hero__badge">Nationwide</span>
            <h1 className="sp-hero__title">
              Our <span className="sp-hero__accent">Services</span>
            </h1>
            <p className="sp-hero__sub">
              From cars and motorcycles to freight and white-glove enclosed moves — choose a service below or get a
              free quote in minutes.
            </p>
            <div className="sp-hero__ctas">
              <Link href="/quote" className="hero__btn hero__btn--fill">
                Get a free quote
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link href="/request-shipment-cost" className="hero__btn hero__btn--outline">
                Request shipment cost
              </Link>
            </div>
          </div>
          <div className="sp-hero__visual" aria-hidden>
            <div className="sp-hero__card sp-hero__card--float1">
              <div className="sp-hero__card-icon sp-hero__card-icon--indigo">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <span>Insured</span>
            </div>
            <div className="sp-hero__card sp-hero__card--float2">
              <div className="sp-hero__card-icon sp-hero__card-icon--green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11" />
                </svg>
              </div>
              <span>FMCSA licensed</span>
            </div>
            <div className="sp-hero__card sp-hero__card--float3">
              <div className="sp-hero__card-icon sp-hero__card-icon--amber">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <span>Fast response</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--services" aria-labelledby="services-heading">
        <div className="sec__inner">
          <div className="sec__header">
            <span className="sec__badge">What we ship</span>
            <h2 id="services-heading" className="sec__title">
              Transport solutions
            </h2>
            <p className="sec__sub">Tap a service to learn more, pricing factors, and how to book.</p>
          </div>
          <div className="svc__grid">
            {SERVICES.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className={`svc__card svc__card--${s.tone}`}
              >
                <div className="svc__accent" />
                <div className={`svc__icon${s.iconClass ? ` ${s.iconClass}` : ''}`}>{s.icon}</div>
                <div className="svc__body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <span className="svc__tag">{s.tag}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--cta">
        <div className="cta__bg">
          <div className="cta__orb cta__orb--1" />
          <div className="cta__orb cta__orb--2" />
          <div className="cta__orb cta__orb--3" />
          <div className="cta__grid-bg" />
        </div>
        <div className="cta__inner">
          <h2 className="cta__title">Not sure what you need?</h2>
          <p className="cta__desc">Tell us what you&apos;re moving — we&apos;ll recommend the right option and send a quote.</p>
          <Link href="/quote" className="cta__btn">
            <span>Start your quote</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
