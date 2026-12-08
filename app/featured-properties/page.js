import { CardGrid } from '@/components/FindProperty';
import { ListingCard } from '@/components/Cards';
import CreaNotice from '@/components/CreaNotice';
import ListingsComingSoon from '@/components/ListingsComingSoon';
import { getFeaturedListings } from '@/lib/listings';

export const metadata = {
  title: { absolute: 'Featured Listings | Exclusive Property Listings | Get Home Realty' },
  description: 'Contact Get Home Realty for buying or selling properties in Mississauga. Get Home Realty can get you the best available information as per your requirements.',
  alternates: { canonical: '/featured-properties' },
};

// The brokerage's own listings (same list as "Featured Listings" on the homepage).
export default async function FeaturedProperties() {
  const list = await getFeaturedListings(48);
  return (
    <div className="px-3 pb-[50px] pt-[25px]">
      <h1 className="mb-[50px] text-[24px] font-medium leading-[35px] text-black md:text-[29px]">Featured Listings</h1>
      {list.length ? <CardGrid>{list.map((l) => <ListingCard key={l.slug} l={l} />)}</CardGrid> : <ListingsComingSoon />}
      <CreaNotice />
    </div>
  );
}
