import Link from 'next/link';
import { money, priceLabel } from '@/lib/format';
import { Pin, Bed, Bath, Area, Tag } from './Icons';

export function PhotoPlaceholder({ label, className = '' }) {
  return (
    <div className={`relative flex items-center justify-center bg-gradient-to-br from-zinc-200 to-zinc-300 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-14 w-14 text-zinc-400" fill="currentColor" aria-hidden>
        <path d="M32 8 4 30h7v26h16V40h10v16h16V30h7z" />
      </svg>
      {label && <span className="absolute bottom-2 left-2 rounded bg-black/50 px-2 py-0.5 text-[11px] text-white">{label}</span>}
    </div>
  );
}

function Stat({ icon: I, label, value, red }) {
  return (
    <div className="min-w-0">
      <dt className="text-[12px] text-muted">{label}</dt>
      <dd className={`mt-1 flex items-center gap-1 truncate text-[12px] ${red ? 'font-semibold text-brand' : ''}`}>
        {I && <I className="h-3.5 w-3.5 shrink-0 text-brand" />}{value}
      </dd>
    </div>
  );
}

// Card style of the current site: photo, red address bar, stats row.
export function ListingCard({ l }) {
  return (
    <article className="h-full border border-ink/10 bg-white p-4 transition hover:shadow-lg lg:min-h-[487px]">
      <Link href={`/property-details/${l.slug}`} className="group block">
        <div className="relative overflow-hidden">
          {l.photos[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={l.photos[0]} alt={l.address} width={408} height={240} loading="lazy" className="aspect-[408/240] w-full object-cover transition duration-500 group-hover:scale-105" />
          ) : (
            <PhotoPlaceholder className="aspect-[408/240] w-full" label="Photo coming soon" />
          )}
          <span className="absolute right-2 top-2 rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-semibold uppercase text-white">
            {l.transaction === 'Lease' ? 'For Rent' : 'For Sale'}
          </span>
        </div>
        <p className="flex items-center gap-1.5 border-t-[3px] border-brand bg-coal px-3 py-3 text-[13px] text-white">
          <Pin className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{l.address}</span>
        </p>
      </Link>
      <dl className="grid grid-cols-[.7fr_.7fr_1.25fr_1.35fr] gap-1 px-1 pt-4">
        <Stat icon={Bed} label="Bed" value={l.beds} />
        <Stat icon={Bath} label="Bath" value={l.baths} />
        <Stat icon={Area} label="Sqft" value={l.sqft} />
        <Stat label="Price" value={priceLabel(l)} red />
      </dl>
      <div className="mt-4 border-t border-ink/10 px-1 pt-4 text-[13px] leading-6 text-ink/80">
        <p>MLS® {l.mls}</p>
        <p className="mt-1 uppercase">{l.listedBy}</p>
      </div>
    </article>
  );
}

// light: white card with the title under the photo (homepage); otherwise the classic dark title strip.
function PreconCardLight({ p, img }) {
  return (
    <article className="h-full">
      <Link href={`/featured-pre-construction-details/${p.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-xl bg-[#eee]">
          {img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img} alt={p.name} width={408} height={240} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
          ) : (
            <PhotoPlaceholder className="aspect-[4/3] w-full" />
          )}
          <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">Listed by Get Home Realty</span>
        </div>
        <p className="mt-4 truncate font-modern text-[19px] font-normal tracking-tight text-[#111] group-hover:text-brand">{p.name}</p>
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted"><Pin className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{p.area && p.area !== p.city ? `${p.area}, ` : ''}{p.city}, ON</span></p>
        <p className="mt-3 flex items-center justify-between gap-3 border-t border-[#111]/10 pt-3 text-[13px] text-[#333]">
          <span className="flex items-center gap-1.5"><Bed className="h-4 w-4 text-brand" />{p.rooms || '-'} bed</span>
          <span className="truncate font-medium">{p.to ? `${money(p.from)} - ${money(p.to)}` : money(p.from)}</span>
        </p>
      </Link>
    </article>
  );
}

export function PreconCard({ p, img, light = false }) {
  if (light) return <PreconCardLight p={p} img={img} />;
  return (
    <article className="h-full border border-ink/10 bg-white p-4 transition hover:shadow-lg lg:min-h-[406px]">
      <Link href={`/featured-pre-construction-details/${p.slug}`} className="group block">
        <div className="relative overflow-hidden">
          {img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img} alt={p.name} width={408} height={240} loading="lazy" className="aspect-[408/240] w-full object-cover transition duration-500 group-hover:scale-105" />
          ) : (
            <PhotoPlaceholder className="aspect-[408/240] w-full" />
          )}
          <span className="absolute right-2 top-2 rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-semibold text-white">Listed By Get Home Realty</span>
        </div>
        <div className="border-t-[3px] border-brand bg-coal px-3 py-2.5 text-white">
          <p className="truncate text-[17px] font-medium leading-[26px]">{p.name}</p>
          <p className="flex items-center gap-1.5 text-[12px]"><Pin className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{p.area && p.area !== p.city ? `${p.area}, ` : ''}{p.city}, ON</span></p>
        </div>
      </Link>
      {/* Same two figures as the current site's card: Bed on the left, Price on the right. */}
      <dl className="flex justify-between gap-3 px-1.5 pt-4 text-[#393939]">
        <div className="min-w-0">
          <dt className="text-[15px] font-medium">Bed</dt>
          <dd className="mt-1 flex items-center gap-1.5 text-[13px]"><Bed className="h-3.5 w-3.5 shrink-0 text-brand" />{p.rooms || '-'}</dd>
        </div>
        <div className="min-w-0 text-right">
          <dt className="text-[15px] font-medium">Price</dt>
          <dd className="mt-1 truncate text-[13px]">{p.to ? `${money(p.from)} - ${money(p.to)}` : money(p.from)}</dd>
        </div>
      </dl>
    </article>
  );
}

// Round photo when `src` is given; otherwise the person's initials.
export function Avatar({ name, src, className = 'h-24 w-24 text-2xl' }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} loading="lazy" className={`rounded-full bg-[#f2f2f2] object-cover object-top ${className}`} />;
  }
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2);
  return (
    <div className={`flex items-center justify-center rounded-full bg-brand/10 font-display text-brand ${className}`} aria-hidden>
      {initials}
    </div>
  );
}
