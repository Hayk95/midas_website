import React from 'react'
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
    title: "Midas Way | Terms and Conditions",
    description: "Read the Terms and Conditions of Midas Way. Learn about our policies, customer obligations, pricing, payments, and liability for shipping and transport services across the USA.",
    keywords: ["Midas Way", "Terms and Conditions", "Shipping Terms", "Freight Shipping Policies", "Transport USA", "Shipping Liability", "Cancellation Policy"],
    openGraph: {
        title: "Midas Way | Terms and Conditions",
        description: "View the detailed Terms and Conditions for Midas Way, covering shipping and transport, pricing, payments, liability, and cancellation policies.",
        url: "https://midaswaylogistics.com/terms-and-conditions",
        siteName: "Midas Way",
        type: "website",
    },
    alternates: { canonical: "https://midaswaylogistics.com/terms-and-conditions" },
};

const SECTIONS = [
    { id: 'general-terms', num: '1', title: 'General Terms and Precautionary Guidelines', items: [
        'The customer(s) agrees to and understands that Midas Way will broker the shipment of the Vehicle(s)/Unit(s), the relevant information of which is provided by the customer to a licensed and insured Carrier(s) within the US. In simpler terms, when a customer authorizes Midas Way to broker their shipment to a carrier, they have granted permission to search for a suitable carrier to transport their Vehicle(s)/Unit(s) for the agreed-upon fee. However, this authorization does not imply that Midas Way is contractually liable for the availability of drivers, potential delays, or any unforeseen mishaps that may occur during the shipping process.',
        'The customer(s) understand that Midas Way does not have tracking devices to provide live or real-time updates or ETAs. Instead, updates are obtained manually from the Carrier and relayed to the customer. Furthermore, delays may occur due to bad weather conditions, road traffic, blockades, mechanical issues, or other unforeseen circumstances.',
        'The driver can only collect and/or deliver your shipped vehicle(s)/unit(s) door-to-door if semi-trucks have access at both the collection and delivery locations. If semi-trucks do not have access at either end, you must arrange to meet the driver at a nearby accessible area.',
        'In the event that the shipped vehicle(s)/unit(s) are inoperable or stationary, Midas Way will not provide or compensate for any towing services required to move the shipped vehicle(s)/unit(s) from or to an accessible area.',
        'The customer understands and agrees that Midas Way may use pictures of the shipped vehicle(s)/unit(s) for showcasing purposes on its official website and social media pages, without revealing customer identity.',
        'If the Customer is unable or unwilling to accept delivery at the agreed time, the shipped vehicle(s)/unit(s) may be placed in a storage facility at the customer\'s expense.',
        'Midas Way verifies the carrier\'s cargo and liability insurance through the Federal Motor Carrier Safety Administration (FMCSA).',
    ]},
    { id: 'communication', num: '2', title: 'Communication', items: [
        'Operating hours are Monday through Friday, 09:00 AM – 10:00 PM EST/EDT, and Saturday and Sunday, 10:00 AM – 10:00 PM EST/EDT.',
        'The customer(s) agree to be contacted via phone, email, and SMS for notifications, including shipment updates, driver assignment, collection, delivery, and any missing information.',
        'The customer(s) agree that their name, contact information, and relevant information may be shared with the carrier on a need-to-know basis.',
        'All communications regarding dates, times, and ETAs are estimates only, subject to change based on circumstances beyond the carrier\'s control.',
    ]},
    { id: 'price', num: '3', title: 'Price and Extra Charges', items: [
        'Quotes or booking prices are valid for 5 calendar days and intended for shipments within 10 calendar days from the date of the quote or booking confirmation.',
        'Quotes/prices include all costs associated with transportation, including door-to-door service, GST, tolls, and insurance.',
        'The Carrier may demand a "Dry Run Fee" of up to $200 if loading/unloading could not occur at the agreed date and time.',
        'The Carrier may demand a "Detention Fee" not exceeding $75 per hour if the Customer provides faulty information or does not show up.',
        'Midas Way is not responsible for any losses due to shipment delays or market price changes.',
        'Shipments to ports, terminals, or specialized areas requiring a TWIC card may result in price changes.',
    ]},
    { id: 'time-frame', num: '4', title: 'Time Frame', items: [
        'Shipments of standard vehicles (Sedans, SUVs, Trucks, etc.) are estimated to be assigned a Carrier within 1–5 business days from the first available pickup date.',
        'Shipments of Heavy Equipment, RVs, ATVs, Motorcycles, and specialty vehicles are estimated within 1–7 business days.',
        'Expedited Shipment options with guaranteed pick-up dates are available by contacting Customer Care.',
        'Shipments requiring a TWIC card may experience delays outside the estimated time frame.',
    ]},
    { id: 'payment', num: '5', title: 'Payment', items: [
        'All payments must be settled in full before vehicle(s)/unit(s) pickup.',
        'Payments through Credit Card or PayPal incur a 4% processor fee.',
        'Credit/Debit card payments require verification with matching driver license information.',
        'Payments via Corporate, Personal, or Cashiers Checks are settled after the check clears.',
        'Remaining balances can be paid in cash or certified funds at delivery.',
        'No charge-backs or attempts to reverse payments can be claimed from Midas Way.',
        'Claims against the carrier do not allow withholding payment for transportation services.',
    ]},
    { id: 'inspection', num: '6', title: 'Pre/Post Inspections', items: [
        'Customers must ensure vehicle(s)/unit(s) are ready and available, with keys and proper documentation.',
        'Loose parts must be removed or secured. Customers are responsible for damages caused by loose parts.',
        'Collection and delivery inspections must be conducted and noted on the Bill of Lading (BOL).',
        'Up to 100 lbs per vehicle of personal items are allowed, placed safely below window level.',
        'Carriers may refuse or charge extra for items above 100 lbs at $1 per extra pound.',
        'Customers must declare all extra items during booking.',
        'Carrier responsibility ends once shipment is delivered and BOL is signed.',
    ]},
    { id: 'liability', num: '7', title: 'Liability', items: [
        'Midas Way is not responsible for loss or damage of personal items included in shipments.',
        'Midas Way is not responsible for agreements made directly between customer and carrier.',
        'Carrier is not liable for mechanical damage during loading/unloading or transit.',
        'Carrier is liable for documented external body damages noted on BOL.',
        'Customers must notify Midas Way within 24 hours of delivery for damage claims.',
        'If customers were not present during delivery, Midas Way and carrier are not liable for reported damages.',
        'Midas Way holds no insurance obligations; all liability lies with the carrier and its insurance provider.',
        'Midas Way will forward damage reports to the carrier and may mediate at discretion.',
        'Midas Way, carrier, and insurance are not liable for damages caused by natural disasters.',
        'Midas Way acts as a neutral third party and may not resolve disputes between customer and carrier.',
        'Midas Way cannot be held liable if carrier credentials are later found to be invalid or outdated.',
    ]},
    { id: 'cancellation', num: '8', title: 'Cancellation Policy', items: [
        'If shipment is not assigned a driver within the agreed time, customers can opt out without penalties and receive a full refund.',
        'Opt-out requests must be submitted in writing via email or SMS; verbal requests are not valid.',
        'If a carrier is assigned, cancellation may result in additional charges deducted from the deposit.',
        'Refunds will be processed within 2 business days of receiving written notification.',
        'Midas Way reserves the right to refuse service or cancel the agreement legally.',
        'For shipments outside mainland USA, marine carrier assignment may result in additional charges if opted out after assignment.',
    ]},
];

const TermsAndConditions = () => {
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
                        <h1 className="sp-hero__title">Terms and <span className="sp-hero__accent">Conditions</span></h1>
                        <p className="sp-hero__sub">Please read these terms and conditions carefully before using our shipping and transport services.</p>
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
                                {s.items.map((text, i) => (
                                    <p key={i} className="lp-section__text">
                                        <span className="lp-section__clause">{s.num}.{i + 1}</span>
                                        {text}
                                    </p>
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

export default TermsAndConditions
