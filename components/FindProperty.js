import { Search, Chevron } from './Icons';
import SearchBar from './SearchBar';
import { BannerPhoto } from './PageBanner';

// Search band at the top of the listing pages, in the homepage style: photo
// band (image) under a dark fade, small kicker, light Inter Tight title, a rounded search
// field with a red pill button and an "Advanced search" toggle.
export default function FindProperty({ action = '/properties', name = 'place', value = '', placeholder = 'Type your Address | City', q = {}, advanced = true, kicker = 'Find your perfect property', title = 'Find your perfect property', image = '/images/landing-just-listed.webp', position = '50% 60%' }) {
  return (
    <section className="relative overflow-hidden bg-[#111] px-5 pb-12 pt-14 text-center text-white md:px-10 md:pb-16 md:pt-20">
      <BannerPhoto src={image} position={position} />
      <div className="relative">
      <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-white/75">{kicker}</p>
      <h1 className="mt-3 font-modern text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.05] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">{title}</h1>
      <form action={action} className="mx-auto mt-7 flex max-w-[860px] items-center gap-2 rounded-full bg-white p-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)]">
        <label htmlFor={`fp-${name}`} className="sr-only">{placeholder}</label>
        <Search className="ml-4 h-4 w-4 shrink-0 text-muted" />
        <input id={`fp-${name}`} name={name} defaultValue={value} placeholder={placeholder} className="h-11 min-w-0 flex-1 bg-transparent px-1 text-[15px] text-[#111] outline-none placeholder:text-[#111]/45 md:h-12" />
        <button className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-brand px-5 text-[14px] font-medium text-white shadow-sm transition hover:bg-brand-dark md:h-12 md:px-7">
          Search
        </button>
      </form>
      {advanced && (
        <details className="group mx-auto mt-5 max-w-[1100px] text-left">
          <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-[13px] font-medium text-white backdrop-blur transition hover:bg-white hover:text-[#111] [&::-webkit-details-marker]:hidden">
            Advanced search <Chevron className="h-4 w-4 transition group-open:rotate-180" />
          </summary>
          <div className="mt-5"><SearchBar q={q} action={action} /></div>
        </details>
      )}
      </div>
    </section>
  );
}

// Section heading under the search band (kicker optional).
export function ListHead({ children, note }) {
  return (
    <div className="mb-7 mt-10 flex flex-wrap items-end justify-between gap-3">
      <h2 className="font-modern text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-tight tracking-tight text-[#111]">{children}</h2>
      {note && <p className="text-[14px] text-muted">{note}</p>}
    </div>
  );
}

// Full-width card grid used by the listing pages (4 across on wide screens).
export function CardGrid({ children }) {
  return <div className="grid gap-x-[36px] gap-y-[30px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{children}</div>;
}
