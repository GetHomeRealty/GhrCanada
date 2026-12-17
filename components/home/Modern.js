import Link from 'next/link';
import ScrollVar from './ScrollVar';
import RevealOnView from './RevealOnView';
import { Arrow, Phone, Mail, Pin, WhatsApp } from '../Icons';
import { media, video } from '@/lib/media';
import { getSite, getFullAddress, getTeam, getTestimonials, getReviewVideos, agentSocial } from '@/lib/content';
import AgentPhoto from './AgentPhoto';
import Carousel from './Carousel';
import ReviewVideoCard from './ReviewVideoCard';
import LazyVideo from '../LazyVideo';

// Sections of the modern homepage: light statement blocks, a dark services
// list with giant words, image cards and a video call to action.
// Photos come from public/images (names below); a missing one shows a gradient.

const wrap = 'mx-auto w-full max-w-[1400px] px-5 md:px-10';
const label = 'text-[12px] font-medium uppercase tracking-[0.22em]';
const pill = 'inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-medium transition';
export const pillDark = `${pill} bg-[#111] text-white hover:bg-brand`;
const pillLight = `${pill} bg-white text-[#111] hover:bg-brand hover:text-white`;
const pillLine = `${pill} border border-white/40 text-white hover:border-white hover:bg-white hover:text-[#111]`;
// Colour rule: red pill = main action (contact, consultation); black / outline pill = browse (view all, about).
export const pillRed = `${pill} bg-brand text-white shadow-sm hover:bg-brand-dark`;

function Photo({ name, alt = '', className = '', imgClass = '', style }) {
  const src = media(name);
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-[#8aa0b5] to-[#2c3440] ${className}`}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${imgClass}`} style={style} />
      )}
    </div>
  );
}

// Heading used above the carousels and reviews.
export function SectionHead({ kicker, title, href, linkLabel = 'View all', dark = false }) {
  return (
    <div className={`${wrap} mb-10 flex flex-wrap items-end justify-between gap-6`}>
      <div>
        <p className={`${label} ${dark ? 'text-white/50' : 'text-muted'}`}>{kicker}</p>
        <h2 className="mt-3 font-modern text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.05] tracking-tight">{title}</h2>
      </div>
      {href && <Link href={href} className={dark ? pillLine : pillDark}>{linkLabel} <Arrow className="h-4 w-4" /></Link>}
    </div>
  );
}

// Words turn from grey to black one by one as the paragraph scrolls up.
// Words light up one after another when the block comes into view (inside <RevealOnView>).
// Phrases wrapped in [square brackets] get one red gradient running across the phrase.
const hiText = 'bg-gradient-to-r from-[#ff4d5a] via-brand to-[#8e0c18] bg-clip-text text-transparent [box-decoration-break:clone]';
function RevealWords({ text, step = 0.035 }) {
  let n = 0;
  const parts = text.split(/(\[[^\]]+\])/).filter(Boolean);
  const total = text.replace(/[[\]]/g, '').split(' ').length;
  return parts.map((part, pi) => {
    const hi = part.startsWith('[');
    const words = part.replace(/[[\]]/g, '').split(' ').filter(Boolean);
    const spans = words.map((w) => {
      const i = n++;
      return (
        <span key={i} className="transition-opacity duration-700 ease-out group-data-[state=wait]:opacity-[.14]" style={{ transitionDelay: `${(i * step).toFixed(2)}s` }}>
          {w}{i < total - 1 ? ' ' : ''}
        </span>
      );
    });
    return hi ? <span key={pi} className={hiText}>{spans}</span> : spans;
  });
}

const statsOf = (site, team) => [
  [site.years, 'Years helping GTA families'],
  [`${team.length}`, 'Agents on our team'],
  ['1500+', 'Happy clients'],
  ['$2B+', 'In property sales'],
];

export function Statement() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#fff6f4] to-[#fdecef] pb-14 pt-16 md:pb-20 md:pt-24">
      {/* Soft colour blobs behind the content */}
      <div className="pointer-events-none absolute -left-32 top-10 h-[380px] w-[380px] rounded-full bg-[#ffd6d9] opacity-70 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[#ffe1c7] opacity-60 blur-[120px]" aria-hidden />
      <RevealOnView className={`${wrap} relative grid gap-12 md:grid-cols-[1fr_1.6fr] md:items-center md:gap-16`}>
        {/* Left: who we are in four figures, then a link to the About page */}
        <div className="flex flex-col">
          <p className={`${label} flex items-center gap-3 text-brand`}><span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#ff4d5a] to-brand" aria-hidden />About Get Home Realty</p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {statsOf(getSite(), getTeam()).map(([value, text], i) => (
              <div key={text} className="relative overflow-hidden rounded-2xl border border-white bg-white/70 p-5 shadow-[0_10px_30px_rgba(196,20,36,0.08)] backdrop-blur transition duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(196,20,36,0.16)] group-data-[state=wait]:translate-y-4 group-data-[state=wait]:opacity-0" style={{ transitionDelay: `${0.15 + i * 0.12}s` }}>
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#ff4d5a] via-brand to-[#ffb36b]" aria-hidden />
                <dt className="sr-only">{text}</dt>
                <dd className="bg-gradient-to-br from-[#ff4d5a] via-brand to-[#7a0a14] bg-clip-text pb-1 font-modern text-[clamp(2rem,3.2vw,3.1rem)] font-medium leading-none tracking-tight text-transparent">{value}</dd>
                <dd className="mt-2 text-[13px] leading-snug text-muted">{text}</dd>
              </div>
            ))}
          </dl>
          <Link href="/about" className="group/a mt-8 inline-flex items-center gap-2 self-start rounded-full bg-gradient-to-r from-[#e8323f] to-brand-dark px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(196,20,36,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(196,20,36,0.4)]">
            More about us <Arrow className="h-4 w-4 transition group-hover/a:translate-x-1" />
          </Link>
        </div>
        <p className="font-modern text-[clamp(1.6rem,3.3vw,3.1rem)] font-light leading-[1.15] tracking-tight text-[#111]">
          <RevealWords text="[Life moves fast.] Whether you're buying your first place, selling the family home or investing in what comes next, we help you move forward with [clear advice, honest pricing] and [an agent by your side.]" />
        </p>
      </RevealOnView>
    </section>
  );
}

const chevrons = [
  ['why-join', 'Agent meeting clients'],
  ['reviews-house', 'Modern detached home'],
  ['precon-ap00010', 'New detached home'],
  ['precon-ap00150', 'Toronto towers at dusk'],
];

export function Chevrons() {
  return (
    <section className="overflow-hidden bg-white py-24 md:py-36">
      <ScrollVar>
        <div className="flex justify-center">
          {chevrons.map(([name, alt], i) => (
            <div
              key={name}
              className="-ml-[3.5%] w-[27%] max-w-[330px] first:ml-0"
              style={{
                transform: `translateX(calc((var(--sp) - .5) * ${(1.5 - i) * 90}px))`,
                clipPath: 'polygon(0 0, 72% 0, 100% 50%, 72% 100%, 0 100%, 28% 50%)',
              }}
            >
              <Photo name={name} alt={alt} className="aspect-[3/4]" imgClass="transition duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </ScrollVar>
      <p className="mx-auto mt-14 max-w-[540px] px-5 text-center text-[15px] leading-7 text-muted">
        Relocating for work, making room for a growing family, downsizing, or buying your first investment: every move
        starts with a conversation. We listen first, then build a plan around you.
      </p>
      <div className={`${wrap} mt-20 flex flex-wrap items-end justify-between gap-8 md:mt-28`}>
        <p className="font-modern text-[clamp(2.6rem,7vw,6rem)] font-light leading-[0.95] tracking-tight text-[#111]">
          Every move,<br /><span className="text-[#111]/35">one trusted team.</span>
        </p>
        <Link href="/about" className={pillDark}>About us <Arrow className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}

export function AboutCollage() {
  return (
    <section className="bg-white pb-24 md:pb-36">
      <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
        <ScrollVar className="relative grid grid-cols-[1.25fr_1fr] gap-4">
          <Photo name="why-join" alt="Get Home Realty agent with clients" className="aspect-[4/5]" />
          <Photo
            name="precon-ap00262"
            alt="New homes in the GTA"
            className="mt-[30%] aspect-[4/5]"
            style={{ transform: 'translateY(calc((var(--sp) - .5) * -10%))' }}
          />
        </ScrollVar>
        <div>
          <p className={`${label} text-muted`}>About Get Home Realty</p>
          <p className="mt-5 font-modern text-[clamp(1.5rem,2.6vw,2.3rem)] font-light leading-[1.2] tracking-tight text-[#111]">
            A Mississauga brokerage with agents across the GTA, serving buyers, sellers, renters and investors in many languages.
          </p>
          <p className="mt-6 max-w-[520px] text-[15px] leading-7 text-muted">
            From your first showing to the day you get your keys, our team handles the details: pricing, marketing,
            negotiation, paperwork and closing. You always know what happens next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/our-team" className={pillDark}>Meet our agents <Arrow className="h-4 w-4" /></Link>
            <Link href="/contact" className={`${pill} border border-[#111]/20 text-[#111] hover:border-[#111]`}>Contact us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  { word: 'Buy', href: '/properties', img: 'precon-ap00010', text: 'Search homes across the GTA with agents who know each neighbourhood, from the first showing to closing day.' },
  { word: 'Sell', href: '/show-my-property-value', img: 'landing-just-listed', text: 'Pricing based on real sales, staging advice and marketing that puts your home in front of serious buyers.' },
  { word: 'Rent', href: '/properties?transaction=Lease', img: 'landing-market-report', text: 'Find a rental that fits your budget and commute, or lease out your property to screened tenants.' },
  { word: 'Pre-Construction', href: '/pre-construction', img: 'landing-exclusive', text: 'Early access to new projects, with floor plans, pricing and deposit schedules explained clearly.' },
];

export function Services() {
  return (
    <section className="bg-[#0e0f12] py-16 text-white md:py-20">
      <div className={wrap}>
        <div className="mb-12 grid gap-4 md:grid-cols-[1fr_2fr]">
          <p className={`${label} text-white/50`}>Services</p>
          <h2 className="font-modern text-[clamp(1.8rem,3vw,2.7rem)] font-light leading-[1.1] tracking-tight">How Get Home Realty<br />can help you</h2>
        </div>
        <ul className="border-t border-white/15">
          {services.map((s, i) => (
            <li key={s.word}>
              <Link href={s.href} className="group relative grid items-center gap-5 overflow-hidden border-b border-white/15 py-6 md:grid-cols-[1fr_2fr] md:py-7">
                {media(s.img) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={media(s.img)} alt="" loading="lazy" className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition duration-700 group-hover:scale-100 group-hover:opacity-35" />
                )}
                <div className="relative flex max-w-[360px] gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/40 text-[11px]">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-[14px] leading-6 text-white/70">{s.text}</p>
                </div>
                <div className="relative flex items-center justify-between gap-4">
                  <span className="font-modern text-[clamp(2rem,4vw,3.75rem)] font-extralight leading-none tracking-tight transition duration-500 group-hover:translate-x-3">{s.word}</span>
                  <Arrow className="h-7 w-7 shrink-0 text-white/50 transition duration-500 group-hover:translate-x-1 group-hover:text-white md:h-10 md:w-10" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-16 grid gap-6 md:grid-cols-[1fr_2fr]">
          <span />
          <div>
            <p className="font-modern text-[clamp(1.4rem,2.4vw,2.1rem)] font-light leading-snug tracking-tight">
              Our licensed agents guide you through every stage of buying, selling and renting, with local knowledge and support you can count on.
            </p>
            <Link href="/contact" className={`${pillRed} mt-8`}>Talk to an agent <Arrow className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const support = [
  { title: 'Mortgage Guidance', img: 'tile-home-worth', href: '/blog/mortgage-for-your-home', text: 'Pre-approval, rates and down payments explained before you start shopping.' },
  { title: 'Home Staging', img: 'team-bg', href: '/contact', text: 'Our staging service styles your home so it photographs well and sells faster.' },
  { title: 'Pre-Construction Access', img: 'precon-ap00262', href: '/pre-construction', text: 'Townhomes, detached homes and condos from GTA builders, often before public launch.' },
];

export function Support() {
  return (
    <section className="bg-[#15161a] pb-16 text-white md:pb-20">
      <div className={`${wrap} grid gap-8 border-t border-white/10 pt-14 md:grid-cols-2 md:pt-16`}>
        <h2 className="font-modern text-[clamp(2.4rem,5vw,4.4rem)] font-light leading-[1] tracking-tight">
          Support beyond<br /><span className="text-white/40">buying and selling</span>
        </h2>
        <div className="md:pt-3">
          <p className="max-w-[480px] text-[15px] leading-7 text-white/70">
            A move involves more than a sale. We connect you with mortgage advice, staging and new-build projects, so everything is handled in one place.
          </p>
          <Link href="/contact" className={`${pillLine} mt-6`}>Get started <Arrow className="h-4 w-4" /></Link>
        </div>
      </div>
      <ul className={`${wrap} mt-14 grid gap-5 md:grid-cols-3`}>
        {support.map((c) => (
          <li key={c.title}>
            <Link href={c.href} className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden p-7 md:aspect-[4/5.4]">
              <Photo name={c.img} alt="" className="!absolute inset-0" imgClass="transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/70" />
              <h3 className="relative max-w-[260px] font-modern text-[clamp(1.6rem,2.4vw,2.2rem)] font-light leading-[1.05] tracking-tight">{c.title}</h3>
              <div className="relative">
                <p className="max-w-[300px] text-[14px] leading-6 text-white/80">{c.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-wider">Learn more <Arrow className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Our team (homepage): the first four agents on white, in the same style as the
// other sections. The classic black TeamSection is still used on the Contact page.
export function Team() {
  const team = getTeam();
  // Everyone with a photo, in the admin's order (up to 24), then the rest if there are too few.
  const withPhoto = team.map((m) => ({ m, photo: media(`team-${m.slug}`) }));
  const shown = [...withPhoto.filter((x) => x.photo), ...withPhoto.filter((x) => !x.photo)].slice(0, 24);
  return (
    <section id="team" className="pb-14 pt-10 md:pb-16 md:pt-12">
      <SectionHead kicker="Meet the team" title="Our agents" href="/our-team" linkLabel={`All ${team.length} agents`} />
      {/* Sliding row: moves on its own, arrows below, swipe on phones. Agents with a photo first. */}
      <div className={wrap}>
        <Carousel label="our agents" auto={3200} itemClass="w-[72%] sm:w-[calc((100%-35px)/2)] md:w-[calc((100%-70px)/3)] lg:w-[calc((100%-105px)/4)]">
          {shown.map(({ m, photo }) => (
            <div key={m.slug} className="group">
              {/* Social icons appear when the photo is clicked/tapped (AgentPhoto) */}
              <AgentPhoto
                name={m.name}
                photo={photo}
                links={agentSocial(m).map(([k, href, own]) => [k, href, own ? `${m.name} on ${k}` : `Get Home Realty on ${k}`])}
              />
              <Link href={`/profile/${m.slug}`} className="mt-4 block">
                <p className="font-modern text-[19px] font-normal tracking-tight text-[#111] group-hover:text-brand">{m.name}</p>
                <p className="mt-0.5 text-[13px] text-muted">{m.role}</p>
              </Link>
              {m.phone && (
                <a href={`tel:+${String(m.phone).replace(/\D/g, '')}`} className="mt-1.5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111] transition hover:text-brand" aria-label={`Call ${m.name}: ${m.phone}`}>
                  <Phone className="h-3.5 w-3.5 text-brand" />{m.phone}
                </a>
              )}
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

const Star = ({ className = '' }) => (
  <svg viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" /></svg>
);
const Stars = ({ className = 'h-4 w-4', n = 5 }) => (
  <span className="flex gap-0.5 text-[#f5b301]" aria-label={`${n} out of 5 stars`}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} className={`${className} ${i < n ? '' : 'text-[#e2e2e6]'}`} />)}</span>
);
const short = (t, n = 230) => (t.length > n ? `${t.slice(0, t.lastIndexOf(' ', n)).replace(/[\s,.;:]+$/, '')}…` : t).replace(/\s+/g, ' ');

// Google's multicolour "G".
const GoogleG = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden>
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

// Where a review came from (admin > Testimonials > Source). Imported reviews count as Google.
const sourceOf = (t) => t.source || (t.submitted ? 'Website' : 'Google');

function ReviewCard({ t }) {
  const src = sourceOf(t);
  return (
    <figure className="flex w-[290px] shrink-0 flex-col rounded-[22px] border border-[#111]/[0.06] bg-white p-6 shadow-[0_10px_30px_-12px_rgba(17,17,17,.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(17,17,17,.28)] md:w-[360px] md:p-7">
      <Stars n={Number(t.stars) || 5} />
      <blockquote className="mt-4 flex-1 text-[15px] leading-[1.65] text-[#333]">“{short(t.text, 210)}”</blockquote>
      <figcaption className="mt-6 flex items-center justify-between gap-3">
        <span className="truncate text-[15px] font-bold text-[#111]">{t.name}</span>
        <span className="flex shrink-0 items-center gap-1.5 text-[13px] text-[#6b6b6b]">
          {src === 'Google' ? <GoogleG /> : null}
          {src}
        </span>
      </figcaption>
    </figure>
  );
}

// Two rows of review cards drifting in opposite directions (pause on hover).
// Each row is rendered twice side by side so the loop is seamless.
function ReviewRow({ items, reverse }) {
  return (
    <div className={`rv-row overflow-hidden py-3 ${reverse ? 'rv-rev' : ''}`}>
      <div className="rv-track flex">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-5 pr-5 md:gap-6 md:pr-6" aria-hidden={copy ? true : undefined}>
            {items.map((t, i) => <ReviewCard key={i} t={t} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Reviews() {
  const { rating } = getSite();
  const all = getTestimonials().filter((t) => t.text && t.text.length >= 120);
  const picks = all.slice(0, 16);
  const rows = [picks.filter((_, i) => i % 2 === 0), picks.filter((_, i) => i % 2 === 1)];
  return (
    <section id="reviews" className="relative scroll-mt-40 overflow-hidden bg-[#f4f2ee] py-14 md:py-20">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand/[0.06] blur-3xl" aria-hidden />
      <div className={`${wrap} relative grid items-end gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16`}>
        <div>
          <p className={`${label} flex items-center gap-3 text-muted`}><span className="h-px w-8 bg-brand" aria-hidden />Reviews</p>
          <h2 className="mt-5 font-modern text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.05] tracking-tight text-[#111]">
            Real people, <span className="text-brand">real moves.</span>
          </h2>
          <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-muted">
            Families across the GTA trusted us with their biggest decision. Here is what they say about working with our agents.
          </p>
        </div>
        <div className="rounded-3xl bg-white p-7 shadow-[0_20px_50px_-20px_rgba(17,17,17,.25)] md:p-8">
          <div className="flex items-center gap-5">
            {rating?.score ? (
              <>
                <span className="font-modern text-[64px] font-light leading-none tracking-tight text-[#111]">{rating.score.toFixed(1)}</span>
                <span>
                  <Stars className="h-5 w-5" />
                  <span className="mt-2 block text-[14px] text-muted">{rating.count ? `${rating.count} ${rating.source || 'Google'} reviews` : `${rating.source || 'Google'} rating`}</span>
                </span>
              </>
            ) : (
              <span>
                <Stars className="h-5 w-5" />
                <span className="mt-2 block text-[14px] text-muted">{getTestimonials().length}+ client reviews</span>
              </span>
            )}
          </div>
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#111]/[0.07] bg-[#fafafa] px-4 py-3">
            <GoogleG className="h-8 w-8 shrink-0" />
            <span className="leading-tight">
              <span className="block text-[15px] font-semibold text-[#111]">Google Reviews</span>
              <span className="block text-[13px] text-muted">Rated by our clients across the GTA</span>
            </span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/testimonials" className={pillDark}>All reviews <Arrow className="h-4 w-4" /></Link>
            <Link href="/testimonials#submit" className={`${pill} border border-[#111]/15 text-[#111] hover:border-brand hover:text-brand`}>Write a review</Link>
          </div>
        </div>
      </div>
      <div className="relative mt-14 md:mt-16 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <ReviewRow items={rows[0]} />
        <ReviewRow items={rows[1]} reverse />
      </div>
    </section>
  );
}

const resources = [
  { slug: 'sellers-guide', title: "Seller's Guide", img: 'guide-sellers', text: 'Common selling mistakes and how to avoid them.' },
  { slug: 'first-time-buyers', title: 'First Time Buyers', img: 'precon-ap00020', text: 'What to know before buying your first home in Ontario.' },
  { slug: 'mortgage-for-your-home', title: 'Mortgage For Your Home', img: 'tile-home-worth', text: 'Compare mortgage options and plan your budget.' },
];

// The Buyer's Guide steps (headings of /blog/buyers-guide), shortened.
const buyerSteps = ['Set your priorities and plan', 'Talk to a real estate agent', 'Get pre-qualified for a mortgage', 'Search homes and find the one', 'Make an offer and negotiate', 'Secure your financing', 'Close the deal'];

export function Resources() {
  return (
    <section className="bg-white pb-14 pt-6 md:pb-20 md:pt-8">
      {/* Heading banner: soft gradient card so the section start doesn't look empty */}
      <div className={wrap}>
        <div className="relative grid items-center gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#fff4f2] via-[#fdeef0] to-[#fff3e6] px-7 py-10 md:grid-cols-2 md:gap-10 md:px-12 md:py-12">
          <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[#ffc9cf] opacity-60 blur-[90px]" aria-hidden />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[#ffd9b5] opacity-60 blur-[90px]" aria-hidden />
          <div className="relative">
            <p className={`${label} flex items-center gap-3 text-brand`}><span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#ff4d5a] to-brand" aria-hidden />Learn before you move</p>
            <h2 className="mt-4 font-modern text-[clamp(2.4rem,5vw,4.4rem)] font-light leading-[0.95] tracking-tight text-[#111]">
              Blog <span className="text-brand">&amp;</span><br /><span className="bg-gradient-to-r from-[#ff4d5a] via-brand to-[#8e0c18] bg-clip-text font-normal text-transparent">Resources</span>
            </h2>
          </div>
          <div className="relative">
            <p className="max-w-[460px] text-[15.5px] leading-7 text-[#444]">Guides for buyers and sellers, mortgage basics and GTA market news, written by our team.</p>
            <Link href="/real-estate-news" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e8323f] to-brand-dark px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(196,20,36,0.3)] transition hover:-translate-y-0.5">View all <Arrow className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>

      {/* Featured guide: photo beside the guide's steps in order */}
      <div className={`${wrap} mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16`}>
        <Link href="/blog/buyers-guide" className="group block overflow-hidden rounded-2xl" aria-label="Read the Buyer's Guide">
          <Photo name="guide-buyers" alt="A couple holding the keys to their new home" className="aspect-[27/16]" imgClass="transition duration-700 group-hover:scale-105" />
        </Link>
        <div>
          <p className={`${label} text-muted`}>Featured guide</p>
          <h3 className="mt-3 font-modern text-[clamp(1.8rem,3vw,2.7rem)] font-light leading-[1.1] tracking-tight text-[#111]">Buyer&apos;s Guide: buying a home in the GTA</h3>
          <p className="mt-3 text-[15px] leading-7 text-muted">Seven steps from planning to closing day.</p>
          <ol className="mt-6 grid gap-x-6 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4">
            {buyerSteps.map((t, i) => (
              <li key={t} className="flex items-center gap-3 border-t border-[#111]/10 py-3 text-[15px] text-[#111]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-[12px] font-semibold text-white">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
          <Link href="/blog/buyers-guide" className={`${pillRed} mt-7`}>Read the guide <Arrow className="h-4 w-4" /></Link>
        </div>
      </div>

      <ul className={`${wrap} mt-16 grid gap-10 border-t border-[#111]/10 pt-12 md:grid-cols-3`}>
        {resources.map((r) => (
          <li key={r.slug}>
            <Link href={`/blog/${r.slug}`} className="group block">
              <Photo name={r.img} alt="" className="aspect-[16/10]" imgClass="transition duration-700 group-hover:scale-105" />
              <h3 className="mt-5 font-modern text-[22px] font-normal tracking-tight text-[#111] group-hover:text-brand">{r.title}</h3>
              <p className="mt-1 text-[14px] text-muted">{r.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Client review videos (admin > Client review videos). Hidden until some are added.
export function ReviewVideos() {
  const list = getReviewVideos();
  if (!list.length) return null;
  const site = getSite();
  const points = [
    ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75', 'Real clients', 'Families we have helped across the GTA'],
    ['M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', 'Buying and selling', 'New homes, first homes and sold signs'],
    ['M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z', 'Personal guidance', 'With you from start to finish'],
  ];
  return (
    <section id="videos" className="scroll-mt-40 bg-[#f7f3ee] py-14 md:py-20">
      <div className={`${wrap} text-center`}>
        <p className={`${label} inline-flex items-center gap-3 text-muted`}><span className="h-px w-8 bg-brand" aria-hidden />Client stories<span className="h-px w-8 bg-brand" aria-hidden /></p>
        <h2 className="mt-4 font-modern text-[clamp(2rem,4.2vw,3.6rem)] font-light leading-[1.08] tracking-tight text-[#111]">
          Hear it from <span className="text-brand">our clients</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-relaxed text-muted">Real families sharing the moment they got their keys or sold their home with Get Home Realty.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className={pillRed}>Book a free consultation <Arrow className="h-4 w-4" /></Link>
          <Link href="/featured-videos" className={`${pill} border border-[#111]/15 bg-white text-[#111] hover:border-brand hover:text-brand`}>All client videos</Link>
          {site.social.instagram && (
            <a href={site.social.instagram} target="_blank" rel="noopener" className={`${pill} border border-[#111]/15 bg-white text-[#111] hover:border-brand hover:text-brand`}>More on Instagram</a>
          )}
        </div>
        <ul className="mx-auto mt-10 grid max-w-[1000px] gap-4 text-left sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#111]/10">
          {points.map(([d, t, sub]) => (
            <li key={t} className="flex items-center gap-3 sm:justify-center sm:px-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
              </span>
              <span className="leading-tight">
                <span className="block text-[14px] font-semibold text-[#111]">{t}</span>
                <span className="mt-0.5 block text-[12.5px] text-muted">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      {/* Wider than the rest of the page so 6 cards fit in one row on large screens */}
      <div className="mx-auto mt-10 w-full max-w-[1760px] px-5 md:px-10">
        <Carousel label="client review videos" boxed itemClass="w-[82%] sm:w-[calc((100%-35px)/2)] lg:w-[calc((100%-105px)/4)] xl:w-[calc((100%-140px)/5)] 2xl:w-[calc((100%-175px)/6)]">
          {list.map((v, i) => <ReviewVideoCard key={i} v={v} />)}
        </Carousel>
      </div>
    </section>
  );
}

export function ClosingCta() {
  const site = getSite();
  const fullAddress = getFullAddress();
  const vid = video('hero');
  return (
    <section id="get-in-touch" className="relative -mb-8 overflow-hidden md:-mb-12 bg-[#0e0f12] text-white">
      {vid ? (
        <LazyVideo className="absolute inset-0 h-full w-full object-cover opacity-45" src={vid} small={video('hero-mobile')} poster={media('hero-sm') || media('hero')} />
      ) : (
        <Photo name="hero" className="!absolute inset-0 opacity-45" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-[#0e0f12]" />
      {/* Soft red glow behind the contact strip, same red as the header bar */}
      <div className="pointer-events-none absolute -bottom-48 left-1/2 h-[420px] w-[min(900px,120%)] -translate-x-1/2 rounded-full bg-brand/30 blur-[120px]" aria-hidden />
      <div className={`${wrap} relative pt-20 text-center md:pt-24`}>
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff4d5a]" />Free consultation · No pressure
        </span>
        <h2 className="font-modern text-[clamp(2.6rem,6.5vw,5.8rem)] font-light leading-[1] tracking-tight">Let&apos;s get you <span className="bg-gradient-to-r from-[#ff5a66] to-brand bg-clip-text font-semibold text-transparent">home.</span></h2>
        <p className="mx-auto mt-5 max-w-[520px] text-[16px] text-white/75">Book a free, no-pressure consultation with a Get Home Realty agent.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className={pillRed}>Book a consultation <Arrow className="h-4 w-4" /></Link>
          <a href={site.phoneHref} className={pillLine}>{site.phone}</a>
        </div>
      </div>
      {/* Ways to reach us, in a glass strip along the bottom */}
      <div className={`${wrap} relative mt-12 md:mt-14`}>
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/15 border-t-brand bg-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md [border-top-width:3px] sm:grid-cols-2 lg:grid-cols-4">
        {[
          [Phone, 'Call us', site.phone, site.phoneHref],
          [WhatsApp, 'WhatsApp', site.mobile, site.whatsapp],
          [Mail, 'Email', site.emailLabel, `mailto:${site.email}`],
          [Pin, 'Visit the office', fullAddress, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`],
        ].map(([I, k, v, href]) => (
          <li key={k} className="bg-[#0e0f12]/55">
            <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})} className="group flex h-full items-center gap-4 p-5 transition hover:bg-white/10 md:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#e8323f] to-brand-dark text-white shadow-[0_6px_16px_rgba(196,20,36,0.45)] transition group-hover:scale-110"><I className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">{k}</span>
                <span className="mt-0.5 block text-[15px] font-medium leading-snug text-white">{v}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      </div>
      <div className="pb-12 md:pb-16" />
    </section>
  );
}
