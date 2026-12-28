'use client';

import { useEffect, useRef, useState } from 'react';

/* Precision crosshair + coordinate HUD cursor. Desktop fine-pointer only,
   and switched off for reduced-motion or narrow touch layouts. */
export default function HudCursor() {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef(null);
  const xRef = useRef(null);
  const yRef = useRef(null);
  const modeRef = useRef(null);
  const rafRef = useRef(0);
  const posRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setEnabled(fine.matches && !reduce.matches && window.innerWidth > 900);
    };
    sync();
    fine.addEventListener?.('change', sync);
    reduce.addEventListener?.('change', sync);
    window.addEventListener('resize', sync);
    return () => {
      fine.removeEventListener?.('change', sync);
      reduce.removeEventListener?.('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = rootRef.current;
    if (!root) return undefined;
    const body = document.body;
    body.classList.add('hud-on');

    const paint = () => {
      rafRef.current = 0;
      const { x, y } = posRef.current;
      root.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (xRef.current) xRef.current.textContent = String(Math.max(0, Math.round(x))).padStart(4, '0');
      if (yRef.current) yRef.current.textContent = String(Math.max(0, Math.round(y))).padStart(4, '0');
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      posRef.current = { x: e.clientX, y: e.clientY };
      root.classList.add('is-on');
      const target = document.elementFromPoint(e.clientX, e.clientY);
      const interactive = target && target.closest('a, button, input, select, textarea, [role="button"]');
      root.classList.toggle('is-link', !!interactive);
      if (modeRef.current) modeRef.current.textContent = interactive ? 'TARGET' : 'SCAN';
      if (!rafRef.current) rafRef.current = requestAnimationFrame(paint);
    };
    const onDown = () => root.classList.add('is-down');
    const onUp = () => root.classList.remove('is-down');
    const onLeave = () => root.classList.remove('is-on');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      body.classList.remove('hud-on');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="hud" ref={rootRef} data-testid="hud-cursor" aria-hidden="true">
      <span className="hud__h hud__h--x" />
      <span className="hud__h hud__h--y" />
      <span className="hud__ring" />
      <span className="hud__dot" />
      <span className="hud__coords">
        <span className="hud__mode" ref={modeRef}>
          SCAN
        </span>
        <span>
          X <b ref={xRef}>0000</b>
        </span>
        <span>
          Y <b ref={yRef}>0000</b>
        </span>
      </span>
    </div>
  );
}
