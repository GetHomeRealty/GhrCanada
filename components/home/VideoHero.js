'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSite } from '@/components/SiteProvider';
import { Phone } from '../Icons';
import ClientBadge from './ClientBadge';

// Homepage hero: a 10 second brand film (AI, public/images/hero-film.mp4) that plays once.
// A family walks up to their new home in the rain under the red Get Home Realty umbrella
// (the umbrella from the logo); the rain stops, the sun breaks through and they turn to
// their home. Captions follow the film; when it ends the brand title, buttons and stats
// appear over the last frame, with a Replay button.
// The page is served in the finished state (no JavaScript or reduced motion = still
// end frame with everything visible). A tiny inline script switches to "play" before
// first paint, so there is no flash of the end state.
// Stills: hero-film-start.webp (shown until the video is ready), hero-film-end.webp.
// The previous hero is kept in SkyHero.js.
const ID = 'home-hero';
const FILM = '/images/hero-film.mp4?v=2';
// 1080p for tablets and desktops; phones get the lighter 720p file (both H.264).
const FILM_HD = '/images/hero-film-hd.mp4?v=2';
const pickFilm = () => (window.innerWidth >= 768 ? FILM_HD : FILM);
const captions = [
  [0, 3.4, 'Every family deserves a place to call home.'],
  [3.4, 6.4, 'Beside you through every season.'],
  [6.4, 9.2, 'A Tradition of Trust.'],
];
const boot = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.getElementById('${ID}').setAttribute('data-phase','play')}}catch(e){}})()`;

export default function VideoHero() {
  const site = useSite();
  const ref = useRef(null);
  const vid = useRef(null);
  const [cap, setCap] = useState(-1);
  const [badge, setBadge] = useState(0); // 0 hidden while playing, else a key to replay its entrance

  const finish = () => { ref.current?.setAttribute('data-phase', 'done'); setCap(-1); setBadge((b) => b + 1); };
  const play = () => {
    const v = vid.current;
    if (!v) return;
    ref.current.setAttribute('data-phase', 'play');
    setBadge(0);
    if (!v.src) v.src = pickFilm();
    v.currentTime = 0;
    v.play().catch(() => {
      // HD file failed: retry once with the 720p file before giving up.
      if (v.src.endsWith(FILM_HD)) { v.src = FILM; v.play().catch(finish); } else finish();
    });
  };

  useEffect(() => {
    if (ref.current.getAttribute('data-phase') === 'play') play();
    else setBadge(1);
  }, []);

  const onTime = () => {
    const t = vid.current.currentTime;
    setCap(captions.findIndex(([a, b]) => t >= a && t < b));
  };

  return (
    <section ref={ref} id={ID} suppressHydrationWarning className="vh relative h-[calc(100svh-80px)] min-h-[600px] overflow-hidden bg-[#e9e6e1] sm:h-[calc(100svh-96px)] xl:h-[calc(100svh-137px)]" aria-label="Get Home Realty">
      <script dangerouslySetInnerHTML={{ __html: boot }} />
      <img src="/images/hero-film-start.webp?v=2" alt="" fetchPriority="high" className="vh-start absolute inset-0 h-full w-full object-cover object-[84%_50%] md:object-center" />
      <img src="/images/hero-film-end.webp?v=2" alt="" loading="eager" className="vh-endimg absolute inset-0 h-full w-full object-cover object-[82%_50%] md:object-center" />
      <video ref={vid} poster="/images/hero-film-start.webp?v=2" muted playsInline preload="none" onTimeUpdate={onTime} onEnded={finish} aria-hidden className="vh-video absolute inset-0 h-full w-full object-cover object-[84%_50%] md:object-center" />

      {/* Captions during the film */}
      <div className="vh-caps pointer-events-none absolute inset-x-0 top-0 z-20 bg-[linear-gradient(180deg,rgba(10,18,32,.55)_0%,rgba(10,18,32,.25)_55%,transparent_100%)] px-5 pb-[10svh] pt-[8svh] md:px-10 xl:px-20" aria-hidden>
        <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-white/80">Get Home Realty · Brokerage</p>
        <div className="relative mt-3 h-[3em] font-modern text-[clamp(1.9rem,4.4vw,4.2rem)] font-light leading-[1.05] tracking-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,.45)]">
          {captions.map(([, , text], i) => (
            <span key={text} className={`absolute left-0 top-0 max-w-[14em] transition-all duration-700 ${cap === i ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>{text}</span>
          ))}
        </div>
      </div>

      {/* Finished scene. Phones: photo clear at the top (umbrella and family), text on a dark
          panel at the bottom. Desktop: text on the left over a light wash. */}
      <div className="vh-end absolute inset-0 z-20">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,transparent_36%,rgba(11,15,24,.72)_54%,#0b0f18_80%)] md:bg-[linear-gradient(90deg,rgba(244,242,238,.92)_0%,rgba(244,242,238,.65)_38%,transparent_62%)]" aria-hidden />
        <div className="relative flex h-full flex-col justify-end px-4 pb-5 md:justify-center md:px-10 md:pb-[4svh] md:pt-0 xl:px-20">
          <h1>
            <span className="block whitespace-nowrap text-[8.6vw] leading-none md:text-[clamp(2.6rem,min(4.3vw,9svh),5.25rem)]">
              <span className="font-brand font-extrabold tracking-[-0.04em]"><span className="text-white md:text-[#0f1d33]">GET</span> <span className="text-[#ff3b3b] md:text-brand">HOME</span></span>{' '}
              <span className="font-brand font-extrabold tracking-[-0.04em] text-white md:text-[#0f1d33]">REALTY</span>
            </span>
            <span className="sr-only"> - for all your real estate needs</span>
          </h1>
          <p className="mt-2.5 max-w-[480px] text-[15px] font-medium leading-snug text-white/85 md:mt-5 md:text-[clamp(1rem,1.4vw,1.2rem)] md:text-[#0f1d33]/85">
            For all your real estate needs. Buy, sell, rent or invest across the GTA.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5 md:mt-6 md:gap-3">
            <Link href="/properties" className="btn-red h-11 rounded-full px-5 text-[14px] font-medium shadow-lg md:h-12 md:px-7 md:text-[15px]">Find a Home</Link>
            <Link href="/show-my-property-value" className="inline-flex h-11 items-center rounded-full bg-white px-5 text-[14px] font-medium text-ink shadow-lg transition hover:text-brand md:h-12 md:px-7 md:text-[15px]">What&apos;s My Home Worth?</Link>
            <a href={site.phoneHref} className="hidden h-12 items-center gap-2 rounded-full border border-[#0f1d33]/25 bg-white/50 px-5 text-[15px] font-medium text-[#0f1d33] backdrop-blur transition hover:bg-white/80 md:inline-flex"><Phone className="h-4 w-4" />{site.phone}</a>
          </div>
          {/* Phones: call link as a line of text, so the buttons fit on one row */}
          <a href={site.phoneHref} className="mt-1 inline-flex min-h-[40px] w-fit items-center gap-2 text-[14px] font-medium text-white/90 underline-offset-4 hover:underline md:hidden"><Phone className="h-4 w-4" />Call {site.phone}</a>
          {/* Stats under the buttons; on phones kept clear of the WhatsApp button (bottom-right) */}
          <div className="mt-2 pr-[72px] md:mt-8 md:pr-0">
            {badge > 0 && <ClientBadge key={badge} className="w-fit max-w-full" delay={150} />}
          </div>
        </div>

        <button type="button" onClick={play} className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#0f1d33]/20 bg-white/60 px-4 py-2 text-[13px] font-medium text-[#0f1d33] backdrop-blur transition hover:bg-white/90">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
          Replay
        </button>
      </div>
    </section>
  );
}
