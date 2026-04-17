import React from "react";
import ServiceQuoteLanding from "@/components/ServiceQuoteLanding";
import { getServiceQuoteConfig } from "@/data/serviceQuoteConfigs";

const slug = "motorcycle-transport";
const config = getServiceQuoteConfig(slug);

export const metadata = {
  title: "Motorcycle Transport | Midas Way",
  description:
    "Expert motorcycle and powersports shipping with secure tie-downs and insured carriers. Get a quote for bikes, ATVs, and UTVs nationwide.",
  keywords: [
    "Midas Way",
    "Motorcycle Shipping",
    "Motorcycle Transport",
    "ATV Shipping",
    "Powersports Transport",
  ],
  openGraph: {
    title: "Motorcycle Transport | Midas Way",
    description:
      "Reliable motorcycle transport with carriers who know how to handle two wheels and powersports.",
    url: "https://midaswaylogistics.com/motorcycle-transport",
    siteName: "Midas Way",
    type: "website",
  },
  alternates: { canonical: "https://midaswaylogistics.com/motorcycle-transport" },
};

export default function MotorcycleTransportPage() {
  return <ServiceQuoteLanding config={config} />;
}
