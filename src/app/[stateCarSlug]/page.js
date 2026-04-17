import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CarShippingStateSeo from '@/components/CarShippingStateSeo';
import {
  findStateByCarShippingPageSlug,
  SHIPPING_REGIONS,
  stateNameToCarShippingPageSlug,
} from '@/data/usStates';

const SITE = 'https://midaswaylogistics.com';

export function generateStaticParams() {
  return SHIPPING_REGIONS.map((s) => ({
    stateCarSlug: stateNameToCarShippingPageSlug(s.name),
  }));
}

export async function generateMetadata({ params }) {
  const { stateCarSlug: raw } = await params;
  const st = findStateByCarShippingPageSlug(raw);
  if (!st) return { title: 'Not found | Midas Way' };

  const pageSlug = stateNameToCarShippingPageSlug(st.name);
  const path = `/${pageSlug}`;
  const url = `${SITE}${path}`;
  const title = `${st.name} Car Shipping | Midas Way`;
  const description = `Ship a car to or from ${st.name} with licensed, insured carriers. Open & enclosed auto transport, door-to-door options, and instant quotes — Midas Way.`;

  return {
    title,
    description,
    keywords: [
      `${st.name} car shipping`,
      `${st.name} auto transport`,
      'vehicle shipping',
      'enclosed car transport',
      'open carrier',
      'Midas Way',
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Midas Way',
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function CarShippingStatePage({ params }) {
  const { stateCarSlug: raw } = await params;
  const st = findStateByCarShippingPageSlug(raw);
  if (!st) notFound();

  const pageSlug = stateNameToCarShippingPageSlug(st.name);

  return (
    <div className="rsc rsc--ccs-seo">
      <Header />
      <main className="ccs__page">
        <CarShippingStateSeo state={st} pageSlug={pageSlug} />
      </main>
      <Footer />
    </div>
  );
}
