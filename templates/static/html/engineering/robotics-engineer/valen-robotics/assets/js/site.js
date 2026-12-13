/* Valen Robotics — shared shell.
   Sticky header, drawer, scroll reveals, toasts, and the servo / stepper bed.
   No dependencies. Every page loads this before its own script. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const fmt = (n, dec = 0) => n.toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec });

/* ---------------------------------------------------------------- header */
function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  let last = window.scrollY;
  const apply = () => {
    header.classList.toggle('is-stuck', window.scrollY > 12);
    if (window.scrollY > 140 && window.scrollY > last + 4) header.classList.add('is-hidden');
    else if (window.scrollY < last - 4 || window.scrollY < 140) header.classList.remove('is-hidden');
    last = window.scrollY;
  };
  apply();
  window.addEventListener('scroll', apply, { passive: true });
}

/* ---------------------------------------------------------------- drawer */
function initDrawer() {
  const drawer = $('[data-drawer]');
  if (!drawer) return;
  const openBtn = $('[data-menu-open]');
  const closeBtn = $('[data-menu-close]');
  const page = document.body;
  let lastFocus = null;

  const focusables = () => $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', drawer)
    .filter((el) => el.offsetParent !== null);

  function open() {
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    page.classList.add('is-locked');
    const first = focusables()[0];
    if (first) setTimeout(() => first.focus(), 60);
  }
  function close() {
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    page.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  openBtn?.addEventListener('click', () => (drawer.dataset.open === 'true' ? close() : open()));
  closeBtn?.addEventListener('click', close);
  $$('[data-drawer-close]', drawer).forEach((a) => a.addEventListener('click', close));
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && drawer.dataset.open === 'true') close();
  });
}

/* --------------------------------------------------------------- reveals */
function initReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const el = en.target;
        const d = Number(el.dataset.reveal || 0);
        setTimeout(() => el.classList.add('is-in'), Math.min(d, 320));
        io.unobserve(el);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el) => io.observe(el));
  setTimeout(() => items.forEach((el) => el.classList.add('is-in')), 3000);
}

/* ---------------------------------------------------------------- toasts */
function toastHost() {
  let host = $('[data-toasts]');
  if (!host) {
    host = document.createElement('div');
    host.className = 'toasts';
    host.dataset.toasts = '';
    host.setAttribute('role', 'status');
    host.setAttribute('aria-live', 'polite');
    document.body.appendChild(host);
  }
  return host;
}

function toast({ title, body = '', tone = 'cyan', code = '', timeout = 4800 }) {
  const host = toastHost();
  const el = document.createElement('div');
  el.className = 'toast toast--' + tone;
  el.innerHTML = `
    <span class="toast-ico" aria-hidden="true"></span>
    <div class="toast-body">
      <p class="toast-title"></p>
      ${body ? '<p class="toast-text"></p>' : ''}
      ${code ? '<p class="toast-code"></p>' : ''}
    </div>
    <button class="toast-x" type="button" aria-label="Dismiss notification">×</button>`;
  el.querySelector('.toast-title').textContent = title;
  if (body) el.querySelector('.toast-text').textContent = body;
  if (code) el.querySelector('.toast-code').textContent = code;
  host.appendChild(el);
  el.querySelector('.toast-x').addEventListener('click', () => dismiss());
  let done = false;
  const timer = setTimeout(dismiss, timeout);
  function dismiss() {
    if (done) return;
    done = true;
    clearTimeout(timer);
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 320);
  }
  el.addEventListener('mouseenter', () => clearTimeout(timer));
  el.addEventListener('mouseleave', () => { if (!done) setTimeout(dismiss, 1800); });
  return el;
}

/* ------------------------------------------------------------------ copy */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
}

/* -------------------------------------------------------------- web audio
   Two beds, mixed in proportion to the page's scroll progress:
   a servo whine (saw through a resonant band-pass) and a stepper hum
   (square pair through a low-pass, gated by an 8 Hz tremolo).            */
const audio = (() => {
  let ctx = null;
  let master = null;
  let nodes = null;
  let enabled = false;
  let level = 0.5;

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    /* servo: two detuned saws, band-passed, opening with speed */
    const servoGain = ctx.createGain();
    servoGain.gain.value = 0.1;
    const servoFilter = ctx.createBiquadFilter();
    servoFilter.type = 'bandpass';
    servoFilter.Q.value = 6.5;
    servoFilter.frequency.value = 1180;
    const sawA = ctx.createOscillator();
    sawA.type = 'sawtooth';
    sawA.frequency.value = 392;
    const sawB = ctx.createOscillator();
    sawB.type = 'sawtooth';
    sawB.frequency.value = 395.5;
    const sawBGain = ctx.createGain();
    sawBGain.gain.value = 0.5;
    sawA.connect(servoFilter);
    sawB.connect(sawBGain).connect(servoFilter);
    servoFilter.connect(servoGain).connect(master);

    /* slow drift on the whine, like a drive hunting for position */
    const drift = ctx.createOscillator();
    drift.frequency.value = 0.23;
    const driftGain = ctx.createGain();
    driftGain.gain.value = 26;
    drift.connect(driftGain).connect(sawA.frequency);
    const drift2 = ctx.createGain();
    drift2.gain.value = 26;
    drift.connect(drift2).connect(sawB.frequency);

    /* stepper: low square pair, tremolo-gated */
    const stepGain = ctx.createGain();
    stepGain.gain.value = 0.16;
    const stepFilter = ctx.createBiquadFilter();
    stepFilter.type = 'lowpass';
    stepFilter.frequency.value = 320;
    const sq = ctx.createOscillator();
    sq.type = 'square';
    sq.frequency.value = 49;
    const sq2 = ctx.createOscillator();
    sq2.type = 'square';
    sq2.frequency.value = 98;
    const sq2Gain = ctx.createGain();
    sq2Gain.gain.value = 0.4;
    sq.connect(stepFilter);
    sq2.connect(sq2Gain).connect(stepFilter);
    stepFilter.connect(stepGain).connect(master);

    const trem = ctx.createOscillator();
    trem.frequency.value = 8.4;
    const tremGain = ctx.createGain();
    tremGain.gain.value = 0.09;
    trem.connect(tremGain).connect(stepGain.gain);

    /* a thin air bed so silence between the two is not dead */
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.22;
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 2400;
    noiseFilter.Q.value = 0.6;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.012;
    noise.connect(noiseFilter).connect(noiseGain).connect(master);

    [sawA, sawB, drift, sq, sq2, trem, noise].forEach((n) => n.start());
    nodes = { sawA, sawB, servoFilter, servoGain, stepGain, stepFilter, noiseGain, driftGain };
    apply();
  }

  function apply() {
    if (!nodes || !ctx || !enabled) return;
    const t = ctx.currentTime;
    const p = clamp(level, 0, 1);
    nodes.sawA.frequency.setTargetAtTime(300 + p * 210, t, 0.35);
    nodes.sawB.frequency.setTargetAtTime(303.5 + p * 214, t, 0.35);
    nodes.servoFilter.frequency.setTargetAtTime(820 + p * 900, t, 0.35);
    nodes.servoGain.gain.setTargetAtTime(0.055 + p * 0.09, t, 0.35);
    nodes.stepGain.gain.setTargetAtTime(0.19 - p * 0.08, t, 0.35);
    nodes.stepFilter.frequency.setTargetAtTime(260 + p * 220, t, 0.35);
    nodes.noiseGain.gain.setTargetAtTime(0.008 + p * 0.012, t, 0.35);
  }

  async function set(on) {
    if (on) {
      if (!ctx) build();
      if (ctx.state === 'suspended') await ctx.resume();
      enabled = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.16, ctx.currentTime, 0.4);
      apply();
    } else if (ctx) {
      enabled = false;
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      setTimeout(() => { if (!enabled && ctx) ctx.suspend(); }, 600);
    }
  }

  return {
    get on() { return enabled; },
    setLevel(v) { level = v; apply(); },
    toggle() { set(!enabled); return enabled; }
  };
})();

function initSound() {
  const buttons = $$('[data-sound]');
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const on = audio.toggle();
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(on)));
      document.documentElement.dataset.audio = on ? 'on' : 'off';
    });
  });
}

/* ---------------------------------------------------------------- startup */
function boot() {
  initHeader();
  initDrawer();
  initReveal();
  initSound();
  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

window.Valen = { toast, copyText, audio, reduceMotion, $, $$, clamp, fmt };
