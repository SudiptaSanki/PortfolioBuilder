/* Vireo Botanicals — home page: bento, felt model, humidity telemetry,
   and the pour-scroll mist rite. */

import { bootSite, toast, sound, reduceMotion, initCounters } from './site.js';
import { specimenSVG } from './art.js';
import { READINGS } from './data.js';
import { createTerrarium } from './hero3d.js';

bootSite();

/* ------------------------------------------------------------------ art ---- */
document.querySelectorAll('[data-art]').forEach((el) => {
  el.innerHTML = specimenSVG(el.getAttribute('data-art'));
});

/* -------------------------------------------------------------- telemetry -- */
const gaugeFill = document.querySelector('[data-gauge-fill]');
const needle = document.querySelector('[data-needle]');
const rhOut = document.querySelector('[data-rh]');
const ticks = document.querySelector('[data-ticks]');
const sparkEl = document.querySelector('[data-spark]');
const countdownEl = document.querySelector('[data-mist-countdown]');
const ARC = 251.33;

if (ticks) {
  const NS = 'http://www.w3.org/2000/svg';
  for (let i = 0; i <= 20; i++) {
    const ang = Math.PI - (i / 20) * Math.PI;
    const major = i % 5 === 0;
    const r1 = major ? 62 : 66;
    const r2 = 72;
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', (100 + Math.cos(ang) * r1).toFixed(2));
    line.setAttribute('y1', (104 - Math.sin(ang) * r1).toFixed(2));
    line.setAttribute('x2', (100 + Math.cos(ang) * r2).toFixed(2));
    line.setAttribute('y2', (104 - Math.sin(ang) * r2).toFixed(2));
    if (major) line.setAttribute('class', 'major');
    ticks.appendChild(line);
  }
}

if (sparkEl) {
  const min = 55;
  const max = 82;
  READINGS.forEach((v) => {
    const bar = document.createElement('i');
    bar.style.height = Math.max(8, ((v - min) / (max - min)) * 100) + '%';
    sparkEl.appendChild(bar);
  });
}

let humidity = 68;
let targetHumidity = 68;
let gaugeRaf = 0;

function paintGauge(value) {
  if (!gaugeFill) return;
  const p = Math.max(0, Math.min(100, value)) / 100;
  gaugeFill.style.strokeDashoffset = (ARC * (1 - p)).toFixed(2);
  needle.style.transform = `rotate(${(p * 180 - 90).toFixed(2)}deg)`;
  rhOut.textContent = Math.round(value);
}

function easeGauge(from, to, ms = 900) {
  if (reduceMotion()) { humidity = to; paintGauge(to); return; }
  const start = performance.now();
  cancelAnimationFrame(gaugeRaf);
  const tick = (now) => {
    const p = Math.min(1, (now - start) / ms);
    const e = 1 - Math.pow(1 - p, 3);
    humidity = from + (to - from) * e;
    paintGauge(humidity);
    if (p < 1) gaugeRaf = requestAnimationFrame(tick);
    else humidity = to;
  };
  gaugeRaf = requestAnimationFrame(tick);
}

/* settle the needle off zero once the tile is on screen */
requestAnimationFrame(() => { paintGauge(0); setTimeout(() => easeGauge(0, targetHumidity, 1400), 180); });

/* countdown to the next mist */
let secondsLeft = 4 * 60 + 12;
function paintCountdown() {
  if (!countdownEl) return;
  const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
  const s = Math.floor(secondsLeft % 60).toString().padStart(2, '0');
  countdownEl.textContent = `${m}:${s}`;
}
paintCountdown();
setInterval(() => {
  secondsLeft -= 1;
  if (secondsLeft <= 0) {
    secondsLeft = 4 * 60 + 12;
    toast('MIST CYCLE', 'Solenoid 2 fired for 40 seconds. Humidity is holding at 71%.');
  }
  paintCountdown();
}, 1000);

/* ------------------------------------------------------------------ mist --- */
const mistBtn = document.querySelector('[data-mist]');
let scene = null;
let mistLock = 0;

function fireMist(source) {
  const now = performance.now();
  if (now - mistLock < 900) return;
  mistLock = now;

  if (scene) scene.mist();
  sound.mist();
  targetHumidity = Math.min(92, targetHumidity + 9);
  easeGauge(humidity, targetHumidity, 800);
  secondsLeft = 4 * 60 + 12;
  paintCountdown();

  if (mistBtn) {
    mistBtn.classList.add('is-firing');
    setTimeout(() => mistBtn.classList.remove('is-firing'), 700);
  }
  if (source === 'hero') {
    toast('MIST', `Canopy misted — two litres over 40 seconds. Now ${Math.round(targetHumidity)}% RH.`);
  }
  setTimeout(() => {
    targetHumidity = 68;
    easeGauge(humidity, 68, 2400);
  }, 9000);
}

if (mistBtn) {
  mistBtn.addEventListener('click', () => fireMist('hero'));
}

/* ------------------------------------------------------------------- 3D ---- */
const canvas = document.querySelector('[data-terrarium]');
if (canvas) {
  scene = createTerrarium(canvas, { onMist: () => fireMist('model') });
  const hint = document.querySelector('[data-mesh-hint]');
  let turned = 0;
  canvas.addEventListener('pointerup', () => { turned += 1; if (hint && turned === 2) hint.textContent = 'Keep turning'; });
}

/* ------------------------------------------------------------- pour scroll -- */
const pour = document.querySelector('[data-pour]');
if (pour) {
  const water = pour.querySelector('[data-pour-water]');
  const num = pour.querySelector('[data-pour-num]');
  const status = pour.querySelector('[data-pour-status]');
  const bar = pour.querySelector('[data-pour-bar]');
  const psFill = pour.querySelector('[data-ps-fill]');
  const surface = pour.querySelector('[data-pour-surface]');
  const pourSvg = pour.querySelector('[data-pour-svg]');
  const steps = Array.from(pour.querySelectorAll('.pstep'));
  const domeCanvas = pour.querySelector('[data-pour-drops]');
  const ctx2d = domeCanvas ? domeCanvas.getContext('2d') : null;
  let progress = 0;

  const STAGES = [
    { at: 0.22, text: 'Canopy dry · misters idle' },
    { at: 0.55, text: 'Pouring · 1.1 L in' },
    { at: 0.86, text: 'Beading on the glass · 3.2 L' },
    { at: 1.01, text: 'Settled · moss saturated at 92%' },
  ];

  let drops = [];
  const sizeCanvas = () => {
    if (!domeCanvas) return;
    const r = domeCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    domeCanvas.width = Math.round(r.width * dpr);
    domeCanvas.height = Math.round(r.height * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    drops = Array.from({ length: 44 }, () => ({
      x: Math.random(),
      y: Math.random(),
      len: 6 + Math.random() * 16,
      speed: 0.22 + Math.random() * 0.5,
      w: 0.7 + Math.random() * 1.3,
      o: 0.15 + Math.random() * 0.45,
    }));
  };
  if (domeCanvas) {
    sizeCanvas();
    new ResizeObserver(sizeCanvas).observe(domeCanvas);
  }

  const paint = () => {
    const r = pour.getBoundingClientRect();
    const total = Math.max(1, pour.offsetHeight - window.innerHeight);
    progress = Math.max(0, Math.min(1, -r.top / total));

    const pct = 34 + progress * 58;
    if (num) num.textContent = Math.round(pct);
    const h = progress * 410;
    if (water) {
      water.setAttribute('height', h.toFixed(1));
      water.setAttribute('y', (470 - h).toFixed(1));
    }
    if (surface) {
      surface.setAttribute('y1', (470 - h).toFixed(1));
      surface.setAttribute('y2', (470 - h).toFixed(1));
    }
    if (pourSvg) pourSvg.style.setProperty('--wet', progress.toFixed(3));
    if (bar) bar.style.width = (progress * 100).toFixed(1) + '%';
    if (psFill) psFill.style.height = pct.toFixed(1) + '%';
    if (status) {
      const stage = STAGES.find((s) => progress < s.at) || STAGES[STAGES.length - 1];
      if (status.textContent !== stage.text) status.textContent = stage.text;
    }
    const idx = progress < 0.22 ? 0 : progress < 0.86 ? 1 : 2;
    steps.forEach((el, i) => el.classList.toggle('is-on', i === idx));

    if (ctx2d && domeCanvas && !reduceMotion()) {
      const w = domeCanvas.width;
      const h = domeCanvas.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx2d.clearRect(0, 0, w / dpr, h / dpr);
      if (progress > 0.02) {
        ctx2d.strokeStyle = 'rgba(233,255,163,.7)';
        drops.forEach((d) => {
          d.y += d.speed * (0.4 + progress * 1.8) * 0.012;
          if (d.y > 1) { d.y = -0.05; d.x = Math.random(); }
          const x = 0.18 * (w / dpr) + d.x * (w / dpr) * 0.64;
          const y = d.y * (h / dpr) * 0.78;
          ctx2d.globalAlpha = Math.min(0.9, d.o * progress * 1.6);
          ctx2d.lineWidth = d.w;
          ctx2d.beginPath();
          ctx2d.moveTo(x, y);
          ctx2d.lineTo(x, y + d.len);
          ctx2d.stroke();
        });
        /* a rising mist at the base */
        ctx2d.globalAlpha = 0.16 * progress;
        ctx2d.fillStyle = '#D9FF33';
        const baseY = (h / dpr) * 0.86;
        ctx2d.beginPath();
        ctx2d.ellipse((w / dpr) / 2, baseY, (w / dpr) * 0.3, (h / dpr) * 0.03 * (0.4 + progress), 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.globalAlpha = 1;
      }
    }
  };

  let pouring = false;
  const startPour = () => { if (pouring) return; pouring = true; const loop = () => { paint(); if (pouring) requestAnimationFrame(loop); }; requestAnimationFrame(loop); };
  const stopPour = () => { pouring = false; };
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) startPour(); else stopPour();
  }, { rootMargin: '120px 0px' }).observe(pour);
  window.addEventListener('scroll', paint, { passive: true });
  window.addEventListener('resize', paint);
  paint();
}

/* ------------------------------------------------------------ float labels -- */
document.querySelectorAll('.bento-gauge').forEach((tile) => {
  tile.setAttribute('title', 'Live telemetry from bench M1 — relative humidity, target band and next mist');
});
