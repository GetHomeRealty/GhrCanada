import { redirect } from 'next/navigation';
import Link from 'next/link';
import SideForm from '@/components/SideForm';
import CreaNotice from '@/components/CreaNotice';
import { PhotoPlaceholder } from '@/components/Cards';
import { Bed, Bath, Area } from '@/components/Icons';
import { getListing, searchListings } from '@/lib/listings';
import { priceLabel } from '@/lib/format';

export async function generateMetadata({ params }) {
  const l = await getListing((await params).slug);
  if (!l) return { title: 'Listing not found' };
  return {
    title: `${l.address} | ${l.price}`,
    description: `Address:${l.street} | Beds:${l.beds} | Bath:${l.baths} | ${l.style} ${l.transaction === 'Lease' ? 'for rent' : 'for sale'} in ${l.city}. MLS® ${l.mls}.`,
    alternates: { canonical: `/property-details/${l.slug}` },
  };
}

const Box = ({ children }) => <div className="mt-[30px] bg-[#f8f8f8] p-[30px]">{children}</div>;

export default async function ListingPage({ params }) {
  const l = await getListing((await params).slug);
  // Old MLS® links from the previous site (indexed by Google) and sold or expired
  // listings: send visitors to the search page instead of "Page not found".
  if (!l) redirect('/properties');
  const similar = (await searchListings({ property_type: l.type, transaction: l.transaction })).filter((x) => x.slug !== l.slug).slice(0, 4);
  const facts = [
    ['MLS® #', l.mls], ['Listed On', l.updatedAt], ['Type', l.type], ['Lot Size', '—'],
    ['Home Style', l.style], ['Rooms', l.beds], ['Size', `${l.sqft} sqft`], ['Status', l.transaction === 'Lease' ? 'For Lease' : 'For Sale'],
    ['Days on Site', '—'], ['City', l.city],
  ];
  return (
    <div className="wrap grid gap-6 py-[50px] lg:grid-cols-[1fr_431px]">
      <div className="min-w-0 lg:max-w-[885px]">
        {/* Gallery: large photo with a row of thumbnails, like the current site. */}
        {l.photos[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={l.photos[0]} alt={l.address} width={885} height={553} className="aspect-[885/553] w-full object-cover" />
        ) : (
          <PhotoPlaceholder className="aspect-[885/553] w-full" label="Photos appear with the live MLS® feed" />
        )}
        <div className="mt-[30px] grid grid-cols-5 gap-2.5">
          {[0, 1, 2, 3, 4].map((i) => <PhotoPlaceholder key={i} className="aspect-[4/3] w-full" />)}
        </div>

        <div className="mt-[30px] flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-[#111]">{l.street}</h1>
            <p className="text-[15px] text-muted">{l.city}, ON</p>
            <p className="mt-1 flex gap-4 text-[15px]">
              <span className="flex items-center gap-1"><Bed className="h-4 w-4 text-brand" />{l.beds} Bed</span>
              <span className="flex items-center gap-1"><Bath className="h-4 w-4 text-brand" />{l.baths} Bath</span>
              <span className="flex items-center gap-1"><Area className="h-4 w-4 text-brand" />{l.sqft} Sqft</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-[#111]">{priceLabel(l)}</p>
            <span className="mt-1 inline-block rounded bg-[#17b765] px-2.5 text-sm font-medium text-white">{l.transaction === 'Lease' ? 'For Lease' : 'For Sale'}</span>
          </div>
        </div>

        <Box>
          <dl className="grid gap-x-8 gap-y-2 text-[15px] sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[130px_1fr]"><dt className="font-semibold text-[#111]">{k} :</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <h2 className="mt-[30px] text-[15px] font-bold text-[#111]">Description</h2>
          <p className="mt-1 text-[15px] leading-[22.5px]">{l.description}</p>
          <p className="mt-6 text-xs text-muted">Listing provided courtesy of {l.listedBy}. Information is deemed reliable but not guaranteed. Last updated {l.updatedAt}.</p>
        </Box>

        <Box>
          {/* IDX rule: public pages show only the current listing. Past and sold prices may be
              shown only to signed-in VOW users, so never add older records to this table here. */}
          <h2 className="text-xl font-bold text-[#111]">Price History</h2>
          <p className="mt-1 text-[15px]">Current listing for {l.address}</p>
          <table className="mt-2 w-full text-left text-[15px]">
            <thead><tr><th className="py-2 font-semibold">MLS® #</th><th className="font-semibold">Date</th><th className="font-semibold">Status</th><th className="font-semibold">Price</th></tr></thead>
            <tbody><tr className="border-t border-ink/10"><td className="py-2">{l.mls}</td><td>{l.updatedAt}</td><td>{l.transaction === 'Lease' ? 'For Lease' : 'For Sale'}</td><td className="text-brand">{priceLabel(l)}</td></tr></tbody>
          </table>
          <p className="mt-3 text-[15px]"><span className="font-semibold">Listed Brokerage :</span> {l.listedBy}</p>
          <p className="mt-3 text-[14px] text-muted">
            Want sold prices and past listing history for this address?{' '}
            <Link href="/registration" className="font-semibold text-brand hover:underline">Register for free</Link>
          </p>
        </Box>

        {similar.length > 0 && (
          <Box>
            <h2 className="text-xl font-bold text-[#111]">Similar Properties</h2>
            <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
              {similar.map((s) => (
                <li key={s.slug}>
                  <Link href={`/property-details/${s.slug}`} className="group block text-[13px]">
                    <PhotoPlaceholder className="aspect-[4/3] w-full" />
                    <p className="mt-2 truncate font-bold text-[#111] group-hover:text-brand">{s.street}</p>
                    <p className="text-muted">{s.city}, ON</p>
                    <p>{s.beds} Bed · {s.baths} Bath</p>
                    <p className="font-semibold text-brand">{priceLabel(s)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Box>
        )}
        <CreaNotice updated={l.updatedAt} />
      </div>
      <aside className="h-fit lg:sticky lg:top-[150px]">
        <SideForm
          title="Ask about this property"
          titleClass="text-xl font-bold leading-6 text-[#212529]"
          form="Listing enquiry"
          project={`${l.address} (MLS® ${l.mls})`}
          defaultMessage={`I would like to know more information regarding the property of ${l.address}.`}
        />
      </aside>
    </div>
  );
}
