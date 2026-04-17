import React from 'react'
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
    title: "Midas Way | Privacy Policy",
    description: "Read the Privacy Policy of Midas Way, a nationwide transport company in the USA. Learn how we collect, use, and protect your information.",
    keywords: ["Midas Way", "Privacy Policy", "Nationwide Transport USA", "Shipping Privacy", "Data Protection", "Information Security"],
    openGraph: {
        title: "Midas Way | Privacy Policy",
        description: "Learn how Midas Way handles your information with transparency and security.",
        url: "https://midaswaylogistics.com/privacy-policy",
        siteName: "Midas Way",
        type: "website",
    },
    alternates: { canonical: "https://midaswaylogistics.com/privacy-policy" },
};

const SECTIONS = [
    { id: 'effective-date', num: '1', title: 'Effective Date', content: [
        { type: 'text', value: 'This privacy notice discloses the privacy practices for Midas Way (midaswaylogistics.com). This privacy notice applies solely to information collected by this website, except where stated otherwise. It will notify you of the following:' },
        { type: 'list', items: ['What information we collect;', 'With whom it is shared;', 'How it can be corrected;', 'How it is secured;', 'How policy changes will be communicated; and', 'How to address concerns over misuse of personal data.'] },
    ]},
    { id: 'info-collection', num: '2', title: 'Information Collection, Use, and Sharing', content: [
        { type: 'text', value: 'We are the sole owners of the information collected on this site. We only have access to/collect information that you voluntarily give us via email or other direct contact. We will not sell or rent this information to anyone.' },
        { type: 'text', value: 'We will use your information to respond to you regarding the reason you contacted us. We will not share your information with any third party outside of our organization, except as necessary to fulfill your request, e.g., to ship an order.' },
        { type: 'text', value: 'Your mobile phone information will not be shared with third parties/affiliates for marketing or promotional purposes.' },
        { type: 'text', value: 'Unless you ask us not to, we may contact you via email in the future to tell you about specials, new products or services, or changes to this privacy policy.' },
    ]},
    { id: 'access-control', num: '3', title: 'Your Access to and Control Over Information', content: [
        { type: 'text', value: 'You may opt out of any future contacts from us at any time. You can do the following at any time by contacting us via the email address or phone number provided:' },
        { type: 'list', items: ['See what data we have about you, if any.', 'Change/correct any data we have about you.', 'Have us delete any data we have about you.', 'Express any concern you have about our use of your data.'] },
    ]},
    { id: 'security', num: '4', title: 'Security', content: [
        { type: 'text', value: 'We take precautions to protect your information. When you submit sensitive information via the website, your information is protected both online and offline.' },
        { type: 'text', value: 'Wherever we collect sensitive information (such as credit card data), that information is encrypted and transmitted to us in a secure way.' },
        { type: 'text', value: 'While we use encryption to protect sensitive information transmitted online, we also protect your information offline. Only employees who need the information to perform a specific job are granted access to personally identifiable information.' },
    ]},
    { id: 'notification', num: '5', title: 'Notification of Changes', content: [
        { type: 'text', value: 'Whenever material changes are made to the privacy notice, we will notify consumers through updates on our website or via email.' },
    ]},
    { id: 'other-provisions', num: '6', title: 'Other Provisions as Required by Law', content: [
        { type: 'text', value: 'Additional provisions or practices may be required by law, international treaties, or industry practices. Special attention should be given to the California Online Privacy Protection Act (CalOPPA).' },
        { type: 'text', value: 'If you feel that we are not abiding by this privacy policy, you should contact us immediately:' },
        { type: 'list', items: ['Phone: (747) 281-3174', 'Email: info@midaswaylogistics.com'] },
    ]},
];

const PrivacyPolicy = () => {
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
                <div className="sp-hero__inner sp-hero__inner--center">
                    <div className="sp-hero__content sp-hero__content--center">
                        <span className="sec__badge sp-hero__badge">Legal</span>
                        <h1 className="sp-hero__title">Privacy <span className="sp-hero__accent">Policy</span></h1>
                        <p className="sp-hero__sub">Learn how Midas Way collects, uses, and protects your personal information with transparency and security.</p>
                        <div className="lp-meta">
                            <span className="lp-meta__item">Last Updated: January 2025</span>
                            <span className="lp-meta__sep" />
                            <span className="lp-meta__item">Version 1.0</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== TABLE OF CONTENTS ===== */}
            <section className="sec lp-toc-sec">
                <div className="sec__inner">
                    <div className="lp-toc">
                        <h2 className="lp-toc__title">Table of Contents</h2>
                        <nav className="lp-toc__nav">
                            {SECTIONS.map(s => (
                                <a key={s.id} href={`#${s.id}`} className="lp-toc__link">
                                    <span className="lp-toc__num">{s.num}</span>
                                    <span>{s.title}</span>
                                </a>
                            ))}
                        </nav>
                    </div>
                </div>
            </section>

            {/* ===== CONTENT SECTIONS ===== */}
            <section className="sec lp-content-sec">
                <div className="sec__inner">
                    {SECTIONS.map(s => (
                        <div key={s.id} id={s.id} className="lp-section">
                            <div className="lp-section__header">
                                <span className="lp-section__num">{s.num}</span>
                                <h2 className="lp-section__title">{s.title}</h2>
                            </div>
                            <div className="lp-section__body">
                                {s.content.map((block, i) => (
                                    block.type === 'list' ? (
                                        <ul key={i} className="lp-section__list">
                                            {block.items.map((li, j) => <li key={j}>{li}</li>)}
                                        </ul>
                                    ) : (
                                        <p key={i} className="lp-section__text">{block.value}</p>
                                    )
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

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
            <Footer />
        </>
    )
}

export default PrivacyPolicy
