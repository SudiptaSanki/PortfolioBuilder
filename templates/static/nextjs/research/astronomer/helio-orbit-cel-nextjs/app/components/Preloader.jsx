'use client';

import { useEffect, useState } from 'react';

/* Ink-drawn orbital ring preloader: three hand-inked ellipses draw themselves,
   a gold body orbits the middle ring, then the whole sheet wipes up.
   Skipped entirely under prefers-reduced-motion (CSS hides it at once, JS exits on the first effect). */
export default function Preloader({ reduced }) {
  const [phase, setPhase] = useState('draw'); // draw → wipe → done

  useEffect(() => {
    if (reduced) {
      setPhase('done');
      return undefined;
    }
    const t1 = window.setTimeout(() => setPhase('wipe'), 900);
    const t2 = window.setTimeout(() => setPhase('done'), 1380);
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
      <div className="preloader__sheet">
        <svg className="preloader__svg" viewBox="0 0 480 480" aria-hidden="true">
          <g className="preloader__rings">
            <ellipse className="preloader__ring preloader__ring--a" cx="240" cy="240" rx="196" ry="78" transform="rotate(-18 240 240)" />
            <ellipse className="preloader__ring preloader__ring--b" cx="240" cy="240" rx="150" ry="150" />
            <ellipse className="preloader__ring preloader__ring--c" cx="240" cy="240" rx="206" ry="70" transform="rotate(16 240 240)" />
            <circle className="preloader__dot" cx="240" cy="240" r="56" />
            <circle className="preloader__moon" cx="394" cy="228" r="8" />
          </g>
        </svg>
        <div className="preloader__center">
          <p className="preloader__mark">Helio <em>&amp;</em> Orbit</p>
          <p className="preloader__sub">Drawing the orrery — Sol 01 / 05</p>
          <div className="preloader__bar"><i /></div>
        </div>
      </div>
    </div>
  );
}
