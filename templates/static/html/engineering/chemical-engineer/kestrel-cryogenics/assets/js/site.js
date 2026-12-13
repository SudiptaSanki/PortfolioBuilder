/* ==========================================================================
   KESTREL CRYOGENICS — shared behaviour
   header · drawer · toasts · reveal · counters · cryo audio
   ========================================================================== */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const fmt = (n, d = 0) => Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });

/* ------------------------------------------------------------------ header */
const header = $('.site-header');
function onHeaderScroll() {
  if (header) header.classList.toggle('is-solid', window.scrollY > 18);
}
onHeaderScroll();
window.addEventListener('scroll', onHeaderScroll, { passive: true });
$$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

/* ------------------------------------------------------------------ drawer */
const drawer = $('[data-drawer]');
const menuBtns = $$('[data-menu-open]');
if (drawer && menuBtns.length) {
  let lastFocus = null;
  const focusables = () => $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', drawer)
    .filter((el) => el.offsetParent !== null);

  function open() {
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.removeAttribute('inert');
    document.body.classList.add('is-locked');
    menuBtns.forEach((b) => b.setAttribute('aria-expanded', 'true'));
    requestAnimationFrame(() => {
      const first = focusables()[0];
      if (first) first.focus({ preventScroll: true });
    });
  }
  function close(restore = true) {
    drawer.dataset.open = 'false';
    drawer.setAttribute('inert', '');
    document.body.classList.remove('is-locked');
    menuBtns.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
  }

  drawer.setAttribute('inert', '');
  menuBtns.forEach((b) => {
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', open);
  });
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
    if (window.innerWidth > 900 && drawer.dataset.open === 'true') close(false);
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

export function toast({ label = 'Kestrel Cryogenics', msg = '', tone = 'cyan', life = 6000 } = {}) {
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
    el.addEventListener('pointerleave', () => { timer = setTimeout(() => dismissToast(el), 2400); });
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

/* ------------------------------------------------------------------ cryo audio */
/* Web Audio: venting nitrogen (band-passed noise sweep), valve clunk, low
   compressor bed. Created only after a user gesture, so nothing autoplays. */
class CryoAudio {
  constructor() {
    this.ctx = null;
    this.on = false;
    this.bed = null;
  }
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(this.ctx.destination);

    // noise buffer reused by vent + bed
    const len = this.ctx.sampleRate * 2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    this.noiseBuf = buf;
  }
  start() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.on = true;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(0.5, this.ctx.currentTime, 0.4);

    if (!this.bed) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 60;
      const g = this.ctx.createGain();
      g.gain.value = 0.11;
      src.connect(hp).connect(lp).connect(g).connect(this.master);
      src.start();
      this.bed = { src, g };
    }
    return true;
  }
  stop() {
    this.on = false;
    if (!this.ctx) return;
    this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
  }
  vent(intensity = 1) {
    if (!this.on) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.3;
    bp.frequency.setValueAtTime(4200, t);
    bp.frequency.exponentialRampToValueAtTime(900, t + 1.15);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 600;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.30 * intensity, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 1.35);
    src.connect(hp).connect(bp).connect(g).connect(this.master);
    src.start(t, Math.random() * 0.6, 1.4);
    src.stop(t + 1.4);
  }
  valve() {
    if (!this.on) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    // metallic body
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, t);
    osc.frequency.exponentialRampToValueAtTime(64, t + 0.14);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.24, t);
    og.gain.exponentialRampToValueAtTime(0.0005, t + 0.26);
    osc.connect(og);
    og.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.3);
    // seal hiss
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2600;
    bp.Q.value = 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.14, t);
    g.gain.exponentialRampToValueAtTime(0.0004, t + 0.2);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t, 0.1, 0.24);
  }
  beep(freq = 880, dur = 0.09) {
    if (!this.on) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0002, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }
}

export const audio = new CryoAudio();

const soundBtn = $('[data-sound]');
if (soundBtn) {
  soundBtn.addEventListener('click', () => {
    const nowOn = !audio.on;
    if (nowOn) {
      const ok = audio.start();
      if (!ok) { toast({ label: 'Audio', msg: 'This browser has no Web Audio output.', tone: 'amber' }); return; }
      audio.vent(0.9);
      soundBtn.setAttribute('aria-pressed', 'true');
      toast({ label: 'Sound on', msg: 'Cryo vent and valve click enabled. Scroll the plant to hear it.', tone: 'cyan', life: 4200 });
    } else {
      audio.stop();
      soundBtn.setAttribute('aria-pressed', 'false');
    }
    soundBtn.setAttribute('aria-label', nowOn ? 'Mute cryo audio' : 'Play cryo audio');
  });
}

/* play a valve tick on primary control presses when sound is on */
$$('[data-tick]').forEach((el) => el.addEventListener('click', () => audio.valve()));
