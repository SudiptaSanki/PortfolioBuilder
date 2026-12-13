/* ==========================================================================
   DRAVA HYDRO — shared behaviour
   header · drawer · toasts · reveal · counters · turbine audio
   ========================================================================== */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const fmt = (n, d = 0) =>
  Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });

/* ------------------------------------------------------------------ header */
const header = $('.site-header');
function onHeaderScroll() {
  if (header) header.classList.toggle('is-solid', window.scrollY > 24);
}
onHeaderScroll();
window.addEventListener('scroll', onHeaderScroll, { passive: true });
$$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

/* ------------------------------------------------------------------ drawer */
const drawer = $('[data-drawer]');
const burger = $('[data-burger]');
const scrim = $('.drawer-scrim');
if (drawer && burger) {
  let lastFocus = null;
  const focusables = () =>
    $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', drawer)
      .filter((el) => el.offsetParent !== null);

  function open() {
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.removeAttribute('inert');
    document.body.classList.add('drawer-open', 'is-locked');
    burger.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      const first = focusables()[0];
      if (first) first.focus({ preventScroll: true });
    });
  }
  function close(restore = true) {
    drawer.dataset.open = 'false';
    drawer.setAttribute('inert', '');
    document.body.classList.remove('drawer-open', 'is-locked');
    burger.setAttribute('aria-expanded', 'false');
    if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
  }

  drawer.setAttribute('inert', '');
  burger.addEventListener('click', () => {
    if (drawer.dataset.open === 'true') close();
    else open();
  });
  if (scrim) scrim.addEventListener('click', () => close());
  $$('[data-drawer-close]', drawer).forEach((b) => b.addEventListener('click', () => close()));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.dataset.open === 'true') { e.preventDefault(); close(); }
  });
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const items = focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  $$('a', drawer).forEach((a) => a.addEventListener('click', () => close(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1000 && drawer.dataset.open === 'true') close(false);
  });
}

/* ------------------------------------------------------------------ toasts */
const toastHost = (() => {
  let host = $('.toast-host');
  if (!host) {
    host = document.createElement('div');
    host.className = 'toast-host';
    host.setAttribute('role', 'region');
    host.setAttribute('aria-label', 'Notifications');
    host.setAttribute('aria-live', 'polite');
    document.body.appendChild(host);
  }
  return host;
})();

export function dismissToast(el) {
  if (!el || el.classList.contains('is-out')) return;
  el.classList.add('is-out');
  setTimeout(() => el.remove(), 320);
}

export function toast({ label = 'Drava Hydro', msg = '', tone = 'cyan', life = 6000 } = {}) {
  while (toastHost.children.length >= 3) dismissToast(toastHost.firstElementChild);
  const el = document.createElement('div');
  el.className = 'toast';
  el.dataset.tone = tone;
  el.innerHTML = `
    <span class="toast__dot" aria-hidden="true"></span>
    <div class="toast__body">
      <span class="toast__label"></span>
      <span class="toast__msg"></span>
    </div>
    <button class="toast__x" type="button" aria-label="Dismiss notification">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11"/></svg>
    </button>`;
  el.querySelector('.toast__label').textContent = label;
  el.querySelector('.toast__msg').textContent = msg;
  el.querySelector('.toast__x').addEventListener('click', () => dismissToast(el));
  toastHost.appendChild(el);
  if (life > 0) {
    let timer = setTimeout(() => dismissToast(el), life);
    el.addEventListener('pointerenter', () => clearTimeout(timer));
    el.addEventListener('pointerleave', () => { timer = setTimeout(() => dismissToast(el), 2600); });
  }
  return el;
}

/* ------------------------------------------------------------------ reveal */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    revealIO.unobserve(entry.target);
    if (entry.target.dataset.reveal === 'count') countUp(entry.target);
    entry.target.querySelectorAll('[data-count]').forEach((el) => countUp(el));
  });
}, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
$$('[data-reveal]').forEach((el) => revealIO.observe(el));

export function countUp(el) {
  const target = Number(el.dataset.count || el.textContent.replace(/[^\d.-]/g, ''));
  const decimals = Number(el.dataset.decimals || 0);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  if (!Number.isFinite(target)) return;
  if (reduceMotion) { el.textContent = prefix + fmt(target, decimals) + suffix; return; }
  const dur = 1250;
  const t0 = performance.now();
  function step(now) {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = prefix + fmt(target * eased, decimals) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ------------------------------------------------------------------ audio */
/* Web Audio: river rush under a draft tube, plus the 50 Hz bed of a directly
   coupled generator. Built only after a gesture, so nothing autoplays. */
class TurbineAudio {
  constructor() {
    this.ctx = null;
    this.on = false;
    this.built = false;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(this.ctx.destination);

    // pink-ish noise for falling water
    const len = this.ctx.sampleRate * 3;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.0555;
      b1 = 0.985 * b1 + white * 0.075;
      b2 = 0.92 * b2 + white * 0.1538;
      data[i] = (b0 + b1 + b2) * 0.6;
    }
    this.noise = buf;
  }

  build() {
    if (this.built || !this.ctx) return;
    this.built = true;

    // water: two band-passed noise layers, slowly breathing
    const rush = this.ctx.createBufferSource();
    rush.buffer = this.noise;
    rush.loop = true;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 780;
    bp.Q.value = 0.55;
    const spray = this.ctx.createBufferSource();
    spray.buffer = this.noise;
    spray.loop = true;
    spray.playbackRate.value = 1.7;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 2600;
    const sprayGain = this.ctx.createGain();
    sprayGain.gain.value = 0.032;
    const rushGain = this.ctx.createGain();
    rushGain.gain.value = 0.115;
    rush.connect(bp).connect(rushGain).connect(this.master);
    spray.connect(hp).connect(sprayGain).connect(this.master);

    // a slow swell on the water so it feels like a real tailrace
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 0.035;
    lfo.connect(lfoGain).connect(rushGain.gain);

    // generator: 50 Hz fundamental with a fifth above, gently filtered
    const humBus = this.ctx.createGain();
    humBus.gain.value = 0.055;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;
    humBus.connect(lp).connect(this.master);
    [50, 100, 150].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = i * 3;
      const g = this.ctx.createGain();
      g.gain.value = [0.9, 0.34, 0.12][i];
      osc.connect(g).connect(humBus);
      osc.start();
    });
    const spin = this.ctx.createOscillator();
    spin.frequency.value = 3.4;
    const spinGain = this.ctx.createGain();
    spinGain.gain.value = 0.012;
    spin.connect(spinGain).connect(humBus.gain);

    rush.start();
    spray.start();
    lfo.start();
    spin.start();
  }

  set(on) {
    this.init();
    if (!this.ctx) return false;
    this.build();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.on = on;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(on ? 0.5 : 0.0001, t, on ? 0.45 : 0.22);
    return true;
  }
}

export const turbineAudio = new TurbineAudio();

/* header audio buttons */
$$('[data-audio]').forEach((btn) => {
  btn.setAttribute('aria-pressed', 'false');
  btn.addEventListener('click', () => {
    const next = btn.getAttribute('aria-pressed') !== 'true';
    turbineAudio.set(next);
    btn.setAttribute('aria-pressed', String(next));
    const txt = btn.querySelector('.audio-btn__txt');
    if (txt) txt.textContent = next ? 'Sound on' : 'Sound off';
    toast({
      label: 'Runner hall audio',
      msg: next ? 'Water rush and the 50 Hz generator bed are running.' : 'Audio muted. The hall is silent.',
      tone: next ? 'cyan' : 'amber',
      life: 3200
    });
  });
});

/* ------------------------------------------------------------------ misc */
export function setFill(input) {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const pct = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--fill', pct + '%');
}
$$('input[type="range"]').forEach((input) => {
  setFill(input);
  input.addEventListener('input', () => setFill(input));
});
