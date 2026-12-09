'use client';
import Link from 'next/link';
import { useSite } from '@/components/SiteProvider';
import CountUp from './CountUp';

// Hero stats panel: years of experience, star rating and happy clients, side by side
// on a dark glass panel, with the figures counting up as the hero text finishes.
// The rating column only appears when lib/site.js has a real score (site.rating.score),
// so the site never shows a rating nobody gave.
const star = 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z';

// delay: when (ms after page load) the panel appears; the figures start counting 100ms later.
export default function ClientBadge({ className = '', delay = 2600 }) {
  const site = useSite();
  const clients = site.happyClients;
  const { score, count, source } = site.rating || {};
  const pct = score ? Math.min(100, (score / 5) * 100) : 0;
  const big = 'font-display text-[26px] font-bold leading-none sm:text-[34px]';
  const label = 'mt-1.5 text-[11px] font-semibold uppercase leading-tight tracking-[0.08em] text-white/75 sm:text-[11.5px]';
  const cell = 'flex flex-col items-center justify-center px-3 py-3 text-center sm:px-6 sm:py-4';
  return (
    <div
      className={`rise grid auto-cols-fr grid-flow-col divide-x divide-white/15 overflow-hidden rounded-2xl border border-white/20 bg-black/50 text-white shadow-2xl backdrop-blur-md ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {site.years && (
        <div className={cell}>
          <span className={big}><CountUp value={site.years} delay={delay + 100} /></span>
          <span className={label}>Years of<br />Experience</span>
        </div>
      )}

      {score ? (
        <Link href="/testimonials" className={`${cell} group bg-white/[0.06] transition hover:bg-white/[0.12]`} aria-label={`Rated ${score} out of 5 from ${count} ${source} reviews. Read client reviews`}>
          <span className={`${big} flex items-center gap-1.5 text-[#ffc531]`}>
            <CountUp value={Number(score).toFixed(1)} delay={delay + 100} />
            <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" aria-hidden><path d={star} /></svg>
          </span>
          <span className="relative mt-1.5 inline-block h-3 w-[66px] sm:h-3.5 sm:w-[78px]" aria-hidden>
            <Stars className="text-white/25" />
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}><Stars className="text-[#ffc531]" /></span>
          </span>
          <span className={`${label} group-hover:text-white`}>{count ? `${count} ${source} reviews` : `${source} rating`}</span>
        </Link>
      ) : null}

      <Link href="/testimonials" className={`${cell} group transition hover:bg-white/[0.08]`} aria-label={`${clients} happy clients. Read ${site.reviewCount} client reviews`}>
        <span className={big}><CountUp value={clients} delay={delay + 100} /></span>
        <span className={`${label} group-hover:text-white`}>Happy<br />Clients</span>
      </Link>
    </div>
  );
}

function Stars({ className }) {
  return (
    <svg viewBox="0 0 120 24" className={`block h-full w-[66px] sm:w-[78px] ${className}`} fill="currentColor" preserveAspectRatio="xMinYMid meet">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={star} transform={`translate(${i * 24} 0)`} />)}
    </svg>
  );
}
