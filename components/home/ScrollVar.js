'use client';
import { useEffect, useRef } from 'react';

// Writes how far this block has travelled through the screen to the CSS
// variable --sp: 0 when its top enters at the bottom, 1 when its bottom
// leaves at the top. Children animate with it in plain CSS (parallax,
// text reveal), so nothing re-renders while scrolling. Reduced motion: 0.5.
export default function ScrollVar({ as: Tag = 'div', className = '', style, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--sp', '0.5');
      el.dataset.still = 'true';
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh - r.top) / (vh + r.height);
      el.style.setProperty('--sp', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <Tag ref={ref} className={className} style={{ '--sp': 0.5, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
