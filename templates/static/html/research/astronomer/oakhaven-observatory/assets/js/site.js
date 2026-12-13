/* Oakhaven Observatory — the shared shell.
   Sticky header, drawer, scroll reveals, toasts, and the harmonic chime bed.
   Loaded by all four pages before the page's own script. No dependencies. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* ---------------------------------------------------------------- header */
function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  let last = window.scrollY;
  let ticking = false;
  const apply = () => {
    ticking = false;
    header.classList.toggle('is-stuck', window.scrollY > 12);
    if (window.scrollY > 160 && window.scrollY > last + 6) header.classList.add('is-hidden');
    else if (window.scrollY < last - 6 || window.scrollY < 160) header.classList.remove('is-hidden');
    last = window.scrollY;
  };
  apply();
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(apply); }
  }, { passive: true });
}

/* ---------------------------------------------------------------- drawer */
function initDrawer() {
  const drawer = $('[data-drawer]');
  if (!drawer) return;
  const openBtn = $('[data-menu-open]');
  const closeBtn = $('[data-menu-close]');
  let lastFocus = null;

  const focusables = () => $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', drawer)
    .filter((el) => el.offsetParent !== null);

  function open() {
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    openBtn?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    const first = focusables()[0];
    if (first) setTimeout(() => first.focus(), 60);
  }
  function close() {
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    openBtn?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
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
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.dataset.open === 'true') close();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1000 && drawer.dataset.open === 'true') close();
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
      if (!en.isIntersecting) return;
      const el = en.target;
      const d = Number(el.dataset.reveal || 0);
      setTimeout(() => el.classList.add('is-in'), Math.min(d, 320));
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  items.forEach((el) => io.observe(el));
  setTimeout(() => items.forEach((el) => el.classList.add('is-in')), 3200);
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

function toast({ title, body = '', tone = 'mint', code = '', timeout = 5200 }) {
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
  el.addEventListener('mouseleave', () => { if (!done) setTimeout(dismiss, 1900); });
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
   A harmonic chime bed: a low drone (two sines a fifth apart), a breath of
   filtered air, and a struck bell every eight to eleven seconds. The bells
   walk a quartal set (C, F, G, C) so no sequence ever sounds like a melody
   trying to resolve. Nothing is created until the first press.              */
const audio = (() => {
  let ctx = null;
  let master = null;
  let droneGain = null;
  let airGain = null;
  let enabled = false;
  let timer = null;
  const notes = [261.63, 349.23, 392.0, 523.25, 587.33];

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    droneGain = ctx.createGain();
    droneGain.gain.value = 0.055;
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = 240;
    const d1 = ctx.createOscillator();
    d1.type = 'sine';
    d1.frequency.value = 65.41;
    const d2 = ctx.createOscillator();
    d2.type = 'sine';
    d2.frequency.value = 98.0;
    const d2g = ctx.createGain();
    d2g.gain.value = 0.55;
    d1.connect(low);
    d2.connect(d2g).connect(low);
    low.connect(droneGain).connect(master);

    /* slow breathing on the drone */
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.018;
    lfo.connect(lfoGain).connect(droneGain.gain);

    /* air */
    const len = Math.floor(ctx.sampleRate * 2.4);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.6;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1600;
    bp.Q.value = 0.5;
    airGain = ctx.createGain();
    airGain.gain.value = 0.008;
    src.connect(bp).connect(airGain).connect(master);

    [d1, d2, lfo, src].forEach((n) => n.start());
  }

  function bell(freq) {
    if (!ctx || !enabled) return;
    const t = ctx.currentTime;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) pan.pan.value = Math.random() * 1.2 - 0.6;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(0.3, t + 0.012);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);

    const carrier = ctx.createOscillator();
    carrier.type = 'sine';
    carrier.frequency.value = freq;
    const mod = ctx.createOscillator();
    mod.type = 'sine';
    mod.frequency.value = freq * 2.01;
    const modGain = ctx.createGain();
    modGain.gain.setValueAtTime(freq * 1.4, t);
    modGain.gain.exponentialRampToValueAtTime(1, t + 1.6);
    mod.connect(modGain).connect(carrier.frequency);

    const partial = ctx.createOscillator();
    partial.type = 'sine';
    partial.frequency.value = freq * 2.76;
    const partialGain = ctx.createGain();
    partialGain.gain.value = 0.18;

    carrier.connect(out);
    partial.connect(partialGain).connect(out);
    if (pan) out.connect(pan).connect(master); else out.connect(master);
    [carrier, mod, partial].forEach((n) => {
      n.start(t);
      n.stop(t + 3.6);
    });
  }

  function schedule() {
    clearTimeout(timer);
    if (!enabled) return;
    const wait = 7200 + Math.random() * 4200;
    timer = setTimeout(() => {
      if (!enabled) return;
      bell(notes[Math.floor(Math.random() * notes.length)]);
      schedule();
    }, wait);
  }

  async function set(on) {
    if (on) {
      if (!ctx) build();
      if (ctx.state === 'suspended') await ctx.resume();
      enabled = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.2, ctx.currentTime, 0.5);
      bell(notes[1]);
      schedule();
    } else if (ctx) {
      enabled = false;
      clearTimeout(timer);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      setTimeout(() => { if (!enabled && ctx) ctx.suspend(); }, 900);
    }
  }

  return {
    get on() { return enabled; },
    chime() { if (enabled) bell(notes[Math.floor(Math.random() * notes.length)]); },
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
      if (on) toast({ title: 'Chime on', body: 'A low drone and a struck bell every few seconds, mixed under the room.', tone: 'mint' });
    });
  });
}

/* ----------------------------------------------------------------- clock */
function initClock() {
  const el = $('[data-clock]');
  if (!el) return;
  const tick = () => {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    el.innerHTML = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())} <span>local</span>`;
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------------------------------------------------------------- startup */
function boot() {
  initHeader();
  initDrawer();
  initReveal();
  initSound();
  initClock();
  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

window.Oakhaven = { toast, copyText, audio, reduceMotion, $, $$, clamp };
