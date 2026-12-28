import { useCallback, useMemo, useRef, useState } from 'react';
import { COMPARE, pexels } from '../data/site.js';

// Deterministic jagged seam offsets (percent of stage width) — reads as a Voronoi
// crack line rather than a straight divider. 25 points top to bottom.
const JITTER = [
  0, 2.3, -1.7, 3.0, -0.5, -3.2, 1.1, 2.8, -2.1, 0.7, 3.4, -1.3, 0.4, -2.6, 2.0, -0.8, 3.1, -2.4,
  1.5, -3.0, 0.2, 2.6, -1.0, 0, 1.8
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function buildSeam(seamPct) {
  const n = JITTER.length;
  const pts = JITTER.map((j, i) => {
    const t = i / (n - 1);
    const x = clamp(seamPct + j, 1.5, 98.5);
    return [x, t * 100];
  });
  // Top layer is the completed glazed facade, clipped to everything right of the crack.
  const poly = ['100% 0%', '100% 100%'];
  for (let i = pts.length - 1; i >= 0; i -= 1) {
    poly.push(`${pts[i][0].toFixed(2)}% ${pts[i][1].toFixed(2)}%`);
  }
  return {
    pts,
    clip: `polygon(${poly.join(', ')})`,
    polyline: pts.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ')
  };
}

export default function CompareSeam() {
  const [seam, setSeam] = useState(50);
  const stageRef = useRef(null);
  const draggingRef = useRef(false);

  const seamShape = useMemo(() => buildSeam(seam), [seam]);

  const updateFromClientX = useCallback((clientX) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    setSeam(clamp(((clientX - r.left) / r.width) * 100, 0, 100));
  }, []);

  const onPointerDown = useCallback(
    (e) => {
      draggingRef.current = true;
      if (e.currentTarget.setPointerCapture) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (err) {
          /* noop */
        }
      }
      updateFromClientX(e.clientX);
    },
    [updateFromClientX]
  );

  const onPointerMove = useCallback(
    (e) => {
      if (draggingRef.current) updateFromClientX(e.clientX);
    },
    [updateFromClientX]
  );

  const endDrag = useCallback((e) => {
    draggingRef.current = false;
    if (e.currentTarget.releasePointerCapture) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch (err) {
        /* noop */
      }
    }
  }, []);

  const onKeyDown = useCallback((e) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setSeam((s) => clamp(s - step, 0, 100));
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setSeam((s) => clamp(s + step, 0, 100));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSeam(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSeam(100);
    }
  }, []);

  const panelsExposed = Math.round((seam / 100) * COMPARE.panels);

  return (
    <section id="compare" className="section compare-section">
      <div className="wrap">
        <header className="section-head compare-head">
          <div>
            <p className="eyebrow mono">02 / STRUCTURE ↔ ENVELOPE</p>
            <h2 className="section-title">
              Same frame. <span className="hl">Two states.</span>
            </h2>
          </div>
          <p className="section-lead">
            Drag the crack seam — or focus it and use the arrow keys — to move between the bare
            steel frame at topping-out and the completed glazed facade. Both photographs are real,
            licence-free Pexels frames of the same structural grid.
          </p>
        </header>

        <div
          className="seam-stage"
          ref={stageRef}
          role="slider"
          tabIndex={0}
          aria-label="Structural compare seam between bare steel frame and glazed facade"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(seam)}
          aria-valuetext={`${Math.round(seam)} percent glazed facade, ${Math.round(100 - seam)} percent bare steel frame`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={onKeyDown}
          data-seam-stage
        >
          <img
            className="seam-img"
            src={pexels(COMPARE.steel.id, 1400)}
            alt={COMPARE.steel.alt}
            draggable="false"
            width="1400"
            height="933"
          />
          <img
            className="seam-img seam-top"
            src={pexels(COMPARE.glass.id, 1400)}
            alt={COMPARE.glass.alt}
            draggable="false"
            width="1400"
            height="933"
            style={{ clipPath: seamShape.clip, WebkitClipPath: seamShape.clip }}
          />
          <div className="seam-scrim" aria-hidden="true" />

          <div className="seam-label seam-label-left mono" aria-hidden="true">
            <span className="seam-dot" />
            <span>
              {COMPARE.steel.label}
              <small>{COMPARE.steel.caption}</small>
            </span>
          </div>
          <div className="seam-label seam-label-right mono" aria-hidden="true">
            <span className="seam-dot cyan" />
            <span>
              {COMPARE.glass.label}
              <small>{COMPARE.glass.caption}</small>
            </span>
          </div>

          <svg
            className="seam-crack"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points={seamShape.polyline}
              fill="none"
              stroke="#F97316"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points={seamShape.polyline}
              fill="none"
              stroke="#F3F5F8"
              strokeWidth="0.8"
              strokeDasharray="6 5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="seam-handle" style={{ left: `${seam}%` }} aria-hidden="true">
            <span className="seam-handle-knob">‹ ›</span>
          </div>

          <div className="seam-readout mono" aria-hidden="true" data-seam-readout>
            SEAM {String(Math.round(seam)).padStart(2, '0')}% · {panelsExposed} / 1,840 PANELS
          </div>
        </div>

        <ul className="compare-telemetry mono">
          {COMPARE.telemetry.map((t) => (
            <li key={t.k}>
              <span className="tele-k">{t.k}</span>
              <span className="tele-v">{t.v}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
