import FindProperty, { CardGrid, ListHead } from '@/components/FindProperty';
import { ListingCard } from '@/components/Cards';
import CreaNotice from '@/components/CreaNotice';
import ListingsComingSoon from '@/components/ListingsComingSoon';
import { searchListings, DATA_SOURCE, LISTINGS_LIVE } from '@/lib/listings';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('openhouse', {
  title: { absolute: 'Open House Properties in Mississauga | Get Home Realty' },
  description: 'Explore a curated selection of open house properties in Mississauga with Get Home Realty. Discover your dream home with our expert guidance and personalized service.',
  alternates: { canonical: '/open-house-properties' },
});

export default async function OpenHouses({ searchParams }) {
  const q = await searchParams;
  // Once the PropTx feed is live, listings with an upcoming open house carry
  // an `openHouse` date; until then this shows the sample listings.
  const all = await searchListings(q);
  const list = DATA_SOURCE === 'sample' ? all : all.filter((l) => l.openHouse);
  return (
    <>
      <FindProperty action="/open-house-properties" value={q.place || ''} q={q} placeholder="Address or city" kicker="Buy" title="Open houses" />
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 md:px-10">
        <ListHead>Upcoming open houses</ListHead>
        {!LISTINGS_LIVE ? <ListingsComingSoon /> : list.length ? <CardGrid>{list.map((l) => <ListingCard key={l.slug} l={l} />)}</CardGrid> : <p className="rounded-2xl bg-[#f4f2ee] p-8 text-center">No open houses match your search right now.</p>}
        <CreaNotice listings={all} />
      </div>
    </>
  );
}
