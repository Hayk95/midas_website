import React from 'react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";

export const metadata = {
    title: "Get Instant Vehicle Shipping Quote | Midas Way",
    description: "Calculate your shipping cost instantly with Midas Way. Fill in details about your shipment, origin, destination, and receive an accurate quote within minutes.",
    keywords: [
        "Midas Way",
        "Vehicle Shipping Quote",
        "Car Transport Cost",
        "Instant Quote",
        "Vehicle Transport USA",
        "Freight Shipping",
        "Auto Transport Services"
    ],
    openGraph: {
        title: "Get Instant Vehicle Shipping Quote | Midas Way",
        description: "Fill out your shipment details, origin, and destination to get an instant shipping quote from Midas Way.",
        url: "https://midaswaylogistics.com/quote",
        siteName: "Midas Way",
        images: [
            {
                url: "https://midaswaylogistics.com/og-image-quote.png",
                width: 1200,
                height: 630,
            }
        ],
        locale: "en_US",
        type: "website",
    },
    robots: {
        index: true,
        follow: true
    }
};

const Quote = () => {
    return (
        <div className="rsc rsc--quote">
            <Header/>

            <div className="rsc__quote-page">
                <h1 className="rsc__quote-sr-title">Get a shipping quote</h1>
                <section className="rsc__quote" aria-label="Quote request form">
                    <QuoteForm form showCategoryStep defaultCategory="vehicles" />
                </section>
            </div>
            <Footer/>
        </div>
    );
};

export default Quote;
