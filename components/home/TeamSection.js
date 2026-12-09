import Link from 'next/link';
import Bg from '../Bg';
import { Avatar } from '../Cards';
import { getTeam, agentSocial } from '@/lib/content';
import { media } from '@/lib/media';
import { socialIcons } from '../Icons';

// Black "Our Team" band (homepage and Contact page): first four agents.
export default function TeamSection({ className = 'pb-[150px] pt-[50px]' }) {
  const team = getTeam();
  return (
    <section className={`relative overflow-hidden bg-[#131212] text-white ${className}`}>
      <div className="absolute inset-y-0 left-0 w-[40%]">
        <Bg src={media('team-bg')} fallback="from-[#3a3a3a] to-[#161616]" />
      </div>
      <div className="relative mx-auto max-w-[1372px] px-4">
        <div className="mb-[50px]">
          <h2 className="text-[clamp(2rem,3.2vw,46px)] font-medium leading-[55px]">Our Team</h2>
          <p className="mt-1 text-[14px] font-medium uppercase tracking-[3px] md:text-[18px]">Meet our Get Home Realty team</p>
        </div>
        <ul className="grid grid-cols-2 gap-[22px] lg:grid-cols-4">
          {team.slice(0, 4).map((m) => {
            const photo = media(`team-${m.slug}`);
            return (
              <li key={m.slug} className="group border border-[#414141] bg-white pb-[15px] text-center text-black">
                <div className="relative">
                  <Link href={`/profile/${m.slug}`} className="flex aspect-[317/288] items-end justify-center overflow-hidden bg-[#f2f2f2]">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photo} alt={m.name} loading="lazy" className="h-full w-full object-cover object-top" />
                    ) : (
                      <Avatar name={m.name} className="mb-6 h-28 w-28 text-3xl" />
                    )}
                  </Link>
                  {/* Red social circles over the photo, like the current site: they appear when the
                      pointer or keyboard focus is on the card, and are always shown on touch screens. */}
                  <ul className="absolute inset-x-0 bottom-[14px] flex translate-y-2 justify-center gap-[9px] opacity-0 transition duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                    {agentSocial(m).map(([k, href, own]) => {
                      const I = socialIcons[k];
                      return (
                        <li key={k}>
                          <a href={href} target="_blank" rel="noopener" aria-label={own ? `${m.name} on ${k}` : `Get Home Realty on ${k}`} className="flex h-[29px] w-[29px] items-center justify-center rounded-full bg-brand text-white shadow-md transition hover:scale-110 hover:bg-brand-dark">
                            <I className="h-[14px] w-[14px]" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <Link href={`/profile/${m.slug}`} className="block hover:text-brand">
                  <p className="mt-[15px] px-2 text-[18px] font-medium leading-[22px]">{m.name}</p>
                  <p className="mt-[3px] text-[14px] text-[#5c5c5c]">{m.role}</p>
                </Link>
              </li>
            );
          })}
        </ul>
        {/* Same red button as the current site, under the cards on the right. */}
        <Link href="/our-team" className="ml-auto mt-[55px] flex h-[50px] w-[161px] items-center justify-center bg-[#bf0014] text-[15px] font-medium uppercase text-white transition hover:bg-brand-dark">View All</Link>
      </div>
    </section>
  );
}
