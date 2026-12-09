import { getSite } from '@/lib/content';
import { media, video } from '@/lib/media';
import { LogoMark } from '../Logo';
import HeroSkyline from '../HeroSkyline';
import { Phone, Mail, WhatsApp } from '../Icons';
import ClientBadge from './ClientBadge';
import HeroRotator from './HeroRotator';

// Full-screen hero like the current site: city video or photo behind big
// shadowed headline text, and the white "WE ARE" contact strip bottom-left.
// Media: public/images/hero.mp4 (video) or public/images/hero.jpg (photo).
export default function Hero() {
  const site = getSite();
  const vid = video('hero');
  const small = video('hero-mobile');
  const img = media('hero');
  return (
    <section className="relative flex h-[calc(100svh-80px)] min-h-[520px] sm:h-[calc(100svh-96px)] xl:h-[calc(100svh-137px)] items-center justify-center overflow-hidden bg-[#0d1422] text-white">
      {vid ? (
        // Phones get the lighter 720p clip (hero-mobile.mp4) when it exists; larger screens get the HD one.
        <video className="hero-drift absolute inset-0 h-full w-full object-cover" poster={img || undefined} autoPlay muted loop playsInline aria-hidden>
          {small && <source src={small} media="(max-width: 767px)" type="video/mp4" />}
          <source src={vid} type="video/mp4" />
        </video>
      ) : img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img} alt="" className="hero-drift absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b4a73] via-[#1a2b45] to-[#0d1422]">
          <HeroSkyline />
        </div>
      )}
      {/* Darker in the middle so the headline reads over bright skyline frames. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(0,0,0,.55),rgba(0,0,0,.28)_70%,rgba(0,0,0,.18))]" aria-hidden />

      {/* --h is the size of the top line. It follows the screen width on phones and the
          hero's height on short laptop screens, so the text never runs into the badge or the
          WE ARE strip. The other lines are fixed fractions of it, so the proportions hold. */}
      <div
        className="relative z-10 w-full max-w-[1200px] px-5 pb-36 text-center md:pb-[120px] md:pt-[140px]"
        style={{ '--h': 'clamp(2.2rem, min(11vw, calc((100svh - 430px) / 4.2)), 5.4rem)' }}
      >
        <h1 className="font-display font-bold uppercase">
          <span className="rise hero-shadow block text-balance text-[length:var(--h)] leading-[1.05] tracking-[0.02em]" style={{ animationDelay: '.2s' }}>
            Real Estate Brokerage
          </span>
          <span className="rise hero-shadow mt-[0.3em] block text-[length:calc(var(--h)*.74)] normal-case leading-[1.15]" style={{ animationDelay: '.9s' }}>
            For All Your
          </span>
          <span className="rise hero-shadow block text-[length:calc(var(--h)*.89)] normal-case leading-[1.15] text-[#e3192b]" style={{ animationDelay: '1.5s' }}>
            Real Estate Needs
          </span>
        </h1>
        <span className="rise mx-auto mt-[calc(var(--h)*.3)] block h-[3px] w-16 bg-brand" style={{ animationDelay: '2s' }} aria-hidden />
        <div className="rise mx-auto mt-[calc(var(--h)*.22)] max-w-4xl font-display text-[length:clamp(1.05rem,calc(var(--h)*.4),2.1rem)] font-medium uppercase leading-snug tracking-wide" style={{ animationDelay: '2.2s' }}>
          <HeroRotator
            className="hero-shadow"
            lines={[
              'Residential\u00a0 | \u00a0Commercial\u00a0 | \u00a0Pre-Construction',
              'Buy\u00a0 | \u00a0Sell\u00a0 | \u00a0Rent\u00a0 | \u00a0Invest',
              `${site.address.street}, ${site.address.city}`,
            ]}
          />
        </div>
      </div>

      {/* Clients badge: top-right on desktop, bottom-centre on phones (where the WE ARE strip is hidden). */}
      <ClientBadge className="absolute bottom-5 left-1/2 z-10 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 md:w-auto md:max-w-none md:bottom-auto md:left-auto md:right-8 md:top-8 md:translate-x-0" />

      {/* WE ARE strip */}
      <div
        className="absolute bottom-0 left-0 z-10 hidden h-[130px] bg-white pl-[50px] pr-28 text-ink shadow-xl md:flex md:items-center md:gap-6 [&_img]:!h-[80px]"
        style={{ clipPath: 'polygon(0 0, 88% 0, 100% 100%, 0 100%)' }}
      >
        <span className="font-head text-lg font-extrabold uppercase tracking-wider text-[#6d6d6d] [writing-mode:vertical-rl] rotate-180">We are</span>
        <LogoMark />
        <span className="h-16 w-px bg-ink/20" />
        <ul className="space-y-1 text-[13px] font-semibold">
          <li><a href={site.phoneHref} className="flex items-center gap-2 hover:text-brand"><Phone className="h-3.5 w-3.5 text-brand" />{site.phone}</a></li>
          <li><a href={site.whatsapp} className="flex items-center gap-2 hover:text-brand"><WhatsApp className="h-3.5 w-3.5 text-brand" />{site.mobile}</a></li>
          <li><a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-brand"><Mail className="h-3.5 w-3.5 text-brand" />{site.emailLabel}</a></li>
        </ul>
      </div>
    </section>
  );
}
