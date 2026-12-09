import FindProperty from '@/components/FindProperty';
import { ListingCard } from '@/components/Cards';
import CreaNotice from '@/components/CreaNotice';
import ListingsComingSoon from '@/components/ListingsComingSoon';
import { searchListings, LISTINGS_LIVE } from '@/lib/listings';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('map', {
  title: { absolute: 'Properties in Map view | Interactive Map Search Feature | Get Home Realty' },
  description: 'Explore properties with the interactive Get Home Realty Map Search feature. Find your dream home in the perfect location. Browse real estate listings on the map.',
  alternates: { canonical: '/map-search' },
});

export default async function MapSearch({ searchParams }) {
  const q = await searchParams;
  const place = q.place || 'Mississauga, ON';
  const list = await searchListings(q);
  return (
    <>
      <FindProperty action="/map-search" value={q.place || ''} q={q} placeholder="Address or city" kicker="Map search" title="Search on the map" />
      <div className="grid lg:grid-cols-[1fr_minmax(0,560px)]">
        <iframe
          title={`Map of ${place}`}
          className="h-[420px] w-full border-0 lg:sticky lg:top-[137px] lg:h-[calc(100vh-137px)]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`}
        />
        <div className="p-5">
          {LISTINGS_LIVE ? (
            <>
              <h2 className="mb-4 mt-2 font-modern text-2xl font-light tracking-tight">{list.length} {list.length === 1 ? 'property' : 'properties'}{q.place ? ` in ${q.place.split(',')[0]}` : ''}</h2>
              <div className="grid gap-[30px] sm:grid-cols-2">{list.map((l) => <ListingCard key={l.slug} l={l} />)}</div>
            </>
          ) : <ListingsComingSoon className="mt-2" />}
          <CreaNotice />
        </div>
      </div>
    </>
  );
}
