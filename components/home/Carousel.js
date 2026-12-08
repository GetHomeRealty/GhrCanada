'use client';
import { useEffect, useRef } from 'react';
import { Arrow } from '../Icons';

// Horizontal slider with ← → buttons (swipe works on phones too).
// `auto` (milliseconds) moves it one card at a time by itself, back to the start
// after the last card. It waits while the pointer or keyboard focus is on it.
export default function Carousel({ children, label, boxed = false, auto = 0, itemClass = 'w-[85%] sm:w-[calc((100%-35px)/2)] lg:w-[calc((100%-105px)/4)]' }) {
  const ref = useRef(null);
  const move = (dir) => {
    const el = ref.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' });
  };
  const paused = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!auto || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => {
      if (paused.current || document.hidden) return;
      const card = el.firstElementChild;
      if (!card || el.scrollWidth <= el.clientWidth) return;
      const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0);
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      if (atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: step, behavior: 'smooth' });
    }, auto);
    return () => clearInterval(id);
  }, [auto]);
  const hold = (v) => () => { paused.current = v; };
  const btn = boxed
    ? 'flex h-11 w-12 items-center justify-center border border-ink/15 hover:bg-brand hover:text-white'
    : 'p-2.5 hover:text-brand';
  return (
    <div onMouseEnter={hold(true)} onMouseLeave={hold(false)} onFocus={hold(true)} onBlur={hold(false)} onTouchStart={hold(true)} onTouchEnd={hold(false)}>
      <div ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-[35px] overflow-x-auto pb-2" role="region" aria-label={label} tabIndex={0}>
        {[].concat(children).map((c, i) => (
          <div key={i} className={`shrink-0 snap-start ${itemClass}`}>{c}</div>
        ))}
      </div>
      <div className={`mt-6 flex justify-center ${boxed ? '' : 'gap-1'}`}>
        <button type="button" onClick={() => move(-1)} className={btn} aria-label={`Previous ${label}`}><Arrow left className="h-4 w-4" /></button>
        <button type="button" onClick={() => move(1)} className={btn} aria-label={`Next ${label}`}><Arrow className="h-4 w-4" /></button>
      </div>
    </div>
  );
}
