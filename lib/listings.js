// Listing data layer.
//
// Today this returns SAMPLE data so the site can be built and tested before
// the PropTx agreement for gethomerealty.ca is approved. When it is, replace
// the body of `allListings()` with a query against the PostgreSQL table that
// the PropTx RESO sync fills. Every page uses only the functions exported
// here, so nothing else has to change.

import { slugify } from './format';

export const DATA_SOURCE = 'sample';

// Sample listings are made up, so the public site must never show them.
// They stay hidden (and pages show "MLS® search coming soon") unless
// SHOW_SAMPLE_LISTINGS=1 is set, e.g. in .env.local while testing layouts.
// Once DATA_SOURCE is the real feed, listings always show.
export const LISTINGS_LIVE = DATA_SOURCE !== 'sample' || process.env.SHOW_SAMPLE_LISTINGS === '1';

const rows = [
  // street, city, district, type, style, transaction, price, beds, baths, sqft
  ['12 Sample Maple Crescent', 'Mississauga', 'W', 'Residential', 'Detached', 'Sale', 1249000, '4', 4, '2000-2500'],
  ['88 Example Oak Drive', 'Brampton', 'W', 'Residential', 'Semi-Detached', 'Sale', 939000, '3+1', 4, '1500-2000'],
  ['1503-25 Demo Square', 'Toronto', 'C', 'Condo', 'Condo Apartment', 'Sale', 649900, '2', 2, '700-799'],
  ['7 Placeholder Court', 'Oakville', 'W', 'Residential', 'Detached', 'Sale', 1789000, '4+1', 5, '3000-3500'],
  ['45 Trial Avenue', 'Oshawa', 'E', 'Residential', 'Detached', 'Sale', 849000, '3+1', 3, '1500-2000'],
  ['210-9 Test Boulevard', 'Vaughan', 'N', 'Condo', 'Condo Townhouse', 'Sale', 729000, '3', 3, '1200-1399'],
  ['31 Model Street', 'Whitby', 'E', 'Residential', 'Detached', 'Lease', 3900, '4', 3, '2000-2500'],
  ['Main-16 Specimen Way', 'Brampton', 'W', 'Residential', 'Detached', 'Lease', 3100, '4', 3, '2000-2500'],
  ['Bsmt-62 Draft Road', 'Mississauga', 'W', 'Residential', 'Detached', 'Lease', 1950, '2', 1, '700-1100'],
  ['903-150 Mock Lane', 'Markham', 'N', 'Condo', 'Condo Apartment', 'Lease', 2650, '2', 2, '800-899'],
  ['5 Prototype Plaza', 'Milton', 'W', 'Commercial', 'Retail', 'Sale', 1450000, '—', 2, '2500-3000'],
  ['19 Example Ridge', 'Kitchener', 'X', 'Residential', 'Detached', 'Sale', 899000, '4', 3, '1500-2000'],
];

let cache;
async function allListings() {
  if (!LISTINGS_LIVE) return [];
  if (cache) return cache;
  cache = rows.map((r, i) => {
    const [street, city, district, type, style, transaction, price, beds, baths, sqft] = r;
    const mls = `${district}9${String(900000 + i * 137).slice(-6)}`;
    return {
      mls,
      slug: slugify(`${street} ${city} on ${mls}`),
      address: `${street}, ${city}, ON`,
      street,
      city,
      type,
      style,
      transaction,
      price,
      beds,
      baths,
      sqft,
      photos: [],
      listedBy: 'Get Home Realty Inc., Brokerage',
      updatedAt: '2026-12-07',
      description:
        `Sample listing used while the website is being built. ` +
        `${style} ${type.toLowerCase()} property in ${city} with ${beds} bedrooms and ${baths} bathrooms. ` +
        `Live MLS® listings replace this text once the PropTx data feed is connected.`,
    };
  });
  return cache;
}

export async function getFeaturedListings(limit = 8) {
  return (await allListings()).slice(0, limit);
}

export async function getListing(slug) {
  return (await allListings()).find((l) => l.slug === slug) || null;
}

export async function searchListings(q = {}) {
  const list = await allListings();
  const place = (q.place || '').split(',')[0].trim().toLowerCase();
  const min = Number(q.min_price) || 0;
  const max = Number(q.max_price) || Infinity;
  const beds = Number(q.beds) || 0;
  return list.filter(
    (l) =>
      (!q.property_type || l.type.toLowerCase() === String(q.property_type).toLowerCase()) &&
      (!q.transaction || l.transaction.toLowerCase() === String(q.transaction).toLowerCase()) &&
      (!place || l.city.toLowerCase().includes(place) || l.address.toLowerCase().includes(place)) &&
      l.price >= min &&
      l.price <= max &&
      (!beds || parseInt(l.beds, 10) >= beds),
  );
}

export async function allListingSlugs() {
  return (await allListings()).map((l) => l.slug);
}
