/** All 50 U.S. states — alphabetical by name (SEO + consistency). */
export const US_STATES = [
  { name: 'Alabama', abbr: 'AL' },
  { name: 'Alaska', abbr: 'AK' },
  { name: 'Arizona', abbr: 'AZ' },
  { name: 'Arkansas', abbr: 'AR' },
  { name: 'California', abbr: 'CA' },
  { name: 'Colorado', abbr: 'CO' },
  { name: 'Connecticut', abbr: 'CT' },
  { name: 'Delaware', abbr: 'DE' },
  { name: 'Florida', abbr: 'FL' },
  { name: 'Georgia', abbr: 'GA' },
  { name: 'Hawaii', abbr: 'HI' },
  { name: 'Idaho', abbr: 'ID' },
  { name: 'Illinois', abbr: 'IL' },
  { name: 'Indiana', abbr: 'IN' },
  { name: 'Iowa', abbr: 'IA' },
  { name: 'Kansas', abbr: 'KS' },
  { name: 'Kentucky', abbr: 'KY' },
  { name: 'Louisiana', abbr: 'LA' },
  { name: 'Maine', abbr: 'ME' },
  { name: 'Maryland', abbr: 'MD' },
  { name: 'Massachusetts', abbr: 'MA' },
  { name: 'Michigan', abbr: 'MI' },
  { name: 'Minnesota', abbr: 'MN' },
  { name: 'Mississippi', abbr: 'MS' },
  { name: 'Missouri', abbr: 'MO' },
  { name: 'Montana', abbr: 'MT' },
  { name: 'Nebraska', abbr: 'NE' },
  { name: 'Nevada', abbr: 'NV' },
  { name: 'New Hampshire', abbr: 'NH' },
  { name: 'New Jersey', abbr: 'NJ' },
  { name: 'New Mexico', abbr: 'NM' },
  { name: 'New York', abbr: 'NY' },
  { name: 'North Carolina', abbr: 'NC' },
  { name: 'North Dakota', abbr: 'ND' },
  { name: 'Ohio', abbr: 'OH' },
  { name: 'Oklahoma', abbr: 'OK' },
  { name: 'Oregon', abbr: 'OR' },
  { name: 'Pennsylvania', abbr: 'PA' },
  { name: 'Rhode Island', abbr: 'RI' },
  { name: 'South Carolina', abbr: 'SC' },
  { name: 'South Dakota', abbr: 'SD' },
  { name: 'Tennessee', abbr: 'TN' },
  { name: 'Texas', abbr: 'TX' },
  { name: 'Utah', abbr: 'UT' },
  { name: 'Vermont', abbr: 'VT' },
  { name: 'Virginia', abbr: 'VA' },
  { name: 'Washington', abbr: 'WA' },
  { name: 'West Virginia', abbr: 'WV' },
  { name: 'Wisconsin', abbr: 'WI' },
  { name: 'Wyoming', abbr: 'WY' },
];

/** 50 states + D.C. — used for shipping SEO pages and map links */
export const SHIPPING_REGIONS = [
  ...US_STATES,
  { name: 'District of Columbia', abbr: 'DC' },
];

const NAME_LOOKUP = new Map(US_STATES.map((s) => [s.name, s.abbr]));

/** Map topojson `properties.name` → postal code; includes D.C. */
export function getAbbrForStateName(name) {
  if (!name || typeof name !== 'string') return null;
  if (name === 'District of Columbia') return 'DC';
  return NAME_LOOKUP.get(name) ?? null;
}

/**
 * @param {string} abbr — Two-letter code (e.g. TX, DC)
 * @returns {{ name: string, label: string } | null} `label` is suitable for Google Places "(regions)" (e.g. "Texas, USA")
 */
export function getRegionLabelForAbbr(abbr) {
  const u = String(abbr || '')
    .trim()
    .toUpperCase();
  if (!u || u.length > 2) return null;
  if (u === 'DC') {
    return { name: 'District of Columbia', label: 'District of Columbia, USA' };
  }
  const s = US_STATES.find((x) => x.abbr === u);
  if (!s) return null;
  return { name: s.name, label: `${s.name}, USA` };
}

/**
 * Slug for third-party car-shipping landing pages, e.g.
 * `http://localhost:3001/north-dakota-car-shipping/`
 * @param {string} stateName — Full state name from {@link SHIPPING_REGIONS}
 */
export function stateNameToCarShippingPageSlug(stateName) {
  if (stateName === 'District of Columbia') return 'washington-dc-car-shipping';
  return `${String(stateName).toLowerCase().replace(/\s+/g, '-')}-car-shipping`;
}

/** Maps URL segment `alabama-car-shipping` → region from {@link SHIPPING_REGIONS} */
const CAR_SHIPPING_SLUG_TO_REGION = new Map(
  SHIPPING_REGIONS.map((s) => [stateNameToCarShippingPageSlug(s.name), s]),
);

/**
 * @param {string} segment — e.g. `alabama-car-shipping` (no leading slash)
 * @returns {typeof SHIPPING_REGIONS[number] | null}
 */
export function findStateByCarShippingPageSlug(segment) {
  if (!segment || typeof segment !== 'string') return null;
  const key = segment.trim().toLowerCase();
  return CAR_SHIPPING_SLUG_TO_REGION.get(key) ?? null;
}

/** URL slug is lowercase abbr: `tx`, `dc` */
export function findStateBySlug(slug) {
  const u = String(slug || '')
    .trim()
    .toUpperCase();
  if (!u || u.length !== 2) return null;
  return SHIPPING_REGIONS.find((s) => s.abbr === u) ?? null;
}
