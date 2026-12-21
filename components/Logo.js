import Link from 'next/link';
import { getSite } from '@/lib/content';
import { media, mediaSize } from '@/lib/media';

// Uses public/images/logo.(png|webp|jpg) when present; otherwise a drawn
// version in the same style (red lettering with the umbrella over the "H").
export function LogoMark({ light = false, size = 'md' }) {
  const site = getSite();
  // logo-light is the same artwork with white lettering, for dark backgrounds.
  const src = (light && media('logo-light')) || media('logo');
  const big = size === 'lg';
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={site.legalName || site.name} {...mediaSize(src)} className={big ? 'h-28 w-auto object-contain' : 'h-16 w-auto object-contain object-left sm:h-20 xl:h-[111px]'} />;
  }
  return (
    <span className="inline-flex flex-col items-center whitespace-nowrap leading-none">
      <span className={`relative font-serif font-black uppercase tracking-tight text-brand ${big ? 'text-[34px]' : 'text-[21px] sm:text-[28px]'}`}>
        <svg viewBox="0 0 64 40" className={`absolute left-1/2 -translate-x-[62%] ${big ? '-top-7 h-9' : '-top-5 h-6 sm:-top-6 sm:h-8'}`} aria-hidden>
          <path d="M32 4C18 4 7 13 4 24c3-3 7-4 10-1 3-3 8-3 11 0 2-2 5-3 7-3s5 1 7 3c3-3 8-3 11 0 3-3 7-2 10 1C57 13 46 4 32 4Z" fill="#d71f2b" />
          <path d="M31 4v26a3 3 0 0 1-6 0" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        Get Home Realty
      </span>
      <span className={`mt-1 flex items-center gap-1.5 text-[8px] sm:text-[10px] font-bold italic ${light ? 'text-white' : 'text-ink'}`}>
        <span className={`h-0.5 w-5 ${light ? 'bg-white' : 'bg-ink'}`} />
        “{site.tagline}” <span className="not-italic">-</span> Brokerage
        <span className={`h-0.5 w-5 ${light ? 'bg-white' : 'bg-ink'}`} />
      </span>
    </span>
  );
}

export default function Logo(props) {
  const site = getSite();
  return (
    <Link href="/" className={`flex items-center ${media('logo') ? '' : 'pt-5'}`} aria-label={`${site.name} home`}>
      <LogoMark {...props} />
    </Link>
  );
}
