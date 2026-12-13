/* Meridian Hydrofoil — shared shell: header, drawer, scroll reveals,
   toasts, the turbine / hydrofoil hum, and small utilities. No dependencies. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------------------------------------------------------------- header */
function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  let last = window.scrollY;
  const apply = () => {
    header.classList.toggle('is-stuck', window.scrollY > 12);
    if (window.scrollY > 120 && window.scrollY > last + 4) header.classList.add('is-hidden');
    else if (window.scrollY < last - 4 || window.scrollY < 120) header.classList.remove('is-hidden');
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
  // fail open: nothing may stay invisible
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

function toast({ title, body = '', tone = 'teal', code = '', timeout = 4600 }) {
  const host = toastHost();
  const el = document.createElement('div');
  el.className = 'toast toast--' + tone;
  el.innerHTML = `
    <span class="toast-ico" aria-hidden="true"></span>
    <div class="toast-body">
      <p class="toast-title">${title}</p>
      ${body ? `<p class="toast-text">${body}</p>` : ''}
      ${code ? `<p class="toast-code">${code}</p>` : ''}
    </div>
    <button class="toast-x" type="button" aria-label="Dismiss notification">×</button>`;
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
  el.addEventListener('mouseleave', () => { if (!done) setTimeout(dismiss, 1600); });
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

/* -------------------------------------------------------------- web audio */
const audio = (() => {
  let ctx = null;
  let master = null;
  let nodes = null;
  let enabled = false;
  let mode = 'foil';

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // hydro hum: two low sines with a slow pitch drift
    const humGain = ctx.createGain();
    humGain.gain.value = 0.5;
    const humFilter = ctx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.value = 320;
    humGain.connect(humFilter).connect(master);
    const humA = ctx.createOscillator();
    humA.type = 'sine';
    humA.frequency.value = 52;
    const humB = ctx.createOscillator();
    humB.type = 'triangle';
    humB.frequency.value = 104;
    const humBGain = ctx.createGain();
    humBGain.gain.value = 0.35;
    humA.connect(humGain);
    humB.connect(humBGain).connect(humGain);
    const drift = ctx.createOscillator();
    drift.frequency.value = 0.06;
    const driftGain = ctx.createGain();
    driftGain.gain.value = 3.4;
    drift.connect(driftGain).connect(humA.frequency);
    const drift2 = ctx.createGain();
    drift2.gain.value = 2.2;
    drift.connect(drift2).connect(humB.frequency);

    // turbine whine: saw through a resonant band-pass, with a slow LFO
    const turbGain = ctx.createGain();
    turbGain.gain.value = 0.12;
    const turbFilter = ctx.createBiquadFilter();
    turbFilter.type = 'bandpass';
    turbFilter.Q.value = 3.4;
    turbFilter.frequency.value = 880;
    const turb = ctx.createOscillator();
    turb.type = 'sawtooth';
    turb.frequency.value = 186;
    turb.connect(turbFilter).connect(turbGain).connect(master);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.17;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 14;
    lfo.connect(lfoGain).connect(turb.frequency);

    // hull hiss: filtered noise bed
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099;
      b1 = 0.963 * b1 + w * 0.2965;
      b2 = 0.57 * b2 + w * 1.0526;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.16;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.1;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 900;
    noise.connect(noiseFilter).connect(noiseGain).connect(master);

    [humA, humB, drift, turb, lfo, noise].forEach((n) => n.start());
    nodes = { humA, humB, turb, turbFilter, turbGain, humGain, noiseGain, noiseFilter };
    applyMode();
  }

  function applyMode() {
    if (!nodes || !ctx || !enabled) return;
    const t = ctx.currentTime;
    const foil = mode === 'foil';
    nodes.humA.frequency.setTargetAtTime(foil ? 63 : 41, t, 0.5);
    nodes.humB.frequency.setTargetAtTime(foil ? 126 : 82, t, 0.5);
    nodes.turb.frequency.setTargetAtTime(foil ? 214 : 132, t, 0.5);
    nodes.turbFilter.frequency.setTargetAtTime(foil ? 1240 : 640, t, 0.5);
    nodes.turbGain.gain.setTargetAtTime(foil ? 0.16 : 0.06, t, 0.5);
    nodes.humGain.gain.setTargetAtTime(foil ? 0.34 : 0.6, t, 0.5);
    nodes.noiseGain.gain.setTargetAtTime(foil ? 0.045 : 0.15, t, 0.5);
    nodes.noiseFilter.frequency.setTargetAtTime(foil ? 1500 : 520, t, 0.5);
  }

  async function set(on) {
    if (on) {
      if (!ctx) build();
      if (ctx.state === 'suspended') await ctx.resume();
      enabled = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.15, ctx.currentTime, 0.4);
      applyMode();
    } else if (ctx) {
      enabled = false;
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      setTimeout(() => { if (!enabled && ctx) ctx.suspend(); }, 600);
    }
  }

  return {
    get on() { return enabled; },
    setMode(m) { mode = m; applyMode(); },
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

window.Meridian = { toast, copyText, audio, reduceMotion, $, $$ };
