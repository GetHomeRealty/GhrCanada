import PageBanner from '@/components/PageBanner';
import NumbersSpeak from '@/components/NumbersSpeak';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('about', {
  title: { absolute: 'Get Home Realty | Your Trusted Realtor in GTA' },
  description: 'Unlock your real estate dreams with Get Home Realty, your trusted guide in buying or selling. Expertise meets personal attention for a seamless experience.',
  alternates: { canonical: '/about' },
});

// Same text as the current About page.
const sections = [
  [null, 'Welcome to Get Home Realty Brokerage, a distinguished leader in the Canadian real estate landscape. Founded in 2021 by three esteemed real estate professionals, each boasting 15 years of invaluable industry experience, Get Home Realty is the epitome of excellence, integrity, and unwavering commitment to client satisfaction.'],
  ['Our Legacy:', 'With a proud history of fulfilling the dreams of over 1,500 families, Get Home Realty Brokerage stands as a testament to our dedication to turning homeownership aspirations into tangible realities. Our team of top realtors has mastered the art of sales in the real estate industry, guiding countless clients through the journey of finding their dream homes.'],
  ['Our Vision:', 'At Get Home Realty, we are guided by our brokerage tagline, "The Tradition of Trust." Our vision is to continue this tradition by establishing ourselves as the most trusted name in the industry, where clients can rely on our expertise, integrity, and personalized service to achieve their real estate goals.'],
  ['Our Commitment:', "As a client-centric brokerage, our commitment is simple: to prioritize the needs and aspirations of our clients above all else. Whether you're buying, selling, or investing in real estate, our team is dedicated to providing you with the highest level of service, transparency, and support throughout your journey."],
  ['Empowering Realtors:', "At Get Home Realty Brokerage, we understand that our success is built on the collective efforts of our team. That's why we take pride in fostering a culture of excellence, collaboration, and continuous growth. With over 30 agents spread across the Greater Toronto Area (GTA), we empower our realtors to aim high and achieve their top goals in the real estate industry."],
];

// Line icons for the four cards (24x24, stroke).
const icons = {
  'Our Legacy:': 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3',
  'Our Vision:': 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  'Our Commitment:': 'M11 17l2 2a1.4 1.4 0 0 0 2-2M13 15l2.5 2.5a1.4 1.4 0 0 0 2-2l-3-3M14.5 12.5l1 1a1.4 1.4 0 0 0 2-2L14 8l-2 1.5a1.8 1.8 0 0 1-2.4-2.6L12 5h3l5 5M4 10l3-5 4 1M4 10l6.5 6.5a1.4 1.4 0 0 0 2-2',
  'Empowering Realtors:': 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
};
const facts = [['2021', 'Founded'], ['15+', 'Years each, founders'], ['1,500+', 'Families helped']];

export default function About() {
  const [[, intro], ...cards] = sections;
  return (
    <>
      <PageBanner kicker="About us" title="Who we are" image="/images/tile-neighbourhood-alerts.webp" position="50% 55%" />
      <div className="wrap py-[50px] md:py-[70px]">
        <div className="mx-auto max-w-[1100px]">
          {/* Welcome panel */}
          <section className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#0f1d33_0%,#1b2f52_60%,#2a1f3d_100%)] p-7 text-white shadow-[0_30px_70px_-35px_rgba(15,29,51,.7)] sm:p-10 md:p-12">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/35 blur-[80px]" />
            <div className="relative grid gap-8 md:grid-cols-[auto_1fr] md:items-start">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand shadow-lg shadow-brand/30">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 11a9 9 0 0 1 18 0zM12 11v7a2 2 0 0 0 4 0M9 7.5 12 5l3 2.5" />
                </svg>
              </span>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-white/60">A Tradition of Trust</p>
                <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-tight">Welcome to Get Home Realty Brokerage</h2>
                <p className="mt-4 max-w-[760px] text-[16.5px] leading-8 text-white/85">{intro}</p>
                <dl className="mt-7 grid grid-cols-3 gap-3 sm:max-w-[560px]">
                  {facts.map(([n, l]) => (
                    <div key={l} className="rounded-xl border border-white/15 bg-white/[0.06] px-3 py-3 text-center backdrop-blur">
                      <dt className="text-[22px] font-bold leading-none sm:text-[26px]">{n}</dt>
                      <dd className="mt-1.5 text-[11px] uppercase leading-tight tracking-wide text-white/65">{l}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* Legacy, Vision, Commitment, Empowering Realtors */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {cards.map(([h, t], i) => (
              <section key={h} className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/90 p-7 shadow-[0_20px_50px_-30px_rgba(15,29,51,.35)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(15,29,51,.45)] sm:p-8">
                <span aria-hidden className="absolute right-6 top-5 text-[54px] font-bold leading-none text-[#0f1d33]/[0.05]">0{i + 1}</span>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand ring-8 ring-brand/[0.04] transition group-hover:bg-brand group-hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icons[h]} /></svg>
                </span>
                <h2 className="mt-5 text-[20px] font-semibold text-[#0f1d33]">{h.replace(/:$/, '')}</h2>
                <span aria-hidden className="mt-2 block h-[3px] w-10 rounded-full bg-brand" />
                <p className="mt-4 text-[15.5px] leading-7 text-[#3a3f4c]">{t}</p>
              </section>
            ))}
          </div>
        </div>
        <div className="mt-12 overflow-hidden rounded-2xl shadow-[0_24px_60px_-34px_rgba(15,29,51,.35)]">
          <NumbersSpeak />
        </div>
      </div>
    </>
  );
}
