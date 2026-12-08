import { site } from '@/lib/site';
import { media, video } from '@/lib/media';
import { LogoMark } from '../Logo';
import HeroSkyline from '../HeroSkyline';
import { Phone, Mail, WhatsApp } from '../Icons';
import ClientBadge from './ClientBadge';

// Full-screen hero like the current site: city video or photo behind big
// shadowed headline text, and the white "WE ARE" contact strip bottom-left.
// Media: public/images/hero.mp4 (video) or public/images/hero.jpg (photo).
export default function Hero() {
  const vid = video('hero');
  const small = video('hero-mobile');
  const img = media('hero');
  return (
    <section className="relative flex h-[calc(100svh-176px)] min-h-[480px] xl:h-[calc(100svh-227px)] items-center justify-center overflow-hidden bg-[#0d1422] text-white">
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
      <div className="absolute inset-0 bg-black/25" aria-hidden />

      <div className="relative z-10 -mt-16 px-4 text-center">
        <h1 className="font-display font-bold uppercase leading-[1.05]">
          <span className="rise hero-shadow block text-[clamp(2.4rem,6vw,5.2rem)] tracking-wide" style={{ animationDelay: '.2s' }}>
            Real Estate Brokerage
          </span>
          <span className="rise hero-shadow mt-3 block text-[clamp(2rem,5vw,4.4rem)] normal-case" style={{ animationDelay: '.9s' }}>
            For All Your
          </span>
          <span className="rise hero-shadow block text-[clamp(2.2rem,5.6vw,4.9rem)] normal-case text-brand" style={{ animationDelay: '1.5s' }}>
            Real Estate Needs
          </span>
        </h1>
        <div className="rise relative mx-auto mt-6 h-12 max-w-4xl font-display text-[clamp(1.1rem,2.6vw,2.2rem)] uppercase tracking-wide" style={{ animationDelay: '2.2s' }}>
          <div className="rot hero-shadow">
            <p>{site.address.street}, {site.address.city}</p>
            <p>Buy &nbsp;|&nbsp; Sell &nbsp;|&nbsp; Rent &nbsp;|&nbsp; Invest</p>
            <p>Residential &nbsp;|&nbsp; Commercial &nbsp;|&nbsp; Pre-Construction</p>
          </div>
        </div>
      </div>

      {/* Clients badge: top-right on desktop, bottom-centre on phones (where the WE ARE strip is hidden). */}
      <ClientBadge className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap md:bottom-auto md:left-auto md:right-8 md:top-8 md:translate-x-0" />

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
