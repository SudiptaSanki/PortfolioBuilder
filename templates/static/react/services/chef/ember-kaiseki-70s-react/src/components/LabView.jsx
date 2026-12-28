import { useEffect, useMemo, useRef, useState } from 'react';
import { LAB_DEFAULTS, LIGHTING_PRESETS, PHOTOS, photo } from '../data/content.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import {
  BowlIcon,
  LeafIcon,
  FlameIcon,
  ContrastIcon,
  RimIcon,
  WindowIcon,
  ResetIcon,
  ArrowRight
} from './Icons.jsx';

/* --------------------------------------------------------------------------
   Three real mathematical models from the counter:
     01  Kombu dashi extraction — first-order kinetics + Arrhenius k(T),
         Ea 68 kJ/mol; bitterness penalty above 75°C.
     02  Rice koji bloom — Gaussian temperature response (opt. 34°C) and
         humidity factor; bloom = 1 − e^(−0.62·g·days).
     03  Maillard crust — Arrhenius-style rate e^((T−150)/34) (Q10 ≈ 2.1),
         moisture penalty and char band above 86% browning.
   Four 1970s studio lighting presets (Firelight, Chiaroscuro, Celadon Rim,
   North Window) regrade the canvas and the stage.
   -------------------------------------------------------------------------- */

const TABS = [
  { id: 'broth', label: 'Broth', sub: 'Kombu dashi', Icon: BowlIcon },
  { id: 'koji', label: 'Koji', sub: 'Rice koji bloom', Icon: LeafIcon },
  { id: 'sear', label: 'Sear', sub: 'Maillard crust', Icon: FlameIcon }
];

const LIGHT_ICONS = {
  firelight: FlameIcon,
  chiaroscuro: ContrastIcon,
  rim: RimIcon,
  window: WindowIcon
};

const CONTROLS = {
  broth: [
    { key: 'temp', label: 'Water temperature', min: 50, max: 100, step: 1, unit: '°C', hint: 'Below 75°C keeps kombu sweet; above 90°C the broth turns bitter.' },
    { key: 'time', label: 'Infusion time', min: 15, max: 240, step: 5, unit: 'min', hint: 'Cold-steeped overnight, or held at temperature for two hours.' },
    { key: 'ratio', label: 'Kombu ratio', min: 5, max: 50, step: 1, unit: 'g/L', hint: 'House ratio: 20 g Rausu kombu per litre.' }
  ],
  koji: [
    { key: 'temp', label: 'Cedar room temperature', min: 20, max: 45, step: 1, unit: '°C', hint: 'Koji likes 32–35°C; above 40°C it turns ammonia-sour.' },
    { key: 'humidity', label: 'Chamber humidity', min: 50, max: 95, step: 1, unit: '%', hint: 'Damp air keeps the rice from drying while the bloom spreads.' },
    { key: 'days', label: 'Days in the chamber', min: 1, max: 14, step: 1, unit: 'days', hint: 'Two to four days for white koji; longer for enzyme-rich mature koji.' }
  ],
  sear: [
    { key: 'temp', label: 'Surface temperature', min: 120, max: 320, step: 5, unit: '°C', hint: 'Maillard browning roughly doubles every 34°C above 150°C.' },
    { key: 'time', label: 'Sear time', min: 30, max: 360, step: 10, unit: 's', hint: 'Per side, on the binchōtan grate or the steel plancha.' },
    { key: 'moisture', label: 'Surface moisture', min: 0, max: 40, step: 1, unit: '%', hint: 'Pat the meat dry — water spends heat on steam, not crust.' }
  ]
};

const METRICS = {
  broth: [
    { label: 'Umami index', key: 'umami', unit: '/100' },
    { label: 'Clarity', key: 'clarity', unit: '%' },
    { label: 'Bitterness', key: 'bitter', unit: '/100' }
  ],
  koji: [
    { label: 'Bloom coverage', key: 'bloomPct', unit: '%' },
    { label: 'α-amylase', key: 'enzyme', unit: 'U/g' },
    { label: 'Sweetness', key: 'sweet', unit: '/100' }
  ],
  sear: [
    { label: 'Crust', key: 'crust', unit: '%' },
    { label: 'Char', key: 'char', unit: '/100' },
    { label: 'Smoke', key: 'smoke', unit: '/100' }
  ]
};

const FORMULAS = {
  broth: 'E = 1 − e^(−k·t·r)   ·   k = k₆₅ · e^[−Eₐ/R (1/T − 1/338.15 K)]   ·   Eₐ = 68 kJ/mol',
  koji: 'B = 1 − e^(−0.62 · g · days)   ·   g = e^[−((T−34)/6.8)²] · (0.35 + 0.65 · humidity)',
  sear: 'M = 1 − e^(−0.0024 · e^((T−150)/34) · t · (1 − 0.7 · moisture))   ·   Q₁₀ ≈ 2.1'
};

const MODEL_TITLES = {
  broth: 'MODEL 01 — KOMBU DASHI EXTRACTION',
  koji: 'MODEL 02 — RICE KOJI BLOOM',
  sear: 'MODEL 03 — MAILLARD CRUST'
};

const HOUSE_NOTE = {
  broth: 'House standard — 65°C · 120 min · 20 g/L Rausu kombu. First pull is cold-steeped 48 hours before the hearth is lit.',
  koji: 'House standard — 32°C · 78% humidity · 3 days in cedar. White bloom should smell of chestnut, never ammonia.',
  sear: 'House standard — 220°C · 90 s · 8% surface moisture. Deep mahogany crust, no char, rested two minutes.'
};

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}
function mixColor(c1, c2, t) {
  const k = clamp(t, 0, 1);
  return `rgb(${Math.round(lerp(c1[0], c2[0], k))},${Math.round(lerp(c1[1], c2[1], k))},${Math.round(lerp(c1[2], c2[2], k))})`;
}

function brothModel({ temp, time, ratio }) {
  const R = 8.314;
  const Ea = 68000;
  const Tref = 338.15;
  const k65 = 0.018;
  const T = temp + 273.15;
  const k = k65 * Math.exp(-(Ea / R) * (1 / T - 1 / Tref));
  const ratioBoost = 0.62 + 0.38 * Math.min(1.6, ratio / 20);
  const extract = clamp(1 - Math.exp(-k * time * ratioBoost), 0, 1);
  const umami = Math.round(clamp(extract * 100 * (0.72 + 0.28 * Math.min(1.4, ratio / 20) / 1.4), 0, 100));
  const bitter = Math.round(clamp(((temp - 74) / 26) * (0.35 + 0.65 * Math.min(1, time / 180)) * 100, 0, 100));
  const clarity = Math.round(clamp(100 - bitter * 0.82 - (temp >= 92 ? 8 : 0) - Math.max(0, ((time - 200) / 40) * 6), 0, 100));
  const score = Math.round(umami * 0.56 + clarity * 0.44);
  let grade = score >= 82 ? 'House standard' : score >= 68 ? 'Counter-ready' : score >= 50 ? 'Serviceable' : 'Off the pass';
  if (bitter > 55) grade = 'Astringent — pull back';
  return { k, extract, umami, bitter, clarity, score, grade };
}

function kojiModel({ temp, humidity, days }) {
  const growth = Math.exp(-Math.pow((temp - 34) / 6.8, 2)) * (0.35 + 0.65 * (humidity / 100));
  const bloom = clamp(1 - Math.exp(-0.62 * growth * days), 0, 1);
  const enzyme = Math.round(bloom * 240 * Math.exp(-Math.pow((temp - 33) / 10, 2)));
  const sweet = Math.round(clamp(bloom * 100 * (0.68 + 0.32 * (humidity / 100)), 0, 100));
  const over = temp > 40 || days > 10 || (temp > 38 && days > 7);
  const aroma = over
    ? 'Ammonia note — over-fermented'
    : bloom > 0.78
      ? 'Sweet, chestnut, clean'
      : bloom > 0.45
        ? 'White bloom, floral'
        : 'Faint rice, not ready';
  let grade = over
    ? 'Over-fermented — turn the tray'
    : bloom >= 0.72
      ? 'House standard'
      : bloom >= 0.45
        ? 'Nearly there'
        : 'Too cold / too young';
  return { bloom, bloomPct: Math.round(bloom * 100), enzyme, sweet, over, aroma, grade };
}

function searModel({ temp, time, moisture }) {
  const rate = Math.exp((temp - 150) / 34);
  const browning = clamp(1 - Math.exp(-0.0024 * rate * time * (1 - 0.7 * moisture / 100)), 0, 1);
  const crust = Math.round(browning * 100);
  const char = Math.round(clamp(((browning - 0.86) / 0.14) * 100, 0, 100));
  const smoke = Math.round(clamp((Math.max(0, temp - 170) / 150) * 55 + moisture * 1.0 + browning * 14, 0, 100));
  const thickness = (browning * 3.2 * (0.65 + 0.35 * Math.min(1, temp / 300))).toFixed(1);
  let grade =
    char > 30
      ? 'Charted — acrid edge'
      : browning >= 0.74
        ? 'House standard'
        : browning >= 0.55
          ? 'Golden — needs heat'
          : browning >= 0.3
            ? 'Pale — keep going'
            : 'Raw centre risk';
  if (temp < 140 && time > 240) grade = 'Grey-band — boiled, not seared';
  return { rate, browning, crust, char, smoke, thickness, grade };
}

/* deterministic rnd for canvas textures */
function makeRnd(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function drawLightOverlay(ctx, W, H, light) {
  ctx.save();
  if (light === 'firelight') {
    const g = ctx.createRadialGradient(W / 2, H * 1.08, 10, W / 2, H * 1.08, Math.max(W, H) * 0.78);
    g.addColorStop(0, 'rgba(234,88,12,0.46)');
    g.addColorStop(0.42, 'rgba(234,88,12,0.12)');
    g.addColorStop(1, 'rgba(234,88,12,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.fillRect(0, 0, W, H * 0.28);
  } else if (light === 'chiaroscuro') {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, 'rgba(250,247,242,0.22)');
    g.addColorStop(0.16, 'rgba(250,247,242,0.13)');
    g.addColorStop(0.17, 'rgba(250,247,242,0.02)');
    g.addColorStop(0.5, 'rgba(0,0,0,0)');
    g.addColorStop(0.53, 'rgba(0,0,0,0.46)');
    g.addColorStop(1, 'rgba(0,0,0,0.62)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  } else if (light === 'rim') {
    const g = ctx.createRadialGradient(W * 0.9, H * 0.06, 10, W * 0.9, H * 0.06, Math.max(W, H) * 0.8);
    g.addColorStop(0, 'rgba(20,184,166,0.44)');
    g.addColorStop(0.38, 'rgba(20,184,166,0.12)');
    g.addColorStop(0.72, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.46)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  } else {
    const g = ctx.createLinearGradient(0, 0, W * 0.75, H);
    g.addColorStop(0, 'rgba(250,247,242,0.26)');
    g.addColorStop(0.34, 'rgba(250,247,242,0.08)');
    g.addColorStop(0.7, 'rgba(250,247,242,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  /* common vignette */
  const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.34, W / 2, H / 2, Math.max(W, H) * 0.74);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function drawBroth(ctx, W, H, m, params, light) {
  const cx = W / 2;
  const cy = H / 2 + 6;
  const R = Math.min(W, H) * 0.3;
  const rnd = makeRnd(65);

  /* dark cedar counter */
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#241811');
  bg.addColorStop(1, '#130E0B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(250,247,242,0.045)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 12; i += 1) {
    const y = (i / 12) * H + (rnd() - 0.5) * 8;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y + (rnd() - 0.5) * 14);
    ctx.stroke();
  }

  /* bowl shadow */
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.beginPath();
  ctx.ellipse(cx + 8, cy + 22, R * 1.42, R * 1.36, 0, 0, Math.PI * 2);
  ctx.fill();

  /* ceramic bowl */
  const bowl = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.5, R * 0.2, cx, cy, R * 1.42);
  bowl.addColorStop(0, '#3B2C23');
  bowl.addColorStop(0.55, '#241A14');
  bowl.addColorStop(1, '#100C0A');
  ctx.fillStyle = bowl;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(250,247,242,0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.31, 0, Math.PI * 2);
  ctx.stroke();
  /* celadon glaze ring */
  ctx.strokeStyle = 'rgba(20,184,166,0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
  ctx.stroke();

  /* dashi liquid */
  const pale = [232, 217, 170];
  const amber = [172, 104, 38];
  const muddy = [120, 102, 54];
  let col = mixColor(pale, amber, clamp(m.extract * 1.05, 0, 1));
  const liq = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.3, R * 0.1, cx, cy, R * 1.08);
  liq.addColorStop(0, mixColor([255, 248, 224], [214, 148, 70], m.extract));
  liq.addColorStop(0.68, col);
  liq.addColorStop(1, mixColor(amber, muddy, clamp(m.bitter / 100, 0, 1)));
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.06, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = liq;
  ctx.fillRect(cx - R * 1.1, cy - R * 1.1, R * 2.2, R * 2.2);

  /* konbu ribbon, fading as it gives up its essence */
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.42);
  ctx.globalAlpha = clamp(1 - m.extract * 0.72, 0.15, 1);
  const kb = ctx.createLinearGradient(-R, 0, R, 0);
  kb.addColorStop(0, '#1E3A2C');
  kb.addColorStop(0.5, '#2F5540');
  kb.addColorStop(1, '#182C21');
  ctx.fillStyle = kb;
  ctx.beginPath();
  ctx.roundRect(-R * 0.92, -R * 0.17, R * 1.84, R * 0.34, R * 0.12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(250,247,242,0.12)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  /* shimmer + bubbles */
  ctx.strokeStyle = 'rgba(255,255,255,0.26)';
  ctx.lineWidth = R * 0.045;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.84, -2.5, -1.7);
  ctx.stroke();
  const bubbles = Math.round(7 + (params.temp / 100) * 26);
  for (let i = 0; i < bubbles; i += 1) {
    const a = rnd() * Math.PI * 2;
    const rr = rnd() * R * 0.94;
    ctx.fillStyle = `rgba(255,248,228,${0.1 + rnd() * 0.28})`;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 1.2 + rnd() * 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  /* steam */
  if (params.temp >= 70) {
    ctx.save();
    ctx.strokeStyle = `rgba(250,247,242,${0.06 + (params.temp - 70) / 300})`;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i += 1) {
      const x0 = cx - R * 0.5 + i * R * 0.5;
      ctx.beginPath();
      ctx.moveTo(x0, cy - R * 1.08);
      ctx.bezierCurveTo(x0 - 26, cy - R * 1.42, x0 + 30, cy - R * 1.72, x0 - 10, cy - R * 2.02);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawLightOverlay(ctx, W, H, light);
}

function drawKoji(ctx, W, H, m, params, light) {
  const rnd = makeRnd(32);
  const padX = W * 0.1;
  const padY = H * 0.12;
  const tw = W - padX * 2;
  const th = H - padY * 2;

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#1E140E');
  bg.addColorStop(1, '#100C09');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  /* cedar tray */
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.roundRect(padX + 6, padY + 9, tw, th, 16);
  ctx.fill();
  const tray = ctx.createLinearGradient(padX, padY, padX + tw, padY + th);
  tray.addColorStop(0, '#3A281B');
  tray.addColorStop(1, '#22160F');
  ctx.fillStyle = tray;
  ctx.beginPath();
  ctx.roundRect(padX, padY, tw, th, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(250,247,242,0.14)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#1A110C';
  ctx.beginPath();
  ctx.roundRect(padX + 9, padY + 9, tw - 18, th - 18, 10);
  ctx.fill();

  /* rice grains + koji bloom */
  const cols = 15;
  const rows = 10;
  const cw = (tw - 44) / cols;
  const ch = (th - 44) / rows;
  const bloom = m.bloom;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const gx = padX + 22 + (c + 0.5 + (rnd() - 0.5) * 0.5) * cw;
      const gy = padY + 22 + (r + 0.5 + (rnd() - 0.5) * 0.5) * ch;
      const rot = rnd() * Math.PI;
      const len = cw * (0.42 + rnd() * 0.12);
      const wid = len * 0.36;
      const local = bloom + (rnd() - 0.5) * 0.22;
      const base = mixColor([200, 185, 158], [250, 247, 242], clamp(local, 0, 1));

      /* fuzzy mycelium halo */
      if (local > 0.18) {
        ctx.fillStyle = `rgba(250,247,242,${clamp(local, 0, 1) * 0.16})`;
        ctx.beginPath();
        ctx.arc(gx, gy, len * (0.72 + rnd() * 0.3), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(rot);
      ctx.fillStyle = m.over ? mixColor([229, 211, 170], [186, 138, 66], clamp((params.temp - 36) / 9 + (params.days - 8) / 8, 0, 1)) : base;
      ctx.beginPath();
      ctx.ellipse(0, 0, len * 0.52, wid, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath();
      ctx.ellipse(-len * 0.12, -wid * 0.28, len * 0.18, wid * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
      /* celadon koji flecks */
      if (local > 0.55 && rnd() > 0.52) {
        ctx.fillStyle = `rgba(20,184,166,${0.22 + local * 0.4})`;
        ctx.beginPath();
        ctx.arc(len * 0.16, wid * 0.1, wid * 0.34, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  /* condensation beads on tray edge */
  for (let i = 0; i < 18; i += 1) {
    const x = padX + 14 + rnd() * (tw - 28);
    const y = padY + (rnd() > 0.5 ? 14 : th - 14);
    ctx.fillStyle = `rgba(250,247,242,${(params.humidity / 100) * 0.34})`;
    ctx.beginPath();
    ctx.arc(x, y, 1 + rnd() * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  drawLightOverlay(ctx, W, H, light);
}

function drawSear(ctx, W, H, m, params, light) {
  const cx = W / 2;
  const cy = H / 2 + 4;
  const R = Math.min(W, H) * 0.32;
  const rnd = makeRnd(220);

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#211812');
  bg.addColorStop(1, '#100C0A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  /* induction / hearth glow ring beneath the pan */
  const heat = clamp((params.temp - 120) / 200, 0, 1);
  const ringCol = params.temp >= 180 ? '234,88,12' : '20,184,166';
  const glow = ctx.createRadialGradient(cx, cy, R * 0.7, cx, cy, R * 2.05);
  glow.addColorStop(0, `rgba(${ringCol},${0.34 * heat + 0.1})`);
  glow.addColorStop(0.5, `rgba(${ringCol},${0.16 * heat})`);
  glow.addColorStop(1, `rgba(${ringCol},0)`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  /* pan handle */
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.5);
  const handle = ctx.createLinearGradient(R * 1.1, 0, R * 2.1, 0);
  handle.addColorStop(0, '#2C2C30');
  handle.addColorStop(1, '#0E0E10');
  ctx.fillStyle = handle;
  ctx.beginPath();
  ctx.roundRect(R * 1.06, -R * 0.13, R * 1.04, R * 0.26, R * 0.1);
  ctx.fill();
  ctx.restore();

  /* pan body */
  const pan = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.45, R * 0.15, cx, cy, R * 1.36);
  pan.addColorStop(0, '#3B3B40');
  pan.addColorStop(0.55, '#1C1C20');
  pan.addColorStop(1, '#0A0A0C');
  ctx.fillStyle = pan;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(250,247,242,0.2)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
  ctx.stroke();
  /* pan interior */
  ctx.fillStyle = '#141316';
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgba(${ringCol},${0.25 + heat * 0.45})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.98, 0, Math.PI * 2);
  ctx.stroke();

  /* steak — irregular rounded cut */
  const b = m.browning;
  const raw = [198, 116, 108];
  const golden = [171, 112, 48];
  const mahogany = [104, 54, 26];
  const char = [26, 17, 13];
  let steakCol;
  if (b < 0.45) steakCol = mixColor(raw, golden, b / 0.45);
  else if (b < 0.82) steakCol = mixColor(golden, mahogany, (b - 0.45) / 0.37);
  else steakCol = mixColor(mahogany, char, (b - 0.82) / 0.18);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.18);
  ctx.beginPath();
  ctx.moveTo(-R * 0.82, -R * 0.1);
  ctx.bezierCurveTo(-R * 0.74, -R * 0.66, R * 0.1, -R * 0.74, R * 0.62, -R * 0.52);
  ctx.bezierCurveTo(R * 0.92, -R * 0.34, R * 0.86, R * 0.32, R * 0.54, R * 0.58);
  ctx.bezierCurveTo(R * 0.16, R * 0.82, -R * 0.62, R * 0.72, -R * 0.8, R * 0.32);
  ctx.bezierCurveTo(-R * 0.9, R * 0.12, -R * 0.84, 0, -R * 0.82, -R * 0.1);
  ctx.closePath();
  const sg = ctx.createRadialGradient(-R * 0.28, -R * 0.32, R * 0.1, 0, 0, R * 1.02);
  sg.addColorStop(0, mixColor([255, 225, 190], golden, Math.min(1, b * 1.4)));
  sg.addColorStop(0.55, steakCol);
  sg.addColorStop(1, b > 0.5 ? mixColor(mahogany, char, (b - 0.5) / 0.5) : steakCol);
  ctx.fillStyle = sg;
  ctx.fill();
  ctx.clip();

  /* sear crust speckles */
  const speckles = Math.round(30 + b * 90);
  for (let i = 0; i < speckles; i += 1) {
    const x = (rnd() - 0.5) * R * 1.7;
    const y = (rnd() - 0.5) * R * 1.5;
    const dark = rnd() < b * 0.9;
    ctx.fillStyle = dark
      ? `rgba(20,12,8,${0.14 + b * 0.5 * rnd()})`
      : `rgba(250,224,184,${0.05 + (1 - b) * 0.18})`;
    ctx.beginPath();
    ctx.arc(x, y, 1 + rnd() * (2.2 + b * 2.6), 0, Math.PI * 2);
    ctx.fill();
  }
  /* grill marks from the binchōtan grate */
  ctx.strokeStyle = `rgba(18,10,6,${0.12 + b * 0.34})`;
  ctx.lineWidth = R * 0.05;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(i * R * 0.28 - R * 0.9, -R * 0.9);
    ctx.lineTo(i * R * 0.28 + R * 0.9, R * 0.9);
    ctx.stroke();
  }
  /* char patches */
  if (m.char > 10) {
    for (let i = 0; i < 26; i += 1) {
      ctx.fillStyle = `rgba(12,8,6,${(m.char / 100) * 0.55 * rnd()})`;
      ctx.beginPath();
      ctx.ellipse((rnd() - 0.5) * R * 1.5, (rnd() - 0.5) * R * 1.3, 3 + rnd() * 8, 2 + rnd() * 5, rnd() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  /* top-left sheen */
  ctx.strokeStyle = `rgba(255,240,214,${0.18 * (1 - b * 0.6)})`;
  ctx.lineWidth = R * 0.06;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-R * 0.48, -R * 0.42);
  ctx.quadraticCurveTo(-R * 0.05, -R * 0.58, R * 0.34, -R * 0.38);
  ctx.stroke();
  ctx.restore();

  /* sizzle particles */
  const sizzle = Math.round(6 + heat * 26 + (params.moisture / 40) * 12);
  for (let i = 0; i < sizzle; i += 1) {
    const a = rnd() * Math.PI * 2;
    const rr = R * (0.98 + rnd() * 0.22);
    const px = cx + Math.cos(a) * rr;
    const py = cy + Math.sin(a) * rr;
    ctx.fillStyle = `rgba(255,${200 + Math.round(rnd() * 40)},150,${0.3 + rnd() * 0.5})`;
    ctx.beginPath();
    ctx.arc(px, py, 0.8 + rnd() * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  drawLightOverlay(ctx, W, H, light);
}

export default function LabView() {
  const [mode, setMode] = useState('broth');
  const [light, setLight] = useState('firelight');
  const [params, setParams] = useState(() => ({
    broth: { ...LAB_DEFAULTS.broth },
    koji: { ...LAB_DEFAULTS.koji },
    sear: { ...LAB_DEFAULTS.sear }
  }));
  const reduced = useReducedMotion();
  const canvasRef = useRef(null);
  const stageRef = useRef(null);

  const p = params[mode];
  const model = useMemo(() => {
    if (mode === 'broth') return brothModel(p);
    if (mode === 'koji') return kojiModel(p);
    return searModel(p);
  }, [mode, p]);

  const preset = LIGHTING_PRESETS.find((l) => l.id === light) || LIGHTING_PRESETS[0];

  /* redraw the canvas whenever mode / params / lighting change */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const draw = () => {
      const r = canvas.getBoundingClientRect();
      const W = Math.max(1, Math.round(r.width));
      const H = Math.max(1, Math.round(r.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (mode === 'broth') drawBroth(ctx, W, H, model, p, light);
      else if (mode === 'koji') drawKoji(ctx, W, H, model, p, light);
      else drawSear(ctx, W, H, model, p, light);
    };

    draw();
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(draw);
      ro.observe(canvas);
    }
    return () => { if (ro) ro.disconnect(); };
  }, [mode, p, model, light, reduced]);

  const setParam = (key, value) => {
    setParams((prev) => ({ ...prev, [mode]: { ...prev[mode], [key]: Number(value) } }));
  };

  const applyStandard = () => {
    setParams((prev) => ({ ...prev, [mode]: { ...LAB_DEFAULTS[mode] } }));
  };

  return (
    <>
      <header className="page-head page-head--lab">
        <div className="container">
          <p className="page-crumb mono">
            <a href="#/">Hearth</a> <span aria-hidden="true">/</span> Fermentation Lab
          </p>
          <div className="page-head__grid">
            <div>
              <p className="kicker reveal"><span>03</span> Fermentation Lab — three counter models</p>
              <h1 className="page-title reveal">
                The Broth, Koji <em>&amp; Sear Lab.</em>
              </h1>
            </div>
            <p className="page-lede reveal">
              The studio’s three quiet reactions — kombu dashi extraction, rice koji bloom and the Maillard
              crust — modelled with real kinetics and regraded under four 1970s studio lighting presets. Drag a
              slider, switch the model, change the lamp.
            </p>
          </div>
        </div>
      </header>

      <section className="lab-body" aria-label="Fermentation laboratory">
        <div className="container">
          {/* Tabs */}
          <div className="lab-tabs reveal" role="tablist" aria-label="Lab model">
            {TABS.map((t) => {
              const on = mode === t.id;
              const Icon = t.Icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${t.id}`}
                  className={`lab-tab${on ? ' is-active' : ''}`}
                  onClick={() => setMode(t.id)}
                  data-testid={`lab-tab-${t.id}`}
                >
                  <Icon size={17} />
                  <span className="lab-tab__txt">
                    <b>{t.label}</b>
                    <small>{t.sub}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="lab-workspace"
            id={`panel-${mode}`}
            role="tabpanel"
            aria-labelledby={`tab-${mode}`}
          >
            {/* Controls column */}
            <div className="lab-controls reveal">
              <div className="lab-card">
                <div className="lab-card__head">
                  <p className="mono-label">{"PARAMETERS — "}{mode.toUpperCase()}</p>
                  <h2 className="lab-card__title">
                    {mode === 'broth' && 'Kombu dashi extraction'}
                    {mode === 'koji' && 'Rice koji bloom'}
                    {mode === 'sear' && 'Maillard crust'}
                  </h2>
                </div>

                <div className="lab-sliders">
                  {CONTROLS[mode].map((c) => (
                    <div className="lab-control" key={c.key}>
                      <label className="lab-control__label" htmlFor={`lab-${mode}-${c.key}`}>
                        <span>{c.label}</span>
                        <output className="lab-control__val" htmlFor={`lab-${mode}-${c.key}`} data-testid={`lab-${mode}-${c.key}-out`}>
                          {p[c.key]} <small>{c.unit}</small>
                        </output>
                      </label>
                      <input
                        type="range"
                        id={`lab-${mode}-${c.key}`}
                        min={c.min}
                        max={c.max}
                        step={c.step}
                        value={p[c.key]}
                        onChange={(e) => setParam(c.key, e.target.value)}
                        aria-valuetext={`${p[c.key]} ${c.unit}`}
                        data-testid={`lab-${mode}-${c.key}`}
                      />
                      <div className="lab-control__scale mono" aria-hidden="true">
                        <span>{c.min}{c.unit}</span>
                        <span>{c.max}{c.unit}</span>
                      </div>
                      <p className="lab-control__hint">{c.hint}</p>
                    </div>
                  ))}
                </div>

                <div className="lab-metrics" aria-live="polite">
                  {METRICS[mode].map((mt) => (
                    <div className="lab-metric" key={mt.key}>
                      <p className="lab-metric__val" data-testid={`${mode}-${mt.key}`}>
                        {model[mt.key]}<span>{mt.unit}</span>
                      </p>
                      <p className="lab-metric__label">{mt.label}</p>
                    </div>
                  ))}
                </div>

                <div className="lab-grade-row">
                  <div>
                    <p className="mono-label">Counter verdict</p>
                    <p className="lab-grade" data-testid="lab-grade" data-grade={model.grade}>
                      {model.grade}
                    </p>
                    {mode === 'broth' && (
                      <p className="lab-grade__sub">Extraction {Math.round(model.extract * 100)}% · rate k = {model.k.toFixed(3)} /min</p>
                    )}
                    {mode === 'koji' && (
                      <p className="lab-grade__sub">{model.aroma} · bloom {Math.round(model.bloom * 100)}%</p>
                    )}
                    {mode === 'sear' && (
                      <p className="lab-grade__sub">Crust {model.thickness} mm · rate ×{model.rate.toFixed(1)} vs 150°C</p>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn--sm btn--line-ink"
                    onClick={applyStandard}
                    data-testid="lab-standard"
                  >
                    <ResetIcon size={13} /> House standard
                  </button>
                </div>

                <p className="lab-note">{HOUSE_NOTE[mode]}</p>
              </div>

              <div className="lab-formula">
                <p className="mono-label">Model</p>
                <code>{FORMULAS[mode]}</code>
                <p className="lab-formula__foot">
                  3-point numerical check: every slider value re-evaluates the model and repaints the stage.
                </p>
              </div>
            </div>

            {/* Stage column */}
            <div className="lab-stage-col reveal">
              <div
                className="lab-stage"
                ref={stageRef}
                data-light={light}
                data-mode={mode}
                data-testid="lab-stage"
              >
                <canvas
                  ref={canvasRef}
                  className="lab-canvas"
                  role="img"
                  aria-label={
                    mode === 'broth'
                      ? `A bowl of kombu dashi at ${p.temp} degrees for ${p.time} minutes, extraction ${Math.round(model.extract * 100)} percent.`
                      : mode === 'koji'
                        ? `A cedar tray of rice koji with ${Math.round(model.bloom * 100)} percent bloom.`
                        : `A steak in a skillet at ${p.temp} degrees, crust ${model.crust} percent.`
                  }
                  data-testid="lab-canvas"
                />
                <div className="lab-stage__hud lab-stage__hud--tl mono">{MODEL_TITLES[mode]}</div>
                <div className="lab-stage__hud lab-stage__hud--tr mono">
                  COLOR TEMP {preset.temp} · KEY {preset.key} · RIM {preset.rim}
                </div>
                <div className="lab-stage__hud lab-stage__hud--bl mono">
                  <span className="lab-pulse" aria-hidden="true" /> LIVE MODEL · {preset.name.toUpperCase()}
                </div>
                <div className="lab-stage__seal" aria-hidden="true"><span>74</span></div>
                <div className="lab-stage__corners" aria-hidden="true"><i /><i /><i /><i /></div>
              </div>

              <div className="light-row" role="group" aria-label="Lighting preset">
                {LIGHTING_PRESETS.map((l) => {
                  const on = light === l.id;
                  const Icon = LIGHT_ICONS[l.id];
                  return (
                    <button
                      key={l.id}
                      type="button"
                      className={`light-btn${on ? ' is-active' : ''}`}
                      aria-pressed={on}
                      onClick={() => setLight(l.id)}
                      data-testid={`light-${l.id}`}
                      title={l.meta}
                    >
                      <span className="light-btn__top">
                        <span className="light-btn__ico" aria-hidden="true"><Icon size={16} /></span>
                        <span className="light-btn__temp mono">{l.temp}</span>
                      </span>
                      <span className="light-btn__name">{l.name}</span>
                      <span className="light-btn__meta">{l.meta}</span>
                    </button>
                  );
                })}
              </div>
              <p className="light-caption mono" data-testid="light-caption">
                LIGHTING PRESET — {preset.name.toUpperCase()} · {preset.meta}
              </p>
            </div>
          </div>

          {/* Reference photographs */}
          <div className="lab-refs">
            <div className="section-top reveal">
              <p className="kicker kicker--ink"><span>04</span> From the kitchen — reference plates</p>
              <p className="section-top__index" aria-hidden="true">PL. 07–09</p>
            </div>
            <div className="lab-refs__grid">
              {[
                { key: 'fermentJars', cap: 'PL. 07 — KOJI ROOM, 34°C', title: 'Cedar chamber & jars' },
                { key: 'broth', cap: 'PL. 08 — DASHI, FIRST PULL', title: 'Kombu & katsuobushi broth' },
                { key: 'binchotan', cap: 'PL. 09 — KISHU BINCHŌTAN, 842°C', title: 'White charcoal seams' }
              ].map((r) => (
                <figure className="lab-ref reveal" key={r.key}>
                  <div className="frame frame--wide">
                    <img src={photo(r.key, 800)} alt={PHOTOS[r.key].alt} width={PHOTOS[r.key].w} height={PHOTOS[r.key].h} loading="lazy" />
                  </div>
                  <figcaption>
                    <span className="mono">{r.cap}</span>
                    <b>{r.title}</b>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="lab-cta reveal">
            <div>
              <p className="mono-label">From model to counter</p>
              <h2 className="h-display">Taste the variables in person.</h2>
            </div>
            <div className="hero-actions">
              <a className="btn btn--dark" href="#/courses">
                Twelve courses <ArrowRight />
              </a>
              <a className="btn btn--ember" href="#/bookings">
                Reserve the counter <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
