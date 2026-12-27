'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useAudio } from './AudioProvider.jsx';

/* --------------------------------------------------------------------------
   Policy Lab — three closed-form teaching benches on one canvas:
     1. Tax incidence (linear supply & demand, per-unit tax)
     2. Carbon tax (linear marginal abatement cost curve, revenue recycling)
     3. Gini & transfers (Lorenz curve, proportional levy to bottom 40%)
   Four lighting presets restyle both the panel and the canvas palette.
   -------------------------------------------------------------------------- */

const DEFAULTS = {
  incidence: { ed: 1.2, es: 0.8, tax: 12 },
  carbon: { price: 1500, resp: 2.0, recycle: 60 },
  gini: { top: 34, transfer: 1.2 },
};

const LIGHTS = [
  { id: 'slate', label: 'Slate studio' },
  { id: 'daylight', label: 'Daylight' },
  { id: 'desk', label: 'Desk lamp' },
  { id: 'board', label: 'Blackboard' },
];

const PALETTES = {
  slate: {
    bg: '#0c1626', bg2: '#0a1220', dot: 'rgba(241,245,249,.08)', grid: 'rgba(241,245,249,.13)',
    axis: 'rgba(241,245,249,.4)', text: 'rgba(241,245,249,.9)', dim: 'rgba(241,245,249,.55)',
    demand: '#F1F5F9', supply: '#10B981', tax: '#F59E0B', tax2: '#FBBF24', fillA: 'rgba(245,158,11,.26)',
    fillB: 'rgba(16,185,129,.26)', fillC: 'rgba(16,185,129,.16)', dwl: 'rgba(245,158,11,.45)', accent: '#6EE7B7',
  },
  daylight: {
    bg: '#eef3f8', bg2: '#e2eaf2', dot: 'rgba(11,19,32,.08)', grid: 'rgba(11,19,32,.12)',
    axis: 'rgba(11,19,32,.45)', text: '#0B1320', dim: 'rgba(11,19,32,.62)',
    demand: '#0B1320', supply: '#047857', tax: '#B45309', tax2: '#D97706', fillA: 'rgba(217,119,6,.26)',
    fillB: 'rgba(5,150,105,.26)', fillC: 'rgba(5,150,105,.15)', dwl: 'rgba(180,83,9,.42)', accent: '#065F46',
  },
  desk: {
    bg: '#1a1409', bg2: '#120e06', dot: 'rgba(251,191,36,.09)', grid: 'rgba(253,230,138,.13)',
    axis: 'rgba(254,243,199,.42)', text: '#FEF3C7', dim: 'rgba(254,243,199,.6)',
    demand: '#FDE68A', supply: '#34D399', tax: '#FB923C', tax2: '#FDBA74', fillA: 'rgba(251,146,60,.28)',
    fillB: 'rgba(52,211,153,.24)', fillC: 'rgba(52,211,153,.15)', dwl: 'rgba(251,146,60,.46)', accent: '#6EE7B7',
  },
  board: {
    bg: '#07130f', bg2: '#05100c', dot: 'rgba(167,243,208,.09)', grid: 'rgba(167,243,208,.12)',
    axis: 'rgba(209,250,229,.4)', text: '#ECFDF5', dim: 'rgba(209,250,229,.56)',
    demand: '#E7FFF5', supply: '#34D399', tax: '#FCD34D', tax2: '#FDE047', fillA: 'rgba(252,211,77,.26)',
    fillB: 'rgba(52,211,153,.24)', fillC: 'rgba(52,211,153,.14)', dwl: 'rgba(252,211,77,.44)', accent: '#A7F3D0',
  },
};

const fmt = (n, d = 1) => Number(n).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });

function giniFrom(lorenz, steps = 800) {
  /* G = 1 − 2 ∫ L(p) dp, midpoint rule */
  let area = 0;
  for (let i = 0; i < steps; i += 1) area += lorenz((i + 0.5) / steps);
  area /= steps;
  return Math.max(0, Math.min(1, 1 - 2 * area));
}

export default function PolicyLab() {
  const [mode, setMode] = useState('incidence');
  const [light, setLight] = useState('slate');
  const [ed, setEd] = useState(DEFAULTS.incidence.ed);
  const [es, setEs] = useState(DEFAULTS.incidence.es);
  const [tax, setTax] = useState(DEFAULTS.incidence.tax);
  const [price, setPrice] = useState(DEFAULTS.carbon.price);
  const [resp, setResp] = useState(DEFAULTS.carbon.resp);
  const [recycle, setRecycle] = useState(DEFAULTS.carbon.recycle);
  const [top, setTop] = useState(DEFAULTS.gini.top);
  const [transfer, setTransfer] = useState(DEFAULTS.gini.transfer);

  const { play } = useAudio();
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const stateRef = useRef({});
  stateRef.current = { mode, light, ed, es, tax, price, resp, recycle, top, transfer };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const wrap = wrapRef.current;
    const r = wrap ? wrap.getBoundingClientRect() : canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(280, Math.round(r.width));
    const h = Math.max(260, Math.round(r.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const s = stateRef.current;
    const P = PALETTES[s.light] || PALETTES.slate;
    const narrow = w < 540;
    const font = (size, weight = 500) => `${weight} ${narrow ? size - 1.5 : size}px "JetBrains Mono", "JetBrains Mono INR", monospace`;

    ctx.clearRect(0, 0, w, h);
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, P.bg);
    bg.addColorStop(1, P.bg2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = P.dot;
    for (let x = 18; x < w; x += 26) for (let y = 16; y < h; y += 26) ctx.fillRect(x, y, 1.2, 1.2);

    const M = narrow ? { l: 44, r: 12, t: 30, b: 36 } : { l: 62, r: 22, t: 34, b: 46 };
    const pw = w - M.l - M.r;
    const ph = h - M.t - M.b;

    /* ============================== 1. TAX INCIDENCE ============================== */
    if (s.mode === 'incidence') {
      const b = 0.45 * s.ed;
      const d = 0.45 * s.es;
      const dPc = (s.tax * d) / (b + d);
      const dPp = (s.tax * b) / (b + d);
      const Pc = 100 + dPc;
      const Pp = Pc - s.tax;
      const Q1 = 100 - b * dPc;

      const x0 = 55; const x1 = 130; const y0 = 70; const y1 = 130;
      const X = (Q) => M.l + ((Q - x0) / (x1 - x0)) * pw;
      const Y = (Pp2) => M.t + ((y1 - Pp2) / (y1 - y0)) * ph;

      /* grid + axes */
      ctx.lineWidth = 1;
      ctx.strokeStyle = P.grid;
      ctx.beginPath();
      [80, 90, 100, 110, 120].forEach((p) => {
        const y = Math.round(Y(p)) + 0.5;
        ctx.moveTo(M.l, y); ctx.lineTo(M.l + pw, y);
      });
      [60, 80, 100, 120].forEach((q) => {
        const x = Math.round(X(q)) + 0.5;
        ctx.moveTo(x, M.t); ctx.lineTo(x, M.t + ph);
      });
      ctx.stroke();
      ctx.strokeStyle = P.axis;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(M.l, M.t); ctx.lineTo(M.l, M.t + ph + 6);
      ctx.moveTo(M.l, M.t + ph); ctx.lineTo(M.l + pw + 6, M.t + ph);
      ctx.stroke();
      ctx.fillStyle = P.dim;
      ctx.font = font(10);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [80, 90, 100, 110, 120].forEach((p) => ctx.fillText(String(p), M.l - 8, Y(p)));
      ctx.fillStyle = P.dim;
      ctx.font = font(10);
      ctx.fillText('P ₹', M.l - 8, M.t + 4);
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [60, 80, 100, 120].forEach((q) => ctx.fillText(String(q), X(q), M.t + ph + 8));
      ctx.fillText('Q', M.l + pw / 2, M.t + ph + (narrow ? 22 : 24));

      /* plot area clip */
      ctx.save();
      ctx.beginPath();
      ctx.rect(M.l, M.t - 2, pw, ph + 4);
      ctx.clip();

      /* consumer & producer burden rectangles */
      ctx.fillStyle = P.fillA;
      ctx.fillRect(X(x0), Y(Pc), X(Q1) - X(x0), Y(100) - Y(Pc));
      ctx.fillStyle = P.fillB;
      ctx.fillRect(X(x0), Y(100), X(Q1) - X(x0), Y(Pp) - Y(100));

      /* deadweight loss triangle */
      ctx.beginPath();
      ctx.moveTo(X(Q1), Y(Pc));
      ctx.lineTo(X(Q1), Y(Pp));
      ctx.lineTo(X(100), Y(100));
      ctx.closePath();
      ctx.fillStyle = P.dwl;
      ctx.fill();

      /* demand */
      ctx.beginPath();
      ctx.moveTo(X(x0), Y(100 - (x0 - 100) / b));
      ctx.lineTo(X(x1), Y(100 - (x1 - 100) / b));
      ctx.strokeStyle = P.demand;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      /* supply */
      ctx.beginPath();
      ctx.moveTo(X(x0), Y(100 + (x0 - 100) / d));
      ctx.lineTo(X(x1), Y(100 + (x1 - 100) / d));
      ctx.strokeStyle = P.supply;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      /* supply + tax (dashed) */
      ctx.beginPath();
      ctx.moveTo(X(x0), Y(100 + s.tax + (x0 - 100) / d));
      ctx.lineTo(X(x1), Y(100 + s.tax + (x1 - 100) / d));
      ctx.strokeStyle = P.tax;
      ctx.lineWidth = 1.7;
      ctx.setLineDash([6, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      /* guides at post-tax equilibrium */
      ctx.strokeStyle = P.tax2;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(X(Q1), Y(Pc)); ctx.lineTo(X(Q1), Y(0));
      ctx.moveTo(X(Q1), Y(Pc)); ctx.lineTo(X(x0), Y(Pc));
      ctx.moveTo(X(Q1), Y(Pp)); ctx.lineTo(X(x0), Y(Pp));
      ctx.stroke();
      ctx.setLineDash([]);

      /* pre-tax equilibrium ring */
      ctx.strokeStyle = P.dim;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(X(100), Y(100), 5, 0, Math.PI * 2); ctx.stroke();

      /* post-tax point */
      ctx.fillStyle = P.tax2;
      ctx.beginPath(); ctx.arc(X(Q1), Y(Pc), 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = P.tax2;
      ctx.beginPath(); ctx.arc(X(Q1), Y(Pp), 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      /* labels */
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = P.demand; ctx.font = font(11, 700);
      ctx.fillText('D', Math.min(w - 26, X(x1) - 16), Math.max(M.t + 10, Math.min(M.t + ph - 10, Y(100 - (x1 - 100) / b) - 10)));
      ctx.fillStyle = P.supply;
      ctx.fillText('S', Math.min(w - 26, X(x1) - 16), Math.min(M.t + ph - 12, Math.max(M.t + 12, Y(100 + (x1 - 100) / d) - 10)));
      ctx.fillStyle = P.tax; ctx.font = font(10, 600);
      ctx.fillText('S + tax', Math.min(w - 76, X(x1) - 62), Math.max(M.t + 24, Y(100 + s.tax + (x1 - 100) / d) - 22));

      ctx.font = font(10, 600);
      if (narrow) {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillStyle = P.tax2;
        ctx.fillText(`Pc ${fmt(Pc)}`, M.l + 6, Y(Pc) - 3);
        ctx.textBaseline = 'top';
        ctx.fillStyle = P.accent;
        ctx.fillText(`Pp ${fmt(Pp)}`, M.l + 6, Y(Pp) + 3);
      } else {
        ctx.textAlign = 'right';
        ctx.fillStyle = P.tax2;
        ctx.fillText(`Pc ${fmt(Pc)}`, M.l - 6, Y(Pc));
        ctx.fillStyle = P.accent;
        ctx.fillText(`Pp ${fmt(Pp)}`, M.l - 6, Y(Pp));
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillStyle = P.text;
      ctx.fillText(`Q* ${fmt(Q1)}`, X(Q1), M.t + ph - 4);

      /* burden labels */
      if (narrow) {
        ctx.save();
        ctx.beginPath(); ctx.rect(M.l, M.t, pw, ph); ctx.clip();
        ctx.font = font(9, 700); ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
        const lxMid = (X(x0) + X(Q1)) / 2;
        ctx.fillStyle = P.tax2; ctx.fillText('shopper', lxMid, (Y(Pc) + Y(100)) / 2);
        ctx.fillStyle = P.accent; ctx.fillText('seller', lxMid, (Y(Pp) + Y(100)) / 2);
        ctx.restore();
      }

      /* title inside top band (+ legend on wide canvases only) */
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = P.text; ctx.font = font(10, 700);
      ctx.fillText(`TAX INCIDENCE · ₹${fmt(s.tax, 0)} per unit`, M.l, 10);
      if (!narrow) {
        ctx.fillStyle = P.tax; ctx.fillRect(w - 190, 12, 10, 8);
        ctx.fillStyle = P.dim; ctx.font = font(9.5, 500);
        ctx.fillText('shopper', w - 176, 11);
        ctx.fillStyle = P.supply; ctx.fillRect(w - 110, 12, 10, 8);
        ctx.fillStyle = P.dim;
        ctx.fillText('seller', w - 96, 11);
      }
      return;
    }

    /* ============================== 2. CARBON TAX ============================== */
    if (s.mode === 'carbon') {
      const E0 = 240;
      const A = Math.max(0, Math.min(232, (s.resp * s.price) / 25));
      const E1 = E0 - A;
      const x0 = 0; const x1 = 250; const y0 = 0; const y1 = 3200;
      const X = (a) => M.l + ((a - x0) / (x1 - x0)) * pw;
      const Y = (p) => M.t + ((y1 - p) / (y1 - y0)) * ph;

      ctx.strokeStyle = P.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      [800, 1600, 2400].forEach((p) => {
        const y = Math.round(Y(p)) + 0.5;
        ctx.moveTo(M.l, y); ctx.lineTo(M.l + pw, y);
      });
      [50, 100, 150, 200].forEach((a) => {
        const x = Math.round(X(a)) + 0.5;
        ctx.moveTo(x, M.t); ctx.lineTo(x, M.t + ph);
      });
      ctx.stroke();
      ctx.strokeStyle = P.axis;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(M.l, M.t); ctx.lineTo(M.l, M.t + ph + 6);
      ctx.moveTo(M.l, M.t + ph); ctx.lineTo(M.l + pw + 6, M.t + ph);
      ctx.stroke();
      ctx.fillStyle = P.dim;
      ctx.font = font(10);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [800, 1600, 2400].forEach((p) => ctx.fillText(p.toLocaleString('en-IN'), M.l - 8, Y(p)));
      ctx.fillText('₹/t', M.l - 8, M.t + 2);
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [50, 100, 150, 200].forEach((a) => ctx.fillText(String(a), X(a), M.t + ph + 8));
      ctx.fillText('abated Mt CO₂', M.l + pw / 2, M.t + ph + (narrow ? 22 : 24));

      ctx.save();
      ctx.beginPath();
      ctx.rect(M.l, M.t - 2, pw, ph + 4);
      ctx.clip();

      const slope = 25 / s.resp;

      /* abatement cost area under MAC to A* */
      ctx.beginPath();
      ctx.moveTo(X(0), Y(0));
      ctx.lineTo(X(A), Y(slope * A));
      ctx.lineTo(X(A), Y(0));
      ctx.closePath();
      ctx.fillStyle = P.fillC;
      ctx.fill();

      /* MAC curve */
      ctx.beginPath();
      ctx.moveTo(X(0), Y(0));
      ctx.lineTo(X(x1), Y(slope * x1));
      ctx.strokeStyle = P.supply;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      /* tax line */
      ctx.beginPath();
      ctx.moveTo(X(0), Y(s.price));
      ctx.lineTo(X(x1), Y(s.price));
      ctx.strokeStyle = P.tax;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([7, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      /* revenue base band from A* to E0 */
      ctx.fillStyle = P.fillA;
      ctx.fillRect(X(A), Y(0) - (narrow ? 9 : 12), X(E0) - X(A), narrow ? 9 : 12);

      /* verticals */
      ctx.strokeStyle = P.tax2;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(X(A), Y(0)); ctx.lineTo(X(A), Y(s.price));
      ctx.moveTo(X(E0), Y(0)); ctx.lineTo(X(E0), Y(Math.min(y1, s.price)));
      ctx.stroke();
      ctx.setLineDash([]);

      /* A* point */
      ctx.fillStyle = P.tax2;
      ctx.beginPath(); ctx.arc(X(A), Y(s.price), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      /* labels */
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = P.supply; ctx.font = font(11, 700);
      const ly = Math.max(M.t + 14, Math.min(M.t + ph - 12, Y(slope * Math.min(x1, y1 / slope)) - 10));
      ctx.fillText('MAC', Math.min(w - 50, X(Math.min(x1, y1 / slope)) - 34), ly);
      ctx.fillStyle = P.tax;
      ctx.fillText(`carbon price ₹${s.price.toLocaleString('en-IN')}/t`, M.l + 8, Math.max(M.t + 10, Y(s.price) - 10));
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = P.tax2;
      ctx.fillText(`A* ${fmt(A)} Mt`, Math.min(w - 8, X(A) - 6), Math.min(M.t + ph - 14, Y(s.price) + 14));
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = P.text; ctx.font = font(10, 700);
      ctx.fillText(`CARBON TAX · E₀ ${E0} Mt`, M.l, 10);
      ctx.fillStyle = P.tax2; ctx.font = font(9.5, 600);
      ctx.fillText(`E₁ ${fmt(E1, 0)} Mt`, Math.min(w - 96, X(E0) - 28), M.t + ph - (narrow ? 32 : 38));
      return;
    }

    /* ============================== 3. GINI & TRANSFERS ============================== */
    const t10 = s.top / 100;
    const alpha = Math.log(1 - t10) / Math.log(0.9);
    const tau = s.transfer / 100;
    const L0 = (p) => Math.pow(p, alpha);
    const L1 = (p) => (1 - tau) * L0(p) + tau * Math.min(p / 0.4, 1);
    const g0 = giniFrom(L0);
    const g1 = giniFrom(L1);

    const X = (p) => M.l + p * pw;
    const Y = (l) => M.t + (1 - l) * ph;

    ctx.strokeStyle = P.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    [0.25, 0.5, 0.75].forEach((v) => {
      ctx.moveTo(M.l, Math.round(Y(v)) + 0.5); ctx.lineTo(M.l + pw, Math.round(Y(v)) + 0.5);
      ctx.moveTo(Math.round(X(v)) + 0.5, M.t); ctx.lineTo(Math.round(X(v)) + 0.5, M.t + ph);
    });
    ctx.stroke();
    ctx.strokeStyle = P.axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(M.l, M.t); ctx.lineTo(M.l, M.t + ph + 6);
    ctx.moveTo(M.l, M.t + ph); ctx.lineTo(M.l + pw + 6, M.t + ph);
    ctx.stroke();
    ctx.fillStyle = P.dim;
    ctx.font = font(10);
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ['25%', '50%', '75%', '100%'].forEach((lb, i) => ctx.fillText(lb, M.l - 8, Y((i + 1) * 0.25)));
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ['25%', '50%', '75%', '100%'].forEach((lb, i) => ctx.fillText(lb, X((i + 1) * 0.25), M.t + ph + 8));
    ctx.fillText('cumulative households →', M.l + pw / 2, M.t + ph + (narrow ? 22 : 24));

    ctx.save();
    ctx.beginPath();
    ctx.rect(M.l, M.t - 2, pw + 2, ph + 4);
    ctx.clip();

    /* area between diagonal and L1 (remaining Gini) */
    ctx.beginPath();
    ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(1), Y(1));
    for (let i = 100; i >= 0; i -= 1) ctx.lineTo(X(i / 100), Y(L1(i / 100)));
    ctx.closePath();
    ctx.fillStyle = P.fillC;
    ctx.fill();

    /* transfer gain: between L0 and L1 */
    ctx.beginPath();
    for (let i = 0; i <= 100; i += 1) {
      const p = i / 100;
      if (i === 0) ctx.moveTo(X(p), Y(L0(p))); else ctx.lineTo(X(p), Y(L0(p)));
    }
    for (let i = 100; i >= 0; i -= 1) ctx.lineTo(X(i / 100), Y(L1(i / 100)));
    ctx.closePath();
    ctx.fillStyle = P.fillA;
    ctx.fill();

    /* diagonal */
    ctx.beginPath();
    ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(1), Y(1));
    ctx.strokeStyle = P.dim;
    ctx.lineWidth = 1.3;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    /* L0 before (dashed) */
    ctx.beginPath();
    for (let i = 0; i <= 100; i += 1) {
      const p = i / 100;
      if (i === 0) ctx.moveTo(X(p), Y(L0(p))); else ctx.lineTo(X(p), Y(L0(p)));
    }
    ctx.strokeStyle = P.demand;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    /* L1 after */
    ctx.beginPath();
    for (let i = 0; i <= 100; i += 1) {
      const p = i / 100;
      if (i === 0) ctx.moveTo(X(p), Y(L1(p))); else ctx.lineTo(X(p), Y(L1(p)));
    }
    ctx.strokeStyle = P.supply;
    ctx.lineWidth = 2.6;
    ctx.shadowColor = 'rgba(16,185,129,.55)';
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;

    /* vertical at bottom 40% */
    ctx.beginPath();
    ctx.moveTo(X(0.4), Y(0)); ctx.lineTo(X(0.4), Y(1));
    ctx.strokeStyle = P.tax;
    ctx.lineWidth = 1.1;
    ctx.setLineDash([3, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    /* labels */
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = P.tax; ctx.font = font(9.5, 600);
    ctx.fillText('bottom 40%', X(0.4) + 5, Y(1) + 12);
    ctx.fillStyle = P.text; ctx.font = font(10, 700);
    ctx.textBaseline = 'top';
    ctx.fillText('GINI & TRANSFERS · Lorenz', M.l, 10);
    ctx.fillStyle = P.supply; ctx.font = font(9.5, 600);
    ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    ctx.fillText(`after · G ${fmt(g1, 3)}`, w - 8, 10);
    ctx.fillStyle = P.dim;
    ctx.fillText(`before · G ${fmt(g0, 3)}`, w - 8, 10 + (narrow ? 13 : 15));
  }, []);

  useEffect(() => { draw(); }, [draw, mode, light, ed, es, tax, price, resp, recycle, top, transfer]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    let ro = null;
    const onResize = () => draw();
    if (window.ResizeObserver) {
      ro = new ResizeObserver(onResize);
      ro.observe(wrap);
    } else {
      window.addEventListener('resize', onResize);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize).catch(() => {});
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', onResize);
    };
  }, [draw]);

  /* --------------------------- derived readouts --------------------------- */
  const b = 0.45 * ed;
  const d = 0.45 * es;
  const dPc = (tax * d) / (b + d);
  const dPp = (tax * b) / (b + d);
  const Pc = 100 + dPc;
  const Pp = Pc - tax;
  const Q1 = 100 - b * dPc;
  const revenue = (tax * Q1) / 10; // ₹ crore, index unit = 10 mn
  const dwl = (0.5 * tax * (100 - Q1)) / 10;
  const consumerShare = Math.round((es / (ed + es)) * 100);
  const producerShare = 100 - consumerShare;
  const sideLabel = consumerShare > 56 ? 'Shoppers carry it' : producerShare > 56 ? 'Sellers carry it' : 'Split down the middle';

  const E0 = 240;
  const A = Math.max(0, Math.min(232, (resp * price) / 25));
  const E1 = E0 - A;
  const carbonRev = (price * E1) / 10; // ₹ crore
  const abateCost = (0.5 * price * A) / 10;
  const recycled = (carbonRev * recycle) / 100;

  const t10 = top / 100;
  const alpha = Math.log(1 - t10) / Math.log(0.9);
  const tau = transfer / 100;
  const L0 = (p) => Math.pow(p, alpha);
  const L1 = (p) => (1 - tau) * L0(p) + tau * Math.min(p / 0.4, 1);
  const g0 = giniFrom(L0);
  const g1 = giniFrom(L1);
  const bottom40 = L1(0.4);
  const topAfter = 1 - L1(0.9);
  const transferCr = Math.round(420000 * tau);

  const reset = () => {
    if (mode === 'incidence') { setEd(DEFAULTS.incidence.ed); setEs(DEFAULTS.incidence.es); setTax(DEFAULTS.incidence.tax); }
    if (mode === 'carbon') { setPrice(DEFAULTS.carbon.price); setResp(DEFAULTS.carbon.resp); setRecycle(DEFAULTS.carbon.recycle); }
    if (mode === 'gini') { setTop(DEFAULTS.gini.top); setTransfer(DEFAULTS.gini.transfer); }
    play('register');
  };

  return (
    <div className="lab" data-light={light} data-mode={mode}>
      <div className="lab__head">
        <div className="lab-tabs" role="group" aria-label="Simulator bench">
          <button type="button" className={`lab-tab${mode === 'incidence' ? ' is-on' : ''}`} aria-pressed={mode === 'incidence'} onClick={() => { setMode('incidence'); play('click'); }}>
            <span>01</span> Tax incidence
          </button>
          <button type="button" className={`lab-tab${mode === 'carbon' ? ' is-on' : ''}`} aria-pressed={mode === 'carbon'} onClick={() => { setMode('carbon'); play('click'); }}>
            <span>02</span> Carbon tax
          </button>
          <button type="button" className={`lab-tab${mode === 'gini' ? ' is-on' : ''}`} aria-pressed={mode === 'gini'} onClick={() => { setMode('gini'); play('click'); }}>
            <span>03</span> Gini &amp; transfers
          </button>
        </div>

        <div className="lab-lights" role="group" aria-label="Lighting preset">
          <span className="lab-lights__label">Light</span>
          {LIGHTS.map((l) => (
            <button
              key={l.id}
              type="button"
              className={`light-btn light-btn--${l.id}${light === l.id ? ' is-on' : ''}`}
              aria-pressed={light === l.id}
              onClick={() => { setLight(l.id); play('click'); }}
              title={l.label}
            >
              <i aria-hidden="true" />{l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lab__grid">
        <div className="lab__canvas-col">
          <div className="lab-canvas-wrap" ref={wrapRef}>
            <canvas
              ref={canvasRef}
              className="lab-canvas"
              role="img"
              aria-label={
                mode === 'incidence'
                  ? `Supply and demand chart with a per-unit tax of ₹${tax}. Consumers pay ₹${fmt(Pc)} and producers receive ₹${fmt(Pp)}; quantity falls to ${fmt(Q1)}.`
                  : mode === 'carbon'
                    ? `Marginal abatement cost chart with a carbon price of ₹${price} per tonne. Abatement is ${fmt(A)} megatonnes and revenue is ₹${fmt(carbonRev, 0)} crore.`
                    : `Lorenz curve chart. Gini before transfer ${fmt(g0, 3)}, after ${fmt(g1, 3)}.`
              }
            />
          </div>
          <p className="lab__formula mono">
            {mode === 'incidence' && 'Consumer share = εs / (εd + εs) · Quantity drop = t · εd·εs / (εd + εs) · DWL = ½ · t · ΔQ'}
            {mode === 'carbon' && 'Abatement A* = response × price / 25 · Abatement cost = ½ · price · A* · Revenue = price × (E₀ − A*)'}
            {mode === 'gini' && 'L₀(p) = p^α with α = ln(1 − top10%) / ln 0.9 · L₁(p) = (1 − τ)·L₀(p) + τ·min(p / 0.4, 1) · Gini = 1 − 2∫L'}
          </p>
        </div>

        <div className="lab__panel">
          {mode === 'incidence' && (
            <>
              <div className="sliders">
                <label className="slider" htmlFor="sl-ed">
                  <span className="slider__top"><span>Demand elasticity · |εd|</span><output htmlFor="sl-ed" className="slider__val">{fmt(ed, 2)}</output></span>
                  <input id="sl-ed" type="range" min="0.2" max="3" step="0.05" value={ed} onChange={(e) => setEd(Number(e.target.value))} />
                  <span className="slider__ends"><span>inelastic</span><span>elastic</span></span>
                </label>
                <label className="slider" htmlFor="sl-es">
                  <span className="slider__top"><span>Supply elasticity · εs</span><output htmlFor="sl-es" className="slider__val">{fmt(es, 2)}</output></span>
                  <input id="sl-es" type="range" min="0.2" max="3" step="0.05" value={es} onChange={(e) => setEs(Number(e.target.value))} />
                  <span className="slider__ends"><span>rigid supply</span><span>flexible supply</span></span>
                </label>
                <label className="slider" htmlFor="sl-tax">
                  <span className="slider__top"><span>Per-unit tax · ₹{fmt(tax, 0)}</span><output htmlFor="sl-tax" className="slider__val">₹{fmt(tax, 0)}</output></span>
                  <input id="sl-tax" type="range" min="0" max="40" step="0.5" value={tax} onChange={(e) => setTax(Number(e.target.value))} />
                  <span className="slider__ends"><span>₹0</span><span>₹40</span></span>
                </label>
              </div>

              <div className="lab-stats" aria-live="polite">
                <div className="lab-stat"><span>Consumer burden</span><b>{consumerShare}%</b><em>of the ₹{fmt(tax, 0)} tax · {sideLabel.toLowerCase()}</em></div>
                <div className="lab-stat"><span>Producer burden</span><b>{producerShare}%</b><em>absorbed in net price</em></div>
                <div className="lab-stat"><span>Price paid · Pc</span><b>₹{fmt(Pc, 1)}</b><em>from ₹100 before tax</em></div>
                <div className="lab-stat"><span>Price received · Pp</span><b>₹{fmt(Pp, 1)}</b><em>net of ₹{fmt(tax, 1)} per unit</em></div>
                <div className="lab-stat"><span>Quantity index</span><b>{fmt(Q1, 1)}</b><em>down from 100 · {(100 - Q1).toFixed(1)} pts</em></div>
                <div className="lab-stat"><span>Tax revenue</span><b>₹{fmt(revenue, 1)} cr</b><em>DWL ₹{fmt(dwl, 2)} cr</em></div>
              </div>
            </>
          )}

          {mode === 'carbon' && (
            <>
              <div className="sliders">
                <label className="slider" htmlFor="sl-price">
                  <span className="slider__top"><span>Carbon price · ₹{price.toLocaleString('en-IN')}/tCO₂</span><output htmlFor="sl-price" className="slider__val">₹{price.toLocaleString('en-IN')}</output></span>
                  <input id="sl-price" type="range" min="0" max="3000" step="50" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
                  <span className="slider__ends"><span>₹0</span><span>₹3,000</span></span>
                </label>
                <label className="slider" htmlFor="sl-resp">
                  <span className="slider__top"><span>Abatement response · {fmt(resp, 1)} Mt per ₹1,000/t</span><output htmlFor="sl-resp" className="slider__val">{fmt(resp, 1)}</output></span>
                  <input id="sl-resp" type="range" min="0.5" max="4.5" step="0.1" value={resp} onChange={(e) => setResp(Number(e.target.value))} />
                  <span className="slider__ends"><span>slow tech</span><span>fast tech</span></span>
                </label>
                <label className="slider" htmlFor="sl-recycle">
                  <span className="slider__top"><span>Revenue recycled to households · {recycle}%</span><output htmlFor="sl-recycle" className="slider__val">{recycle}%</output></span>
                  <input id="sl-recycle" type="range" min="0" max="100" step="5" value={recycle} onChange={(e) => setRecycle(Number(e.target.value))} />
                  <span className="slider__ends"><span>general fund</span><span>lump-sum dividend</span></span>
                </label>
              </div>

              <div className="lab-stats" aria-live="polite">
                <div className="lab-stat"><span>Emissions abated</span><b>{fmt(A, 1)} Mt</b><em>{fmt((A / E0) * 100, 1)}% of the 240 Mt baseline</em></div>
                <div className="lab-stat"><span>Remaining emissions</span><b>{fmt(E1, 1)} Mt</b><em>E₀ 240 Mt → E₁</em></div>
                <div className="lab-stat"><span>Carbon revenue</span><b>₹{Math.round(carbonRev).toLocaleString('en-IN')} cr</b><em>price × remaining emissions</em></div>
                <div className="lab-stat"><span>Abatement cost</span><b>₹{Math.round(abateCost).toLocaleString('en-IN')} cr</b><em>area under the MAC curve</em></div>
                <div className="lab-stat"><span>Recycled to households</span><b>₹{Math.round(recycled).toLocaleString('en-IN')} cr</b><em>{recycle}% dividend · rest to general fund</em></div>
                <div className="lab-stat"><span>Marginal cost at A*</span><b>₹{price.toLocaleString('en-IN')}/t</b><em>each extra tonne costs the carbon price</em></div>
              </div>
            </>
          )}

          {mode === 'gini' && (
            <>
              <div className="sliders">
                <label className="slider" htmlFor="sl-top">
                  <span className="slider__top"><span>Top 10% income share · {top}%</span><output htmlFor="sl-top" className="slider__val">{top}%</output></span>
                  <input id="sl-top" type="range" min="15" max="45" step="1" value={top} onChange={(e) => setTop(Number(e.target.value))} />
                  <span className="slider__ends"><span>15%</span><span>45%</span></span>
                </label>
                <label className="slider" htmlFor="sl-transfer">
                  <span className="slider__top"><span>Transfer to bottom 40% · {fmt(transfer, 1)}% of GDP</span><output htmlFor="sl-transfer" className="slider__val">{fmt(transfer, 1)}%</output></span>
                  <input id="sl-transfer" type="range" min="0" max="3" step="0.1" value={transfer} onChange={(e) => setTransfer(Number(e.target.value))} />
                  <span className="slider__ends"><span>no transfer</span><span>3% of GDP</span></span>
                </label>
              </div>

              <div className="lab-stats" aria-live="polite">
                <div className="lab-stat"><span>Gini · before transfer</span><b>{fmt(g0, 3)}</b><em>α = {fmt(alpha, 2)} · p^α Lorenz curve</em></div>
                <div className="lab-stat"><span>Gini · after transfer</span><b>{fmt(g1, 3)}</b><em>{(g1 - g0 <= 0 ? '−' : '+') + fmt(Math.abs(g1 - g0), 3)} points</em></div>
                <div className="lab-stat"><span>Bottom 40% share</span><b>{fmt(bottom40 * 100, 1)}%</b><em>was {fmt(L0(0.4) * 100, 1)}% before transfer</em></div>
                <div className="lab-stat"><span>Top 10% share · after</span><b>{fmt(topAfter * 100, 1)}%</b><em>was {top}% before transfer</em></div>
                <div className="lab-stat"><span>Transfer size</span><b>₹{Math.round(transferCr).toLocaleString('en-IN')} cr</b><em>{fmt(transfer, 1)}% of a ₹4.2 lakh cr metro GDP</em></div>
                <div className="lab-stat"><span>Levy uplift</span><b>{fmt(tau * 100, 1)}%</b><em>proportional levy funding the transfer</em></div>
              </div>
            </>
          )}

          <div className="lab__actions">
            <button type="button" className="btn btn--ghost btn--sm reset-btn" onClick={reset}>Reset bench</button>
            <p className="lab__note">
              Closed-form teaching models, not forecasts. {light === 'daylight' ? 'Daylight preset — printed-paper contrast.' : light === 'desk' ? 'Desk-lamp preset — warm amber on slate.' : light === 'board' ? 'Blackboard preset — chalk emerald on deep green.' : 'Slate studio preset — the house palette.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
