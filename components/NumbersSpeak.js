import { getNumbers } from '@/lib/content';
import { media } from '@/lib/media';

// "Numbers Speaks" panel (About and Franchise pages). The current site shows
// this as one 1920x433 picture; this is the same panel built in HTML so the
// text stays sharp and readable on phones.
const icon = {
  money: 'M9 4h6l-1.5 3h-3zM7.5 9.5C5 12 4 15 4 17a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4c0-2-1-5-3.5-7.5zM12 11v8M14 12.5c-.5-.6-1.2-.9-2-.9-1.1 0-2 .6-2 1.4s.9 1.2 2 1.4 2 .6 2 1.4-.9 1.4-2 1.4c-.8 0-1.6-.3-2-.9',
  shop: 'M4 9h16l-1.5-4h-13zM5 9v11h14V9M9 20v-6h6v6M3 9c0 1.1.9 2 2 2s2-.9 2-2c0 1.1.9 2 2 2s2-.9 2-2c0 1.1.9 2 2 2s2-.9 2-2c0 1.1.9 2 2 2s2-.9 2-2',
  people: 'M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM7 20c0-3 2.2-5 5-5s5 2 5 5M2 20c0-2.5 1.6-4 4-4M22 20c0-2.5-1.6-4-4-4',
  roi: 'M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4M12 8v8M14 9.5c-.5-.6-1.2-.9-2-.9-1.1 0-2 .6-2 1.4s.9 1.2 2 1.4 2 .6 2 1.4-.9 1.4-2 1.4c-.8 0-1.6-.3-2-.9',
  map: 'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11zM3 21h18',
  home: 'M3 11 12 4l9 7M5 10v10h14V10M9 20v-5h6v5M12 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3',
};

export default function NumbersSpeak() {
  const numbers = getNumbers();
  // A 'numbers-speak' picture uploaded in the admin replaces the panel on wide screens.
  // On phones that picture shrinks until the text can't be read, so phones get the HTML panel.
  const picture = media('numbers-speak');
  const panel = (
    <section className={`bg-[#f4f4f4] px-4 pb-8 pt-8 md:px-[27px] ${picture ? 'md:hidden' : ''}`}>
      <h2 className="mb-7 text-center text-lg font-bold text-ink">Numbers Speaks</h2>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-[24px]">
        {numbers.map(([n, label, k]) => (
          <li key={label} className="flex aspect-[154/143] flex-col items-center justify-center rounded-[10px] bg-brand px-3 text-center text-white shadow-[0_2px_6px_rgba(0,0,0,.15)]">
            <svg viewBox="0 0 24 24" className="h-[22%] w-[22%]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={icon[k]} />
            </svg>
            <span className="my-[7%] h-px w-3/5 bg-white/50" />
            <span className="text-[clamp(1.1rem,1.6vw,1.5rem)] font-bold leading-none">{n}</span>
            <span className="mt-1 text-[clamp(.75rem,.85vw,.85rem)] uppercase leading-tight">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
  if (!picture) return panel;
  return (
    <>
      {panel}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={picture} alt={`Numbers Speaks: ${numbers.map(([n, label]) => `${n} ${label}`).join(', ')}`} width={1920} height={433} loading="lazy" className="hidden h-auto w-full md:block" />
    </>
  );
}
