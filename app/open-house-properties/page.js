import FindProperty, { CardGrid } from '@/components/FindProperty';
import { ListingCard } from '@/components/Cards';
import CreaNotice from '@/components/CreaNotice';
import ListingsComingSoon from '@/components/ListingsComingSoon';
import { searchListings, DATA_SOURCE, LISTINGS_LIVE } from '@/lib/listings';

export const metadata = {
  title: { absolute: 'Open House Properties in Mississauga | Get Home Realty' },
  description: 'Explore a curated selection of open house properties in Mississauga with Get Home Realty. Discover your dream home with our expert guidance and personalized service.',
  alternates: { canonical: '/open-house-properties' },
};

export default async function OpenHouses({ searchParams }) {
  const q = await searchParams;
  // Once the PropTx feed is live, listings with an upcoming open house carry
  // an `openHouse` date; until then this shows the sample listings.
  const all = await searchListings(q);
  const list = DATA_SOURCE === 'sample' ? all : all.filter((l) => l.openHouse);
  return (
    <>
      <FindProperty action="/open-house-properties" value={q.place || ''} q={q} />
      <div className="px-3 pb-[50px]">
        <h2 className="mb-[25px] mt-[25px] text-[24px] font-medium leading-[34px] text-black md:text-[28px]">Open House Listings</h2>
        {!LISTINGS_LIVE ? <ListingsComingSoon /> : list.length ? <CardGrid>{list.map((l) => <ListingCard key={l.slug} l={l} />)}</CardGrid> : <p className="bg-soft p-8 text-center">No open houses match your search right now.</p>}
        <CreaNotice />
      </div>
    </>
  );
}
