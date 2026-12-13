/* Camber Aero — shared chrome: drawer, toasts, cockpit tone, thermal gauge,
   reveal, cutout rendering and the per-page module loader. */
import { createAudio } from './audio.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ------------------------------- toasts ------------------------------- */
const toastHost = $('[data-toasts]');
export function toast(html, label = 'Dismiss') {
  if (!toastHost) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span class="ic"></span><span>${html}</span><button type="button">${label}</button>`;
  const kill = () => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 280);
  };
  el.querySelector('button').addEventListener('click', kill);
  toastHost.appendChild(el);
  while (toastHost.children.length > 3) toastHost.firstElementChild.remove();
  setTimeout(kill, 5200);
}

/* ------------------------------- drawer ------------------------------- */
(() => {
  const drawer = $('[data-drawer]');
  const burger = $('[data-menu]');
  if (!drawer || !burger) return;
  const closeBtn = $('[data-menu-close]', drawer);
  let lastFocus = null;
  const set = (open) => {
    drawer.dataset.open = String(open);
    drawer.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { lastFocus = document.activeElement; closeBtn && closeBtn.focus(); }
    else if (lastFocus) lastFocus.focus();
  };
  burger.addEventListener('click', () => set(drawer.dataset.open !== 'true'));
  closeBtn && closeBtn.addEventListener('click', () => set(false));
  $$('a', drawer).forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.dataset.open === 'true') set(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1020 && drawer.dataset.open === 'true') set(false);
  });
})();

/* ---------------------------- cockpit tone ---------------------------- */
const audio = createAudio();
let soundOn = false;
function paintSound() {
  $$('[data-sound]').forEach((b) => {
    b.setAttribute('aria-pressed', String(soundOn));
    b.setAttribute('aria-label', soundOn ? 'Cockpit tone on' : 'Cockpit tone off');
  });
  $$('[data-sound-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(soundOn)));
  const lbl = $('[data-sound-label]');
  if (lbl) lbl.textContent = soundOn ? 'Tone is running' : 'Turn the tone on';
  const st = $('[data-scope-state]');
  if (st) st.textContent = soundOn ? 'Live' : 'Idle';
}
function toggleSound() {
  if (soundOn) { audio.stop(); soundOn = false; }
  else { soundOn = audio.start(); }
  paintSound();
  if (soundOn) toast('Cockpit tone running. Scroll the page and listen to the vario.', 'Mute');
}
$$('[data-sound],[data-sound-toggle]').forEach((b) => b.addEventListener('click', toggleSound));
paintSound();

/* --------------------------- thermal gauge --------------------------- */
const gauge = {
  alt: 0,
  climb: 0,
  listeners: [],
  on(cb) { this.listeners.push(cb); },
};
$('[data-gauge]') &&
  (() => {
    const fill = $('[data-gauge-fill]');
    const mEls = $$('[data-gauge-m],[data-gauge-m2]');
    const vEls = $$('[data-gauge-vs],[data-gauge-vs2]');
    const maxM = 3200;
    const gaugeEl = $('[data-gauge]');
    const pillEl = $('[data-gauge-pill]');
    let last = performance.now();
    let prevAlt = 0;
    let target = 0;
    const tick = (now) => {
      const dt = Math.max(16, now - last) / 1000;
      last = now;
      const doc = document.documentElement;
      const span = doc.scrollHeight - window.innerHeight;
      const p = span > 0 ? clamp(window.scrollY / span, 0, 1) : 0;
      const alt = Math.round(p * maxM / 10) * 10;
      const raw = ((alt - prevAlt) / dt) * 0.34;
      prevAlt = alt;
      gauge.alt = alt;
      gauge.climb = gauge.climb * 0.82 + clamp(raw, -5.5, 6) * 0.18;
      if (fill) fill.style.height = `${(p * 100).toFixed(2)}%`;
      if (p > 0.05) { gaugeEl && gaugeEl.classList.add('on'); pillEl && pillEl.classList.add('on'); }
      mEls.forEach((el) => (el.textContent = `${alt.toLocaleString('en-US')} m`));
      vEls.forEach((el) => (el.textContent = `${gauge.climb >= 0 ? '+' : '−'}${Math.abs(gauge.climb).toFixed(1)} m/s`));
      gauge.listeners.forEach((cb) => cb(gauge.climb, alt));
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  })();

/* ------------------------------- reveal ------------------------------- */
(() => {
  if (!('IntersectionObserver' in window)) return;
  const targets = $$('.sect-head, .split > *, .proc, .figures, .ledger, .cockpit > *, .chart, .ascii, .steps, .panes, .toolbar');
  targets.forEach((el) => el.classList.add('rv'));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
  );
  targets.forEach((el) => io.observe(el));
})();

/* --------------------------- cutout renderer --------------------------- */
let cutsPromise = null;
export async function renderCutouts() {
  cutsPromise = cutsPromise || import('./cutouts.js');
  const { CUTOUTS } = await cutsPromise;
  const slots = $$('[data-cut]');
  const map = new Map(CUTOUTS.map((c) => [c.id, c]));
  slots.forEach((slot) => {
    const item = map.get(slot.dataset.cut);
    if (item) slot.innerHTML = item.svg;
  });
  return CUTOUTS;
}
export { $, $$, clamp, audio, gauge };

/* ---------------------------- page module ---------------------------- */
const modules = { home: './home.js', airframes: './airframes.js', airflow: './airflow.js', flight: './flight.js' };
const page = document.body.dataset.page;
if (modules[page]) import(modules[page]).catch((err) => console.error('page module', page, err));
