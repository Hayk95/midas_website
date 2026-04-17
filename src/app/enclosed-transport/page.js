import React from "react";
import ServiceQuoteLanding from "@/components/ServiceQuoteLanding";
import { getServiceQuoteConfig } from "@/data/serviceQuoteConfigs";

const slug = "enclosed-transport";
const config = getServiceQuoteConfig(slug);

export const metadata = {
  title: "Enclosed Transport | Midas Way",
  description:
    "Premium enclosed auto transport for exotic, classic, and collector cars. Full protection from weather and road debris—get a quote today.",
  keywords: [
    "Midas Way",
    "Enclosed Car Shipping",
    "Enclosed Auto Transport",
    "Classic Car Shipping",
    "Exotic Car Transport",
  ],
  openGraph: {
    title: "Enclosed Transport | Midas Way",
    description:
      "Ship your high-value vehicle in a fully enclosed trailer with insured, experienced carriers.",
    url: "https://midaswaylogistics.com/enclosed-transport",
    siteName: "Midas Way",
    type: "website",
  },
  alternates: { canonical: "https://midaswaylogistics.com/enclosed-transport" },
};

export default function EnclosedTransportPage() {
  return <ServiceQuoteLanding config={config} />;
}
