'use client';
import { useEffect, useRef, useState } from 'react';

// Counts a figure like "1500+", "10+" or "4.9" up from zero once, after `delay` ms.
// The server renders the final figure, so it reads correctly without JavaScript
// and for search engines; people who prefer reduced motion see it straight away.
export default function CountUp({ value, delay = 0, duration = 1600 }) {
  const m = String(value).match(/^([^\d]*)([\d,.]+)(.*)$/);
  const [shown, setShown] = useState(value);
  const done = useRef(false);
  useEffect(() => {
    if (!m || done.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    done.current = true;
    const [, pre, num, post] = m;
    const target = Number(num.replace(/,/g, ''));
    const decimals = num.includes('.') ? num.split('.')[1].length : 0;
    const fmt = (n) => pre + (decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-CA').replace(/,/g, num.includes(',') ? ',' : '')) + post;
    setShown(fmt(0));
    let raf;
    const t = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, Math.max(0, (now - start) / duration));
        setShown(fmt(target * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <span className="tabular-nums">{shown}</span>;
}
