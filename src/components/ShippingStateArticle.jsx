import Link from 'next/link';

const SITE = 'https://midaswaylogistics.com';

/**
 * @param {'from' | 'to'} direction
 * @param {{ name: string, abbr: string }} state
 */
export default function ShippingStateArticle({ direction, state }) {
  const { name, abbr } = state;
  const slug = abbr.toLowerCase();
  const fromHref = `/shipping/from/${slug}`;
  const toHref = `/shipping/to/${slug}`;
  const canonical =
    direction === 'from'
      ? `${SITE}/shipping/from/${slug}`
      : `${SITE}/shipping/to/${slug}`;

  const titleFrom = `Vehicle & freight shipping from ${name}`;
  const titleTo = `Shipping vehicles & freight to ${name}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: direction === 'from' ? titleFrom : titleTo,
    url: canonical,
    isPartOf: { '@type': 'WebSite', name: 'Midas Way', url: SITE },
    description:
      direction === 'from'
        ? `Licensed auto transport and logistics from ${name}. Request a free quote for door-to-door shipping anywhere in the USA.`
        : `Reliable delivery of vehicles and freight to ${name}. FMCSA-licensed carriers and insured shipments — get a free quote.`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="ship-seo">
        <header className="ship-seo__head">
          <p className="ship-seo__eyebrow">
            {direction === 'from' ? 'Origin' : 'Destination'} · {abbr}
          </p>
          <h1 className="ship-seo__title">
            {direction === 'from' ? titleFrom : titleTo}
          </h1>
          <p className="ship-seo__lead">
            {direction === 'from' ? (
              <>
                Midas Way coordinates licensed, insured carriers for moves that start in{' '}
                <strong>{name}</strong> — cars, motorcycles, RVs, freight, and more. Get a
                transparent quote and real support from pickup to delivery.
              </>
            ) : (
              <>
                We arrange transport <strong>into {name}</strong> from anywhere in the lower 48,
                Alaska, and Hawaii. Door-to-door options, vetted carriers, and coverage you can
                trust — request pricing in minutes.
              </>
            )}
          </p>
        </header>

        <div className="ship-seo__body">
          <section className="ship-seo__section" aria-labelledby="ship-seo-why">
            <h2 id="ship-seo-why">Why shippers choose Midas Way</h2>
            <ul className="ship-seo__list">
              <li>FMCSA-licensed motor carriers and cargo insurance</li>
              <li>Open, enclosed, and specialized equipment when you need it</li>
              <li>Fast responses — most quote requests answered quickly</li>
              <li>Nationwide coverage — all 50 states + D.C.</li>
            </ul>
          </section>

          <section className="ship-seo__section" aria-labelledby="ship-seo-next">
            <h2 id="ship-seo-next">Next steps</h2>
            <p>
              Tell us what you&apos;re moving and your timeline. We&apos;ll match you with a
              carrier and send a clear, itemized quote — no obligation.
            </p>
            <div className="ship-seo__cta-row">
              <Link href="/quote" className="ship-seo__btn ship-seo__btn--primary">
                Get a free quote
              </Link>
              <Link href="/services" className="ship-seo__btn ship-seo__btn--ghost">
                Browse services
              </Link>
            </div>
          </section>

          <nav className="ship-seo__cross" aria-label="Related state pages">
            <Link href={direction === 'from' ? toHref : fromHref} className="ship-seo__cross-link">
              {direction === 'from'
                ? `Shipping to ${name} →`
                : `Shipping from ${name} →`}
            </Link>
            <Link href="/" className="ship-seo__cross-link">
              Home →
            </Link>
          </nav>
        </div>
      </article>
    </>
  );
}
