import { useEffect, useRef } from 'react';
import { drawDemo } from '../lib/demos.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/* Canvas host for the procedural build plates. Loops while `active`; otherwise
   paints one poster frame at t = 0.9 s. Under reduced motion it always paints
   that single frame and stops. */
export default function MiniDemo({ kind, active = false, className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let running = true;

    const paint = (t) => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w < 2 || h < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const bw = Math.round(w * dpr);
      const bh = Math.round(h * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawDemo(kind, ctx, w, h, t);
    };

    const animate = active && !reduce;
    paint(0.9);
    let start = performance.now();
    const loop = (now) => {
      if (!running) return;
      raf = window.requestAnimationFrame(loop);
      paint(((now - start) / 1000) % 60);
    };
    if (animate) raf = window.requestAnimationFrame(loop);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      let rt = 0;
      ro = new ResizeObserver(() => {
        window.clearTimeout(rt);
        rt = window.setTimeout(() => {
          if (!animate) paint(0.9);
        }, 60);
      });
      ro.observe(canvas);
    }

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
    };
  }, [kind, active, reduce]);

  return (
    <canvas
      ref={ref}
      className={`mini-demo ${className}`}
      data-demo={kind}
      data-active={active ? '1' : '0'}
      aria-hidden="true"
    />
  );
}
