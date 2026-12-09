'use client';
import { useState } from 'react';
import { socialIcons } from '../Icons';

// Agent photo on the homepage. The social icons stay hidden until the photo is
// clicked or tapped (click again to hide them); on desktop they also show on
// hover and keyboard focus. The agent's name under the photo opens the profile.
export default function AgentPhoto({ name, photo, links }) {
  const [open, setOpen] = useState(false);
  const show = open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0';
  return (
    <div className="group/p relative overflow-hidden rounded-xl bg-[#f4f2ee] ring-1 ring-[#111]/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${open ? 'Hide' : 'Show'} ${name}'s social links`}
        className="block aspect-[4/5] w-full cursor-pointer"
      >
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt={name} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover/p:scale-105" />
        )}
      </button>
      {/* Dark fade and icons: shown after a click/tap, or on hover/focus with a mouse */}
      <span className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent transition duration-300 ${open ? 'opacity-100' : 'opacity-0'} [@media(hover:hover)]:group-hover/p:opacity-100 group-has-[:focus-visible]/p:opacity-100`} aria-hidden />
      <ul className={`absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5 transition duration-300 sm:bottom-3.5 sm:gap-2.5 ${show} [@media(hover:hover)]:group-hover/p:pointer-events-auto [@media(hover:hover)]:group-hover/p:translate-y-0 [@media(hover:hover)]:group-hover/p:opacity-100 group-has-[:focus-visible]/p:pointer-events-auto group-has-[:focus-visible]/p:translate-y-0 group-has-[:focus-visible]/p:opacity-100`}>
        {links.map(([k, href, label]) => {
          const I = socialIcons[k];
          return (
            <li key={k}>
              <a href={href} target="_blank" rel="noopener" aria-label={label} className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-2 ring-white transition hover:scale-110 hover:bg-brand-dark sm:h-9 sm:w-9">
                <I className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
