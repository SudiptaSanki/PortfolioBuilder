'use client';

import { useEffect, useState } from 'react';

/* The opening mark: a hand-inked orb inside a quiet dark halo, ringed by a dashed orbit.
   Clicking it (or pressing Enter) fires a crisp radial burst and lets the cel-shaded
   orrery expand behind it. The wrapper ignores pointer events except on the orb itself. */
export default function SparkIntro({ reduced, sparked, onSpark }) {
  const [phase, setPhase] = useState('idle'); // idle → burst → gone

  useEffect(() => {
    if (!sparked) return undefined;
    if (reduced) {
      setPhase('gone');
      return undefined;
    }
    setPhase('burst');
    const t = window.setTimeout(() => setPhase('gone'), 720);
    return () => window.clearTimeout(t);
  }, [sparked, reduced]);

  if (phase === 'gone') return null;

  return (
    <div className={`spark${phase === 'burst' ? ' is-bursting' : ''}`} data-testid="spark-intro">
      <div className="spark__stage">
        <span className="spark__halo" aria-hidden="true" />

        <div className="spark__burst" aria-hidden="true">
          <svg viewBox="0 0 400 400">
            {Array.from({ length: 16 }, (_, i) => {
              const a = (i / 16) * Math.PI * 2;
              const r0 = 62;
              const r1 = i % 2 ? 168 : 190;
              return (
                <line
                  key={i}
                  x1={200 + Math.cos(a) * r0}
                  y1={200 + Math.sin(a) * r0}
                  x2={200 + Math.cos(a) * r1}
                  y2={200 + Math.sin(a) * r1}
                  style={{ animationDelay: `${i * 14}ms` }}
                />
              );
            })}
            <circle className="spark__burst-ring" cx="200" cy="200" r="58" />
            <circle className="spark__burst-ring spark__burst-ring--2" cx="200" cy="200" r="58" />
          </svg>
        </div>

        <button
          type="button"
          className="spark__orb"
          data-testid="spark-orb"
          data-cursor="IGNITE"
          onClick={onSpark}
          aria-label="Ignite the Spark — expand the 3D orrery"
        >
          <span className="spark__orbit" aria-hidden="true">
            <i />
          </span>
          <span className="spark__core" aria-hidden="true">
            <i className="spark__flare spark__flare--a" />
            <i className="spark__flare spark__flare--b" />
            <i className="spark__flare spark__flare--c" />
          </span>
        </button>
      </div>

      <p className="spark__label" aria-hidden="true">Ignite the Spark</p>
      <p className="spark__hint" aria-hidden="true">Click or press Enter</p>
    </div>
  );
}
