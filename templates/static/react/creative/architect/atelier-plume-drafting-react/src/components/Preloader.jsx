import { useEffect, useRef, useState } from 'react';

// Drafting compass arc sweep preloader. Skipped entirely under prefers-reduced-motion.
export default function Preloader({ ready, onDone }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 900);
      setPct(Math.round(t * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (pct < 100 || !ready || leaving) return undefined;
    const id = setTimeout(() => setLeaving(true), 110);
    return () => clearTimeout(id);
  }, [pct, ready, leaving]);

  useEffect(() => {
    if (!leaving) return undefined;
    const id = setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        onDone();
      }
    }, 660);
    return () => clearTimeout(id);
  }, [leaving, onDone]);

  return (
    <div className="preload" data-state={leaving ? 'leaving' : 'loading'} aria-hidden="true">
      <div className="preload__panel preload__panel--l" />
      <div className="preload__panel preload__panel--r" />
      <div className="preload__core">
        <svg className="preload__compass" viewBox="0 0 240 176" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle className="preload__guide" cx="120" cy="88" r="62" />
            <path className="preload__arc preload__arc--a" pathLength="1" d="M120 26A62 62 0 0 0 66.4 119" />
            <path className="preload__arc preload__arc--b" pathLength="1" d="M120 26A62 62 0 0 1 173.6 119" />
            <path className="preload__arc preload__arc--c" pathLength="1" d="M120 150A62 62 0 0 0 58.2 90" />
            <path className="preload__ticks" d="M120 20v6M182 88h-6M120 156v-6M58 88h6M164 44l-4 4M76 44l4 4M164 132l-4-4M76 132l4-4" />
          </g>
          <g className="preload__needle">
            <line x1="120" y1="88" x2="120" y2="36" stroke="#DC2626" strokeWidth="1.8" />
            <circle cx="120" cy="36" r="2.4" fill="#DC2626" />
          </g>
          <circle cx="120" cy="88" r="4.2" fill="#1E4ED8" />
        </svg>
        <p className="preload__brand">Atelier Plume</p>
        <p className="preload__sub">Drawing sheet A-01 · Pavilion Study 07 · 1:50</p>
      </div>
      <div className="preload__foot">
        <span>NANTES · SPATIAL &amp; EXHIBITION DESIGN</span>
        <span className="preload__pct">
          {String(pct).padStart(3, '0')}
          <i>%</i>
        </span>
      </div>
    </div>
  );
}
