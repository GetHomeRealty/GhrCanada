'use client';
import { useEffect, useRef } from 'react';

// Plays a reveal once, the first time the block comes into view (no scroll
// scrubbing). Sets data-state="wait" after load, then "in" when visible, so
// children style themselves with group-data-[state=wait]:… classes. Without
// JavaScript, or with reduced motion, the attribute is never set and
// everything shows normally.
export default function RevealOnView({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.85 && r.bottom > 0) return undefined; // already on screen: leave it shown
    el.dataset.state = 'wait';
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.dataset.state = 'in'; io.disconnect(); }
    }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`group ${className}`} {...rest}>{children}</Tag>;
}
