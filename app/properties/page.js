import Link from 'next/link';
import FindProperty, { CardGrid } from '@/components/FindProperty';
import Pager, { pageOf } from '@/components/Pager';
import { ListingCard } from '@/components/Cards';
import CreaNotice from '@/components/CreaNotice';
import ListingsComingSoon from '@/components/ListingsComingSoon';
import { searchListings, DATA_SOURCE, LISTINGS_LIVE } from '@/lib/listings';

export async function generateMetadata({ searchParams }) {
  const q = await searchParams;
  const where = q.place ? q.place.split(',')[0] : 'Mississauga';
  const what = q.transaction === 'Lease' ? 'for Rent' : 'for Sale';
  const type = q.property_type ? `${q.property_type} Properties` : 'Properties';
  return {
    title: { absolute: `Explore ${type} ${what} in ${where} | Get Home Realty` },
    description: `Discover a wide range of properties ${what.toLowerCase()} in ${where} with Get Home Realty. From houses to condos, find your perfect home with our expert guidance.`,
    alternates: { canonical: '/properties' },
  };
}

const PER = 24;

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
    <ul className="flex flex-wrap gap-2 py-2.5">
      {set.map((k) => (
        <li key={k} className="flex items-center gap-2 border border-[#bec0c4] py-[5px] pl-[15px] pr-5 text-sm font-medium text-[#4e5054]">
          {(label[k] || String)(q[k])}
          <Link href={without(k)} aria-label={`Remove ${k}`} className="text-brand">x</Link>
        </li>
      ))}
    </ul>
  );
}

export default async function Properties({ searchParams }) {
  const q = await searchParams;
  const results = await searchListings(q);
  const { page, pages, start } = pageOf(q, results.length, PER);
  return (
    <>
      <FindProperty value={q.place || ''} q={q} placeholder="Type your Address | MLS® number | City" />
      <div className="px-3 pb-[50px]">
        <Chips q={q} />
        <h2 className="mb-[25px] mt-[25px] text-[24px] font-medium leading-[34px] text-black md:text-[28px]">Property Listings</h2>
        {!LISTINGS_LIVE ? <ListingsComingSoon /> : DATA_SOURCE === 'sample' && (
          <p className="mb-6 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            Sample listings for testing. Live MLS® listings appear here once the PropTx data feed is connected.
          </p>
        )}
        {!LISTINGS_LIVE ? null : results.length ? (
          <CardGrid>{results.slice(start, start + PER).map((l) => <ListingCard key={l.slug} l={l} />)}</CardGrid>
        ) : (
          <p className="bg-soft p-8 text-center">No properties match your search. Try a wider area or fewer filters.</p>
        )}
        <Pager page={page} pages={pages} base="/properties" params={q} />
        <CreaNotice />
      </div>
    </>
  );
}
