import React from 'react'
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
    title: "Cookie Preferences | Midas Way",
    description: "Manage your cookie preferences for Midas Way. Control how we use cookies to enhance your experience on our shipping and transport website.",
    keywords: ["Midas Way", "Cookie Preferences", "Cookie Policy", "Privacy Settings", "Website Cookies", "Data Privacy"],
    openGraph: {
        title: "Cookie Preferences | Midas Way",
        description: "Manage your cookie preferences and control how we use cookies to improve your experience.",
        url: "https://midaswaylogistics.com/cookie-preferences",
        siteName: "Midas Way",
        type: "website",
    },
    alternates: { canonical: "https://midaswaylogistics.com/cookie-preferences" },
};

const SECTIONS = [
    { id: 'what-are-cookies', num: '1', title: 'What Are Cookies?', content: [
        { type: 'text', value: 'Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.' },
        { type: 'text', value: 'Cookies help us understand how you interact with our website, remember your preferences, and improve your overall experience. They can be "session cookies" (temporary and deleted when you close your browser) or "persistent cookies" (remain on your device until they expire or are deleted).' },
    ]},
    { id: 'cookie-types', num: '2', title: 'Types of Cookies We Use', content: [
        { type: 'text', value: 'We use different types of cookies on our website:' },
        { type: 'list', items: [
            'Essential Cookies: Necessary for the website to function properly. They enable core functionality such as security, network management, and accessibility.',
            'Performance Cookies: Collect information about how visitors use our website, such as which pages are visited most often.',
            'Functionality Cookies: Allow the website to remember choices you make and provide enhanced, personalized features.',
            'Targeting/Advertising Cookies: Used to deliver advertisements that are relevant to you and your interests.',
        ]},
    ]},
    { id: 'cookie-preferences', num: '3', title: 'Manage Your Cookie Preferences', content: [
        { type: 'text', value: 'You can control and manage cookies in various ways. Please note that removing or blocking cookies may impact your user experience and parts of our website may no longer be fully accessible.' },
        { type: 'controls' },
    ]},
    { id: 'third-party', num: '4', title: 'Third-Party Cookies', content: [
        { type: 'text', value: 'In addition to our own cookies, we may also use various third-party cookies to report usage statistics of the website, deliver advertisements, and so on.' },
        { type: 'text', value: 'These third-party cookies are used to understand how visitors interact with our website. We do not control these third-party cookies. Check the third party\'s website for more information.' },
    ]},
    { id: 'cookie-management', num: '5', title: 'How to Manage Cookies', content: [
        { type: 'text', value: 'Most web browsers allow you to control cookies through their settings preferences. Here\'s how to manage cookies in popular browsers:' },
        { type: 'list', items: [
            'Google Chrome: Settings \u2192 Privacy and Security \u2192 Cookies and other site data',
            'Mozilla Firefox: Options \u2192 Privacy & Security \u2192 Cookies and Site Data',
            'Safari: Preferences \u2192 Privacy \u2192 Cookies and website data',
            'Microsoft Edge: Settings \u2192 Privacy, search, and services \u2192 Cookies and site permissions',
        ]},
    ]},
    { id: 'updates', num: '6', title: 'Updates to This Policy', content: [
        { type: 'text', value: 'We may update this Cookie Preferences page from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons.' },
        { type: 'text', value: 'If you have any questions about our use of cookies, please contact us:' },
        { type: 'list', items: ['Phone: (747) 281-3174', 'Email: info@midaswaylogistics.com'] },
    ]},
];

const CookiePreferences = () => {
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
                        <span className="sec__badge sp-hero__badge">Privacy</span>
                        <h1 className="sp-hero__title">Cookie <span className="sp-hero__accent">Preferences</span></h1>
                        <p className="sp-hero__sub">Manage your cookie preferences and control how we use cookies to enhance your experience on our website.</p>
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
                                {s.content.map((block, i) => {
                                    if (block.type === 'list') return (
                                        <ul key={i} className="lp-section__list">
                                            {block.items.map((li, j) => <li key={j}>{li}</li>)}
                                        </ul>
                                    );
                                    if (block.type === 'controls') return (
                                        <div key={i} className="lp-cookie-controls">
                                            <div className="lp-cookie-item">
                                                <div className="lp-cookie-item__head">
                                                    <h3>Essential Cookies</h3>
                                                    <span className="lp-cookie-item__required">Required</span>
                                                </div>
                                                <p>Necessary for the website to function. Cannot be switched off.</p>
                                            </div>
                                            <div className="lp-cookie-item">
                                                <div className="lp-cookie-item__head">
                                                    <h3>Performance Cookies</h3>
                                                    <label className="lp-toggle"><input type="checkbox" defaultChecked /><span className="lp-toggle__slider" /></label>
                                                </div>
                                                <p>Allow us to count visits and traffic sources to measure and improve site performance.</p>
                                            </div>
                                            <div className="lp-cookie-item">
                                                <div className="lp-cookie-item__head">
                                                    <h3>Functionality Cookies</h3>
                                                    <label className="lp-toggle"><input type="checkbox" defaultChecked /><span className="lp-toggle__slider" /></label>
                                                </div>
                                                <p>Enable enhanced functionality and personalization.</p>
                                            </div>
                                            <div className="lp-cookie-item">
                                                <div className="lp-cookie-item__head">
                                                    <h3>Targeting/Advertising Cookies</h3>
                                                    <label className="lp-toggle"><input type="checkbox" /><span className="lp-toggle__slider" /></label>
                                                </div>
                                                <p>Used to deliver relevant advertisements and limit ad frequency.</p>
                                            </div>
                                            <div className="lp-cookie-actions">
                                                <button className="lp-cookie-btn lp-cookie-btn--primary">Save Preferences</button>
                                                <button className="lp-cookie-btn lp-cookie-btn--outline">Accept All</button>
                                                <button className="lp-cookie-btn lp-cookie-btn--ghost">Reject All</button>
                                            </div>
                                        </div>
                                    );
                                    return <p key={i} className="lp-section__text">{block.value}</p>;
                                })}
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

export default CookiePreferences
