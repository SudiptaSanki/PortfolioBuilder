/* Norden Polar — index page
   fleet preview · live telemetry · pour-scroll ice gauge */

import { vessels, artFor, statusLabel } from './cutouts.js';
import { toast, $$ } from './site.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ fleet preview */
const row = document.querySelector('[data-vessel-row]');
if (row) {
  const picks = ['norden', 'skarv', 'krill'];
  row.innerHTML = picks.map((id) => {
    const v = vessels.find((x) => x.id === id);
    if (!v) return '';
    return `<a class="vessel-card" href="fleet.html#${v.id}" aria-label="${v.name} — ${v.type}">
      <div class="vessel-card__art">${artFor(v.id)}</div>
      <div class="vessel-card__body">
        <div class="vessel-card__meta"><span>${v.type}</span><span>${v.length} m</span></div>
        <div class="vessel-card__name">${v.name}</div>
        <div class="vessel-card__spec">${v.specs[3][0]} ${v.specs[3][1]} · ${statusLabel(v.status)}</div>
      </div>
    </a>`;
  }).join('');
}

/* ------------------------------------------------------------------ telemetry */
const tel = {
  air: document.querySelector('[data-tel="air"]'),
  wind: document.querySelector('[data-tel="wind"]'),
  ice: document.querySelector('[data-tel="ice"]'),
  status: document.querySelector('[data-tel="status"]'),
};
const state = { air: -14.6, wind: 22, ice: 1.24 };
function fmt(n, d = 1) {
  const s = n.toFixed(d).replace('-', '−');
  return s;
}
function paintTelemetry() {
  if (tel.air) tel.air.innerHTML = `${fmt(state.air)} <span class="unit">°C</span>`;
  if (tel.wind) tel.wind.innerHTML = `${Math.round(state.wind)} <span class="unit">kn NE</span>`;
  if (tel.ice) tel.ice.innerHTML = `${state.ice.toFixed(2)} <span class="unit">m</span>`;
  if (tel.status) tel.status.textContent = `Breaking · ${(4.2 + Math.sin(Date.now() / 9000) * 0.4).toFixed(1)} kn`;
}
paintTelemetry();
if (!reduceMotion) {
  setInterval(() => {
    state.air += (Math.random() - 0.5) * 0.25;
    state.air = Math.max(-18.4, Math.min(-12.1, state.air));
    state.wind += (Math.random() - 0.5) * 1.6;
    state.wind = Math.max(16, Math.min(30, state.wind));
    state.ice += (Math.random() - 0.5) * 0.012;
    state.ice = Math.max(1.16, Math.min(1.34, state.ice));
    paintTelemetry();
  }, 4200);
}

/* ------------------------------------------------------------------ pour gauge */
const track = document.querySelector('[data-pour-track]');
const fill = document.querySelector('[data-gauge-fill]');
const valueEl = document.querySelector('[data-pour-value]');
const classEl = document.querySelector('[data-pour-class]');
const barEl = document.querySelector('[data-pour-bar]');
const forceEl = document.querySelector('[data-pour-force]');
const stressEl = document.querySelector('[data-pour-stress]');
const speedEl = document.querySelector('[data-pour-speed]');

const CLASSES = [
  { min: 0, key: 'open', name: 'Open water', note: 'Nilas and brash only. Full speed.' },
  { min: 0.3, key: 'y', name: 'Class Y', note: '0.3 m — light ice. Any hull, no escort.' },
  { min: 0.7, key: 'm', name: 'Class M', note: '0.7 m — medium first-year ice. Escort recommended.' },
  { min: 1.2, key: 's', name: 'Class S', note: '1.2 m — 1A Super rating. MV Norden makes 7 kn.' },
  { min: 2.0, key: 'x', name: 'Class X', note: '2.0 m — multi-year pack. Ramming only, hull limit.' },
];
const fired = new Set();
let progress = 0;

function classFor(v) {
  let c = CLASSES[0];
  for (const k of CLASSES) if (v >= k.min) c = k;
  return c;
}

function updateGauge(p, announce = true) {
  progress = Math.min(1, Math.max(0, p));
  const value = progress * 2.4;
  const c = classFor(value);
  if (fill) fill.style.height = `${progress * 100}%`;
  if (valueEl) valueEl.textContent = value.toFixed(2);
  if (barEl) barEl.style.width = `${progress * 100}%`;
  if (forceEl) forceEl.textContent = `${Math.round(40 + value * 150)} t`;
  if (stressEl) stressEl.textContent = `${Math.round(progress * 92)} %`;
  if (speedEl) speedEl.textContent = `${(12 - value * 4.2).toFixed(1)} kn`;

  $$('[data-log]').forEach((li) => {
    const key = li.dataset.log;
    const item = CLASSES.find((x) => x.key === key);
    li.classList.toggle('is-active', Boolean(item) && c.key === key);
    li.classList.toggle('is-passed', Boolean(item) && value >= item.min);
  });

  if (classEl) {
    classEl.textContent = c.name;
    classEl.style.color = c.key === 'x' ? 'var(--coral)' : c.key === 'open' ? 'var(--fg-2)' : 'var(--mint)';
  }
  if (announce && !fired.has(c.key) && c.key !== 'open') {
    fired.add(c.key);
    toast({
      label: `Ice class ${c.key.toUpperCase()} · ${value.toFixed(2)} m`,
      msg: c.note,
      tone: c.key === 'x' ? 'coral' : 'mint',
    });
  }
}

function scrollProgress() {
  if (!track) return 0;
  const rect = track.getBoundingClientRect();
  const total = track.offsetHeight - window.innerHeight;
  if (total <= 0) return 0;
  return Math.min(1, Math.max(0, -rect.top / total));
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateGauge(scrollProgress());
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* deep-link: arrive mid-gauge if the URL asks for it */
if (location.hash === '#pour') {
  setTimeout(() => {
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (track.offsetHeight - window.innerHeight) * 0.55, behavior: 'auto' });
    onScroll();
  }, 60);
}
