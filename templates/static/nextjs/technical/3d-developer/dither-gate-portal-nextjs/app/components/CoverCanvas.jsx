'use client';

import { useEffect, useRef } from 'react';
import { paintCover } from '../lib/coverArt.js';

/** A procedural Bayer / ASCII cover plate painted live on a Canvas 2D. */
export default function CoverCanvas({ artKey, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    let alive = true;
    paintCover(canvas, artKey);
    // Repaint once the display fonts are ready so canvas type uses Archivo / Plex.
    if (document.fonts && document.fonts.ready) {
      Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 1600)),
      ]).then(() => {
        if (alive) paintCover(canvas, artKey);
      });
    }
    return () => {
      alive = false;
    };
  }, [artKey]);

  return <canvas ref={ref} className={`cover-canvas ${className}`.trim()} aria-hidden="true" data-cover={artKey} />;
}
