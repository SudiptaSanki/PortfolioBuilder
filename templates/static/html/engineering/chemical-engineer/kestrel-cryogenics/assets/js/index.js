/* ==========================================================================
   KESTREL CRYOGENICS — index behaviour
   stage readouts · vent · scroll-poured cool-down gauge · milestone toasts
   ========================================================================== */

import { $, toast, audio } from './site.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ stage readouts */
const stageWrap = $('[data-stage-wrap]');
const productEl = $('[data-stage-product]');
const barEl = $('[data-stage-bar]');
const bogEl = $('[data-stage-bog]');
const stage = $('[data-cryo-stage]');

function readStage() {
  if (!stageWrap) return;
  const r = stageWrap.getBoundingClientRect();
  const span = Math.max(1, r.height - window.innerHeight);
  const p = clamp(-r.top / span, 0, 1);
  if (productEl) productEl.textContent = (162 - p * 0.6).toFixed(1);
  if (barEl) barEl.textContent = (12.4 + p * 7.2).toFixed(1);
  if (bogEl) bogEl.textContent = (0.134 - p * 0.021).toFixed(3);
}
let stageTick = false;
window.addEventListener('scroll', () => {
  if (stageTick) return;
  stageTick = true;
  requestAnimationFrame(() => { readStage(); stageTick = false; });
}, { passive: true });
readStage();

/* ------------------------------------------------------------------ vent */
const ventBtn = $('[data-vent]');
let ventCount = 0;
if (ventBtn) {
  ventBtn.addEventListener('click', () => {
    ventCount++;
    audio.vent(1);
    window.kestrelVent?.();
    if (ventCount === 1) {
      toast({ label: 'Vent opened', msg: 'Nitrogen vapour released at the vent stack. Shell gradient holding at 28 K/h.', tone: 'cyan', life: 5600 });
    } else if (ventCount === 3) {
      toast({ label: 'Vent open · 3rd time', msg: 'Mass balance noted. Header pressure eased to 12.1 bar.', tone: 'amber', life: 5200 });
    }
  });
}

/* ------------------------------------------------------------------ pour gauge */
const panel = $('[data-pour-track]');
const kelvinEl = $('[data-pour-kelvin]');
const barValEl = $('[data-pour-bar]');
const fillK = $('[data-pour-fill-k]');
const fillB = $('[data-pour-fill-b]');
const pctEl = $('[data-pour-pct]');
const progressEl = $('[data-pour-progress]');
const logItems = Array.from(document.querySelectorAll('[data-pour-step]'));
let milestones = { a: false, b: false, c: false };

function paintPour(p) {
  if (kelvinEl) kelvinEl.textContent = (295 - 218 * p).toFixed(1);
  if (barValEl) barValEl.textContent = (19.6 * Math.pow(p, 1.55)).toFixed(1);
  if (fillK) fillK.style.setProperty('--fill', (p * 100).toFixed(1) + '%');
  if (fillB) fillB.style.setProperty('--fill', (p * 100).toFixed(1) + '%');
  if (pctEl) pctEl.textContent = Math.round(p * 100) + '%';
  if (progressEl) progressEl.style.width = (p * 100).toFixed(1) + '%';

  const idx = p < 0.24 ? 0 : p < 0.52 ? 1 : p < 0.84 ? 2 : 3;
  logItems.forEach((li) => {
    const n = Number(li.dataset.pourStep);
    li.classList.toggle('is-active', n === idx);
    li.classList.toggle('is-done', n < idx);
  });
}

function readPour() {
  if (!panel) return;
  const r = panel.getBoundingClientRect();
  const start = window.innerHeight * 0.88;
  const p = clamp((start - r.top) / (r.height * 0.92), 0, 1);
  paintPour(reduceMotion ? 0.62 : p);

  if (p > 0.3 && !milestones.a) {
    milestones.a = true;
    toast({ label: 'Ramp 02 · pre-cool', msg: 'Gaseous nitrogen admitted. Shell at 221 K, gradient 27 K/h.', tone: 'cyan' });
    audio.beep(660, 0.07);
  }
  if (p > 0.72 && !milestones.b) {
    milestones.b = true;
    toast({ label: 'Ramp 03 · liquid', msg: 'Liquid admission. Boil-off peaks at 0.41 %/day, then settles.', tone: 'cyan' });
    audio.beep(760, 0.08);
  }
  if (p > 0.97 && !milestones.c) {
    milestones.c = true;
    toast({ label: 'Hold reached', msg: 'Shell at nitrogen saturation, 77 K. 72-hour hold log started.', tone: 'amber', life: 7000 });
    audio.valve();
  }
}

let pourTick = false;
window.addEventListener('scroll', () => {
  if (pourTick) return;
  pourTick = true;
  requestAnimationFrame(() => { readPour(); pourTick = false; });
}, { passive: true });
readPour();

/* replay the gauge when a stage row is hovered? keep the gauge honest: no faking */
if (stage) {
  stage.addEventListener('pointerenter', () => {
    if (!window.__kestrel?.gl) return;
  });
}
