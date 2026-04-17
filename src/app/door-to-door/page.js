import React from "react";
import ServiceQuoteLanding from "@/components/ServiceQuoteLanding";
import { getServiceQuoteConfig } from "@/data/serviceQuoteConfigs";

const slug = "door-to-door";
const config = getServiceQuoteConfig(slug);

export const metadata = {
  title: "Door-to-Door Delivery | Midas Way",
  description:
    "True door-to-door vehicle delivery: pickup and drop-off at your locations where carriers can safely access. Transparent quotes, insured moves.",
  keywords: [
    "Midas Way",
    "Door to Door Car Shipping",
    "Home Delivery Vehicle Transport",
    "Residential Auto Transport",
  ],
  openGraph: {
    title: "Door-to-Door Delivery | Midas Way",
    description:
      "Convenient door-to-door service with clear pricing—no surprise terminal fees unless you choose them.",
    url: "https://midaswaylogistics.com/door-to-door",
    siteName: "Midas Way",
    type: "website",
  },
  alternates: { canonical: "https://midaswaylogistics.com/door-to-door" },
};

export default function DoorToDoorPage() {
  return <ServiceQuoteLanding config={config} />;
}
