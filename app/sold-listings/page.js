import Link from 'next/link';
import QuickForm from '@/components/QuickForm';
import { Arrow, Chart, Tag, Bell, Pin } from '@/components/Icons';
import { media, smallVariant } from '@/lib/media';
import { getSite, getTeam, getNumbers } from '@/lib/content';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('sold', {
  title: 'Sold Listings',
  description: 'See recently sold homes and prices in your area. Register for free access to sold data.',
  alternates: { canonical: '/sold-listings' },
});

const wrap = 'mx-auto w-full max-w-[1400px] px-5 md:px-10';
const label = 'text-[12px] font-medium uppercase tracking-[0.22em]';
const pill = 'inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-medium transition';
const h2 = 'font-modern text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.05] tracking-tight';

const cities = ['Mississauga', 'Brampton', 'Toronto', 'Oakville', 'Milton', 'Vaughan', 'Markham', 'Caledon'];

const steps = [
  ['Register for free', 'Create a free account in about a minute. Board rules require it before sold prices can be shown.'],
  ['Pick your area', 'Tell us the city, neighbourhood or street you care about.'],
  ['See what sold', 'Get recent sold prices, days on market and how they compare to the asking price.'],
];

const reasons = [
  { icon: Tag, title: 'Selling? Price it right', text: 'Homes priced from real sold data sell faster and for more. Start with a free evaluation.', href: '/show-my-property-value', link: 'Free home evaluation' },
  { icon: Chart, title: 'Buying? Offer with confidence', text: 'Know what similar homes actually sold for before you write an offer.', href: '/registration', link: 'Register for free' },
  { icon: Bell, title: 'Watching a neighbourhood?', text: 'Get an email when homes near you are listed or sold.', href: '/neighbourhood-alert', link: 'Set up an alert' },
];

const statsOf = (site, team, clients) => [
  [site.years, 'Years in GTA real estate'],
  [`${team.length}`, 'Agents who know the local market'],
  [clients || '2,700+', 'Happy clients'],
];

export default function Sold() {
  const site = getSite();
  const stats = statsOf(site, getTeam(), getNumbers().find((n) => n[1] === 'Happy Clients')?.[0]);
  const hero = media('hero');
  const heroSm = smallVariant(hero);
  return (
    <>
      {/* Hero: skyline photo, title and the two ways to get sold prices. */}
      <section className="relative overflow-hidden bg-[#111] text-white">
        {hero && (
          <picture>
            {heroSm && <source media="(max-width: 767px)" srcSet={heroSm} />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[50%_60%]" />
          </picture>
        )}
        <span className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" aria-hidden />
        <div className={`${wrap} relative py-16 md:py-20`}>
          <p className={`${label} text-white/70`}>Sold listings</p>
          <h1 className="mt-4 max-w-[760px] font-modern text-[clamp(2.4rem,5.4vw,4.6rem)] font-light leading-[1.02] tracking-tight">
            See what homes <span className="text-[#ff4d5a]">really</span> sold for
          </h1>
          <p className="mt-5 max-w-[560px] text-[17px] leading-7 text-white/80">
            Asking prices only tell half the story. Get recent sold prices for any GTA neighbourhood, free.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/registration" className={`${pill} bg-brand text-white shadow-sm hover:bg-brand-dark`}>Register for free <Arrow className="h-4 w-4" /></Link>
            <a href="#sold-form" className={`${pill} border border-white/40 text-white hover:border-white hover:bg-white hover:text-[#111]`}>Ask an agent</a>
          </div>
        </div>
      </section>

      {/* Figures strip */}
      <section className="bg-[#f4f2ee]">
        <div className={`${wrap} grid gap-6 py-10 sm:grid-cols-3`}>
          {stats.map(([n, t]) => (
            <div key={t} className="border-l-2 border-brand pl-5">
              <p className="font-modern text-[clamp(2rem,3.4vw,2.8rem)] font-light leading-none tracking-tight text-[#111]">{n}</p>
              <p className="mt-2 text-[14px] text-muted">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sold prices by city: photo tiles with the price hidden until registration. */}
      <section className="py-12 md:py-16">
        <div className={`${wrap} mb-10 flex flex-wrap items-end justify-between gap-6`}>
          <div>
            <p className={`${label} text-muted`}>Sold prices by city</p>
            <h2 className={`mt-3 ${h2} text-[#111]`}>Recently sold near you</h2>
          </div>
          <Link href="/registration" className={`${pill} bg-[#111] text-white hover:bg-brand`}>Unlock sold prices <Arrow className="h-4 w-4" /></Link>
        </div>
        <ul className={`${wrap} grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4`}>
          {cities.map((c) => {
            const img = media(`hood-${c.toLowerCase()}`);
            return (
              <li key={c}>
                <Link href="/registration" className="group block overflow-hidden rounded-2xl border border-[#111]/10 bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#8aa0b5] to-[#2c3440]">
                    {img && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">Sold</span>
                  </div>
                  <div className="p-4 md:p-5">
                    <p className="flex items-center gap-1.5 font-modern text-[19px] font-normal tracking-tight text-[#111]"><Pin className="h-4 w-4 text-brand" />{c}</p>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#111]/10 pt-3">
                      <span className="select-none text-[15px] font-semibold text-[#111] blur-[5px]" aria-hidden>$1,248,000</span>
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-brand">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden><path d="M17 9V7a5 5 0 0 0-10 0v2H5v13h14V9zm-8-2a3 3 0 0 1 6 0v2H9z" /></svg>
                        Unlock
                      </span>
                    </div>
                    <span className="sr-only">Register to see sold prices in {c}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* How it works */}
      <section className="bg-[#f4f2ee] py-12 md:py-16">
        <div className={wrap}>
          <p className={`${label} text-muted`}>How it works</p>
          <h2 className={`mt-3 ${h2} text-[#111]`}>Sold prices in three steps</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="rounded-2xl bg-white p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand font-modern text-[18px] text-white">{i + 1}</span>
                <h3 className="mt-5 font-modern text-[22px] font-normal tracking-tight text-[#111]">{t}</h3>
                <p className="mt-2 text-[15px] leading-6 text-ink/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why sold prices matter */}
      <section className="py-12 md:py-16">
        <div className={wrap}>
          <p className={`${label} text-muted`}>Why it matters</p>
          <h2 className={`mt-3 max-w-[760px] ${h2} text-[#111]`}>Make your next move with real numbers</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text, href, link }) => (
              <div key={title} className="flex flex-col rounded-2xl border border-[#111]/10 p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f2ee] text-brand"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-5 font-modern text-[22px] font-normal tracking-tight text-[#111]">{title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-6 text-ink/75">{text}</p>
                <Link href={href} className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-[#111] hover:text-brand">{link} <Arrow className="h-4 w-4" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request form */}
      <section id="sold-form" className="-mb-8 scroll-mt-28 md:-mb-12 border-b border-white/10 bg-[#111] py-14 text-white md:py-16">
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_480px] lg:gap-16`}>
          <div>
            <p className={`${label} text-white/50`}>Rather ask an agent?</p>
            <h2 className={`mt-3 ${h2}`}>Get sold prices sent to you</h2>
            <p className="mt-5 max-w-[520px] text-[16px] leading-7 text-white/70">
              Tell us the area you are interested in and a local agent will email you recent sales, with what they mean for buying or selling.
            </p>
            <p className="mt-6 text-[14px] text-white/50">
              Prefer to look yourself? <Link href="/registration" className="font-medium text-white underline-offset-4 hover:underline">Register for free</Link>
            </p>
          </div>
          <div className="rounded-2xl bg-white p-7 text-[#111] md:p-8">
            <h3 className="mb-5 font-modern text-[26px] font-light tracking-tight">Send me sold prices</h3>
            <QuickForm
              form="Sold data request"
              fields={[
                { name: 'name', placeholder: 'Full name', required: true },
                { name: 'email', type: 'email', placeholder: 'Email', required: true },
                { name: 'phone', type: 'tel', placeholder: '(555) 555-5555' },
                { name: 'city', label: 'Area', placeholder: 'City / neighbourhood' },
              ]}
              fieldClass="h-12 w-full rounded-full border border-[#111]/15 bg-white shadow-[0_1px_2px_rgba(17,17,17,.06)] px-5 text-[15px] text-[#111] outline-none transition placeholder:text-[#111]/45 focus:border-[#111]/30 focus:bg-white"
              submitClass="inline-flex h-12 w-full items-center justify-center rounded-full bg-brand text-[15px] font-medium text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60"
              submitLabel="Send me sold prices"
            />
          </div>
        </div>
      </section>
    </>
  );
}
