'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Chevron } from './ui';

export default function Scroller({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  const go = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(':scope > *');
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: d * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <div className="scroller-wrap">
      <div ref={ref} className="scroller" role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="wrap scroller-ctrl">
        <button className="circle-btn" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous">
          <Chevron dir="left" />
        </button>
        <button className="circle-btn" onClick={() => go(1)} disabled={edge.end} aria-label="Next">
          <Chevron />
        </button>
      </div>
    </div>
  );
}
