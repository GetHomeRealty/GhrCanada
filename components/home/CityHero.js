import Link from 'next/link';
import { getSite } from '@/lib/content';
import { media, video } from '@/lib/media';
import { Phone } from '../Icons';
import ClientBadge from './ClientBadge';
import HeroRotator from './HeroRotator';

// Homepage hero: real Toronto skyline footage (public/images/hero.mp4, with a
// lighter hero-mobile.mp4 for phones and hero.jpg as the poster) that plays on
// its own with a slow camera drift. The headline rises in, the line under it
// changes every few seconds, and the stats panel counts up. No scrolling needed.
// The earlier drawn "house builds itself" hero is kept in BuildHero.js.
export default function CityHero() {
  const site = getSite();
  const vid = video('hero');
  const small = video('hero-mobile');
  const img = media('hero');
  return (
    <section className="relative flex h-[calc(100svh-80px)] min-h-[560px] items-center overflow-hidden bg-[#0d1422] text-white sm:h-[calc(100svh-96px)] xl:h-[calc(100svh-137px)]" aria-label="Get Home Realty">
      {vid ? (
        <video className="hero-drift absolute inset-0 h-full w-full object-cover" poster={img || undefined} autoPlay muted loop playsInline aria-hidden>
          {small && <source src={small} media="(max-width: 767px)" type="video/mp4" />}
          <source src={vid} type="video/mp4" />
        </video>
      ) : img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img} alt="" className="hero-drift absolute inset-0 h-full w-full object-cover" />
      ) : null}
      {/* Cinematic grade: darker on the left where the text sits and along the bottom. */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-40 md:px-10 md:pb-36">
        <p className="rise flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[3px] text-white/80 md:text-[13px]" style={{ animationDelay: '.2s' }}>
          <span className="h-px w-10 bg-brand" aria-hidden />Real Estate Brokerage · Greater Toronto Area
        </p>
        <h1 className="mt-5 max-w-[900px] font-modern text-[clamp(2.6rem,6.4vw,6rem)] font-light leading-[1.02] tracking-tight [text-shadow:0_2px_24px_rgba(0,0,0,.35)]">
          <span className="rise block" style={{ animationDelay: '.45s' }}>For all your</span>
          <span className="rise block font-normal" style={{ animationDelay: '.75s' }}>real estate <span className="text-[#ff2a3d]">needs.</span></span>
        </h1>
        <div className="rise mt-6 max-w-[620px] text-[clamp(1.05rem,1.6vw,1.3rem)] text-white/85" style={{ animationDelay: '1.1s' }}>
          <HeroRotator
            lines={[
              'Buy, sell, rent or invest with agents who know your neighbourhood.',
              'Residential, commercial and pre-construction across the GTA.',
              'Honest pricing and real market data before you make a move.',
            ]}
          />
        </div>
        <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '1.4s' }}>
          <Link href="/properties" className="btn-red h-12 rounded-full px-7 text-[15px] font-medium">Find a Home</Link>
          <Link href="/show-my-property-value" className="inline-flex h-12 items-center rounded-full bg-white px-7 text-[15px] font-medium text-ink transition hover:text-brand">What&apos;s My Home Worth?</Link>
          <a href={site.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-full border border-white/50 px-5 text-[15px] font-medium backdrop-blur-sm transition hover:bg-white/10"><Phone className="h-4 w-4" />{site.phone}</a>
        </div>
      </div>

      {/* Years, Google rating and clients: bottom-left, lined up with the text, so the
          WhatsApp button and chat (bottom-right) never cover it. */}
      <div className="absolute inset-x-0 bottom-5 z-10 md:bottom-10">
        <div className="mx-auto max-w-[1400px] pl-4 pr-[84px] md:px-10">
          <ClientBadge className="max-w-[420px] md:max-w-none md:w-fit" />
        </div>
      </div>
    </section>
  );
}
