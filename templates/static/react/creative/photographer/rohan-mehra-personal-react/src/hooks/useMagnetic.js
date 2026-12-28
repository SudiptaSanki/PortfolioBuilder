import { useEffect } from 'react';
import { detectFinePointer } from './useFinePointer.js';

/* Magnetic hover — elements marked with [data-magnetic] lean toward the pointer
   while it is inside them. Transform only, so layout never shifts. Skipped on
   coarse pointers and under prefers-reduced-motion. */
export function useMagnetic(rootRef, { strength = 0.32, max = 11, enabled = true } = {}) {
  useEffect(() => {
    if (!enabled) return undefined;
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    if (!detectFinePointer()) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const root = rootRef?.current;
    if (!root) return undefined;

    const nodes = Array.from(root.querySelectorAll('[data-magnetic]'));
    if (!nodes.length) return undefined;

    const cleanups = nodes.map((node) => {
      let raf = 0;
      const reset = () => {
        if (raf) window.cancelAnimationFrame(raf);
        node.style.setProperty('--mag-x', '0px');
        node.style.setProperty('--mag-y', '0px');
        node.classList.remove('is-magnet');
      };
      const onMove = (e) => {
        if (e.pointerType === 'touch') return;
        const rect = node.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const x = Math.max(-max, Math.min(max, dx * strength));
        const y = Math.max(-max, Math.min(max, dy * strength));
        if (raf) window.cancelAnimationFrame(raf);
        raf = window.requestAnimationFrame(() => {
          node.style.setProperty('--mag-x', `${x.toFixed(1)}px`);
          node.style.setProperty('--mag-y', `${y.toFixed(1)}px`);
          node.classList.add('is-magnet');
        });
      };
      node.addEventListener('pointerenter', onMove);
      node.addEventListener('pointermove', onMove);
      node.addEventListener('pointerleave', reset);
      node.addEventListener('blur', reset);
      return () => {
        if (raf) window.cancelAnimationFrame(raf);
        node.removeEventListener('pointerenter', onMove);
        node.removeEventListener('pointermove', onMove);
        node.removeEventListener('pointerleave', reset);
        node.removeEventListener('blur', reset);
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, [rootRef, strength, max, enabled]);
}
