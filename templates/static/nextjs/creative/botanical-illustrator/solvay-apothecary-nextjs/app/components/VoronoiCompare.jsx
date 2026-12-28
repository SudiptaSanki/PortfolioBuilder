'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import useReducedMotion from './useReducedMotion.js';
import { useAudio } from './AudioProvider.jsx';
import { PHOTOS, px } from '../lib/data.js';

/* --------------------------------------------------------------------------
   Voronoi crack-seam compare — Cold Enfleurage (left, violet iris) versus
   Steam Distillation (right, gilded amber). Two real Pexels photographs are
   clipped by the jagged seam; the canvas above them draws Voronoi crack
   cells, site labels, stats and the seam handle. Drag with pointer or the
   keyboard (← → Home End); five live readouts update below.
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
  [0.1, 0.3, 'PETALS'],
  [0.26, 0.2, ''],
  [0.24, 0.58, 'CHASSIS'],
  [0.09, 0.82, 'POMMADE'],
  [0.33, 0.88, ''],
];

const RIGHT_SITES = [
  [0.46, 0.16], [0.58, 0.1], [0.7, 0.2], [0.84, 0.12], [0.94, 0.28],
  [0.52, 0.4], [0.66, 0.34], [0.8, 0.42], [0.92, 0.54], [0.47, 0.66],
  [0.62, 0.6], [0.76, 0.68], [0.88, 0.78], [0.58, 0.86], [0.74, 0.9],
];
const RIGHT_LABELS = [
  [0.86, 0.24, 'ALEMBIC'], [0.6, 0.5, 'VAPOUR'], [0.84, 0.72, 'CONDENSER'], [0.64, 0.9, 'HYDROLAT'],
];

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
  const [pct, setPct] = useState(44);
  const pctRef = useRef(44);
  const geoRef = useRef({ w: 0, h: 0, dpr: 1 });
  const reduced = useReducedMotion();
  const { play } = useAudio();
  const lastSound = useRef(0);

  const jitter = useMemo(() => {
    const r = mulberry(37);
    return Array.from({ length: 25 }, (_, i) => (i === 0 || i === 24 ? 0 : (r() - 0.5) * 0.058));
  }, []);
  const cracks = useMemo(() => {
    const r = mulberry(91);
    return Array.from({ length: 4 }, () => ({
      t: 0.16 + r() * 0.66, dx: 26 + r() * 34, dy: 12 + r() * 16,
    }));
  }, []);

  /* seam in normalized 0..1 coordinates — shared by canvas and CSS clip-path */
  const seamN = useMemo(() => jitter.map((j, i) => {
    const t = i / (jitter.length - 1);
    const env = Math.sin(Math.PI * t);
    const x = Math.max(0.02, Math.min(0.98, pct / 100 + j * (0.35 + 0.65 * env)));
    return [x, t];
  }), [jitter, pct]);

  const clipLeft = useMemo(
    () => `polygon(0% 0%, ${seamN.map(([x, y]) => `${(x * 100).toFixed(2)}% ${(y * 100).toFixed(2)}%`).join(', ')}, 0% 100%)`,
    [seamN],
  );
  const clipRight = useMemo(
    () => `polygon(100% 0%, ${[...seamN].reverse().map(([x, y]) => `${(x * 100).toFixed(2)}% ${(y * 100).toFixed(2)}%`).join(', ')}, 100% 100%)`,
    [seamN],
  );

  const draw = useCallback((value) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h, dpr } = geoRef.current;
    if (!w || !h) return;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const narrow = w < 640;
    const mono = (size, wt = 600) => `${wt} ${size}px "IBM Plex Mono", ui-monospace, monospace`;
    const monoSm = (size) => `500 ${size}px "IBM Plex Mono", ui-monospace, monospace`;
    const deco = (size) => `700 ${size}px "Cinzel", Georgia, serif`;

    const seam = jitter.map((j, i) => {
      const t = i / (jitter.length - 1);
      const env = Math.sin(Math.PI * t);
      const x = Math.max(0.02, Math.min(0.98, value / 100 + j * (0.35 + 0.65 * env)));
      return [x * w, t * (h + 24) - 12];
    });
    const seamLine = () => {
      ctx.beginPath();
      seam.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    };

    /* the two real photographs live in clipped DOM layers beneath this canvas;
       the canvas draws only the Voronoi mesh, labels, stats, bars, cracks and seam */

    /* ---------------- LEFT · cold enfleurage ---------------- */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-30, -30);
    seam.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.lineTo(-30, h + 30);
    ctx.closePath();
    ctx.clip();

    const leftCells = voronoiCells(LEFT_SITES.map(([x, y]) => [x * w, y * h]), w, h, 40);
    leftCells.forEach((poly, i) => {
      if (poly.length < 3) return;
      polyPath(ctx, poly);
      ctx.fillStyle = i % 2 ? 'rgba(192,132,252,0.09)' : 'rgba(216,180,254,0.035)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(216,180,254,0.42)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    ctx.fillStyle = 'rgba(251,249,245,0.66)';
    ctx.font = mono(narrow ? 7.5 : 9.5, 600);
    LEFT_SITES.forEach(([x, y, label]) => {
      if (label) ctx.fillText(label, x * w + 8, y * h - 7);
    });

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(216,180,254,0.9)';
    ctx.font = mono(narrow ? 8 : 10);
    ctx.fillText('COLD ENFLEURAGE', narrow ? 16 : 24, narrow ? 22 : 30);
    ctx.fillStyle = 'rgba(251,249,245,0.96)';
    ctx.font = deco(narrow ? 26 : 46);
    ctx.fillText('18°C', narrow ? 16 : 24, narrow ? 52 : 78);
    ctx.fillStyle = 'rgba(251,249,245,0.58)';
    ctx.font = monoSm(narrow ? 7 : 9);
    ctx.fillText('PETALS ON POMMADE · 12–18 WEEKS', narrow ? 16 : 24, narrow ? 65 : 96);

    /* petal-layering bars, bottom left */
    const revealL = 1 - value / 100;
    const bars = [['PETALS', 0.94], ['POMMADE', 0.72], ['WASH', 0.38]];
    const bx0 = 16;
    const by0 = h - (narrow ? 24 : 36);
    const bh = narrow ? 10 : 18;
    bars.forEach(([label, frac], i) => {
      const bw = (narrow ? 44 : 76) * frac;
      ctx.fillStyle = i === 0 ? 'rgba(216,180,254,0.8)' : i === 1 ? 'rgba(192,132,252,0.64)' : 'rgba(251,249,245,0.34)';
      ctx.fillRect(bx0, by0 - i * (bh + (narrow ? 5 : 8)) - bh, bw * (0.55 + 0.45 * revealL), bh);
      ctx.fillStyle = 'rgba(251,249,245,0.6)';
      ctx.font = monoSm(narrow ? 6.5 : 8);
      ctx.fillText(label, bx0 + (narrow ? 50 : 86), by0 - i * (bh + (narrow ? 5 : 8)) - (narrow ? 1 : 5));
    });
    ctx.restore();

    /* ---------------- RIGHT · steam distillation ---------------- */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(w + 30, -30);
    seam.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.lineTo(w + 30, h + 30);
    ctx.closePath();
    ctx.clip();

    const rightCells = voronoiCells(RIGHT_SITES.map(([x, y]) => [x * w, y * h]), w, h, 40);
    rightCells.forEach((poly, i) => {
      if (poly.length < 3) return;
      polyPath(ctx, poly);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(245,158,11,0.11)' : 'rgba(251,191,36,0.035)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(251,191,36,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    ctx.fillStyle = 'rgba(251,249,245,0.64)';
    ctx.font = mono(narrow ? 7 : 8.5, 600);
    RIGHT_LABELS.forEach(([x, y, label]) => {
      if (x * w > w - 96) ctx.textAlign = 'right';
      else ctx.textAlign = 'left';
      ctx.fillText(label, x * w + (x * w > w - 96 ? -8 : 8), y * h - 6);
    });

    /* distillation column bars, bottom right */
    const reveal = value / 100;
    const laneGap = narrow ? 30 : 52;
    const laneW = narrow ? 14 : 22;
    const startX = w - (narrow ? 116 : 200);
    const baseY = h - (narrow ? 40 : 54);
    const maxH = h * 0.26;
    [['VAPOUR', 0.68], ['CONDENSER', 0.88], ['OIL', 0.54]].forEach(([label, frac], i) => {
      const bx = startX + i * laneGap;
      const hh = Math.max(4, maxH * frac * reveal);
      roundRect(ctx, bx, baseY - hh, laneW, hh, 3);
      ctx.fillStyle = 'rgba(245,158,11,0.86)';
      ctx.fill();
      ctx.fillStyle = 'rgba(251,249,245,0.6)';
      ctx.font = monoSm(narrow ? 6.2 : 8);
      ctx.fillText(label, bx - 1, baseY + (narrow ? 12 : 15));
      ctx.fillStyle = 'rgba(251,191,36,0.78)';
      ctx.font = mono(narrow ? 7 : 9);
      ctx.fillText(`${Math.round(frac * reveal * 100)}`, bx, baseY - hh - 5);
    });

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(251,191,36,0.9)';
    ctx.font = mono(narrow ? 8 : 10);
    ctx.fillText('STEAM DISTILLATION', w - (narrow ? 16 : 24), narrow ? 22 : 30);
    ctx.fillStyle = 'rgba(251,249,245,0.96)';
    ctx.font = deco(narrow ? 26 : 46);
    ctx.fillText('212°F', w - (narrow ? 16 : 24), narrow ? 52 : 78);
    ctx.fillStyle = 'rgba(251,249,245,0.58)';
    ctx.font = monoSm(narrow ? 7 : 9);
    ctx.fillText('COPPER ALEMBIC · 4–6 HOURS', w - (narrow ? 16 : 24), narrow ? 65 : 96);
    ctx.textAlign = 'left';
    ctx.restore();

    /* ---------------- seam crack ---------------- */
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    seamLine();
    ctx.strokeStyle = 'rgba(251,191,36,0.22)';
    ctx.lineWidth = 9;
    ctx.stroke();
    seamLine();
    ctx.strokeStyle = 'rgba(245,158,11,0.96)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    seamLine();
    ctx.strokeStyle = 'rgba(251,249,245,0.55)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    cracks.forEach((c) => {
      const idx = Math.max(1, Math.min(jitter.length - 2, Math.round(c.t * (jitter.length - 1))));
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

    const mid = seam[Math.round((jitter.length - 1) / 2)];
    const hx = mid[0];
    const hy = h / 2;
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(hx, hy, narrow ? 13 : 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1B1204';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const aw = narrow ? 4.5 : 5.5;
    const gap = narrow ? 4 : 5;
    ctx.beginPath();
    ctx.moveTo(hx - gap, hy); ctx.lineTo(hx - gap - aw, hy);
    ctx.moveTo(hx - gap - aw + 2.4, hy - 2.4); ctx.lineTo(hx - gap - aw, hy); ctx.lineTo(hx - gap - aw + 2.4, hy + 2.4);
    ctx.moveTo(hx + gap, hy); ctx.lineTo(hx + gap + aw, hy);
    ctx.moveTo(hx + gap + aw - 2.4, hy - 2.4); ctx.lineTo(hx + gap + aw, hy); ctx.lineTo(hx + gap + aw - 2.4, hy + 2.4);
    ctx.stroke();
    ctx.restore();

    /* frame + corner brackets */
    ctx.strokeStyle = 'rgba(251,249,245,0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
    ctx.strokeStyle = 'rgba(245,158,11,0.5)';
    ctx.lineWidth = 1.4;
    [[10, 10, 1, 1], [w - 10, 10, -1, 1], [10, h - 10, 1, -1], [w - 10, h - 10, -1, -1]].forEach(([x, y, sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(x + sx * 16, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * 16);
      ctx.stroke();
    });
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
    ? 'Cold enfleurage — petals laid on clarified fat'
    : pct > 85
      ? 'Steam distillation — copper alembic, 4–6 hours'
      : `Split ${pct}% — drag the seam`;

  const readouts = [
    { k: 'Seam', v: `${pct}%` },
    { k: 'Thermal ceiling', v: '18 °C → 212 °F' },
    { k: 'Process time', v: '12–18 wks → 4–6 h' },
    { k: 'Yield / 100 kg', v: '0.9 kg → 1.4 kg' },
    { k: 'Aroma fidelity', v: '98 % → 71 %' },
  ];

  return (
    <div className="compare">
      <div className="compare__legend" aria-hidden="true">
        <span className="compare__chip compare__chip--left"><i />Cold enfleurage · 18 °C · 12–18 weeks</span>
        <span className="compare__chip compare__chip--right"><i />Steam distillation · 212 °F · 4–6 hours</span>
      </div>
      <div className="compare__stage">
        <div className="compare__photo compare__photo--left" style={{ clipPath: clipLeft }} aria-hidden="true">
          <img src={px(PHOTOS.enfleurage.id, 1000)} alt="" width="1200" height="1600" loading="lazy" decoding="async" />
        </div>
        <div className="compare__photo compare__photo--right" style={{ clipPath: clipRight }} aria-hidden="true">
          <img src={px(PHOTOS.distillation.id, 1000)} alt="" width="1200" height="800" loading="lazy" decoding="async" />
        </div>
        <canvas
          ref={canvasRef}
          className="compare__canvas"
          role="img"
          aria-label={`Voronoi crack-seam compare: cold enfleurage on the left, steam distillation on the right, seam at ${pct} percent`}
        />
        <input
          type="range"
          className="compare__range"
          min="0"
          max="100"
          step="1"
          value={pct}
          aria-label="Drag the seam to compare cold enfleurage and steam distillation"
          aria-valuetext={`${pct}% steam distillation revealed`}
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
