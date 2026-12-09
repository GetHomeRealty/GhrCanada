import { smallVariant } from '@/lib/media';

// The title band every inner page starts with, in the homepage style:
// a photo (slow zoom) under a dark fade, small kicker and a light Inter Tight
// heading in white. `image` picks the photo (defaults to the Toronto skyline);
// `lines` gives a two-line banner (Franchise).
export default function PageBanner({ title, lines, image, kicker, capitalize = false, position = '50% 55%', children }) {
  return (
    <section className="relative overflow-hidden bg-[#111] px-5 py-16 text-center text-white md:px-10 md:py-24">
      <BannerPhoto src={image || '/images/hero.webp'} position={position} />
      <div className="relative">
        {kicker && <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.22em] text-white/75">{kicker}</p>}
        {/* One h1 per page: a two-line banner is a single heading with a line break. */}
        <h1 className={`mx-auto max-w-[1000px] font-modern ${lines ? 'text-[clamp(1.5rem,2.6vw,2.2rem)]' : 'text-[clamp(2rem,4.4vw,3.6rem)]'} font-light leading-[1.08] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] ${capitalize ? 'capitalize' : ''}`}>
          {(lines || [title]).map((t, i) => <span key={i} className="block">{t}</span>)}
        </h1>
        {children}
      </div>
    </section>
  );
}

// Photo layer shared by the page banner and the listing search band.
export function BannerPhoto({ src, position = '50% 55%' }) {
  const sm = smallVariant(src);
  return (
    <>
      <picture>
        {sm && <source media="(max-width: 767px)" srcSet={sm} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" fetchPriority="high" decoding="async" className="banner-zoom absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
      </picture>
      <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.35),rgba(0,0,0,0.65))]" aria-hidden />
      <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" aria-hidden />
    </>
  );
}
