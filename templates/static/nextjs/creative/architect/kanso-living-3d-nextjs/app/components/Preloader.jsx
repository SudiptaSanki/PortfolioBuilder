'use client';

import { useEffect, useState } from 'react';

/* Architectural blueprint draw — a measured grid, a drawing line and the studio
   coordinate — followed by a two-panel shutter wipe. Skipped entirely under
   prefers-reduced-motion (CSS hides it at once, JS exits on the first effect). */
export default function Preloader({ reduced }) {
  const [phase, setPhase] = useState('grid'); // grid → wipe → done

  useEffect(() => {
    if (reduced) {
      setPhase('done');
      return undefined;
    }
    const t1 = window.setTimeout(() => setPhase('wipe'), 760);
    const t2 = window.setTimeout(() => setPhase('done'), 1360);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reduced]);

  if (phase === 'done') return null;

  return (
    <div
      className={`preloader preloader--${phase}`}
      data-preloader={phase}
      data-testid="preloader"
      aria-hidden="true"
      onPointerDown={() => setPhase('done')}
    >
      <div className="preloader__shutter preloader__shutter--top" />
      <div className="preloader__shutter preloader__shutter--bottom" />

      <div className="preloader__sheet">
        <svg className="preloader__grid" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g className="preloader__grid-lines">
            {Array.from({ length: 17 }, (_, i) => (
              <line key={`v${i}`} x1={i * 90} y1="0" x2={i * 90} y2="900" />
            ))}
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 90} x2="1440" y2={i * 90} />
            ))}
          </g>
          <g className="preloader__axes">
            <line x1="720" y1="0" x2="720" y2="900" />
            <line x1="0" y1="450" x2="1440" y2="450" />
            <circle cx="720" cy="450" r="196" />
            <circle cx="720" cy="450" r="104" />
          </g>
        </svg>

        <div className="preloader__center">
          <p className="preloader__coords">KANSO // 35.6762° N</p>
          <p className="preloader__mark">KANSO°</p>
          <div className="preloader__rule"><i /></div>
          <p className="preloader__sub">Architectural Residences — Drawing 01 · Komaba Pavilion</p>
        </div>
      </div>
    </div>
  );
}
