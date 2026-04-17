import Link from 'next/link';
import { SHIPPING_REGIONS, stateNameToCarShippingPageSlug } from '@/data/usStates';

/**
 * @param {{ carShippingPartnerBase?: string }} props — If set (e.g. `http://localhost:3001`), state links open that partner’s `{state}-car-shipping/` pages. Otherwise links stay on-site to `/shipping/from/…`.
 */
export default function StatesWeOperateSection({ carShippingPartnerBase }) {
  const items = SHIPPING_REGIONS.map((s) => ({
    abbr: s.abbr,
    name: s.name,
    label: s.abbr === 'DC' ? 'Washington DC' : s.name,
  })).sort((a, b) => a.label.localeCompare(b.label));

  const partnerOrigin = carShippingPartnerBase?.replace(/\/$/, '') ?? '';

  return (
    <section
      className="sec sp-states-operate"
      aria-labelledby="sp-states-operate-heading"
    >
      <div className="sec__inner sp-states-operate__inner">
        <h2 id="sp-states-operate-heading" className="sp-states-operate__heading">
          The States In Which We Operate
        </h2>
        <p className="sp-states-operate__intro">
          Midas Way connects you with FMCSA-licensed carriers in every state below. Choose a state for local shipping
          information and a path to your quote.
        </p>
        <ul className="sp-states-operate__list">
          {items.map((s) => {
            const href = partnerOrigin
              ? `${partnerOrigin}/${stateNameToCarShippingPageSlug(s.name)}/`
              : `/shipping/from/${s.abbr.toLowerCase()}`;

            if (partnerOrigin) {
              return (
                <li key={s.abbr}>
                  <a href={href} className="sp-states-operate__name-link">
                    {s.label}
                  </a>
                </li>
              );
            }

            return (
              <li key={s.abbr}>
                <Link href={href} className="sp-states-operate__name-link">
                  {s.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
