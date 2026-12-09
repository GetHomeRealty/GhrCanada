import Link from 'next/link';
import { getSite } from '@/lib/content';
import { Phone } from '../Icons';
import ClientBadge from './ClientBadge';
import SkyHeroPlay, { ReplayButton } from './SkyHeroPlay';
import './SkyHero.css';

// Homepage hero, plays on its own (about 8 seconds, no scrolling):
// a modern home floating on clouds with the headline, then the camera pushes
// in, the house sinks into the clouds, and the photo of the house fills the big
// GET HOME word over a clear sky. It ends on the tagline, buttons and stats.
// Images (AI-generated, public/images): hero-house.webp (wide), hero-house-m.webp
// (phones), hero-sky.webp, hero-clouds.webp. Timing and styles: SkyHero.css.
// The other heroes are kept: CityHero.js (skyline video), BuildHero.js (drawn house).
const ID = 'home-hero';
const at = (s) => ({ animationDelay: `calc(var(--t0) + ${s}s)` });

export default function SkyHero() {
  const site = getSite();
  return (
    <section id={ID} className="gh-hero relative h-[calc(100svh-80px)] min-h-[600px] overflow-hidden bg-[#9cc6ec] sm:h-[calc(100svh-96px)] xl:h-[calc(100svh-137px)]" aria-label="Get Home Realty">
      {/* The scene is drawn with CSS backgrounds, which browsers find late: fetch them early (React puts these in <head>). */}
      <link rel="preload" as="image" href="/images/hero-house.webp" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/hero-house-m.webp" media="(max-width: 767px) and (orientation: portrait)" fetchPriority="high" />
      <link rel="preload" as="image" href="/images/hero-sky.webp" />
      <div className="gh-layer gh-sky" aria-hidden />
      <div className="gh-layer gh-house" aria-hidden />

      {/* Opening: headline over the house */}
      <div className="gh-intro absolute inset-x-0 top-0 z-30 px-5 pt-[7svh] text-center text-[#0f1d33]" aria-hidden>
        <p className="gh-rise text-[12px] font-semibold uppercase tracking-[3px] text-[#0f1d33]/70 md:text-[13px]" style={at(0.3)}>Get Home Realty · Brokerage</p>
        <p className="gh-rise mt-3 font-modern text-[clamp(2.4rem,6vw,5.6rem)] font-normal leading-[1.02] tracking-tight" style={at(0.5)}>Find what moves you</p>
        <p className="gh-rise mx-auto mt-3 max-w-[560px] text-[clamp(1rem,1.5vw,1.2rem)] text-[#0f1d33]/80" style={at(0.8)}>Expert agents. Real guidance. A clear path home across the GTA.</p>
      </div>

      <div className="gh-veil" aria-hidden />

      {/* Finished scene: the brand word, tagline and buttons */}
      <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-5 pb-[20svh] text-center [&_a]:pointer-events-auto">
        <h1 className="gh-wordwrap">
          <span className="block font-brand text-[clamp(4rem,min(15vw,26svh),13rem)] font-extrabold leading-[.88] tracking-[-0.04em]">
            <span className="gh-word gh-word-dark">GET</span> <span className="gh-word gh-word-red">HOME</span>
          </span>
          <span className="mt-2 block font-modern text-[clamp(1.5rem,min(4vw,7svh),3.6rem)] font-light leading-none tracking-[0.3em] text-[#0f1d33] [text-indent:0.3em]">REALTY</span>
          <span className="sr-only"> - for all your real estate needs</span>
        </h1>
        <p className="gh-after mt-6 max-w-[620px] text-[clamp(1.05rem,1.6vw,1.3rem)] font-medium text-[#0f1d33] [text-shadow:0_1px_12px_rgba(255,255,255,.7)]" style={at(6.6)}>
          For all your real estate needs. Buy, sell, rent or invest across the GTA.
        </p>
        <div className="gh-after mt-7 flex flex-wrap justify-center gap-3" style={at(6.9)}>
          <Link href="/properties" className="btn-red h-12 rounded-full px-7 text-[15px] font-medium shadow-lg">Find a Home</Link>
          <Link href="/show-my-property-value" className="inline-flex h-12 items-center rounded-full bg-white px-7 text-[15px] font-medium text-ink shadow-lg transition hover:text-brand">What&apos;s My Home Worth?</Link>
          <a href={site.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-full border border-[#0f1d33]/25 bg-white/40 px-5 text-[15px] font-medium text-[#0f1d33] backdrop-blur transition hover:bg-white/70"><Phone className="h-4 w-4" />{site.phone}</a>
        </div>
      </div>

      {/* Clouds in front: drift, rise over the house, then settle along the bottom */}
      <div className="gh-clouds z-20" aria-hidden><div /></div>

      {/* Stats panel bottom-left (WhatsApp sits bottom-right), Replay above it on the right */}
      <div className="absolute inset-x-0 bottom-5 z-30 md:bottom-8">
        <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-3 pl-4 pr-[84px] md:px-10">
          <ClientBadge className="max-w-[420px] md:max-w-none md:w-fit" delay={8300} />
        </div>
      </div>
      <ReplayButton
        target={ID}
        className="gh-replay absolute right-5 top-5 z-30 inline-flex items-center gap-2 rounded-full border border-[#0f1d33]/20 bg-white/50 px-4 py-2 text-[13px] font-medium text-[#0f1d33] backdrop-blur transition hover:bg-white/80"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
        Replay
      </ReplayButton>
      <SkyHeroPlay target={ID} />
    </section>
  );
}
