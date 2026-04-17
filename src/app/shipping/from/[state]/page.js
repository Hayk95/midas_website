import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ShippingStateArticle from '@/components/ShippingStateArticle';
import { findStateBySlug, SHIPPING_REGIONS } from '@/data/usStates';

const SITE = 'https://midaswaylogistics.com';

export function generateStaticParams() {
  return SHIPPING_REGIONS.map((s) => ({ state: s.abbr.toLowerCase() }));
}

export async function generateMetadata({ params }) {
  const { state: raw } = await params;
  const st = findStateBySlug(raw);
  if (!st) return { title: 'Not found | Midas Way' };
  const slug = st.abbr.toLowerCase();
  const title = `Vehicle Shipping From ${st.name} | Midas Way`;
  const description = `Auto transport, motorcycles, RVs & freight shipping from ${st.name}. Licensed carriers, insured loads, free quotes — Midas Way.`;
  const url = `${SITE}/shipping/from/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Midas Way',
      type: 'website',
    },
    robots: { index: true, follow: true },
  };
}

export default async function ShippingFromStatePage({ params }) {
  const { state: raw } = await params;
  const st = findStateBySlug(raw);
  if (!st) notFound();

  return (
    <div className="rsc rsc--ship-seo">
      <Header />
      <main className="ship-seo__page">
        <div className="ship-seo__wrap">
          <ShippingStateArticle direction="from" state={st} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
