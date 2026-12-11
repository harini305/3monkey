'use client';
import { useEffect, useRef } from 'react';

// Muted loop that plays only while on screen, and never under reduced motion.
export function useAmbientVideo() {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () => {
      if (visible && !mq.matches) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && v.preload === 'none') v.preload = 'auto';
      sync();
    });
    io.observe(v);
    mq.addEventListener('change', sync);
    return () => {
      io.disconnect();
      mq.removeEventListener('change', sync);
    };
  }, []);
  return ref;
}
