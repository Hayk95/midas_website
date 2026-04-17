import React from "react";
import ServiceQuoteLanding from "@/components/ServiceQuoteLanding";
import { getServiceQuoteConfig } from "@/data/serviceQuoteConfigs";

const slug = "car-shipping";
const config = getServiceQuoteConfig(slug);

export const metadata = {
  title: "Car Shipping | Midas Way",
  description:
    "Professional nationwide car shipping with transparent pricing. Open and enclosed auto transport, instant quotes, and insured carriers across the USA.",
  keywords: [
    "Midas Way",
    "Car Shipping",
    "Auto Transport",
    "Vehicle Shipping",
    "Open Carrier",
    "Enclosed Car Transport",
  ],
  openGraph: {
    title: "Car Shipping | Midas Way",
    description:
      "Ship your car with insured carriers and clear pricing. Request a detailed quote for open or enclosed transport.",
    url: "https://midaswaylogistics.com/car-shipping",
    siteName: "Midas Way",
    type: "website",
  },
  alternates: { canonical: "https://midaswaylogistics.com/car-shipping" },
};

export default function CarShippingPage() {
  return <ServiceQuoteLanding config={config} />;
}
