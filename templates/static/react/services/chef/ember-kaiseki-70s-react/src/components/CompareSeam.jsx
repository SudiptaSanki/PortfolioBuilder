import { useMemo, useRef, useState } from 'react';
import { photo } from '../data/content.js';
import { ResetIcon } from './Icons.jsx';

/* --------------------------------------------------------------------------
   Voronoi Crack-Seam Compare — Binchōtan charcoal sear vs induction precision.
   A real 2D Voronoi diagram (54 seeds, half-plane clipping, deterministic
   seed 1974) is computed once. Every cell whose seed lies left of the seam
   is emitted as a polygon inside an SVG <clipPath clipPathUnits=
   "objectBoundingBox">; multiple polygons in one clipPath give the union,
   so the charcoal plate is clipped along a genuine Voronoi crack boundary
   as the seam is dragged. The seam edges (cells straddling the threshold)
   are stroked as a glowing ember crack line.
   -------------------------------------------------------------------------- */
const W = 1000;
const H = 625;

function clipPoly(poly, nx, ny, c) {
  /* keep the half-plane nx*x + ny*y <= c */
  const out = [];
  for (let i = 0; i < poly.length; i += 1) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const da = nx * a[0] + ny * a[1] - c;
    const db = nx * b[0] + ny * b[1] - c;
    if (da <= 0) out.push(a);
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

function buildDiagram() {
  const cols = 9;
  const rows = 6;
  let seed = 1974;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const cw = W / cols;
  const ch = H / rows;
  const seeds = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const jx = (0.5 + (rnd() - 0.5) * 0.78) * cw;
      const jy = (0.5 + (rnd() - 0.5) * 0.78) * ch;
      seeds.push([
        Math.min(W - 3, Math.max(3, c * cw + jx)),
        Math.min(H - 3, Math.max(3, r * ch + jy))
      ]);
    }
  }
  const cells = seeds.map((s, i) => {
    let poly = [[0, 0], [W, 0], [W, H], [0, H]];
    for (let j = 0; j < seeds.length; j += 1) {
      if (i === j) continue;
      const o = seeds[j];
      const nx = o[0] - s[0];
      const ny = o[1] - s[1];
      const c = nx * ((s[0] + o[0]) / 2) + ny * ((s[1] + o[1]) / 2);
      poly = clipPoly(poly, nx, ny, c);
      if (poly.length < 3) break;
    }
    return poly;
  });

  /* unique shared edges with their adjacent cell indices */
  const edgeMap = new Map();
  cells.forEach((poly, ci) => {
    if (poly.length < 3) return;
    for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.8) continue;
      const ka = `${Math.round(a[0] * 2)},${Math.round(a[1] * 2)}`;
      const kb = `${Math.round(b[0] * 2)},${Math.round(b[1] * 2)}`;
      const key = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
      let e = edgeMap.get(key);
      if (!e) {
        e = { a, b, cells: [] };
        edgeMap.set(key, e);
      }
      if (!e.cells.includes(ci)) e.cells.push(ci);
    }
  });
  return { seeds, cells, edges: Array.from(edgeMap.values()) };
}

const toPath = (edges) =>
  edges.map((e) => `M${e.a[0].toFixed(1)} ${e.a[1].toFixed(1)}L${e.b[0].toFixed(1)} ${e.b[1].toFixed(1)}`).join('');

export default function CompareSeam() {
  const [seam, setSeam] = useState(50);
  const frameRef = useRef(null);
  const draggingRef = useRef(false);
  const diagram = useMemo(() => buildDiagram(), []);
  const { seeds, cells, edges } = diagram;

  const threshold = (seam / 100) * W;
  const isLeft = useMemo(() => seeds.map((s) => s[0] < threshold), [seeds, threshold]);

  const leftPolygons = useMemo(
    () =>
      cells
        .map((poly, i) => ({ poly, i }))
        .filter(({ i }) => isLeft[i] && cells[i].length >= 3)
        .map(({ poly }) =>
          poly.map(([x, y]) => `${(x / W).toFixed(4)},${(y / H).toFixed(4)}`).join(' ')
        ),
    [cells, isLeft]
  );

  const crackNet = useMemo(
    () => toPath(edges.filter((e) => e.cells.length === 2)),
    [edges]
  );

  const seamEdges = useMemo(
    () =>
      edges.filter(
        (e) => e.cells.length === 2 && isLeft[e.cells[0]] !== isLeft[e.cells[1]]
      ),
    [edges, isLeft]
  );
  const seamPath = useMemo(() => toPath(seamEdges), [seamEdges]);

  const setFromClientX = (clientX) => {
    const el = frameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = ((clientX - r.left) / Math.max(1, r.width)) * 100;
    setSeam(Math.round(Math.max(8, Math.min(92, pct))));
  };

  const onDown = (e) => {
    draggingRef.current = true;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* no capture */ }
    setFromClientX(e.clientX);
  };
  const onMove = (e) => {
    if (!draggingRef.current) return;
    setFromClientX(e.clientX);
  };
  const onUp = (e) => {
    draggingRef.current = false;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (err) { /* none */ }
  };
  const onKey = undefined; // native range keyboard steps (Arrow / Home / End) drive the seam

  /* four jittered Voronoi crack nodes anchored to the seam line */
  const seamNodes = [];
  for (let k = 0; k < 4; k += 1) {
    seamNodes.push({ y: ((k + 0.5) / 4) * 100, k });
  }

  return (
    <div className="compare" data-testid="compare">
      <svg className="seam-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="seam-clip" clipPathUnits="objectBoundingBox">
            {leftPolygons.map((pts, i) => (
              <polygon key={i} points={pts} />
            ))}
          </clipPath>
        </defs>
      </svg>

      <div
        className="compare-frame"
        ref={frameRef}
        data-testid="compare-frame"
        data-seam={seam}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        role="group"
        aria-label="Voronoi crack-seam compare between binchōtan charcoal sear and induction precision"
      >
        {/* base plate: induction precision */}
        <div className="compare-layer compare-layer--base">
          <img
            src={photo('induction', 1400)}
            alt="A chef searing a steak in a black skillet on a clean induction cooktop."
            width="1400"
            height="933"
            loading="lazy"
            draggable="false"
            data-testid="compare-img-induction"
          />
        </div>
        {/* clipped plate: binchōtan charcoal sear, union of left Voronoi cells */}
        <div
          className="compare-layer compare-layer--clip"
          style={{ clipPath: 'url(#seam-clip)', WebkitClipPath: 'url(#seam-clip)' }}
        >
          <img
            src={photo('charcoal', 1400)}
            alt="A steak sizzling over glowing binchōtan charcoal on a grill grate."
            width="1400"
            height="933"
            loading="lazy"
            draggable="false"
            data-testid="compare-img-charcoal"
          />
        </div>

        {/* crack network + ember seam line (SVG user units 1000×625) */}
        <svg className="compare-overlay" viewBox="0 0 1000 625" preserveAspectRatio="none" aria-hidden="true">
          <path className="crack-net" d={crackNet} />
          <path className="crack-seam" d={seamPath} data-testid="seam-path" />
        </svg>

        {/* shade veil on the right of the imagery for label legibility */}
        <div className="compare-veil" aria-hidden="true" />

        <div className="compare-label compare-label--a">
          <span className="compare-label__k">A — Binchōtan charcoal sear</span>
          <span className="compare-label__m">842°C radiant · 6 min · smoke 38%</span>
        </div>
        <div className="compare-label compare-label--b">
          <span className="compare-label__k">B — Induction precision</span>
          <span className="compare-label__m">230°C contact · 4 min · smoke 0%</span>
        </div>

        <div className="compare-handle" style={{ left: `${seam}%` }} aria-hidden="true">
          <span className="compare-handle__line" />
          {seamNodes.map((n) => (
            <i key={n.k} className="compare-handle__node" style={{ top: `${n.y}%` }} />
          ))}
          <span className="compare-handle__knob">
            <b>◀</b>
            <b>▶</b>
          </span>
        </div>
      </div>

      <div className="compare-controls">
        <label className="compare-slider">
          <span className="mono compare-slider__k">Seam position</span>
          <input
            type="range"
            min="8"
            max="92"
            step="1"
            value={seam}
            onChange={(e) => setSeam(Number(e.target.value))}
            aria-label="Voronoi crack-seam position between charcoal sear and induction precision"
            data-testid="seam-range"
          />
          <output className="mono" data-testid="seam-value">{seam}%</output>
          <button
            type="button"
            className="btn btn--sm btn--ghost-ink"
            onClick={() => setSeam(50)}
            data-testid="seam-reset"
          >
            <ResetIcon size={13} /> Split 50 / 50
          </button>
        </label>
      </div>

      <div className="compare-readout">
        <div className="compare-stat compare-stat--ember">
          <p className="compare-stat__k">Charcoal share</p>
          <p className="compare-stat__v" data-testid="seam-charcoal">{seam}%</p>
          <p className="compare-stat__m">Radiant crust 3.0 mm · 38% smoke compounds · ember aroma</p>
        </div>
        <div className="compare-bar" aria-hidden="true">
          <i style={{ width: `${seam}%` }} />
          <span style={{ width: `${100 - seam}%` }} />
        </div>
        <div className="compare-stat compare-stat--teal">
          <p className="compare-stat__k">Induction share</p>
          <p className="compare-stat__v" data-testid="seam-induction">{100 - seam}%</p>
          <p className="compare-stat__m">Edge-to-edge control · 0% smoke · 1.4 mm even crust</p>
        </div>
      </div>
    </div>
  );
}
