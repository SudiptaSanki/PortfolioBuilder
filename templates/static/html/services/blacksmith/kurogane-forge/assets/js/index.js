/* Kurogane Forge — home page: scroll-driven camera, quench gauge, heat-treat log */

import { initForge } from './forge.js';
import { makeToast, forgeAudio } from './site.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const canvas = document.getElementById('forgeCanvas');
const world = document.querySelector('[data-world]');
const pour = document.querySelector('[data-pour]');
const fill = document.querySelector('[data-pour-fill]');
const mmEl = document.querySelector('[data-pour-mm]');
const pctEl = document.querySelector('[data-pour-pct]');
const toastHost = document.querySelector('[data-toasts]');

const forge = initForge(canvas);
if (!forge.ready) document.body.classList.add('no-3d');
window.__forge = forge.state || null;

let progress = 0;
let raf = 0;

function worldProgress() {
  const top = world ? world.offsetTop : window.innerHeight;
  const span = world ? world.offsetHeight - window.innerHeight : window.innerHeight * 4;
  return clamp((window.scrollY - top + window.innerHeight * 0.28) / Math.max(1, span), 0, 1);
}

const stages = [
  {
    at: 0.17,
    k: 'Heat treat · 01',
    title: 'Austenitising — 815 °C',
    detail: 'The billet is held four minutes past non-magnetic, then pulled from the coals.'
  },
  {
    at: 0.43,
    k: 'Heat treat · 02',
    title: 'Quench — oil at 58 °C',
    detail: 'Edge-first into the trough, a slow figure of eight for two and a half minutes.'
  },
  {
    at: 0.66,
    k: 'Heat treat · 03',
    title: 'Tempering — 205 °C',
    detail: 'Two cycles of two hours. The edge comes back from glass to spring.'
  },
  {
    at: 0.87,
    k: 'Heat treat · 04',
    title: 'Final edge — 15° a side',
    detail: 'Stones to 8,000 grit, then leather. The blade is wrapped and dated.'
  }
];
const fired = new Set();

function fireStages(p) {
  if (document.body.classList.contains('world-done')) return;
  stages.forEach((s, i) => {
    if (p >= s.at && !fired.has(i)) {
      fired.add(i);
      makeToast(toastHost, s);
      if (forgeAudio.on) forgeAudio.chime(i * 0.25);
    }
  });
}

function paintGauge(p) {
  const pct = Math.round(p * 100);
  const mm = Math.round(p * 420);
  if (pour) {
    pour.style.setProperty('--pour', `${pct}%`);
    pour.setAttribute('aria-valuenow', String(pct));
  }
  if (fill) fill.style.height = `${pct}%`;
  if (mmEl) mmEl.textContent = String(mm).padStart(3, '0');
  if (pctEl) pctEl.textContent = `${pct}%`;
}

function onScroll() {
  raf = 0;
  const p = worldProgress();
  if (Math.abs(p - progress) < 0.0002) return;
  progress = p;
  forge.setProgress(p);
  paintGauge(p);
  fireStages(p);
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(onScroll);
}

addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);
paintGauge(0);
onScroll();

// keep the title block from scrolling away too fast on very small screens
if (world) world.style.setProperty('--hero-h', '100svh');

/* the gauge and prompt belong to the walk, not to the facts band */
const band = document.querySelector('.band');
if (band && 'IntersectionObserver' in window) {
  new IntersectionObserver((entries) => {
    const on = entries[0].isIntersecting;
    document.body.classList.toggle('world-done', on);
    if (on && toastHost) toastHost.querySelectorAll('.toast').forEach((t) => t.remove());
  }, { threshold: 0.06 }).observe(band);
}

/* the non-blocking sound prompt */
const prompt = document.querySelector('[data-sound-prompt]');
if (prompt) {
  let choice = null;
  try { choice = sessionStorage.getItem('kg-sound'); } catch (e) { choice = null; }
  if (!choice) {
    setTimeout(() => {
      prompt.hidden = false;
      requestAnimationFrame(() => prompt.classList.add('is-in'));
    }, 2600);
  }
  const remember = (v) => {
    try { sessionStorage.setItem('kg-sound', v); } catch (e) { /* private mode */ }
    prompt.dataset.choice = '1';
    prompt.classList.remove('is-in');
    setTimeout(() => { prompt.hidden = true; }, 320);
  };
  const onBtn = prompt.querySelector('[data-sound-on]');
  const offBtn = prompt.querySelector('[data-sound-off]');
  onBtn?.addEventListener('click', () => {
    const toggle = document.querySelector('[data-sound-toggle]');
    if (toggle && toggle.getAttribute('aria-pressed') !== 'true') toggle.click();
    remember('on');
  });
  offBtn?.addEventListener('click', () => remember('off'));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && prompt.classList.contains('is-in')) remember('off');
  });
}
