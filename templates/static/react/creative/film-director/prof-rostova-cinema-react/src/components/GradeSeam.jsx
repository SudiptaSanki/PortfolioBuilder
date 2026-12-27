import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useAudio } from '../hooks/useAudio.jsx';
import { PHOTOS, photo } from '../data/content.js';

/* --------------------------------------------------------------------------
   GradeSeam — Voronoi crack-seam tungsten ↔ cyan grade compare.
   One real Pexels photograph, graded twice on a single canvas:
     · left of the jagged seam : tungsten 3200K — sepia-warm filter, amber
       soft-light, amber halation bloom, warm Voronoi cracks
     · right of the seam       : anamorphic cyan 5600K — teal soft-light,
       cyan bloom, cyan Voronoi cracks
   The seam is a 23-point seeded polyline driven by a native range input
   (pointer drag, touch and ← → keys). A Kelvin spectrum ruler runs along
   the bottom edge. Under prefers-reduced-motion nothing animates; the
   canvas is redrawn only when the seam moves.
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

function coverDraw(ctx, img, w, h, bottomInset) {
  const areaH = h - bottomInset;
  const ir = img.naturalWidth / img.naturalHeight;
  const ar = w / areaH;
  let dw;
  let dh;
  if (ir > ar) { dh = areaH; dw = areaH * ir; } else { dw = w; dh = w / ir; }
  ctx.drawImage(img, (w - dw) / 2, (areaH - dh) / 2, dw, dh);
}

/* deterministic sites: 6 × 3 grid, jittered */
function makeSites() {
  const r = mulberry(19);
  const sites = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 6; col += 1) {
      sites.push([
        0.04 + (col / 5) * 0.92 + (r() - 0.5) * 0.09,
        0.06 + (row / 2) * 0.76 + (r() - 0.5) * 0.11
      ]);
    }
  }
  return sites;
}

const GRADES = {
  left: {
    filter: 'sepia(0.52) saturate(1.55) hue-rotate(-16deg) contrast(1.12) brightness(1.08)',
    tintTop: 'rgba(245,158,11,0.56)',
    tintBot: 'rgba(120,58,8,0.40)',
    bloom: 'rgba(245,158,11,0.55)',
    crack: '245,158,11'
  },
  right: {
    filter: 'saturate(1.18) contrast(1.18) brightness(0.95) hue-rotate(24deg)',
    tintTop: 'rgba(6,182,212,0.52)',
    tintBot: 'rgba(6,54,74,0.52)',
    bloom: 'rgba(6,182,212,0.55)',
    crack: '6,182,212'
  }
};

export default function GradeSeam() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [pct, setPct] = useState(42);
  const pctRef = useRef(42);
  const geoRef = useRef(null);
  const reduced = useReducedMotion();
  const { play } = useAudio();
  const lastSound = useRef(0);

  const seamJitter = useMemo(() => {
    const r = mulberry(77);
    return Array.from({ length: 23 }, (_, i) => (i === 0 || i === 22 ? 0 : (r() - 0.5) * 20));
  }, []);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const g = geoRef.current;
    if (!g) return;
    const { w, h, dpr, leftCells, rightCells, img } = g;
    const narrow = w < 640;
    const bottomInset = 46;
    const p = pctRef.current / 100;
    const seamX = w * (0.05 + p * 0.90);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    /* base wash */
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#141017');
    bg.addColorStop(0.55, '#0d0e14');
    bg.addColorStop(1, '#0a0b10');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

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

    /* ------------------------------ LEFT · tungsten 3200K ------------------------------ */
    ctx.save();
    ctx.clip(leftPath);
    if (img) {
      ctx.save();
      ctx.filter = GRADES.left.filter;
      coverDraw(ctx, img, w, h, bottomInset);
      ctx.restore();
      /* warm soft-light wash */
      const wt = ctx.createLinearGradient(0, 0, w, h - bottomInset);
      wt.addColorStop(0, GRADES.left.tintTop);
      wt.addColorStop(1, GRADES.left.tintBot);
      ctx.save();
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillStyle = wt;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'color';
      ctx.globalAlpha = 0.26;
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      /* amber halation bloom */
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.30;
      ctx.filter = 'blur(16px) brightness(1.55) saturate(1.4)';
      coverDraw(ctx, img, w, h, bottomInset);
      ctx.restore();
    } else {
      const gL = ctx.createLinearGradient(0, 0, w * 0.5, h);
      gL.addColorStop(0, '#3a2410');
      gL.addColorStop(0.5, '#6b3d12');
      gL.addColorStop(1, '#1b1108');
      ctx.fillStyle = gL;
      ctx.fillRect(0, 0, w, h);
    }
    /* warm Voronoi cracks */
    leftCells.forEach((cell, i) => {
      polyPath(ctx, cell);
      if (i % 3 === 0) {
        ctx.fillStyle = 'rgba(245,158,11,0.07)';
        ctx.fill();
      }
      ctx.save();
      ctx.strokeStyle = 'rgba(245,158,11,0.68)';
      ctx.lineWidth = 1.3;
      ctx.shadowColor = 'rgba(245,158,11,0.65)';
      ctx.shadowBlur = 9;
      ctx.stroke();
      ctx.restore();
    });
    /* edge vignette */
    const vL = ctx.createLinearGradient(0, 0, 0, h);
    vL.addColorStop(0, 'rgba(10,11,16,0.50)');
    vL.addColorStop(0.24, 'rgba(10,11,16,0.04)');
    vL.addColorStop(0.82, 'rgba(10,11,16,0.10)');
    vL.addColorStop(1, 'rgba(10,11,16,0.72)');
    ctx.fillStyle = vL;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    /* ------------------------------ RIGHT · anamorphic cyan 5600K ------------------------------ */
    ctx.save();
    ctx.clip(rightPath);
    if (img) {
      ctx.save();
      ctx.filter = GRADES.right.filter;
      coverDraw(ctx, img, w, h, bottomInset);
      ctx.restore();
      const wt = ctx.createLinearGradient(0, 0, w, h - bottomInset);
      wt.addColorStop(0, 'rgba(6,182,212,0.34)');
      wt.addColorStop(1, GRADES.right.tintBot);
      ctx.save();
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillStyle = wt;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'color';
      ctx.globalAlpha = 0.34;
      ctx.fillStyle = '#06B6D4';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      /* cyan halation bloom */
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.30;
      ctx.filter = 'blur(16px) brightness(1.55) saturate(1.5) hue-rotate(10deg)';
      coverDraw(ctx, img, w, h, bottomInset);
      ctx.restore();
    } else {
      const gR = ctx.createLinearGradient(w * 0.5, 0, w, h);
      gR.addColorStop(0, '#062a36');
      gR.addColorStop(0.5, '#075a70');
      gR.addColorStop(1, '#06131c');
      ctx.fillStyle = gR;
      ctx.fillRect(0, 0, w, h);
    }
    /* cyan Voronoi cracks */
    rightCells.forEach((cell, i) => {
      polyPath(ctx, cell);
      if (i % 3 === 0) {
        ctx.fillStyle = 'rgba(6,182,212,0.08)';
        ctx.fill();
      }
      ctx.save();
      ctx.strokeStyle = 'rgba(6,182,212,0.78)';
      ctx.lineWidth = 1.35;
      ctx.shadowColor = 'rgba(6,182,212,0.7)';
      ctx.shadowBlur = 9;
      ctx.stroke();
      ctx.restore();
    });
    const vR = ctx.createLinearGradient(0, 0, 0, h);
    vR.addColorStop(0, 'rgba(10,11,16,0.52)');
    vR.addColorStop(0.24, 'rgba(10,11,16,0.04)');
    vR.addColorStop(0.82, 'rgba(10,11,16,0.10)');
    vR.addColorStop(1, 'rgba(10,11,16,0.72)');
    ctx.fillStyle = vR;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    /* ------------------------------ Kelvin spectrum ruler ------------------------------ */
    ctx.save();
    const barY = h - 26;
    const barH = 7;
    const barX0 = 18;
    const barX1 = w - 18;
    const spec = ctx.createLinearGradient(barX0, 0, barX1, 0);
    spec.addColorStop(0, '#F59E0B');
    spec.addColorStop(0.42, '#c9a26a');
    spec.addColorStop(0.62, '#8fa3ad');
    spec.addColorStop(1, '#06B6D4');
    ctx.fillStyle = spec;
    ctx.globalAlpha = 0.86;
    ctx.fillRect(barX0, barY, barX1 - barX0, barH);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(241,245,249,0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    [3200, 4000, 4800, 5600].forEach((k, i) => {
      const x = Math.round(barX0 + ((barX1 - barX0) * i) / 3) + 0.5;
      ctx.moveTo(x, barY - 2);
      ctx.lineTo(x, barY + barH + 4);
    });
    ctx.stroke();
    ctx.fillStyle = 'rgba(241,245,249,0.62)';
    ctx.font = `600 ${narrow ? 8 : 9}px "JetBrains Mono", monospace`;
    [3200, 4000, 4800, 5600].forEach((k, i) => {
      const x = barX0 + ((barX1 - barX0) * i) / 3;
      ctx.textAlign = i === 0 ? 'left' : i === 3 ? 'right' : 'center';
      ctx.fillText(`${k}K`, x, h - 5);
    });
    /* current Kelvin marker */
    const kx = barX0 + (barX1 - barX0) * p;
    ctx.fillStyle = '#F1F5F9';
    ctx.shadowColor = 'rgba(241,245,249,0.8)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(kx, barY - 6);
    ctx.lineTo(kx + 6, barY - 14);
    ctx.lineTo(kx - 6, barY - 14);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();

    /* ------------------------------ side labels ------------------------------ */
    ctx.save();
    ctx.font = `600 ${narrow ? 8.5 : 9.5}px "JetBrains Mono", monospace`;
    ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = 'rgba(0,0,0,0.85)';
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#FCD34D';
    ctx.textAlign = 'left';
    ctx.fillText(narrow ? 'TUNGSTEN · 3200K' : 'TUNGSTEN · 3200K · AMBER BLOOM', 18, 24);
    ctx.fillStyle = '#67E8F9';
    ctx.textAlign = 'right';
    ctx.fillText(narrow ? 'CYAN · 5600K' : 'ANAMORPHIC CYAN · 5600K · HALATION', w - 18, 24);
    ctx.restore();

    /* ------------------------------ seam + knob ------------------------------ */
    ctx.save();
    ctx.beginPath();
    seam.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.strokeStyle = 'rgba(241,245,249,0.94)';
    ctx.lineWidth = 2.2;
    ctx.shadowColor = 'rgba(241,245,249,0.55)';
    ctx.shadowBlur = 14;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(6,182,212,0.6)';
    ctx.lineWidth = 5;
    ctx.globalAlpha = 0.24;
    ctx.stroke();
    ctx.restore();

    {
      const mid = seam[Math.floor(seam.length / 2)];
      const kx2 = mid[0];
      const ky = Math.max(60, Math.min(h - bottomInset - 20, mid[1]));
      ctx.save();
      ctx.fillStyle = '#0A0B10';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.shadowColor = 'rgba(245,158,11,0.55)';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(kx2, ky, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1.7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(kx2 - 9, ky);
      ctx.lineTo(kx2 + 9, ky);
      ctx.moveTo(kx2 - 9, ky);
      ctx.lineTo(kx2 - 5, ky - 4);
      ctx.moveTo(kx2 - 9, ky);
      ctx.lineTo(kx2 - 5, ky + 4);
      ctx.moveTo(kx2 + 9, ky);
      ctx.lineTo(kx2 + 5, ky - 4);
      ctx.moveTo(kx2 + 9, ky);
      ctx.lineTo(kx2 + 5, ky + 4);
      ctx.stroke();
      ctx.restore();
    }

    /* corner brackets */
    ctx.save();
    ctx.strokeStyle = 'rgba(241,245,249,0.3)';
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

  /* build geometry, load the plate, draw on resize */
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;
    const geo = { w: 900, h: 460, dpr: 1, leftCells: [], rightCells: [], img: null };
    geoRef.current = geo;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      geo.img = img;
      draw();
    };
    img.onerror = () => { geo.img = null; draw(); };
    img.src = photo('lensAnamorphic', 1600);

    const build = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, r.width);
      const h = Math.max(300, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const sites = makeSites();
      const scaled = sites.map(([fx, fy]) => [fx * w, fy * (h - 46)]);
      geo.w = w;
      geo.h = h;
      geo.dpr = dpr;
      geo.leftCells = voronoiCells(scaled.slice(0, 18), w, h, 60);
      geo.rightCells = voronoiCells(scaled.slice(0, 18).map(([x, y]) => [x, y]), w, h, 60);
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
  const kelvin = Math.round((3200 + 2400 * d) / 25) * 25;
  const halation = Math.round(18 + 46 * d);
  const contrast = (1.08 + 0.16 * d).toFixed(2);
  const mode = pct < 25 ? 'Tungsten 3200K' : pct < 50 ? 'Leaning tungsten' : pct < 75 ? 'Leaning cyan' : 'Anamorphic cyan 5600K';
  const seamText = `${pct}% anamorphic cyan · ${kelvin} K · ${mode}`;

  return (
    <div className="gs">
      <div className="gs-legend">
        <span className="gs-legend__item gs-legend__item--amber"><i /> Tungsten 3200K</span>
        <span className="gs-legend__hint">Drag the crack — or use ← →</span>
        <span className="gs-legend__item gs-legend__item--cyan">Anamorphic cyan 5600K <i /></span>
      </div>

      <div className="gs-stage" ref={wrapRef} data-reduced={reduced ? 'true' : 'false'}>
        <canvas
          ref={canvasRef}
          className="gs-canvas"
          role="img"
          aria-label={`Grade comparison: ${seamText}. Left of the Voronoi crack seam the photograph is graded tungsten 3200K with amber halation; right of it, anamorphic cyan 5600K with teal halation.`}
        />
        <input
          type="range"
          className="gs-range"
          min="0"
          max="100"
          step="1"
          value={pct}
          onChange={(e) => setSeam(e.target.value)}
          aria-label="Share of the frame graded anamorphic cyan — drag to move the crack seam"
          aria-valuetext={seamText}
          data-testid="gs-range"
        />
      </div>

      <div className="gs-readout" aria-live="polite">
        <div className="gs-stat">
          <span className="gs-stat__k">Seam</span>
          <span className="gs-stat__v">{pct}<small>% cyan</small></span>
          <span className="gs-stat__d">{mode}</span>
        </div>
        <div className="gs-stat">
          <span className="gs-stat__k">Colour temperature</span>
          <span className="gs-stat__v">{kelvin}<small>K</small></span>
          <span className="gs-stat__d">{pct < 50 ? 'tungsten balance' : 'daylight / cyan balance'}</span>
        </div>
        <div className="gs-stat">
          <span className="gs-stat__k">Halation</span>
          <span className="gs-stat__v">{halation}<small>%</small></span>
          <span className="gs-stat__d">{pct < 50 ? 'amber bloom' : 'cyan bloom'}</span>
        </div>
        <div className="gs-stat">
          <span className="gs-stat__k">Print contrast</span>
          <span className="gs-stat__v">{contrast}<small>: 1</small></span>
          <span className="gs-stat__d">{pct < 50 ? 'gentle toe, warm roll-off' : 'deep toe, cool roll-off'}</span>
        </div>
      </div>
    </div>
  );
}
