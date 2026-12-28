'use client';

import { useEffect, useRef, useState } from 'react';
import { useBench } from './BenchProvider.jsx';

/* Precision optical crosshair + live angle / wavelength readout.
   Desktop fine-pointer only; switched off for reduced-motion and narrow layouts. */
export default function HudCursor() {
  const { angle, readout } = useBench();
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef(null);
  const guideXRef = useRef(null);
  const guideYRef = useRef(null);
  const xRef = useRef(null);
  const yRef = useRef(null);
  const rafRef = useRef(0);
  const posRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(fine.matches && !reduce.matches && window.innerWidth > 900);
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
      if (guideXRef.current) guideXRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
      if (guideYRef.current) guideYRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
      if (xRef.current) xRef.current.textContent = String(Math.max(0, Math.round(x))).padStart(4, '0');
      if (yRef.current) yRef.current.textContent = String(Math.max(0, Math.round(y))).padStart(4, '0');
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      posRef.current = { x: e.clientX, y: e.clientY };
      root.classList.add('is-on');
      if (guideXRef.current) guideXRef.current.classList.add('is-on');
      if (guideYRef.current) guideYRef.current.classList.add('is-on');
      const target = document.elementFromPoint(e.clientX, e.clientY);
      const interactive = target && target.closest('a, button, input, select, textarea, summary, [role="button"]');
      const dragging = target && target.closest('.bench-canvas');
      root.classList.toggle('is-link', !!interactive);
      root.classList.toggle('is-drag', !!dragging && !interactive);
      if (!rafRef.current) rafRef.current = requestAnimationFrame(paint);
    };
    const onDown = () => root.classList.add('is-down');
    const onUp = () => root.classList.remove('is-down');
    const onLeave = () => {
      root.classList.remove('is-on');
      guideXRef.current?.classList.remove('is-on');
      guideYRef.current?.classList.remove('is-on');
    };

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

  const sign = angle > 0 ? '+' : angle < 0 ? '−' : '';
  const angleTxt = `θ ${sign}${Math.abs(angle).toFixed(1)}°`;
  const wlTxt = readout.isWhite ? 'λ white · 400–670 nm' : `λ ${readout.label}`;

  return (
    <>
      <span className="hud-guide hud-guide--x" ref={guideXRef} aria-hidden="true" />
      <span className="hud-guide hud-guide--y" ref={guideYRef} aria-hidden="true" />
      <div className="hud" ref={rootRef} data-testid="hud-cursor" aria-hidden="true">
        <span className="hud__arm hud__arm--t" />
        <span className="hud__arm hud__arm--b" />
        <span className="hud__arm hud__arm--l" />
        <span className="hud__arm hud__arm--r" />
        <span className="hud__ring" />
        <span className="hud__dot" />
        <span className="hud__label" data-testid="hud-readout">
          <span className="hud__theta">{angleTxt}</span>
          <span className="hud__wl">{wlTxt}</span>
          <span className="hud__coords">
            X <b ref={xRef}>0000</b> · Y <b ref={yRef}>0000</b>
          </span>
        </span>
      </div>
    </>
  );
}
