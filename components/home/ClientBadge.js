import Link from 'next/link';
import { site } from '@/lib/site';
import { testimonials, numbers } from '@/lib/content';

// Hero badge: recent reviewers, the "Happy Clients" figure and the review count.
// The star row and score only appear once a real rating is set in lib/site.js
// (site.rating.score), so the site never shows a rating nobody gave.
const tints = ['#bf0014', '#34516f', '#8a5a2b', '#2f6b4f'];
const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
const star = 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z';

export default function ClientBadge({ className = '' }) {
  const clients = numbers.find((n) => n[1] === 'Happy Clients')?.[0];
  const { score, count, source } = site.rating || {};
  const pct = score ? Math.min(100, (score / 5) * 100) : 0;
  return (
    <Link
      href="/testimonials"
      aria-label={`${clients} happy clients. Read ${testimonials.length} client reviews`}
      className={`rise group flex items-center gap-3 rounded-full border border-white/25 bg-black/45 py-2 pl-2.5 pr-5 sm:gap-4 sm:py-2.5 sm:pl-3 sm:pr-6 text-white shadow-xl backdrop-blur-md transition hover:bg-black/60 ${className}`}
      style={{ animationDelay: '2.8s' }}
    >
      <span className="flex -space-x-3" aria-hidden>
        {testimonials.slice(0, 4).map((t, i) => (
          <span key={t.name} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[12px] font-bold sm:h-11 sm:w-11 sm:text-[13px]" style={{ background: tints[i] }}>
            {initials(t.name)}
          </span>
        ))}
      </span>
      <span className="text-left leading-tight">
        {score ? (
          <span className="mb-1 flex items-center gap-2">
            <span className="relative inline-block h-4 w-20" aria-hidden>
              <Stars className="text-white/30" />
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}><Stars className="text-[#ffc531]" /></span>
            </span>
            <span className="text-[14px] font-bold">{Number(score).toFixed(1)}</span>
            {count ? <span className="text-[12px] text-white/75">({count} {source} reviews)</span> : null}
          </span>
        ) : null}
        <span className="block whitespace-nowrap text-[15px] font-bold sm:text-[17px]">{clients} <span className="font-semibold">Happy Clients</span></span>
        <span className="block text-[12.5px] text-white/80 group-hover:underline">Read {testimonials.length} client reviews &rsaquo;</span>
      </span>
    </Link>
  );
}

function Stars({ className }) {
  return (
    <svg viewBox="0 0 120 24" className={`block h-4 w-20 ${className}`} fill="currentColor">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={star} transform={`translate(${i * 24} 0)`} />)}
    </svg>
  );
}
