import FindProperty, { CardGrid, ListHead } from '@/components/FindProperty';
import { ListingCard } from '@/components/Cards';
import CreaNotice from '@/components/CreaNotice';
import ListingsComingSoon from '@/components/ListingsComingSoon';
import { getFeaturedListings } from '@/lib/listings';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('properties', {
  title: { absolute: 'Featured Listings | Exclusive Property Listings | Get Home Realty' },
  description: 'Contact Get Home Realty for buying or selling properties in Mississauga. Get Home Realty can get you the best available information as per your requirements.',
  alternates: { canonical: '/featured-properties' },
});

// The brokerage's own listings (same list as "Featured Listings" on the homepage).
export default async function FeaturedProperties() {
  const list = await getFeaturedListings(48);
  return (
    <>
    <FindProperty kicker="Our listings" title="Featured listings" placeholder="Address, MLS® number or city" />
    <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 md:px-10">
      <ListHead>Listed by Get Home Realty</ListHead>
      {list.length ? <CardGrid>{list.map((l) => <ListingCard key={l.slug} l={l} />)}</CardGrid> : <ListingsComingSoon />}
      <CreaNotice listings={list} />
    </div>
    </>
  );
}
