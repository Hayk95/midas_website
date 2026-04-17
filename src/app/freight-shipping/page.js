import React from "react";
import ServiceQuoteLanding from "@/components/ServiceQuoteLanding";
import { getServiceQuoteConfig } from "@/data/serviceQuoteConfigs";

const slug = "freight-shipping";
const config = getServiceQuoteConfig(slug);

export const metadata = {
  title: "Freight Shipping | Midas Way",
  description:
    "Coordinate freight and vehicle moves with transparent pricing. Pallet loads, partial freight, and auto transport on one trusted network.",
  keywords: ["Midas Way", "Freight Shipping", "LTL Freight", "Pallet Shipping", "Logistics"],
  openGraph: {
    title: "Freight Shipping | Midas Way",
    description:
      "Reliable freight shipping options paired with our vehicle transport expertise—request a custom quote.",
    url: "https://midaswaylogistics.com/freight-shipping",
    siteName: "Midas Way",
    type: "website",
  },
  alternates: { canonical: "https://midaswaylogistics.com/freight-shipping" },
};

export default function FreightShippingPage() {
  return <ServiceQuoteLanding config={config} />;
}
