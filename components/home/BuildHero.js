'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef } from 'react';
import { useSite } from '@/components/SiteProvider';
import { Phone } from '../Icons';

// Homepage hero: a house builds itself automatically (about 14 seconds, no
// scrolling needed), from an empty lot to a finished home with a SOLD sign at
// dusk, then stays on "Welcome home." with the buttons. Progress (0 to 1) is
// written to the CSS variable --p; every moving part reads --p in CSS, so
// React never re-renders while it plays. "Replay" runs it again.
//
// Visitors who prefer reduced motion (and browsers without JavaScript) see the
// finished house straight away, in a normal one-screen hero.

// 0 → 1 while --p moves from a to b.
const S = (a, b) => `clamp(0, (var(--p) - ${a}) / ${b - a}, 1)`;
// Fades in at a and out at b (captions).
const between = (a, b) => `clamp(0, min((var(--p) - ${a}) * 25, (${b} - var(--p)) * 25), 1)`;

const grow = (a, b, origin = 'bottom') => ({ transformBox: 'fill-box', transformOrigin: origin, transform: `scale${origin === 'left' ? 'X' : origin === 'bottom' ? 'Y' : ''}(${S(a, b)})` });
const pop = (a, b) => ({ transformBox: 'fill-box', transformOrigin: 'center', transform: `scale(${S(a, b)})`, opacity: S(a, b) });
const draw = (a, b) => ({ strokeDasharray: '100 100', strokeDashoffset: `calc((1 - ${S(a, b)}) * 100px)` });
const fade = (a, b) => ({ opacity: S(a, b) });
const fadeOut = (a, b) => ({ opacity: `calc(1 - ${S(a, b)})` });
const sprout = (a, b) => ({ transformBox: 'fill-box', transformOrigin: 'bottom', transform: `scale(${S(a, b)})` });

const WOOD = '#c99a5b';
const windows = [[320, 360], [410, 360], [570, 360], [660, 360]];
const studsMain = Array.from({ length: 19 }, (_, i) => 309 + i * 24);
const studsWing = Array.from({ length: 7 }, (_, i) => 755 + i * 24);

const captions = [
  { a: 0.12, b: 0.34, title: 'Start on solid ground.', text: 'Honest pricing and real GTA market data before you make a move.' },
  { a: 0.34, b: 0.56, title: 'Build the plan around you.', text: 'Showings, offers and negotiation, handled by agents who know your neighbourhood.' },
  { a: 0.56, b: 0.86, title: 'Every detail, taken care of.', text: 'Inspections, financing and closing. We walk you through each step.' },
];
const steps = [['Ground', 0], ['Foundation', 0.14], ['Frame', 0.27], ['Finish', 0.5], ['Home', 0.89]];

function House() {
  return (
    <svg viewBox="0 0 1200 600" className="block h-auto w-full overflow-visible" aria-hidden>
      <defs>
        <pattern id="bh-siding" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#f1e9dc" />
          <line x1="0" y1="11.5" x2="12" y2="11.5" stroke="#000" strokeOpacity=".07" />
        </pattern>
        <radialGradient id="bh-glow">
          <stop offset="0" stopColor="#ffd98a" />
          <stop offset="1" stopColor="#ffb347" />
        </radialGradient>
      </defs>

      {/* Neighbourhood in the distance */}
      <g fill="#b9c6d2">
        <rect x="40" y="425" width="150" height="80" />
        <polygon points="25,430 115,372 205,430" />
        <rect x="1010" y="430" width="140" height="75" />
        <polygon points="995,435 1080,382 1165,435" />
        <circle cx="235" cy="420" r="34" /><rect x="231" y="440" width="8" height="62" />
        <circle cx="965" cy="425" r="30" /><rect x="961" y="440" width="8" height="62" />
        <circle cx="1185" cy="415" r="36" />
      </g>

      {/* Grass, and the bare lot that turns into lawn */}
      <rect x="-4000" y="500" width="9200" height="2000" fill="#78a35a" />
      <rect x="-4000" y="500" width="9200" height="6" fill="#6a9450" />
      <rect x="250" y="500" width="700" height="26" rx="8" fill="#a8835d" style={fadeOut(0.8, 0.9)} />

      {/* Survey stakes */}
      <g style={fadeOut(0.26, 0.34)}>
        {[290, 910].map((x) => (
          <g key={x}>
            <line x1={x} y1="503" x2={x} y2="452" stroke="#8a6a45" strokeWidth="4" />
            <polygon points={`${x + 2},452 ${x + 24},459 ${x + 2},466`} fill="#ff7a1a" />
          </g>
        ))}
      </g>

      <g>
        {/* Foundation */}
        <rect x="295" y="478" width="610" height="24" fill="#bdbcb6" stroke="#9c9b95" strokeWidth="2" style={grow(0.14, 0.26)} />

        {/* Timber frame */}
        <g stroke={WOOD} strokeLinecap="square">
          {studsMain.map((x, i) => (
            <line key={x} x1={x} y1="477" x2={x} y2="323" strokeWidth="6" style={grow(0.27 + i * 0.005, 0.31 + i * 0.005)} />
          ))}
          {studsWing.map((x, i) => (
            <line key={x} x1={x} y1="477" x2={x} y2="375" strokeWidth="6" style={grow(0.36 + i * 0.005, 0.4 + i * 0.005)} />
          ))}
          <line x1="305" y1="322" x2="745" y2="322" strokeWidth="8" style={grow(0.33, 0.39, 'left')} />
          <line x1="749" y1="374" x2="925" y2="374" strokeWidth="8" style={grow(0.4, 0.44, 'left')} />
          <path d="M275 322 L525 190 L775 322" pathLength="100" fill="none" strokeWidth="8" style={draw(0.39, 0.48)} />
          <path d="M525 190 L525 322 M525 322 L400 256 M525 322 L650 256" pathLength="100" fill="none" strokeWidth="5" style={draw(0.44, 0.5)} />
          <path d="M730 374 L830 320 L930 374 M830 320 L830 374" pathLength="100" fill="none" strokeWidth="6" style={draw(0.46, 0.52)} />
        </g>

        {/* Walls */}
        <rect x="305" y="322" width="440" height="156" fill="url(#bh-siding)" style={grow(0.5, 0.6)} />
        <rect x="747" y="374" width="178" height="104" fill="#e6dac7" style={grow(0.55, 0.62)} />
        <g fill="#fff" style={fade(0.58, 0.63)}>
          <rect x="303" y="322" width="8" height="156" /><rect x="739" y="322" width="8" height="156" />
        </g>

        {/* Roofs and chimney */}
        <g style={{ opacity: S(0.6, 0.7), transform: `translateY(calc((1 - ${S(0.6, 0.7)}) * -30px))` }}>
          <rect x="612" y="205" width="32" height="70" fill="#9b4b3a" />
          <polygon points="261,330 525,182 789,330" fill="#3d4048" />
          <polygon points="261,330 525,182 789,330 789,336 525,190 261,336" fill="#2b2d33" />
          <polygon points="721,380 830,314 939,380" fill="#474b54" />
        </g>
        <g style={pop(0.64, 0.72)}>
          <circle cx="525" cy="268" r="22" fill="#9fc3dc" stroke="#fff" strokeWidth="6" />
        </g>

        {/* Windows, door, garage */}
        {windows.map(([x, y], i) => (
          <g key={x} style={pop(0.68 + i * 0.02, 0.73 + i * 0.02)}>
            <rect x={x} y={y} width="70" height="82" fill="#9fc3dc" stroke="#fff" strokeWidth="6" />
            <path d={`M${x + 35} ${y} V${y + 82} M${x} ${y + 41} H${x + 70}`} stroke="#fff" strokeWidth="4" />
          </g>
        ))}
        <g style={pop(0.72, 0.78)}>
          <polygon points="483,394 525,368 567,394" fill="#3d4048" />
          <rect x="500" y="396" width="50" height="82" fill="#c41424" />
          <circle cx="540" cy="440" r="3" fill="#f3d27a" />
          <rect x="488" y="476" width="74" height="7" fill="#a9a8a2" />
        </g>
        <g style={pop(0.74, 0.8)}>
          <rect x="770" y="400" width="132" height="78" fill="#d9d2c5" stroke="#fff" strokeWidth="5" />
          {[419, 438, 457].map((y) => <line key={y} x1="772" y1={y} x2="900" y2={y} stroke="#bfb6a6" strokeWidth="3" />)}
        </g>

        {/* Landscaping */}
        <g style={fade(0.8, 0.88)}>
          <polygon points="508,503 542,503 590,600 460,600" fill="#d9cfbf" />
          <polygon points="772,503 900,503 990,600 735,600" fill="#c3bcb0" />
        </g>
        <g fill="#4f7d3b">
          {[[322, 482, 20], [356, 486, 16], [700, 484, 18], [730, 486, 14]].map(([cx, cy, r], i) => (
            <circle key={cx} cx={cx} cy={cy} r={r} style={sprout(0.82 + i * 0.015, 0.86 + i * 0.015)} />
          ))}
          <g style={sprout(0.84, 0.9)}>
            <rect x="196" y="450" width="9" height="70" fill="#7a5a3a" />
            <circle cx="200" cy="430" r="38" />
          </g>
        </g>
      </g>

      {/* Dusk: everything dims a little, then the windows light up */}
      <rect x="-4000" y="-3000" width="9200" height="6000" fill="#1d2244" style={{ opacity: `calc(${S(0.84, 0.97)} * .38)` }} />
      <g style={fade(0.88, 0.96)}>
        {windows.map(([x, y]) => <rect key={x} x={x + 3} y={y + 3} width="64" height="76" fill="url(#bh-glow)" />)}
        <circle cx="525" cy="268" r="19" fill="url(#bh-glow)" />
        <path d={windows.map(([x, y]) => `M${x + 35} ${y} V${y + 82} M${x} ${y + 41} H${x + 70}`).join(' ')} stroke="#fff" strokeWidth="4" />
      </g>

      {/* SOLD sign */}
      <g style={{ transformBox: 'fill-box', transformOrigin: 'bottom', transform: `scale(${S(0.9, 0.97)})` }}>
        <rect x="402" y="470" width="7" height="112" fill="#f5f5f5" />
        <rect x="402" y="472" width="86" height="6" fill="#f5f5f5" />
        <rect x="412" y="480" width="78" height="20" fill="#c41424" />
        <text x="451" y="495" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="15" fill="#fff" letterSpacing="2">SOLD</text>
        <rect x="412" y="502" width="78" height="46" fill="#fff" stroke="#c41424" strokeWidth="2" />
        <text x="451" y="521" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="11" fill="#c41424">GET HOME</text>
        <text x="451" y="537" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="11" fill="#1b1d22">REALTY</text>
      </g>
    </svg>
  );
}

const DURATION = 14000;
// Gentle ease at both ends so the build starts and settles smoothly.
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2) * 0.35 + t * 0.65;

export default function BuildHero() {
  const site = useSite();
  const ref = useRef(null);
  const raf = useRef(0);
  const timer = useRef(0);

  const play = useCallback((delay = 0) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    clearTimeout(timer.current);
    el.style.setProperty('--p', '0');
    el.dataset.end = 'false';
    timer.current = setTimeout(() => {
      let start = 0;
      const tick = (now) => {
        if (!start) start = now;
        const t = Math.min(1, (now - start) / DURATION);
        const p = ease(t);
        el.style.setProperty('--p', p.toFixed(4));
        if (p > 0.89 && el.dataset.end !== 'true') el.dataset.end = 'true';
        if (t < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    }, delay);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    // Let the headline show for a moment first (after the logo intro on a fresh visit).
    play(document.documentElement.classList.contains('intro-seen') ? 1500 : 3000);
    return () => { cancelAnimationFrame(raf.current); clearTimeout(timer.current); };
  }, [play]);

  return (
    <section
      ref={ref}
      data-end="false"
      className="build-hero group relative"
      style={{ '--p': 0 }}
      aria-label="Get Home Realty"
    >
      <noscript><style>{'.build-hero{--p:1!important}.build-hero [data-cta]{pointer-events:auto!important}'}</style></noscript>
      <div className="relative h-[calc(100svh-80px)] min-h-[520px] overflow-hidden sm:h-[calc(100svh-96px)] xl:h-[calc(100svh-137px)]">
        {/* Sky: day, then dusk */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#a9cdea] via-[#d4e7f5] to-[#f3f7fa]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#26305e] via-[#8a5a7a] to-[#f0a868]" style={{ opacity: S(0.8, 0.92) }} />
        <div
          className="absolute right-[12%] h-24 w-24 rounded-full bg-[#fff4c9] shadow-[0_0_80px_30px_rgba(255,236,170,.6)]"
          style={{ top: `calc(8% + ${S(0, 1)} * 38%)`, background: `color-mix(in srgb, #ff9a4d calc(${S(0.75, 1)} * 100%), #fff4c9)` }}
          aria-hidden
        />
        {[['left-[8%] top-[14%] w-56', 90], ['left-[55%] top-[8%] w-72', -60], ['left-[30%] top-[24%] w-40', 140]].map(([cls, dx]) => (
          <div key={cls} className={`absolute h-12 rounded-full bg-white/70 blur-md ${cls}`} style={{ transform: `translateX(calc(var(--p) * ${dx}px))`, opacity: `calc(1 - ${S(0.8, 0.95)} * .8)` }} aria-hidden />
        ))}

        {/* House, pinned to the bottom. Wider than the screen on phones so the house itself stays big. */}
        <div className="absolute bottom-[9svh] left-1/2 w-[175%] -translate-x-1/2 sm:bottom-0 sm:w-[min(100%,1500px,calc((100svh-96px)*1.25))] xl:w-[min(100%,1500px,calc((100svh-137px)*1.25))]">
          <House />
        </div>

        {/* Text */}
        <div className="absolute inset-x-0 top-0 z-10 px-5 pt-[6svh] text-center">
          <div style={{ opacity: `calc(1 - ${S(0.07, 0.13)})` }}>
            <h1 className="font-modern leading-[1] tracking-tight text-[#14161a]">
              <span className="block text-[clamp(2.5rem,6.6vw,5.6rem)] font-light">Real Estate Brokerage</span>
              <span className="mt-3 block text-[clamp(1.15rem,2.2vw,1.75rem)] font-normal text-[#3a3d45]">
                For all your <span className="text-brand">real estate needs</span>
              </span>
            </h1>
          </div>

          {captions.map((c) => (
            <div key={c.title} className="absolute inset-x-0 top-0 px-5 pt-[7svh]" style={{ opacity: between(c.a, c.b) }} aria-hidden>
              <p className="font-modern text-[clamp(2.1rem,5vw,4.2rem)] font-light leading-[1.02] tracking-tight text-[#14161a]">{c.title}</p>
              <p className="mx-auto mt-3 max-w-[560px] text-[clamp(1rem,1.6vw,1.2rem)] text-[#3a3d45]">{c.text}</p>
            </div>
          ))}

          <div
            data-cta
            className="pointer-events-none absolute inset-x-0 top-0 px-5 pt-[7svh] text-white group-data-[end=true]:pointer-events-auto"
            style={{ opacity: between(0.89, 2) }}
          >
            <p className="font-modern text-[clamp(2.6rem,6.5vw,5.4rem)] font-light leading-none tracking-tight [text-shadow:0_2px_20px_rgba(0,0,0,.35)]">Welcome home.</p>
            <p className="mx-auto mt-3 max-w-[560px] text-[clamp(1rem,1.6vw,1.2rem)] text-white/90">Buy, sell, rent or invest with Get Home Realty.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/properties" className="btn-red h-12 rounded-full px-7 text-[15px] font-medium">Find a Home</Link>
              <Link href="/show-my-property-value" className="inline-flex h-12 items-center rounded-full bg-white px-7 text-[15px] font-medium text-ink hover:text-brand">What&apos;s My Home Worth?</Link>
              <a href={site.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-full border border-white/60 px-5 text-[15px] font-medium hover:bg-white/10"><Phone className="h-4 w-4" />{site.phone}</a>
            </div>
          </div>
        </div>

        {/* Replay, once the house is finished */}
        <button
          type="button"
          onClick={() => play(0)}
          className="pointer-events-none absolute bottom-5 left-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/50 bg-black/20 px-4 py-2 text-[13px] font-medium text-white opacity-0 backdrop-blur transition duration-500 hover:bg-white/20 group-data-[end=true]:pointer-events-auto group-data-[end=true]:opacity-100 motion-reduce:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
          Replay
        </button>

        {/* Progress: the five steps down the right-hand side (desktop) */}
        <ol className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 space-y-4 text-right text-[11px] font-semibold uppercase tracking-wider md:block" aria-hidden>
          {steps.map(([label, at]) => (
            <li key={label} className="flex items-center justify-end gap-2.5" style={{ opacity: `calc(.4 + ${S(at, at + 0.02)} * .6)` }}>
              <span className="text-[#1b1d22] group-data-[end=true]:text-white">{label}</span>
              <span className="h-2.5 w-2.5 rounded-full border-2 border-brand" style={{ background: `color-mix(in srgb, #c41424 calc(${S(at, at + 0.02)} * 100%), transparent)` }} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
