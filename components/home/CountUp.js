'use client';
import { useEffect, useState } from 'react';

// Counts a figure like "1500+", "10+" or "4.9" up from zero once, after `delay` ms.
// The server renders the final figure, so it reads correctly without JavaScript
// and for search engines; people who prefer reduced motion see it straight away.
// Safe to run twice (React dev mode mounts effects twice): each run restarts the
// count, and cleanup always puts the final figure back, so it can never stick at 0.
export default function CountUp({ value, delay = 0, duration = 1600 }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const m = String(value).match(/^([^\d]*)([\d,.]+)(.*)$/);
    if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const [, pre, num, post] = m;
    const target = Number(num.replace(/,/g, ''));
    const decimals = num.includes('.') ? num.split('.')[1].length : 0;
    const commas = num.includes(',');
    const fmt = (n) => pre + (decimals ? n.toFixed(decimals) : commas ? Math.round(n).toLocaleString('en-CA') : String(Math.round(n))) + post;
    let raf;
    setShown(fmt(0));
    const t = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, Math.max(0, (now - start) / duration));
        setShown(p >= 1 ? value : fmt(target * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); setShown(value); };
  }, [value, delay, duration]);
  return <span className="tabular-nums">{shown}</span>;
}
