import React from 'react'
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import Link from "next/link";

export const metadata = {
    title: "Request Shipment Cost | Midas Way",
    description: "Request a detailed shipment cost estimate. Get transparent pricing for vehicles, freight, and more across the USA.",
    keywords: [
        "Midas Way",
        "Request Shipment Cost",
        "Vehicle Shipping Quote",
        "Transportation Cost",
        "Auto Transport Pricing",
        "Vehicle Shipping Rates",
        "Freight Shipping Cost"
    ],
    openGraph: {
        title: "Request Shipment Cost | Midas Way",
        description: "Get a detailed cost estimate for your vehicle shipment. Transparent pricing for all transportation services across America.",
        url: "https://midaswaylogistics.com/request-shipment-cost",
        siteName: "Midas Way",
        type: "website",
    },
    alternates: { canonical: "https://midaswaylogistics.com/request-shipment-cost" },
};

const RequestShipmentCost = () => {
    return (
        <>
            {/* ===== HERO ===== */}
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
                        <span className="sec__badge sp-hero__badge">Transparent Pricing</span>
                        <h1 className="sp-hero__title">
                            Request <span className="sp-hero__accent">Shipment Cost</span>
                        </h1>
                        <p className="sp-hero__sub">
                            Get an accurate, transparent quote for your shipment. Fill out the form below to receive your instant shipping estimate.
                        </p>
                        <div className="sp-hero__ctas">
                            <Link href="/quote" className="hero__btn hero__btn--fill">
                                Get Your Free Quote
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                            </Link>
                            <Link href="tel:+17472228870" className="hero__btn hero__btn--outline">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                (747) 281-3174
                            </Link>
                        </div>
                    </div>
                    <div className="sp-hero__visual">
                        <div className="sp-hero__card sp-hero__card--float1">
                            <div className="sp-hero__card-icon sp-hero__card-icon--indigo">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                            </div>
                            <span>Instant Quote</span>
                        </div>
                        <div className="sp-hero__card sp-hero__card--float2">
                            <div className="sp-hero__card-icon sp-hero__card-icon--green">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            </div>
                            <span>Fully Insured</span>
                        </div>
                        <div className="sp-hero__card sp-hero__card--float3">
                            <div className="sp-hero__card-icon sp-hero__card-icon--amber">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>
                            </div>
                            <span>No Hidden Fees</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== TRANSPORT OPTIONS ===== */}
            <section id="services" className="sec sec--services">
                <div className="sec__inner">
                    <div className="sec__header">
                        <span className="sec__badge">Our Services</span>
                        <h2 className="sec__title">Transport Options</h2>
                        <p className="sec__sub">Choose the shipping method that best fits your vehicle and budget</p>
                    </div>
                    <div className="svc__grid">
                        <div className="svc__card svc__card--1">
                            <div className="svc__accent" />
                            <div className="svc__icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                            </div>
                            <div className="svc__body">
                                <h3>Open Auto Transport</h3>
                                <p>Most cost-effective option for standard vehicles. Open carriers transport multiple vehicles simultaneously.</p>
                                <span className="svc__tag">From $500</span>
                            </div>
                        </div>
                        <div className="svc__card svc__card--2">
                            <div className="svc__accent" />
                            <div className="svc__icon svc__icon--purple">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><path d="M12 12v.01"/></svg>
                            </div>
                            <div className="svc__body">
                                <h3>Enclosed Auto Transport</h3>
                                <p>Premium protection for luxury, classic, or exotic vehicles. Complete protection from weather and road elements.</p>
                                <span className="svc__tag svc__tag--purple">From $800</span>
                            </div>
                        </div>
                        <div className="svc__card svc__card--3">
                            <div className="svc__accent" />
                            <div className="svc__icon svc__icon--amber">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                            </div>
                            <div className="svc__body">
                                <h3>Expedited Shipping</h3>
                                <p>Fast-track service for urgent shipments. Guaranteed faster pickup and delivery times for time-sensitive moves.</p>
                                <span className="svc__tag svc__tag--amber">From $1,200</span>
                            </div>
                        </div>
                        <div className="svc__card svc__card--4">
                            <div className="svc__accent" />
                            <div className="svc__icon svc__icon--red">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>
                            </div>
                            <div className="svc__body">
                                <h3>Motorcycle &amp; Powersports</h3>
                                <p>Specialized transport for motorcycles, ATVs, UTVs, and other powersports with proper tie-down equipment.</p>
                                <span className="svc__tag svc__tag--red">From $300</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== PRICING FACTORS ===== */}
            <section className="sec sp-factors">
                <div className="sec__inner">
                    <div className="sec__header">
                        <span className="sec__badge">Pricing</span>
                        <h2 className="sec__title">Factors That Affect Shipping Cost</h2>
                    </div>
                    <div className="sp-factors__grid">
                        {[
                            { title: 'Distance', desc: 'The distance between pickup and delivery locations is the primary factor. Longer distances cost more, but per-mile rates decrease.' },
                            { title: 'Vehicle Size & Type', desc: 'Larger vehicles like SUVs and trucks require more space and may cost more than standard sedans.' },
                            { title: 'Transport Method', desc: 'Open transport is cost-effective; enclosed provides extra protection at a premium for luxury vehicles.' },
                            { title: 'Season & Demand', desc: 'Summer months and peak moving seasons often see higher prices due to increased demand.' },
                        ].map((item, i) => (
                            <div className="sp-factors__card" key={i}>
                                <div className="sp-factors__card-num">{String(i + 1).padStart(2, '0')}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== WHAT'S INCLUDED ===== */}
            <section className="sec sec--why">
                <div className="sec__inner">
                    <div className="sec__header">
                        <span className="sec__badge">Included</span>
                        <h2 className="sec__title">What&apos;s Included in Your Quote</h2>
                    </div>
                    <div className="why__grid">
                        {[
                            { icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10', label: 'Door-to-Door Service', desc: 'Pickup and delivery at your specified addresses where accessible by carrier trucks.' },
                            { icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', label: 'Full Insurance Coverage', desc: 'Every carrier is verified and insured through FMCSA for complete peace of mind.' },
                            { icon: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z', label: '24/7 Customer Support', desc: 'Our dedicated team is available around the clock to answer questions and provide updates.' },
                            { icon: 'M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3', label: 'No Hidden Fees', desc: 'Transparent pricing with no surprise charges. The price you see is the price you pay.' },
                        ].map((item, i) => (
                            <div className={`why__card why__card--${i + 1}`} key={i}>
                                <div className="why__glow" />
                                <div className={`why__icon${i === 1 ? ' why__icon--green' : i === 2 ? ' why__icon--amber' : i === 3 ? ' why__icon--pink' : ''}`}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={item.icon} /></svg>
                                </div>
                                <h3 className="why__name">{item.label}</h3>
                                <p className="why__desc">{item.desc}</p>
                                <div className="why__shine" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <QuoteForm form={true}/>

            {/* ===== CTA ===== */}
            <section className="sec sec--cta">
                <div className="cta__bg">
                    <div className="cta__orb cta__orb--1" />
                    <div className="cta__orb cta__orb--2" />
                    <div className="cta__orb cta__orb--3" />
                    <div className="cta__grid-bg" />
                </div>
                <div className="cta__inner">
                    <h2 className="cta__title">Ready to Ship?</h2>
                    <p className="cta__desc">Get an instant, free quote today. No credit card required.</p>
                    <Link href="/quote" className="cta__btn">
                        <span>Get Your Free Quote Now</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </Link>
                </div>
            </section>
            <Footer/>
        </>
    )
}

export default RequestShipmentCost
