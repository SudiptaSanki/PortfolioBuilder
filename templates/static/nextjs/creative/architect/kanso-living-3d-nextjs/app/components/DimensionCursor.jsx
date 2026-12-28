'use client';

import { useEffect, useRef, useState } from 'react';

/* Precision dimension crosshair for fine-pointer desktops: full-width and
   full-height guide hairlines, a coordinate ring around the pointer, and a
   live X / Y readout that names the control beneath it. Disabled on touch,
   narrow screens, and whenever the pointer is coarse. */
export default function DimensionCursor() {
  const [enabled, setEnabled] = useState(false);
  const hRef = useRef(null);
  const vRef = useRef(null);
  const ringRef = useRef(null);
  const tagRef = useRef(null);
  const xyRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const apply = () => setEnabled(fine.matches && window.innerWidth >= 1024);
    apply();
    fine.addEventListener?.('change', apply);
    window.addEventListener('resize', apply);
    return () => {
      fine.removeEventListener?.('change', apply);
      window.removeEventListener('resize', apply);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    root.classList.add('has-dimcursor');

    let raf = 0;
    let px = 0;
    let py = 0;

    const paint = () => {
      raf = 0;
      const x = px;
      const y = py;
      if (hRef.current) hRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
      if (vRef.current) vRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (tagRef.current) tagRef.current.style.transform = `translate3d(${x + 22}px, ${y + 20}px, 0)`;
      if (xyRef.current) {
        xyRef.current.textContent = `X ${String(Math.max(0, Math.round(x))).padStart(4, '0')} · Y ${String(Math.max(0, Math.round(y))).padStart(4, '0')}`;
      }
    };

    const onMove = (e) => {
      px = e.clientX;
      py = e.clientY;
      const t = e.target instanceof Element ? e.target.closest('a, button, input, select, textarea, [data-hover]') : null;
      const ring = ringRef.current;
      if (ring) {
        ring.classList.toggle('is-active', !!t);
        ring.classList.toggle('is-text', !!t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName));
      }
      if (tagRef.current) {
        let label = 'PLAN';
        if (t) {
          label = t.getAttribute('data-cursor') || (t.tagName === 'INPUT' ? 'SET' : 'OPEN');
        }
        const lab = tagRef.current.querySelector('b');
        if (lab) lab.textContent = label;
      }
      root.classList.add('has-dimcursor');
      if (wrapRef.current) wrapRef.current.classList.add('is-live');
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      if (ringRef.current) ringRef.current.classList.remove('is-active');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
      root.classList.remove('has-dimcursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="dimcursor" aria-hidden="true" data-testid="dimension-cursor" ref={wrapRef}>
      <span className="dimcursor__line dimcursor__line--h" ref={hRef} />
      <span className="dimcursor__line dimcursor__line--v" ref={vRef} />
      <div className="dimcursor__ring" ref={ringRef}>
        <i /><i /><i /><i />
      </div>
      <div className="dimcursor__tag" ref={tagRef}>
        <b>PLAN</b>
        <span ref={xyRef}>X 0000 · Y 0000</span>
      </div>
    </div>
  );
}
