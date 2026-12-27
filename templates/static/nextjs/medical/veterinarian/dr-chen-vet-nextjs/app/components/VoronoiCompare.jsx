'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import useReducedMotion from './useReducedMotion.js';
import { useAudio } from './AudioProvider.jsx';

/* --------------------------------------------------------------------------
   Voronoi crack-seam compare — "routine wellness snapshot" (left, emerald)
   versus "diagnostic workup" (right, amber). Drag the jagged seam with a
   pointer or the keyboard (← → Home End); five live readouts update below.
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

const LEFT_SITES = [
  [0.09, 0.24, 'HISTORY'],
  [0.27, 0.13, ''],
  [0.31, 0.5, 'EXAM'],
  [0.1, 0.68, 'VAX'],
  [0.32, 0.88, 'WEIGHT'],
];

const RIGHT_SITES = [
  [0.46, 0.14], [0.6, 0.09], [0.74, 0.18], [0.88, 0.11], [0.97, 0.3],
  [0.52, 0.38], [0.66, 0.33], [0.81, 0.4], [0.93, 0.52], [0.47, 0.64],
  [0.62, 0.58], [0.78, 0.66], [0.9, 0.78], [0.58, 0.86], [0.74, 0.9],
];

const LANES = [['IMAGING', 0.64], ['LAB', 0.86], ['ECG', 0.52]];

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export default function VoronoiCompare() {
  const canvasRef = useRef(null);
  const [pct, setPct] = useState(42);
  const pctRef = useRef(42);
  const geoRef = useRef({ w: 0, h: 0, dpr: 1 });
  const reduced = useReducedMotion();
  const { play } = useAudio();
  const lastSound = useRef(0);

  const jitter = useMemo(() => {
    const r = mulberry(37);
    return Array.from({ length: 25 }, (_, i) => (i === 0 || i === 24 ? 0 : (r() - 0.5) * 26));
  }, []);
  const cracks = useMemo(() => {
    const r = mulberry(91);
    return Array.from({ length: 4 }, () => ({
      t: 0.16 + r() * 0.66, dx: 26 + r() * 34, dy: 12 + r() * 16,
    }));
  }, []);

  const draw = useCallback((value) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h, dpr } = geoRef.current;
    if (!w || !h) return;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const narrow = w < 640;
    const mono = (px) => `600 ${px}px "IBM Plex Mono", ui-monospace, monospace`;
    const monoSm = (px) => `500 ${px}px "IBM Plex Mono", ui-monospace, monospace`;
    const serif = (px) => `700 ${px}px "Newsreader", Georgia, serif`;

    const seamBase = (value / 100) * w;
    const N = jitter.length;
    const seam = [];
    for (let i = 0; i < N; i += 1) {
      const t = i / (N - 1);
      const env = Math.sin(Math.PI * t);
      const jx = jitter[i] * (narrow ? 0.58 : 1) * (0.35 + 0.65 * env);
      seam.push([Math.max(-24, Math.min(w + 24, seamBase + jx)), t * (h + 24) - 12]);
    }
    const seamLine = () => {
      ctx.beginPath();
      seam.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    };

    /* background + dot grid */
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0A1B15');
    bg.addColorStop(1, '#0D241C');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(243,247,245,0.07)';
    for (let x = 14; x < w; x += 28) {
      for (let y = 14; y < h; y += 28) ctx.fillRect(x, y, 1.4, 1.4);
    }

    /* ---------------- LEFT · routine wellness ---------------- */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-30, -30);
    seam.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.lineTo(-30, h + 30);
    ctx.closePath();
    ctx.clip();

    const lg = ctx.createLinearGradient(0, 0, Math.max(1, seamBase), 0);
    lg.addColorStop(0, 'rgba(16,185,129,0.14)');
    lg.addColorStop(1, 'rgba(16,185,129,0.02)');
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, w, h);

    const leftCells = voronoiCells(LEFT_SITES.map(([x, y]) => [x * w, y * h]), w, h, 40);
    leftCells.forEach((poly, i) => {
      if (poly.length < 3) return;
      polyPath(ctx, poly);
      ctx.fillStyle = i % 2 ? 'rgba(16,185,129,0.085)' : 'rgba(52,211,153,0.035)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(110,231,183,0.36)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    ctx.fillStyle = 'rgba(243,247,245,0.62)';
    ctx.font = mono(narrow ? 8.5 : 10);
    LEFT_SITES.forEach(([x, y, label]) => {
      if (label) ctx.fillText(label, x * w + 9, y * h - 7);
    });

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(110,231,183,0.85)';
    ctx.font = mono(narrow ? 8.5 : 10);
    ctx.fillText('ROUTINE SNAPSHOT', 20, narrow ? 24 : 30);
    ctx.fillStyle = 'rgba(52,211,153,0.95)';
    ctx.font = serif(narrow ? 34 : 52);
    ctx.fillText('1.2', 20, narrow ? 62 : 82);
    ctx.fillStyle = 'rgba(243,247,245,0.55)';
    ctx.font = monoSm(narrow ? 8 : 10);
    ctx.fillText('FINDINGS / 100 EXAMS', 20, narrow ? 76 : 100);
    ctx.restore();

    /* ---------------- RIGHT · diagnostic workup ---------------- */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(w + 30, -30);
    seam.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.lineTo(w + 30, h + 30);
    ctx.closePath();
    ctx.clip();

    const rg = ctx.createLinearGradient(Math.min(w - 1, seamBase), 0, w, 0);
    rg.addColorStop(0, 'rgba(245,158,11,0.03)');
    rg.addColorStop(1, 'rgba(245,158,11,0.13)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);

    const rightCells = voronoiCells(RIGHT_SITES.map(([x, y]) => [x * w, y * h]), w, h, 40);
    rightCells.forEach((poly, i) => {
      if (poly.length < 3) return;
      polyPath(ctx, poly);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(245,158,11,0.1)' : 'rgba(251,191,36,0.035)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(251,191,36,0.34)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    /* three diagnostic lanes growing with the seam */
    const reveal = value / 100;
    const laneGap = narrow ? 38 : 70;
    const laneW = narrow ? 18 : 30;
    const startX = w - (narrow ? 128 : 244);
    const baseY = h - (narrow ? 56 : 54);
    const maxH = h - (narrow ? 150 : 150);
    LANES.forEach(([label, frac], i) => {
      const bx = startX + i * laneGap;
      const hh = Math.max(4, maxH * frac * reveal);
      roundRect(ctx, bx, baseY - hh, laneW, hh, 5);
      ctx.fillStyle = 'rgba(245,158,11,0.86)';
      ctx.fill();
      ctx.fillStyle = 'rgba(243,247,245,0.62)';
      ctx.font = monoSm(narrow ? 7.2 : 9.5);
      ctx.fillText(label, bx - 1, baseY + (narrow ? 13 : 15));
      ctx.fillStyle = 'rgba(251,191,36,0.75)';
      ctx.font = mono(narrow ? 8 : 10);
      ctx.fillText(`${Math.round(frac * reveal * 128)}`, bx, baseY - hh - 6);
    });

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(251,191,36,0.88)';
    ctx.font = mono(narrow ? 8.5 : 10);
    ctx.fillText('DIAGNOSTIC WORKUP', w - 20, narrow ? 24 : 30);
    ctx.fillStyle = 'rgba(251,191,36,0.98)';
    ctx.font = serif(narrow ? 34 : 52);
    ctx.fillText('4.8', w - 20, narrow ? 62 : 82);
    ctx.fillStyle = 'rgba(243,247,245,0.55)';
    ctx.font = monoSm(narrow ? 8 : 10);
    ctx.fillText('FINDINGS / 100 EXAMS', w - 20, narrow ? 76 : 100);
    ctx.textAlign = 'left';
    ctx.restore();

    /* ---------------- seam crack ---------------- */
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    seamLine();
    ctx.strokeStyle = 'rgba(251,191,36,0.2)';
    ctx.lineWidth = 9;
    ctx.stroke();
    seamLine();
    ctx.strokeStyle = 'rgba(245,158,11,0.96)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    seamLine();
    ctx.strokeStyle = 'rgba(243,247,245,0.55)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    /* branch cracks into the diagnostic side */
    cracks.forEach((c) => {
      const idx = Math.max(1, Math.min(N - 2, Math.round(c.t * (N - 1))));
      const s = seam[idx];
      let x = s[0];
      let y = s[1];
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 5; k += 1) {
        x += c.dx * (0.28 + k * 0.09) * (narrow ? 0.55 : 1);
        y += (k % 2 ? -1 : 1) * c.dy * (0.6 + 0.2 * k) * (narrow ? 0.6 : 1);
        ctx.lineTo(Math.min(w - 6, x), Math.max(6, Math.min(h - 6, y)));
      }
      ctx.strokeStyle = 'rgba(251,191,36,0.62)';
      ctx.lineWidth = 1.3;
      ctx.stroke();
    });

    /* seam handle at mid-height */
    const mid = seam[Math.round((N - 1) / 2)];
    const hx = mid[0];
    const hy = h / 2;
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(hx, hy, narrow ? 13 : 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1B1204';
    ctx.fillStyle = '#1B1204';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const aw = narrow ? 4.5 : 5.5;
    const gap = narrow ? 4 : 5;
    // left arrow
    ctx.beginPath();
    ctx.moveTo(hx - gap, hy); ctx.lineTo(hx - gap - aw, hy);
    ctx.moveTo(hx - gap - aw + 2.4, hy - 2.4); ctx.lineTo(hx - gap - aw, hy); ctx.lineTo(hx - gap - aw + 2.4, hy + 2.4);
    ctx.stroke();
    // right arrow
    ctx.beginPath();
    ctx.moveTo(hx + gap, hy); ctx.lineTo(hx + gap + aw, hy);
    ctx.moveTo(hx + gap + aw - 2.4, hy - 2.4); ctx.lineTo(hx + gap + aw, hy); ctx.lineTo(hx + gap + aw - 2.4, hy + 2.4);
    ctx.stroke();
    ctx.restore();

    /* frame */
    ctx.strokeStyle = 'rgba(243,247,245,0.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
  }, [jitter, cracks]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      geoRef.current = { w: Math.max(1, Math.round(r.width)), h: Math.max(1, Math.round(r.height)), dpr };
      canvas.width = Math.round(geoRef.current.w * dpr);
      canvas.height = Math.round(geoRef.current.h * dpr);
      draw(pctRef.current);
    };
    resize();
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (ro) ro.disconnect();
    };
  }, [draw]);

  useEffect(() => {
    pctRef.current = pct;
    draw(pct);
  }, [pct, draw]);

  const onRange = (e) => {
    const v = Number(e.target.value);
    setPct(v);
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - lastSound.current > 150) {
      lastSound.current = now;
      play('ping');
    }
  };

  const stateLabel = pct < 15
    ? 'Routine view — a wellness snapshot'
    : pct > 85
      ? 'Diagnostic view — the full workup'
      : `Split ${pct}% — drag the seam`;

  const readouts = [
    { k: 'Seam', v: `${pct}%` },
    { k: 'Findings caught / 100 exams', v: '1.2 → 4.8' },
    { k: 'Early detection rate', v: '41% → 66%' },
    { k: 'Median time to an answer', v: '11 d → 3 d' },
    { k: 'Owner peace of mind', v: '62 → 94' },
  ];

  return (
    <div className="compare">
      <div className="compare__legend" aria-hidden="true">
        <span className="compare__chip compare__chip--routine"><i />Routine view · 1.2 findings</span>
        <span className="compare__chip compare__chip--diag"><i />Diagnostic workup · 4.8 findings</span>
      </div>
      <div className="compare__stage">
        <canvas
          ref={canvasRef}
          className="compare__canvas"
          role="img"
          aria-label={`Voronoi crack-seam compare: routine wellness snapshot on the left, diagnostic workup on the right, seam at ${pct} percent`}
        />
        <input
          type="range"
          className="compare__range"
          min="0"
          max="100"
          step="1"
          value={pct}
          aria-label="Drag the seam to reveal the diagnostic workup"
          aria-valuetext={`${pct}% diagnostic workup revealed`}
          onChange={onRange}
        />
      </div>
      <p className="compare__state mono" aria-live="polite">{stateLabel}</p>
      <dl className="compare__readouts">
        {readouts.map((r) => (
          <div className="compare__readout" key={r.k}>
            <dt>{r.k}</dt>
            <dd>{r.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
