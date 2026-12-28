'use client';

import { useEffect, useRef, useState } from 'react';

/* Solar-flare reticle cursor — desktop fine-pointer only, never under reduced motion.
   A small sun disc inside four flare rays; it opens up over anything clickable. */
export default function ReticleCursor({ reduced }) {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduced) {
      setEnabled(false);
      return undefined;
    }
    const mq = window.matchMedia('(pointer: fine)');
    const apply = () => setEnabled(mq.matches);
    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
    else mq.addListener?.(apply);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', apply);
      else mq.removeListener?.(apply);
    };
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const root = document.documentElement;
    root.classList.add('has-reticle');
    let x = -100;
    let y = -100;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      el.classList.add('is-on');
      const t = e.target instanceof Element ? e.target : null;
      const hot = !!(t && t.closest('button, a, [data-cursor], select, input, textarea, label'));
      el.classList.toggle('is-hot', hot);
    };
    const down = () => el.classList.add('is-down');
    const up = () => el.classList.remove('is-down');
    const leave = () => el.classList.remove('is-on');

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      root.classList.remove('has-reticle');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerleave', leave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ref} className="reticle" data-testid="cursor" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="48" height="48">
        <circle className="reticle__ring" cx="24" cy="24" r="13" />
        <circle className="reticle__core" cx="24" cy="24" r="3.2" />
        <g className="reticle__rays">
          <line x1="24" y1="2" x2="24" y2="9" />
          <line x1="24" y1="39" x2="24" y2="46" />
          <line x1="2" y1="24" x2="9" y2="24" />
          <line x1="39" y1="24" x2="46" y2="24" />
          <line x1="8.5" y1="8.5" x2="13" y2="13" />
          <line x1="35" y1="35" x2="39.5" y2="39.5" />
          <line x1="39.5" y1="8.5" x2="35" y2="13" />
          <line x1="13" y1="35" x2="8.5" y2="39.5" />
        </g>
      </svg>
    </div>
  );
}
