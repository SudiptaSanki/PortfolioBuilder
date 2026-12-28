'use client';

import { useEffect, useState } from 'react';
import usePrefersReducedMotion from './usePrefersReducedMotion.js';

/* Optical slit diffraction sweep + shutter wipe (~0.72 s), skipped entirely under
   prefers-reduced-motion. Fixed overlay → zero layout shift. */

const FRINGES = Array.from({ length: 17 }, (_, i) => {
  const x = (i - 8) / 2.6; // slit coordinate
  const s = x === 0 ? 1 : Math.sin(x * Math.PI) / (x * Math.PI);
  return Math.max(0.08, s * s);
});

export default function Preloader() {
  const reduced = usePrefersReducedMotion();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reduced) {
      setGone(true);
      return undefined;
    }
    const t = window.setTimeout(() => setGone(true), 860);
    return () => window.clearTimeout(t);
  }, [reduced]);

  if (reduced || gone) return null;

  return (
    <div className="preloader" data-testid="preloader" aria-hidden="true">
      <div className="preloader__shutter preloader__shutter--top" />
      <div className="preloader__shutter preloader__shutter--bottom" />
      <div className="preloader__center">
        <div className="preloader__label">
          <span>KIPS · OPTICAL BENCH</span>
          <span className="preloader__lam">λ 532 nm · CALIBRATING</span>
        </div>
        <div className="preloader__beam">
          <span className="preloader__slit" />
        </div>
        <div className="preloader__fringes">
          {FRINGES.map((v, i) => (
            <span key={i} style={{ '--h': v.toFixed(3), '--i': i }} />
          ))}
        </div>
      </div>
    </div>
  );
}
