import { useEffect, useRef } from 'react';
import { renderCover } from '../lib/coverArt.js';

// Draws one procedural sleeve into a canvas. Redraws once the webfonts are
// ready so the tiny canvas typography uses Instrument Serif / Switzer / Commit Mono.
export default function CoverCanvas({ album, px = 256, className = '', label }) {
  const ref = useRef(null);
  useEffect(() => {
    let alive = true;
    const draw = () => {
      if (alive && ref.current) renderCover(ref.current, album, px);
    };
    draw();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(draw).catch(() => {});
    }
    return () => {
      alive = false;
    };
  }, [album, px]);
  return (
    <canvas
      ref={ref}
      className={className}
      role="img"
      aria-label={label || `Cover art for ${album.title} by ${album.artist}`}
      style={{ aspectRatio: '1 / 1' }}
    />
  );
}
