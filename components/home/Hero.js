import { site } from '@/lib/site';
import { media, video } from '@/lib/media';
import { LogoMark } from '../Logo';
import { Phone, Mail, WhatsApp } from '../Icons';

// Hero exactly like the current site: the brokerage promo video ($2 Billion+ sold,
// 10+ years, 1500+ happy clients) at full width and its own 1600x596 shape, with the
// white "WE ARE" contact strip over its bottom-left corner. On phones the strip
// would cover the video, so the same details sit under it instead (as on the live site).
// Media: public/images/hero.mp4 (video) and public/images/hero.jpg (its first frame).
export default function Hero() {
  const vid = video('hero');
  const img = media('hero');
  const contacts = (
    <ul className="space-y-1 text-[13px] font-semibold">
      <li><a href={site.phoneHref} className="flex items-center gap-2 hover:text-brand"><Phone className="h-3.5 w-3.5 text-brand" />{site.phone}</a></li>
      <li><a href={site.whatsapp} className="flex items-center gap-2 hover:text-brand"><WhatsApp className="h-3.5 w-3.5 text-brand" />{site.mobile}</a></li>
      <li><a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-brand"><Mail className="h-3.5 w-3.5 text-brand" />{site.emailLabel}</a></li>
    </ul>
  );
  return (
    <section className="relative bg-[#0d1422]">
      <h1 className="sr-only">Get Home Realty: Real Estate Brokerage for All Your Real Estate Needs in Mississauga, Brampton, Toronto and the GTA</h1>
      <div className="relative aspect-[1600/596] w-full overflow-hidden">
        {vid ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={vid}
            poster={img || undefined}
            autoPlay
            muted
            loop
            playsInline
            aria-label="Get Home Realty: $2 Billion+ sold in real estate, 10+ years of real estate experience, 1500+ happy clients"
          />
        ) : img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt="Get Home Realty: $2 Billion+ sold in real estate" className="absolute inset-0 h-full w-full object-cover" />
        ) : null}
      </div>

      {/* WE ARE strip: over the video from tablets up. */}
      <div
        className="absolute bottom-0 left-0 z-10 hidden h-[110px] bg-white pl-[40px] pr-28 text-ink shadow-xl md:flex md:items-center md:gap-6 xl:h-[130px] xl:pl-[50px] [&_img]:!h-[64px] xl:[&_img]:!h-[80px]"
        style={{ clipPath: 'polygon(0 0, 88% 0, 100% 100%, 0 100%)' }}
      >
        <span className="font-head text-lg font-extrabold uppercase tracking-wider text-[#6d6d6d] [writing-mode:vertical-rl] rotate-180">We are</span>
        <LogoMark />
        <span className="h-16 w-px bg-ink/20" />
        {contacts}
      </div>

      {/* Phones: the same details under the video. */}
      <div className="flex items-center justify-center gap-5 bg-white px-4 py-4 text-ink shadow-sm md:hidden [&_img]:!h-[52px]">
        <LogoMark />
        <span className="h-12 w-px bg-ink/20" />
        {contacts}
      </div>
    </section>
  );
}
