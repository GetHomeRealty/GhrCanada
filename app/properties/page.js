import Link from 'next/link';
import FindProperty, { CardGrid, ListHead } from '@/components/FindProperty';
import Pager, { pageOf } from '@/components/Pager';
import { ListingCard } from '@/components/Cards';
import CreaNotice from '@/components/CreaNotice';
import ListingsComingSoon from '@/components/ListingsComingSoon';
import { searchListings, DATA_SOURCE, LISTINGS_LIVE } from '@/lib/listings';
import { keywordsFor, applySeo } from '@/lib/seo';

export async function generateMetadata({ searchParams }) {
  const q = await searchParams;
  const where = q.place ? q.place.split(',')[0] : 'Mississauga';
  const what = q.transaction === 'Lease' ? 'for Rent' : 'for Sale';
  const type = q.property_type ? `${q.property_type} Properties` : 'Properties';
  // The SEO page's text applies to the plain /properties page; searches keep their own titles.
  return applySeo('/properties', {
    title: { absolute: `Explore ${type} ${what} in ${where} | Get Home Realty` },
    description: `Discover a wide range of properties ${what.toLowerCase()} in ${where} with Get Home Realty. From houses to condos, find your perfect home with our expert guidance.`,
    keywords: keywordsFor('properties', [`homes ${what.toLowerCase()} ${where}`, `${type.toLowerCase()} ${what.toLowerCase()} ${where}`, `${where} real estate`].join(',')),
    alternates: { canonical: '/properties' },
  }, { robotsOnly: Object.keys(q).length > 0 });
}

const PER = 24;

// Banner photo per property type (others use the default street photo).
const bannerFor = {
  Condo: ['/images/landing-exclusive.webp', '50% 40%'],
  Commercial: ['/images/banner-commercial.webp', '50% 55%'],
};

// Filters the visitor has set, shown as removable chips (like the current site).
function Chips({ q }) {
  const keys = ['place', 'property_type', 'transaction', 'beds', 'min_price', 'max_price'];
  const set = keys.filter((k) => q[k]);
  if (!set.length) return null;
  const without = (k) => {
    const p = new URLSearchParams(Object.fromEntries(set.filter((x) => x !== k).map((x) => [x, q[x]])));
    return `/properties${p.size ? `?${p}` : ''}`;
  };
  const label = { beds: (v) => `${v}+ beds`, min_price: (v) => `From $${v}`, max_price: (v) => `Up to $${v}`, transaction: (v) => (v === 'Lease' ? 'For rent' : 'For sale') };
  return (
    <ul className="flex flex-wrap gap-2 pt-6">
      {set.map((k) => (
        <li key={k} className="flex items-center gap-2 rounded-full border border-[#111]/15 bg-white py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-[#111]">
          {(label[k] || String)(q[k])}
          <Link href={without(k)} aria-label={`Remove ${k}`} className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f4f2ee] text-[15px] leading-none text-brand transition hover:bg-brand hover:text-white">×</Link>
        </li>
      ))}
    </ul>
  );
}

export default async function Properties({ searchParams }) {
  const q = await searchParams;
  const results = await searchListings(q);
  const { page, pages, start } = pageOf(q, results.length, PER);
  const type = q.property_type || 'Property';
  const where = q.place ? ` in ${q.place.split(',')[0]}` : '';
  const kicker = q.transaction === 'Lease' ? 'For rent' : 'Buy';
  return (
    <>
      <FindProperty value={q.place || ''} q={q} placeholder="Address, MLS® number or city" kicker={kicker} title={`${type} listings${where}`} image={bannerFor[q.property_type]?.[0]} position={bannerFor[q.property_type]?.[1]} />
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 md:px-10">
        <Chips q={q} />
        <ListHead note={LISTINGS_LIVE ? `${results.length} ${results.length === 1 ? 'property' : 'properties'}` : null}>{q.property_type ? `${q.property_type} properties` : 'All properties'}</ListHead>
        {!LISTINGS_LIVE ? <ListingsComingSoon /> : DATA_SOURCE === 'sample' && (
          <p className="mb-6 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            Sample listings for testing. Live MLS® listings appear here once the PropTx data feed is connected.
          </p>
        )}
        {!LISTINGS_LIVE ? null : results.length ? (
          <CardGrid>{results.slice(start, start + PER).map((l) => <ListingCard key={l.slug} l={l} />)}</CardGrid>
        ) : (
          <p className="rounded-2xl bg-[#f4f2ee] p-8 text-center">No properties match your search. Try a wider area or fewer filters.</p>
        )}
        <Pager page={page} pages={pages} base="/properties" params={q} />
        <CreaNotice listings={results} />
      </div>
    </>
  );
}
