import { useEffect, useRef, useState } from 'react';
import { photo } from '../data/content.js';

/* --------------------------------------------------------------------------
   Paint-Reveal — a monochrome architectural survey that bleeds into the
   colour photograph with a noise-edged paint stroke.

   · Underneath: the Pexels photograph (timber row in snow) CSS-filtered into
     a navy / cyan blueprint (invert → sepia → hue-rotate) behind a survey grid
     and a drawing-sheet title block.
   · On top: a <canvas> drawing the same photograph at full colour, clipped
     to an organic radial blob whose edge is deformed by seeded harmonics and
     a few satellite paint drops. The blob's radius is driven by the slider
     (0–100%) and its centre follows the pointer / finger on hover.
   · Under prefers-reduced-motion the wobble time freezes and redraws happen
     only on input (no animation loop).
   -------------------------------------------------------------------------- */

function blobPath(ctx, cx, cy, R, t, seed) {
  const N = 128;
  ctx.beginPath();
  for (let i = 0; i <= N; i += 1) {
    const a = (i / N) * Math.PI * 2;
    const n =
      1 +
      0.125 * Math.sin(3 * a + seed * 1.7) +
      0.065 * Math.sin(7 * a + seed * 3.1 + t * 0.45) +
      0.04 * Math.sin(11 * a - t * 0.65 + seed * 0.4) +
      0.022 * Math.sin(19 * a + seed * 2.2 + t * 0.3);
    const rr = R * n;
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr * 0.93;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function addDrops(ctx, cx, cy, R, t, seed) {
  const drops = 5;
  for (let k = 0; k < drops; k += 1) {
    const a = seed * 0.9 + k * 1.257 + 0.25 * Math.sin(t * 0.35 + k);
    const dist = R * (1.06 + 0.13 * Math.sin(k * 2.3 + seed));
    const rad = R * (0.035 + 0.055 * (0.5 + 0.5 * Math.sin(k * 3.1 + seed * 1.3)));
    const x = cx + Math.cos(a) * dist;
    const y = cy + Math.sin(a) * dist * 0.93;
    ctx.moveTo(x + rad, y);
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    const a2 = a + 0.5;
    const x2 = cx + Math.cos(a2) * dist * 1.18;
    const y2 = cy + Math.sin(a2) * dist * 1.1;
    ctx.moveTo(x2 + rad * 0.4, y2);
    ctx.arc(x2, y2, rad * 0.42, 0, Math.PI * 2);
  }
}

export default function PaintReveal({ reduced = false }) {
  const wrapRef = useRef(null);
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const stRef = useRef({ hover: false, px: 0.6, py: 0.5, r: 0.45, tr: 0.45, cx: 0.6, cy: 0.5, tx: 0.6, ty: 0.5, t: 0, seed: 11 });
  const revealRef = useRef(42);
  const [reveal, setReveal] = useState(42);
  const [hover, setHover] = useState(false);
  const [ready, setReady] = useState(false);
  const rafRef = useRef(0);
  const drawRef = useRef(() => {});

  revealRef.current = reveal;

  /* Load the colour photograph off-DOM (no crossOrigin so a CDN without CORS
     headers still draws; we never read pixels back). */
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setReady(true);
    };
    img.src = photo('compare', 1600);
    return () => {
      img.onload = null;
    };
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !frame || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const rect = frame.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (frame.offsetWidth) dpr = canvas.width / w;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawRef.current(true);
    };

    const draw = (force = false) => {
      const st = stRef.current;
      const maxR = Math.hypot(w, h) * 0.78;
      const rel = revealRef.current / 100;
      st.tr = maxR * (0.08 + 0.92 * Math.pow(rel, 0.85));
      if (st.hover) {
        st.tx = st.px * w;
        st.ty = st.py * h;
      } else {
        st.tx = (0.2 + 0.3 * rel) * w;
        st.ty = (0.5 + 0.05 * Math.sin(rel * 4.2)) * h;
      }

      if (reduced) {
        st.r = st.tr;
        st.cx = st.tx;
        st.cy = st.ty;
        st.t = 0;
      } else {
        st.cx += (st.tx - st.cx) * 0.12;
        st.cy += (st.ty - st.cy) * 0.12;
        st.r += (st.tr - st.r) * 0.12;
        st.t += 0.016;
      }
      const stillMoving = !reduced && (Math.abs(st.tr - st.r) > 0.4 || Math.abs(st.tx - st.cx) > 0.4 || Math.abs(st.ty - st.cy) > 0.4);

      ctx.clearRect(0, 0, w, h);
      const img = imgRef.current;
      if (img && img.complete && img.naturalWidth > 0 && rel >= 0) {
        const ir = img.naturalWidth / img.naturalHeight;
        const cr = w / h;
        let dw;
        let dh;
        if (cr > ir) {
          dw = w;
          dh = w / ir;
        } else {
          dh = h;
          dw = h * ir;
        }
        const dx = (w - dw) / 2;
        const dy = (h - dh) / 2;

        ctx.save();
        if (rel < 0.995) {
          ctx.beginPath();
          blobPath(ctx, st.cx, st.cy, st.r, st.t, st.seed);
          addDrops(ctx, st.cx, st.cy, st.r, st.t, st.seed);
          ctx.clip();
        }
        ctx.drawImage(img, dx, dy, dw, dh);
        ctx.restore();

        /* paint-rim hairline around the main blob */
        if (rel < 0.995) {
          ctx.save();
          blobPath(ctx, st.cx, st.cy, st.r, st.t, st.seed);
          ctx.strokeStyle = 'rgba(241,245,249,0.42)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }
      }

      const paintEl = wrap.querySelector('.paint') || wrap;
      paintEl.dataset.cx = String(Math.round(st.cx));
      paintEl.dataset.cy = String(Math.round(st.cy));
      paintEl.dataset.radius = String(Math.round(st.r));
      paintEl.dataset.time = st.t.toFixed(2);
      return stillMoving;
    };

    drawRef.current = draw;
    resize();

    const ro = new ResizeObserver(() => resize());
    ro.observe(frame);

    let running = false;
    const loop = () => {
      const moving = drawRef.current();
      if (moving && !reduced) {
        rafRef.current = requestAnimationFrame(loop);
      } else {
        running = false;
        rafRef.current = 0;
      }
    };
    const kick = () => {
      if (reduced) {
        drawRef.current(true);
        return;
      }
      if (!running) {
        running = true;
        rafRef.current = requestAnimationFrame(loop);
      }
    };

    const onMove = (e) => {
      const rect = frame.getBoundingClientRect();
      const st = stRef.current;
      st.px = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      st.py = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
      if (!st.hover) {
        st.hover = true;
        setHover(true);
        if (reduced) { st.cx = st.px * w; st.cy = st.py * h; }
      }
      if (reduced) drawRef.current(true);
      else kick();
    };
    const onLeave = () => {
      const st = stRef.current;
      if (!st.hover) return;
      st.hover = false;
      setHover(false);
      if (reduced) drawRef.current(true);
      else kick();
    };
    frame.addEventListener('pointermove', onMove);
    frame.addEventListener('pointerdown', onMove);
    frame.addEventListener('pointerleave', onLeave);
    frame.addEventListener('pointercancel', onLeave);

    /* expose a kick for the React effect that runs when reveal/ready change */
    wrap.__paintKick = kick;
    wrap.__paintDraw = () => drawRef.current(true);
    drawRef.current(true);
    kick();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      ro.disconnect();
      frame.removeEventListener('pointermove', onMove);
      frame.removeEventListener('pointerdown', onMove);
      frame.removeEventListener('pointerleave', onLeave);
      frame.removeEventListener('pointercancel', onLeave);
      delete wrap.__paintKick;
      delete wrap.__paintDraw;
    };
  }, [reduced]);

  /* Redraw whenever the reveal value, hover state or image readiness changes. */
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (wrap.__paintKick && !reduced) wrap.__paintKick();
    else if (wrap.__paintDraw) wrap.__paintDraw();
  }, [reveal, hover, ready, reduced]);

  const setPreset = (v) => setReveal(v);

  return (
    <section className="survey section" id="survey" ref={wrapRef} data-testid="survey">
      <div className="wrap">
        <header className="sec-head sec-head--split">
          <div>
            <p className="kicker"><span>01</span> The survey &amp; the built</p>
            <h2 className="sec-title">Every line drawn at 2,588 metres.</h2>
          </div>
          <p className="sec-lede">
            A project starts as a monochrome drawing — contours, dimensions, a title block. Drag the paint
            across the sheet to bleed the colour photograph of the same timber row as it stands today at Täsch.
          </p>
        </header>

        <div className="paint" data-testid="paint" data-reveal={reveal} data-hover={hover ? '1' : '0'} data-ready={ready ? '1' : '0'}>
          <div className="paint__frame" ref={frameRef}>
            <img
              className="paint__blue"
              src={photo('compare', 1600)}
              alt="Monochrome blueprint rendering of a row of timber houses in a snowy pine forest."
              width="1600"
              height="1067"
              loading="lazy"
              data-testid="paint-blue-img"
            />
            <canvas className="paint__color" ref={canvasRef} aria-hidden="true" data-testid="paint-canvas" />
            <div className="paint__grid" aria-hidden="true" />
            <div className="paint__corner paint__corner--tl" aria-hidden="true" />
            <div className="paint__corner paint__corner--br" aria-hidden="true" />
            <div className="paint__titleblock" aria-hidden="true">
              <p>FIG. 01 — TIMBER ROW, TÄSCH · 1,620 M</p>
              <p>PLAN &amp; SECTION 1:200 · REV C · SNOW LOAD 2.2 kN/m²</p>
              <p>47°42′N / 7°51′E · ZERMATT &amp; ICE</p>
            </div>
            <div className="paint__labels" aria-hidden="true">
              <span className="paint__lab paint__lab--blue">MONOCHROME SURVEY</span>
              <span className="paint__lab paint__lab--color">COLOUR · AS BUILT 2024</span>
            </div>
            <span className="paint__badge" data-testid="paint-badge">{reveal}% colour</span>
          </div>

          <div className="paint__controls">
            <div className="paint__slider">
              <label className="paint__range-label" htmlFor="paint-range">
                <span>Paint reveal</span>
                <output htmlFor="paint-range" data-testid="paint-pct">{reveal}% colour</output>
              </label>
              <input
                id="paint-range"
                data-testid="paint-range"
                type="range"
                min="0"
                max="100"
                step="1"
                value={reveal}
                onChange={(e) => setReveal(Number(e.target.value))}
                aria-describedby="paint-hint"
              />
              <p id="paint-hint" className="paint__hint">
                Move the pointer or a finger over the sheet to carry the paint — or scrub the slider.
                {reduced ? ' Reduced-motion mode: the paint edge is held still.' : ''}
              </p>
            </div>
            <div className="paint__chips">
              {[
                [0, 'Survey only'],
                [50, 'Half bleed'],
                [100, 'As built']
              ].map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  className={`chip${reveal === v ? ' is-active' : ''}`}
                  onClick={() => setPreset(v)}
                  aria-pressed={reveal === v}
                  data-testid={`paint-preset-${v}`}
                >
                  {label}
                </button>
              ))}
              <span className="paint__legend" aria-hidden="true">
                <i className="pdot pdot--blue" /> Survey <i className="pdot pdot--color" /> Colour photograph
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
