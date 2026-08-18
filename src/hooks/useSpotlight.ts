import { useEffect, useRef } from 'react';

/**
 * Tracks pointer position over an element and exposes it as --spot-x/--spot-y
 * CSS custom properties for a cursor-following highlight (see .ntg-spotlight).
 * No-ops on touch/coarse pointers and under prefers-reduced-motion.
 */
export function useSpotlight<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    const onPointerMove = (event: Event) => {
      const { clientX, clientY } = event as PointerEvent;
      lastX = clientX;
      lastY = clientY;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--spot-x', `${lastX - rect.left}px`);
        el.style.setProperty('--spot-y', `${lastY - rect.top}px`);
        rafId = 0;
      });
    };

    el.addEventListener('pointermove', onPointerMove);

    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return ref;
}
