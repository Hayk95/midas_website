import Link from 'next/link';

const SITE = 'https://midaswaylogistics.com';

/**
 * @param {{ state: { name: string; abbr: string }; pageSlug: string }} props
 */
export default function CarShippingStateSeo({ state, pageSlug }) {
  const { name, abbr } = state;
  const abbrLower = abbr.toLowerCase();
  const canonical = `${SITE}/${pageSlug}`;
  const titleText = `${name} Car Shipping`;

  const webPageJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${titleText} | Midas Way`,
    url: canonical,
    description: `Nationwide auto transport to and from ${name}. Open & enclosed carriers, FMCSA-licensed, insured — instant quotes from Midas Way.`,
    isPartOf: { '@type': 'WebSite', name: 'Midas Way', url: SITE },
    inLanguage: 'en-US',
  };

  const breadcrumbJson = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Car shipping', item: `${SITE}/car-shipping` },
      { '@type': 'ListItem', position: 3, name: titleText, item: canonical },
    ],
  };

  const faqJson = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How long does car shipping take to or from ${name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Transit time depends on distance and carrier availability. Regional moves often take 1–4 days; cross-country routes typically range from 5–10 days. Request a quote for a window tailored to your route.`,
        },
      },
      {
        '@type': 'Question',
        name: `What affects car shipping costs in ${name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Price is driven by distance, vehicle size and operability, open vs enclosed transport, seasonality, and pickup/delivery accessibility. Door-to-door service and expedited options can adjust the total.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Is door-to-door car shipping available?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Midas Way coordinates door-to-door transport with FMCSA-licensed carriers, subject to local truck access and safety regulations.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }}
      />

      <article className="ccs">
        <header className="ccs__hero">
          <div className="ccs__hero-bg" aria-hidden="true">
            <span className="ccs__orb ccs__orb--1" />
            <span className="ccs__orb ccs__orb--2" />
            <span className="ccs__grid" />
          </div>
          <div className="ccs__hero-inner">
            <nav className="ccs__crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="ccs__crumb-sep" aria-hidden="true">
                /
              </span>
              <Link href="/car-shipping">Car shipping</Link>
              <span className="ccs__crumb-sep" aria-hidden="true">
                /
              </span>
              <span className="ccs__crumb-current">{name}</span>
            </nav>
            <p className="ccs__kicker">Nationwide auto transport · {abbr}</p>
            <h1 className="ccs__h1">{titleText}</h1>
            <p className="ccs__lead">
              Reliable open and enclosed vehicle transport to and from {name}. Compare options, book FMCSA-licensed
              carriers, and track your shipment — all with transparent pricing from Midas Way.
            </p>
            <div className="ccs__cta-row">
              <Link href="/quote" className="ccs__btn ccs__btn--primary">
                Get a free quote
              </Link>
              <Link href="/car-shipping" className="ccs__btn ccs__btn--ghost">
                Car shipping services
              </Link>
            </div>
          </div>
        </header>

        <div className="ccs__body">
          <section className="ccs__section" aria-labelledby="ccs-services">
            <h2 id="ccs-services" className="ccs__h2">
              Transport options for {name}
            </h2>
            <p className="ccs__prose">
              Whether you are relocating, buying a vehicle out of state, or moving inventory, we connect you with vetted
              carriers serving {name} and the rest of the United States. Choose the protection level that fits your
              vehicle and timeline.
            </p>
            <ul className="ccs__cards">
              <li className="ccs__card">
                <span className="ccs__card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M4 16l4-8 4 8 4-8 4 8" />
                    <path d="M4 16h16" />
                  </svg>
                </span>
                <h3 className="ccs__card-title">Open transport</h3>
                <p className="ccs__card-text">
                  Cost-effective multi-car carriers — ideal for daily drivers and most sedans and SUVs.
                </p>
              </li>
              <li className="ccs__card">
                <span className="ccs__card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="3" y="7" width="18" height="12" rx="2" />
                    <path d="M7 7V5a2 2 0 012-2h6a2 2 0 012 2v2" />
                  </svg>
                </span>
                <h3 className="ccs__card-title">Enclosed transport</h3>
                <p className="ccs__card-text">
                  Added protection for classics, luxury vehicles, and low-clearance cars — shielded from weather and road
                  debris.
                </p>
              </li>
              <li className="ccs__card">
                <span className="ccs__card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <h3 className="ccs__card-title">Door-to-door</h3>
                <p className="ccs__card-text">
                  Pickup and delivery as close to your addresses as legally and safely possible for large trucks.
                </p>
              </li>
            </ul>
          </section>

          <section className="ccs__section" aria-labelledby="ccs-why">
            <h2 id="ccs-why" className="ccs__h2">
              Why book through Midas Way?
            </h2>
            <ul className="ccs__checks">
              <li>FMCSA-licensed motor carriers and verified insurance</li>
              <li>Clear quotes with no obligation — know your options upfront</li>
              <li>Support for sedans, trucks, SUVs, motorcycles, and more</li>
              <li>Dedicated coordination from pickup through delivery</li>
            </ul>
          </section>

          <section className="ccs__section" aria-labelledby="ccs-cost">
            <h2 id="ccs-cost" className="ccs__h2">
              What affects shipping cost?
            </h2>
            <p className="ccs__prose">
              Rates reflect distance, vehicle dimensions, operability, season, fuel conditions, and whether you choose
              open or enclosed equipment. Rural or hard-to-reach locations in {name} may require meet points for safe
              loading.
            </p>
          </section>

          <section className="ccs__section ccs__section--links" aria-labelledby="ccs-related">
            <h2 id="ccs-related" className="ccs__h2">
              Related routes in {name}
            </h2>
            <p className="ccs__prose">
              Explore dedicated logistics pages for moves starting or ending in this state:
            </p>
            <div className="ccs__link-row">
              <Link href={`/shipping/from/${abbrLower}`} className="ccs__pill">
                Shipping from {name} →
              </Link>
              <Link href={`/shipping/to/${abbrLower}`} className="ccs__pill">
                Shipping to {name} →
              </Link>
            </div>
          </section>

          <section className="ccs__section ccs__faq" aria-labelledby="ccs-faq">
            <h2 id="ccs-faq" className="ccs__h2">
              Frequently asked questions
            </h2>
            <div className="ccs__faq-list">
              <details className="ccs__faq-item">
                <summary>How long does car shipping take to or from {name}?</summary>
                <p>
                  Timing depends on mileage, route demand, and weather. Short regional hauls are often completed in a
                  few days; longer corridors may take a week or more. Your quote summary includes a realistic window.
                </p>
              </details>
              <details className="ccs__faq-item">
                <summary>What affects car shipping costs in {name}?</summary>
                <p>
                  Distance, vehicle type, transport mode (open vs enclosed), season, and accessibility of pickup and
                  drop-off locations all influence price.
                </p>
              </details>
              <details className="ccs__faq-item">
                <summary>Is door-to-door car shipping available?</summary>
                <p>
                  Yes — we arrange door-to-door service whenever truck access and safety allow. If a street cannot
                  accommodate a carrier, we coordinate a nearby meeting point.
                </p>
              </details>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
