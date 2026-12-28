import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { PLATES } from '../data/content.js';
import { getPlateURL } from '../lib/art.js';
import LazyArt from './LazyArt.jsx';
import PlateDialog from './PlateDialog.jsx';

export default function Plates() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    const els = Array.from(root.querySelectorAll('.reveal'));
    const reduced =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.setAttribute('data-shown', '1'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '1');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleMove = (e) => {
    if (typeof window.matchMedia === 'function' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    el.style.setProperty('--rx', `${((0.5 - py) * 6.4).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((px - 0.5) * 7.6).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  const resetTilt = (el) => {
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
  };

  const closeDialog = useCallback(() => setActive(null), []);
  const stepDialog = useCallback((delta) => {
    setActive((prev) => {
      if (prev === null) return prev;
      return (prev + delta + PLATES.length) % PLATES.length;
    });
  }, []);

  return (
    <section id="works" className="plates" ref={sectionRef} aria-labelledby="plates-title">
      <div className="wrap">
        <div className="section-intro plates-intro reveal">
          <h2 id="plates-title" className="section-title">
            Six plates from
            <br />
            <em>the water’s edge.</em>
          </h2>
          <p className="section-lede">
            Each plate is a new work made for this centennial, painted in the browser with the same six
            pigments carried through every room. Open one to read its room notes, year and palette.
          </p>
        </div>

        <div className="plate-wall">
          {PLATES.map((plate, i) => (
            <button
              key={plate.id}
              type="button"
              className={`plate-card plate-${i + 1} reveal`}
              aria-haspopup="dialog"
              onPointerMove={handleMove}
              onPointerLeave={(e) => resetTilt(e.currentTarget)}
              onPointerCancel={(e) => resetTilt(e.currentTarget)}
              onClick={(e) => {
                resetTilt(e.currentTarget);
                setActive(i);
              }}
            >
              <span className="plate-frame">
                <span className="plate-art">
                  <LazyArt
                    getSrc={() => getPlateURL(plate)}
                    depKey={plate.id}
                    alt={`${plate.title}, ${plate.year} — original painted study`}
                  />
                  <span className="plate-glare" aria-hidden="true" />
                </span>
              </span>
              <span className="plate-meta">
                <span className="plate-title">{plate.title}</span>
                <span className="plate-year">{plate.year}</span>
              </span>
              <span className="plate-sub">
                <span>
                  {plate.room}, {plate.hour}
                </span>
                <span className="plate-open">
                  View sheet
                  <Maximize2 size={13} strokeWidth={1.6} aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
        </div>

        <p className="plates-footnote reveal">
          Every plate is an original pigment study generated live on Canvas 2D for Giverny Echo.{' '}
          <a href="#visit">Arrange a private viewing</a>
        </p>
      </div>

      {active !== null && (
        <PlateDialog index={active} onClose={closeDialog} onStep={stepDialog} />
      )}
    </section>
  );
}
