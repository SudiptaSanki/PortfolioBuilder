import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useAudio } from '../hooks/useAudio.jsx';

/* --------------------------------------------------------------------------
   Voronoi crack-seam compare — "Monolith vs Distributed".
   Left of the jagged seam: one cracked monolith cell field + one request
   trace with a p99 spike. Right of it: a 5-node quorum of sky Voronoi cells
   and three tight replica traces. Drag the seam (pointer or ← → keys).
   -------------------------------------------------------------------------- */

function mulberry(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function clipHalfPlane(poly, nx, ny, c) {
  const out = [];
  for (let i = 0; i < poly.length; i += 1) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const da = nx * a[0] + ny * a[1] - c;
    const db = nx * b[0] + ny * b[1] - c;
    const ina = da <= 0;
    const inb = db <= 0;
    if (ina) out.push(a);
    if (ina !== inb) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

function voronoiCells(sites, w, h, pad) {
  const box = [[-pad, -pad], [w + pad, -pad], [w + pad, h + pad], [-pad, h + pad]];
  return sites.map((s, i) => {
    let poly = box;
    for (let j = 0; j < sites.length; j += 1) {
      if (i === j) continue;
      const o = sites[j];
      const nx = o[0] - s[0];
      const ny = o[1] - s[1];
      const mx = (s[0] + o[0]) / 2;
      const my = (s[1] + o[1]) / 2;
      poly = clipHalfPlane(poly, nx, ny, nx * mx + ny * my);
      if (poly.length < 3) break;
    }
    return poly;
  });
}

function polyPath(ctx, poly) {
  ctx.beginPath();
  poly.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
  ctx.closePath();
}

/* deterministic series generator */
function makeSeries(seed, n, opts) {
  const rnd = mulberry(seed);
  const out = [];
  for (let i = 0; i < n; i += 1) {
    let v = opts.base + (rnd() - 0.5) * opts.noise;
    if (opts.spike && i >= opts.spike[0] && i <= opts.spike[1]) {
      const k = i === opts.spike[0] ? 1 : Math.max(0, 1 - (i - opts.spike[0]) / (opts.spike[1] - opts.spike[0]));
      v = opts.base + (opts.peak - opts.base) * (0.35 + 0.65 * k) + (rnd() - 0.5) * opts.noise;
    }
    out.push(Math.max(0.02, Math.min(1, v)));
  }
  return out;
}

const MONO_SITES = [[0.08, 0.24], [0.27, 0.5], [0.07, 0.66], [0.3, 0.16]];
const DIST_SITES = [
  [0.42, 0.15], [0.56, 0.09], [0.71, 0.2], [0.86, 0.12], [0.96, 0.31],
  [0.5, 0.37], [0.64, 0.45], [0.8, 0.39], [0.92, 0.57], [0.45, 0.62], [0.62, 0.65], [0.79, 0.6]
];

export default function VoronoiCompare() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [pct, setPct] = useState(42);
  const pctRef = useRef(42);
  const geoRef = useRef(null);
  const reduced = useReducedMotion();
  const { play } = useAudio();
  const lastSound = useRef(0);

  const monoSeries = useMemo(() => makeSeries(411, 110, { base: 0.4, noise: 0.1, peak: 0.98, spike: [64, 86] }), []);
  const distSeries = useMemo(() => [
    makeSeries(11, 110, { base: 0.2, noise: 0.05 }),
    makeSeries(22, 110, { base: 0.16, noise: 0.045 }),
    makeSeries(33, 110, { base: 0.24, noise: 0.05 })
  ], []);
  const seamJitter = useMemo(() => {
    const r = mulberry(77);
    return Array.from({ length: 21 }, (_, i) => (i === 0 || i === 20 ? 0 : (r() - 0.5) * 18));
  }, []);
  const crackSeeds = useMemo(() => {
    const r = mulberry(99);
    return Array.from({ length: 3 }, () => ({
      x: 0.04 + r() * 0.22, y: 0.1 + r() * 0.42, len: 0.1 + r() * 0.14, ang: r() * Math.PI
    }));
  }, []);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const g = geoRef.current;
    if (!g) return;
    const { w, h, dpr, monoCells, distCells, strips } = g;
    const narrow = w < 640;
    const p = pctRef.current / 100;
    const seamX = w * (0.06 + p * 0.88);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    /* panel wash */
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0e1522');
    bg.addColorStop(0.55, '#0b1019');
    bg.addColorStop(1, '#0a0d15');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    /* faint dot grid */
    ctx.fillStyle = 'rgba(241,245,249,0.07)';
    for (let x = 24; x < w; x += 32) {
      for (let y = 20; y < h; y += 32) ctx.fillRect(x, y, 1.2, 1.2);
    }

    /* jagged seam polyline */
    const seam = seamJitter.map((jx, i) => [seamX + jx, (i / (seamJitter.length - 1)) * h]);

    const leftPath = new Path2D();
    leftPath.moveTo(0, 0);
    seam.forEach(([x, y]) => leftPath.lineTo(x, y));
    leftPath.lineTo(0, h);
    leftPath.closePath();

    const rightPath = new Path2D();
    rightPath.moveTo(w, 0);
    seam.forEach(([x, y]) => rightPath.lineTo(x, y));
    rightPath.lineTo(w, h);
    rightPath.closePath();

    /* ------------------------------ LEFT : monolith ------------------------------ */
    ctx.save();
    ctx.clip(leftPath);

    monoCells.forEach((cell, i) => {
      polyPath(ctx, cell);
      ctx.fillStyle = i === 0 ? 'rgba(244,63,94,0.11)' : 'rgba(244,63,94,0.045)';
      ctx.fill();
      ctx.save();
      ctx.strokeStyle = i === 0 ? 'rgba(244,63,94,0.78)' : 'rgba(244,63,94,0.34)';
      ctx.lineWidth = i === 0 ? 2 : 1.2;
      ctx.shadowColor = 'rgba(244,63,94,0.55)';
      ctx.shadowBlur = i === 0 ? 14 : 6;
      ctx.stroke();
      ctx.restore();
    });

    /* extra hairline cracks across the monolith */
    crackSeeds.forEach((c, i) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(251,113,133,0.5)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      let x = c.x * w;
      let y = c.y * h;
      ctx.moveTo(x, y);
      for (let k = 1; k <= 5; k += 1) {
        x += Math.cos(c.ang + k * 0.7) * c.len * w * 0.22;
        y += Math.sin(c.ang + k * 0.7) * c.len * h * 0.3;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    });

    /* monolith primary node */
    {
      const s = MONO_SITES[0];
      const nx = s[0] * w;
      const ny = s[1] * h;
      ctx.save();
      ctx.fillStyle = 'rgba(244,63,94,0.16)';
      ctx.beginPath();
      ctx.arc(nx, ny, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(nx, ny, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.arc(nx, ny, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(241,245,249,0.86)';
      ctx.font = `600 ${narrow ? 8.5 : 10}px "IBM Plex Mono", monospace`;
      ctx.textBaseline = 'middle';
      ctx.fillText(narrow ? 'PRIMARY' : 'PRIMARY · 1 NODE', nx + 26, ny + 1);
      ctx.restore();
    }

    /* monolith trace strip */
    {
      const st = strips;
      ctx.fillStyle = 'rgba(244,63,94,0.07)';
      ctx.fillRect(0, st.top, w, st.h);
      ctx.strokeStyle = 'rgba(241,245,249,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, st.top + 0.5);
      ctx.lineTo(w, st.top + 0.5);
      for (let i = 1; i <= 3; i += 1) {
        ctx.moveTo(0, Math.round(st.top + (st.h * i) / 4) + 0.5);
        ctx.lineTo(w, Math.round(st.top + (st.h * i) / 4) + 0.5);
      }
      ctx.stroke();
      const pts = monoSeries.map((v, i) => [st.x0 + (i / (monoSeries.length - 1)) * st.span, st.top + st.h * (1 - v)]);
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.strokeStyle = '#FB7185';
      ctx.lineWidth = 2;
      ctx.shadowColor = 'rgba(244,63,94,0.7)';
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.lineTo(st.x0 + st.span, st.top + st.h);
      ctx.lineTo(st.x0, st.top + st.h);
      ctx.closePath();
      ctx.fillStyle = 'rgba(244,63,94,0.14)';
      ctx.fill();
      ctx.fillStyle = 'rgba(241,245,249,0.82)';
      ctx.font = `600 ${narrow ? 8.5 : 10}px "IBM Plex Mono", monospace`;
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(narrow ? 'MONOLITH · p99 412 ms' : 'MONOLITH · ONE REQUEST TRACE · p99 412 ms', 18, st.top + 18);
      /* spike callout */
      const sp = pts[72];
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.arc(sp[0], sp[1], 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '500 9.5px "IBM Plex Mono", monospace';
      ctx.fillText('SPOF', sp[0] - 12, sp[1] - 12);
    }
    ctx.restore();

    /* ------------------------------ RIGHT : distributed ------------------------------ */
    ctx.save();
    ctx.clip(rightPath);

    distCells.forEach((cell, i) => {
      polyPath(ctx, cell);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(56,189,248,0.105)' : 'rgba(56,189,248,0.05)';
      ctx.fill();
      ctx.save();
      ctx.strokeStyle = 'rgba(56,189,248,0.62)';
      ctx.lineWidth = 1.3;
      ctx.shadowColor = 'rgba(56,189,248,0.55)';
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.restore();
    });

    /* quorum links from the leader (first dist site) to four peers */
    {
      const [lx, ly] = [DIST_SITES[0][0] * w, DIST_SITES[0][1] * h];
      ctx.save();
      ctx.strokeStyle = 'rgba(241,245,249,0.2)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      [1, 2, 5, 6].forEach((idx) => {
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(DIST_SITES[idx][0] * w, DIST_SITES[idx][1] * h);
        ctx.stroke();
      });
      ctx.restore();
    }

    /* distributed node dots */
    DIST_SITES.forEach((s, i) => {
      const nx = s[0] * w;
      const ny = s[1] * h;
      const isLeader = i === 0;
      ctx.save();
      if (isLeader) {
        ctx.fillStyle = 'rgba(56,189,248,0.22)';
        ctx.beginPath();
        ctx.arc(nx, ny, 26, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = i < 5 ? 'rgba(125,211,252,0.95)' : 'rgba(125,211,252,0.4)';
      ctx.lineWidth = i < 5 ? 1.6 : 1.2;
      ctx.beginPath();
      ctx.arc(nx, ny, i < 5 ? 10 : 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = isLeader ? '#7DD3FC' : i < 5 ? '#38BDF8' : 'rgba(56,189,248,0.55)';
      ctx.beginPath();
      ctx.arc(nx, ny, isLeader ? 5 : 3.4, 0, Math.PI * 2);
      ctx.fill();
      if (i < 5) {
        ctx.fillStyle = 'rgba(241,245,249,0.85)';
        ctx.font = `500 ${narrow ? 8.5 : 9.5}px "IBM Plex Mono", monospace`;
        ctx.textBaseline = 'middle';
        ctx.fillText(narrow ? `N${i + 1}` : isLeader ? 'N1 · LEADER' : `N${i + 1}`, nx + 14, ny - 12);
      }
      ctx.restore();
    });

    /* distributed trace strip — three replicas, tight */
    {
      const st = strips;
      const cols = ['#38BDF8', 'rgba(125,211,252,0.8)', 'rgba(241,245,249,0.72)'];
      distSeries.forEach((series, si) => {
        ctx.beginPath();
        series.forEach((v, i) => {
          const x = st.x0 + (i / (series.length - 1)) * st.span;
          const y = st.top + st.h * (1 - v * 0.85);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = cols[si];
        ctx.lineWidth = si === 0 ? 2 : 1.2;
        if (si === 0) {
          ctx.shadowColor = 'rgba(56,189,248,0.65)';
          ctx.shadowBlur = 9;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      });
      ctx.fillStyle = 'rgba(241,245,249,0.82)';
      ctx.font = `600 ${narrow ? 8.5 : 10}px "IBM Plex Mono", monospace`;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'right';
      ctx.fillText(narrow ? 'QUORUM · p99 38 ms' : 'DISTRIBUTED · 3 REPLICAS · p99 38 ms', w - 18, st.top + 18);
      ctx.textAlign = 'left';
    }
    ctx.restore();

    /* ------------------------------ seam + handle ------------------------------ */
    ctx.save();
    ctx.beginPath();
    seam.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.strokeStyle = 'rgba(241,245,249,0.92)';
    ctx.lineWidth = 2.2;
    ctx.shadowColor = 'rgba(56,189,248,0.85)';
    ctx.shadowBlur = 16;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(56,189,248,0.65)';
    ctx.lineWidth = 5;
    ctx.globalAlpha = 0.28;
    ctx.stroke();
    ctx.restore();

    /* knob */
    {
      const mid = seam[Math.floor(seam.length / 2)];
      const ky = mid[1];
      const kx = mid[0];
      ctx.save();
      ctx.fillStyle = '#0B0F17';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.shadowColor = 'rgba(56,189,248,0.55)';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(kx, ky, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1.7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(kx - 9, ky);
      ctx.lineTo(kx + 9, ky);
      ctx.moveTo(kx - 9, ky);
      ctx.lineTo(kx - 5, ky - 4);
      ctx.moveTo(kx - 9, ky);
      ctx.lineTo(kx - 5, ky + 4);
      ctx.moveTo(kx + 9, ky);
      ctx.lineTo(kx + 5, ky - 4);
      ctx.moveTo(kx + 9, ky);
      ctx.lineTo(kx + 5, ky + 4);
      ctx.stroke();
      ctx.restore();
    }

    /* corner brackets */
    ctx.save();
    ctx.strokeStyle = 'rgba(241,245,249,0.28)';
    ctx.lineWidth = 1.4;
    const c = 14;
    [[0, 0, 1, 1], [w, 0, -1, 1], [0, h, 1, -1], [w, h, -1, -1]].forEach(([x, y, sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(x + sx * c, y + sy * 1);
      ctx.lineTo(x + sx * 1, y + sy * 1);
      ctx.lineTo(x + sx * 1, y + sy * c);
      ctx.stroke();
    });
    ctx.restore();
  };

  /* build geometry + draw on resize */
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const build = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, r.width);
      const h = Math.max(300, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const fieldH = h * 0.72;
      const monoCells = voronoiCells(MONO_SITES.map(([fx, fy]) => [fx * w, fy * fieldH]), w, fieldH, 40);
      const distCells = voronoiCells(DIST_SITES.map(([fx, fy]) => [fx * w, fy * fieldH]), w, fieldH, 40);
      const stripTop = Math.round(h * 0.755);
      const strips = { top: stripTop, h: h - stripTop - 6, x0: 16, span: w - 32 };
      geoRef.current = { w, h, dpr, monoCells, distCells, strips };
      draw();
    };
    build();
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => build());
      ro.observe(wrap);
    } else {
      window.addEventListener('resize', build);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (geoRef.current) draw(); }).catch(() => {});
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', build);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setSeam = (v) => {
    const n = Math.max(0, Math.min(100, Number(v)));
    pctRef.current = n;
    setPct(n);
    draw();
    const now = performance.now();
    if (now - lastSound.current > 180) {
      lastSound.current = now;
      play('ping');
    }
  };

  const d = pct / 100;
  const p99 = Math.round(412 + (38 - 412) * d);
  const avail = (99.91 + 0.089 * d).toFixed(3);
  const nodes = Math.round(1 + 4 * d);
  const mode = pct < 25 ? 'Monolith' : pct < 50 ? 'Leaning monolith' : pct < 75 ? 'Leaning distributed' : 'Distributed';
  const seamText = `${pct}% distributed · ${mode}`;

  return (
    <div className="vc">
      <div className="vc-legend">
        <span className="vc-legend__item vc-legend__item--rose"><i /> Monolith</span>
        <span className="vc-legend__hint">Drag the crack — or use ← →</span>
        <span className="vc-legend__item vc-legend__item--sky">Distributed <i /></span>
      </div>

      <div
        className="vc-stage"
        ref={wrapRef}
        data-reduced={reduced ? 'true' : 'false'}
      >
        <canvas
          ref={canvasRef}
          className="vc-canvas"
          role="img"
          aria-label={`Comparison graphic: ${seamText}. Left: a single cracked monolith node with a latency spike; right: five distributed nodes in a quorum with three steady replica traces.`}
        />
        <input
          type="range"
          className="vc-range"
          min="0"
          max="100"
          step="1"
          value={pct}
          onChange={(e) => setSeam(e.target.value)}
          aria-label="Share of the system that is distributed — drag to move the crack seam"
          aria-valuetext={seamText}
          data-testid="vc-range"
        />
      </div>

      <div className="vc-readout" aria-live="polite">
        <div className="vc-stat">
          <span className="vc-stat__k">Seam</span>
          <span className="vc-stat__v">{pct}<small>%</small></span>
          <span className="vc-stat__d">{mode}</span>
        </div>
        <div className="vc-stat">
          <span className="vc-stat__k">p99 latency</span>
          <span className="vc-stat__v">{p99}<small>ms</small></span>
          <span className="vc-stat__d">{pct < 50 ? 'single queue, long tail' : 'quorum, short tail'}</span>
        </div>
        <div className="vc-stat">
          <span className="vc-stat__k">Availability</span>
          <span className="vc-stat__v">{avail}<small>%</small></span>
          <span className="vc-stat__d">{pct < 50 ? 'one node, one blast radius' : 'tolerates 2 of 5 down'}</span>
        </div>
        <div className="vc-stat">
          <span className="vc-stat__k">Serving nodes</span>
          <span className="vc-stat__v">{nodes}<small>/ 5</small></span>
          <span className="vc-stat__d">{nodes === 1 ? 'primary only' : nodes < 4 ? 'quorum forming' : 'quorum 3 / 5'}</span>
        </div>
      </div>
    </div>
  );
}
