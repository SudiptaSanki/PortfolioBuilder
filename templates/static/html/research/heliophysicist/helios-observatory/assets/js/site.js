/* Helios Observatory — one script for four pages.
   Each module looks for its own hooks, so the same file runs everywhere. */

import { CUTOUTS } from './cutouts.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const safe = (fn) => { try { fn(); } catch (err) { console.error('[helios]', err); } };

/* ------------------------------------------------------------------ clock */
function initClock() {
  const els = $$('[data-utc]');
  if (!els.length) return;
  const paint = () => {
    const d = new Date();
    const hh = String(d.getUTCHours()).padStart(2, '0');
    const mm = String(d.getUTCMinutes()).padStart(2, '0');
    els.forEach((el) => { el.textContent = `${hh}:${mm} UTC`; });
  };
  paint();
  setInterval(paint, 20000);
}

/* ----------------------------------------------------------------- drawer */
function initDrawer() {
  const btn = $('[data-menu-open]');
  const drawer = $('[data-drawer]');
  if (!btn || !drawer) return;
  let lastFocus = null;

  const open = () => {
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.removeAttribute('aria-hidden');
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('is-locked');
    const first = drawer.querySelector('a, button');
    if (first) first.focus({ preventScroll: true });
  };
  const close = (restore = true) => {
    if (drawer.dataset.open !== 'true') return;
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('is-locked');
    if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
  };

  btn.addEventListener('click', () => (drawer.dataset.open === 'true' ? close() : open()));
  $$('[data-drawer-close]', drawer).forEach((a) => a.addEventListener('click', () => close(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab' && drawer.dataset.open === 'true') {
      const items = $$('a[href], button:not([disabled])', drawer);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  matchMedia('(min-width: 1025px)').addEventListener('change', (e) => { if (e.matches) close(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1024) close(false); });
}

/* ------------------------------------------------------------------ audio */
function initSound() {
  const btns = $$('[data-sound]');
  if (!btns.length) return;
  let ctx = null, master = null;
  let on = false;

  const build = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = 54;
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 81; o2.detune.value = 7;
    const g2 = ctx.createGain(); g2.gain.value = 0.32;

    const len = Math.floor(ctx.sampleRate * 4);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.018 * white) / 1.018;
      data[i] = last * 3.2;
    }
    const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 0.7;
    const ng = ctx.createGain(); ng.gain.value = 0.24;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 190;
    lfo.connect(lfoGain);
    lfoGain.connect(bp.frequency);

    o1.connect(master);
    o2.connect(g2); g2.connect(master);
    noise.connect(bp); bp.connect(ng); ng.connect(master);
    o1.start(); o2.start(); noise.start(); lfo.start();
    return true;
  };

  const setState = (next) => {
    on = next;
    btns.forEach((b) => b.setAttribute('aria-pressed', String(on)));
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(on ? 0.055 : 0.0001, ctx.currentTime, on ? 0.5 : 0.25);
  };

  btns.forEach((b) => b.addEventListener('click', () => {
    if (!ctx && !build()) return;
    setState(!on);
  }));

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (on) ctx.resume();
  });
}

/* ----------------------------------------------------------------- toasts */
function toast({ title = 'Station alert', body = '', tone = 'amber', ttl = 7000 }) {
  const host = $('[data-toasts]');
  if (!host) return null;
  while (host.children.length >= 3) host.removeChild(host.firstElementChild);
  const el = document.createElement('div');
  el.className = 'toast';
  el.dataset.tone = tone;
  el.setAttribute('role', 'status');
  const time = new Date().toISOString().slice(11, 16);
  el.innerHTML = `<div class="toast-head">${title}<i>${time} UTC</i></div>
    <p>${body}</p>
    <button class="toast-x" type="button" aria-label="Dismiss alert">
      <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M1 1l9 9M10 1l-9 9" stroke="currentColor" stroke-width="1.2"/></svg>
    </button>`;
  host.appendChild(el);

  let timer = null;
  const dismiss = () => {
    if (!el.isConnected) return;
    clearTimeout(timer);
    el.dataset.out = 'true';
    setTimeout(() => el.remove(), 300);
  };
  el.querySelector('.toast-x').addEventListener('click', dismiss);
  const start = () => { clearTimeout(timer); timer = setTimeout(dismiss, ttl); };
  el.addEventListener('pointerenter', () => clearTimeout(timer));
  el.addEventListener('pointerleave', start);
  el.addEventListener('focusin', () => clearTimeout(timer));
  el.addEventListener('focusout', start);
  start();
  return el;
}

/* ---------------------------------------------------------------- reveal */
function initReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (REDUCED || !('IntersectionObserver' in window)) { items.forEach((i) => i.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  items.forEach((i) => io.observe(i));
}

/* ------------------------------------------------------------ hero wipe */
function initHeroWipe() {
  const stage = $('[data-hero-stage]');
  if (!stage) return;
  const euv = $('[data-euv]');
  const handle = $('[data-wipe-handle]');
  const line = $('[data-seam-line]');
  const tickTop = $('[data-seam-tick="top"]');
  const tickBot = $('[data-seam-tick="bot"]');
  const pct = $('[data-wipe-pct]');
  const layerRead = $('[data-layer-read]');
  const K = 0.287;          // CSS slope of the seam (x per y, in fractions)
  const SLANT = 14.35;      // seam travel from top to bottom, in % of width
  let xm = 54;

  function apply(value, announce = true) {
    xm = clamp(value, 20, 80);
    const top = xm + SLANT;
    const bot = xm - SLANT;
    stage.style.setProperty('--seam', xm + '%');
    if (euv) euv.style.clipPath = `polygon(${top}% 0, 100% 0, 100% 100%, ${bot}% 100%)`;
    if (line) { line.setAttribute('x1', top.toFixed(2)); line.setAttribute('x2', bot.toFixed(2)); }
    if (tickTop) tickTop.setAttribute('x', (top - 0.6).toFixed(2));
    if (tickBot) tickBot.setAttribute('x', (bot - 0.6).toFixed(2));
    const share = Math.round(100 - ((xm - 20) / 60) * 100);
    if (pct) pct.innerHTML = `<b>${share}</b>% EUV`;
    if (handle) {
      handle.setAttribute('aria-valuenow', String(share));
      handle.setAttribute('aria-valuetext', `${share} percent extreme-UV`);
    }
    if (layerRead) layerRead.textContent = share > 58 ? 'Extreme-UV · 171 Å' : share < 42 ? 'Optical · white light' : 'Split · both bands';
    const seam = (xm / 100 + 0.5 * K) / (1 + K);
    if (announce) document.dispatchEvent(new CustomEvent('helios:wipe', { detail: { seam, share } }));
  }

  const fromClientX = (clientX) => {
    const box = stage.getBoundingClientRect();
    return ((clientX - box.left) / box.width) * 100;
  };

  let dragging = false;
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button:not([data-wipe-handle])')) return;
    dragging = true;
    stage.setPointerCapture?.(e.pointerId);
    document.body.classList.add('is-wiping');
    apply(fromClientX(e.clientX));
    e.preventDefault();
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    apply(fromClientX(e.clientX));
  });
  const stop = () => { dragging = false; document.body.classList.remove('is-wiping'); };
  window.addEventListener('pointerup', stop);
  window.addEventListener('pointercancel', stop);

  handle?.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 8 : 3;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { apply(xm - step); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { apply(xm + step); e.preventDefault(); }
    else if (e.key === 'Home') { apply(20); e.preventDefault(); }
    else if (e.key === 'End') { apply(80); e.preventDefault(); }
  });

  apply(54, true);

  // reveal the seam on first paint, then leave it to the visitor
  if (!REDUCED) {
    let start = null;
    const from = 34, to = 54;
    const run = (ts) => {
      if (start === null) start = ts;
      const t = Math.min(1, (ts - start) / 1100);
      const eased = 1 - Math.pow(1 - t, 3);
      apply(from + (to - from) * eased, false);
      if (t < 1) requestAnimationFrame(run);
      else apply(to, true);
    };
    apply(from, false);
    requestAnimationFrame(run);
  }
}

/* --------------------------------------------------------------- gauge */
function initFlux() {
  const section = $('[data-gauge-section]');
  if (!section) return;
  const fill = $('[data-gauge-fill]');
  const valueEl = $('[data-gauge-value]');
  const classEl = $('[data-gauge-class]');
  const stateEl = $('[data-gauge-state]');
  const body = $('[data-gauge-body]');
  let warnedAt = 0;

  const classOf = (f) => {
    if (f >= 1e-4) return ['X', Math.round((f / 1e-4) * 10) / 10];
    if (f >= 1e-5) return ['M', Math.round((f / 1e-5) * 10) / 10];
    if (f >= 1e-6) return ['C', Math.round((f / 1e-6) * 10) / 10];
    if (f >= 1e-7) return ['B', Math.round((f / 1e-7) * 10) / 10];
    return ['A', Math.round((f / 1e-8) * 10) / 10];
  };
  const exp = (f) => {
    const e = Math.floor(Math.log10(f));
    const m = f / Math.pow(10, e);
    return `${m.toFixed(1)} × 10<sup>${e}</sup>`;
  };

  let last = -1;
  const paint = () => {
    const box = section.getBoundingClientRect();
    const span = Math.max(1, box.height - window.innerHeight);
    const t = clamp(-box.top / span, 0, 1);
    const shown = Math.max(t, 0.18);
    if (Math.abs(t - last) < 0.0015) return;
    last = t;

    const logF = -7 + shown * 4;
    const flux = Math.pow(10, logF);
    if (fill) fill.style.width = (shown * 100).toFixed(2) + '%';
    if (valueEl) valueEl.innerHTML = exp(flux);
    const [letter, num] = classOf(flux);
    if (classEl) {
      classEl.textContent = `Class ${letter}${num.toFixed(1)}`;
      classEl.dataset.class = letter;
    }
    if (stateEl) stateEl.textContent = (letter === 'M' || letter === 'X') ? `${letter}-class · warning raised` : 'Quiet · no alert';
    if (body) body.setAttribute('aria-label', `Solar X-ray flux gauge, currently class ${letter}${num.toFixed(1)}`);

    if (flux >= 1e-5 && Date.now() - warnedAt > 20000) {
      warnedAt = Date.now();
      toast({
        title: 'Flare warning · M-class',
        body: `Whole-disk flux at ${flux.toExponential(1).replace('e-', ' × 10⁻')} W m⁻². E4 is holding 171 Å; Dome C has the slit open.`,
        tone: 'amber'
      });
    }
  };

  paint();
  window.addEventListener('scroll', paint, { passive: true });
  window.addEventListener('resize', paint);
  $('[data-toast-flare]')?.addEventListener('click', () => {
    toast({
      title: 'Test alert · X1.0',
      body: 'This is how a flare warning arrives at the gate desk. The real alert carries the region number and the class letter.',
      tone: 'amber'
    });
  });
}

/* --------------------------------------------------------------- galaxy */
function initGalaxy() {
  const stage = $('[data-galaxy]');
  if (!stage) return;
  const base = $('#galaxyBase');
  const deep = $('#galaxyDeep');
  if (!base || !deep) return;
  const label = $('[data-galaxy-label]');
  const ring = $('[data-galaxy-ring]');

  const targets = [
    { x: 22, y: 31, name: 'M104 · Sombrero', meta: '9.6 Mpc · Sa' },
    { x: 74, y: 26, name: 'M87 · Virgo', meta: '16.4 Mpc · E0' },
    { x: 64, y: 74, name: 'Centaurus A', meta: '3.8 Mpc · S0' },
    { x: 16, y: 76, name: 'Field HX-04', meta: '2.1 Gpc · blank' }
  ];

  let seed = 20261209;
  const rand = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  let W = 1, H = 1, dpr = 1;

  const prep = (cv) => {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    return c;
  };

  function drawBase() {
    const c = prep(base);
    c.clearRect(0, 0, W, H);
    const bg = c.createRadialGradient(W * 0.55, H * 0.45, 0, W * 0.55, H * 0.45, Math.max(W, H) * 0.8);
    bg.addColorStop(0, '#070C1A');
    bg.addColorStop(1, '#02040C');
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);

    // milky band
    c.save();
    c.translate(W * 0.5, H * 0.5);
    c.rotate(-0.38);
    for (let i = 0; i < 1500; i++) {
      const x = (rand() - 0.5) * W * 1.35;
      const spread = (rand() + rand() + rand() - 1.5) / 1.5;
      const y = spread * H * 0.19;
      const a = 0.05 + rand() * 0.22;
      c.fillStyle = `rgba(${180 + rand() * 50}, ${190 + rand() * 40}, ${225}, ${a})`;
      c.fillRect(x, y, 0.9, 0.9);
    }
    c.restore();

    for (let i = 0; i < 760; i++) {
      const x = rand() * W, y = rand() * H;
      const r = rand() * 1.25 + 0.25;
      const a = 0.28 + Math.pow(rand(), 2) * 0.72;
      const warm = rand() > 0.82;
      c.fillStyle = warm ? `rgba(255,214,170,${a})` : `rgba(214,226,245,${a})`;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    // a handful of bright stars with spikes
    for (let i = 0; i < 15; i++) {
      const x = rand() * W, y = rand() * H, s = 4 + rand() * 9;
      c.strokeStyle = 'rgba(226,232,240,.5)';
      c.lineWidth = 0.6;
      c.beginPath();
      c.moveTo(x - s, y); c.lineTo(x + s, y);
      c.moveTo(x, y - s); c.lineTo(x, y + s);
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,.9)';
      c.beginPath(); c.arc(x, y, 1.4, 0, Math.PI * 2); c.fill();
    }
  }

  function spiral(c, x, y, r, rot, hueA, hueB) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.scale(1, 0.42);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, hueB);
    g.addColorStop(0.35, hueA);
    g.addColorStop(1, 'rgba(4,7,18,0)');
    c.fillStyle = g;
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(240,232,255,.55)';
    c.lineWidth = 1;
    for (let arm = 0; arm < 2; arm++) {
      c.beginPath();
      for (let i = 0; i < 60; i++) {
        const t = i / 60;
        const a = arm * Math.PI + t * 4.2;
        const rr = r * (0.12 + t * 0.86);
        const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
    }
    c.restore();
  }

  function drawDeep() {
    const c = prep(deep);
    c.clearRect(0, 0, W, H);

    // nebula wash
    for (let i = 0; i < 7; i++) {
      const x = rand() * W, y = rand() * H, r = Math.min(W, H) * (0.16 + rand() * 0.35);
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      const hue = rand() > 0.5 ? '139,92,246' : '34,211,238';
      g.addColorStop(0, `rgba(${hue},${0.55 + rand() * 0.25})`);
      g.addColorStop(.65, `rgba(${hue},.16)`);
      g.addColorStop(1, `rgba(${hue},0)`);
      c.fillStyle = g;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }

    // dust lane
    c.save();
    c.translate(W * 0.55, H * 0.52);
    c.rotate(0.42);
    const dg = c.createLinearGradient(-W * 0.5, 0, W * 0.5, 0);
    dg.addColorStop(0, 'rgba(2,4,12,0)');
    dg.addColorStop(0.45, 'rgba(2,4,12,.85)');
    dg.addColorStop(1, 'rgba(2,4,12,0)');
    c.fillStyle = dg;
    c.fillRect(-W * 0.6, -H * 0.03, W * 1.2, H * 0.06);
    c.restore();

    spiral(c, W * 0.34, H * 0.58, Math.min(W, H) * 0.26, -0.5, 'rgba(150,116,250,.85)', 'rgba(255,244,224,1)');
    spiral(c, W * 0.72, H * 0.3, Math.min(W, H) * 0.18, 0.9, 'rgba(120,170,255,.8)', 'rgba(240,248,255,1)');
    spiral(c, W * 0.58, H * 0.78, Math.min(W, H) * 0.12, 0.2, 'rgba(190,150,255,.7)', 'rgba(255,232,200,.95)');

    for (let i = 0; i < 1800; i++) {
      const x = rand() * W, y = rand() * H;
      const r = rand() * 1.1 + 0.2;
      c.fillStyle = `rgba(232,238,255,${0.25 + Math.pow(rand(), 2) * 0.75})`;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
  }

  function resize() {
    const box = stage.getBoundingClientRect();
    W = Math.max(1, box.width);
    H = Math.max(1, box.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    seed = 20261209;
    drawBase();
    drawDeep();
  }

  function move(px, py, quiet) {
    const x = clamp(px, 0, 100), y = clamp(py, 0, 100);
    stage.style.setProperty('--mx', x + '%');
    stage.style.setProperty('--my', y + '%');
    const near = targets.reduce((best, t) => {
      const d = Math.hypot(t.x - x, t.y - y);
      return d < best.d ? { d, t } : best;
    }, { d: Infinity, t: null });
    if (label) {
      const t = near.t;
      label.innerHTML = t ? `${t.name}<i>${t.meta}</i>` : `HX-04 · ${x.toFixed(0)}h ${y.toFixed(0)}d<i>412 s · composite</i>`;
    }
    stage.classList.toggle('is-near', near.d < 16);
    if (ring) ring.style.opacity = quiet ? '0' : '1';
  }

  stage.addEventListener('pointermove', (e) => {
    const b = stage.getBoundingClientRect();
    move(((e.clientX - b.left) / b.width) * 100, ((e.clientY - b.top) / b.height) * 100);
  });
  stage.addEventListener('pointerdown', (e) => {
    const b = stage.getBoundingClientRect();
    move(((e.clientX - b.left) / b.width) * 100, ((e.clientY - b.top) / b.height) * 100);
    stage.focus({ preventScroll: true });
  });
  let kx = 50, ky = 50;
  stage.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 12 : 5;
    if (e.key === 'ArrowLeft') kx -= step;
    else if (e.key === 'ArrowRight') kx += step;
    else if (e.key === 'ArrowUp') ky -= step;
    else if (e.key === 'ArrowDown') ky += step;
    else if (e.key === 'Home') { kx = 50; ky = 50; }
    else return;
    e.preventDefault();
    move(kx, ky);
  });
  stage.addEventListener('pointerleave', () => { if (ring) ring.style.opacity = '0'; });

  resize();
  if ('ResizeObserver' in window) new ResizeObserver(() => resize()).observe(stage);
  else window.addEventListener('resize', resize);
  move(50, 50);
}

/* -------------------------------------------------------------- ledger */
function initLedger() {
  const rows = $$('[data-ledger] .ledger-btn');
  if (!rows.length) return;
  rows.forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      rows.forEach((other) => {
        if (other === btn) return;
        other.setAttribute('aria-expanded', 'false');
        const p = document.getElementById(other.getAttribute('aria-controls'));
        if (p) p.style.height = '0px';
      });
      btn.setAttribute('aria-expanded', String(!open));
      if (panel) panel.style.height = open ? '0px' : panel.scrollHeight + 'px';
    });
  });
  window.addEventListener('resize', () => {
    rows.forEach((btn) => {
      const p = document.getElementById(btn.getAttribute('aria-controls'));
      if (p && btn.getAttribute('aria-expanded') === 'true') p.style.height = p.scrollHeight + 'px';
    });
  });
}

/* --------------------------------------------------------------- flares */
const FLARES = [
  { id: 'fx01', cls: 'X', num: 2.4, rank: 4, flux: 2.4e-4, name: 'Double-ribbon eruption', region: 'AR 3402', peak: '09 Dec · 18:12 UTC', duration: '34 min', pos: 'S12 W38', inst: 'C1 + E4', frames: 96,
    note: 'Two ribbons separate along the neutral line while the arcade fills between the footpoints. The kernel saturates the 171 Å channel for four frames, so the plate is stacked from the short exposures.' },
  { id: 'fx02', cls: 'M', num: 5.8, rank: 3, flux: 5.8e-5, name: 'Cusp loop arcade', region: 'AR 3402', peak: '09 Dec · 07:44 UTC', duration: '22 min', pos: 'S11 W52', inst: 'E4', frames: 312,
    note: 'A cusp sits above the polarity inversion line for eleven minutes before it opens. The loops are drawn from the 171 Å stack, eight frames apart.' },
  { id: 'fx03', cls: 'C', num: 3.2, rank: 2, flux: 3.2e-6, name: 'Footpoint brightening', region: 'AR 3396', peak: '08 Dec · 23:10 UTC', duration: '9 min', pos: 'N18 E64', inst: 'E4 + H-alpha', frames: 88,
    note: 'A small two-ribbon event in the network. It barely clears C3, but both footpoints flare at once, which the patrol camera caught cleanly.' },
  { id: 'fx04', cls: 'S', num: 0, rank: 2, flux: 0, name: 'Umbra and penumbra', region: 'AR 3402', peak: '08 Dec · 16:00 UTC', duration: '—', pos: 'S12 W30', inst: 'MAG-2 + C1', frames: 1,
    note: 'The main spot of the region, drawn from the continuum frame: umbra at 2,900 K inside a penumbra of radial filaments. The outer bright ring is faculae.' },
  { id: 'fx05', cls: 'S', num: 0, rank: 2, flux: 0, name: 'Bipolar pair', region: 'AR 3399', peak: '07 Dec · 12:20 UTC', duration: '—', pos: 'N06 E22', inst: 'MAG-2', frames: 1,
    note: 'Two spots of opposite polarity sharing one penumbral field. The loops between them are drawn from the magnetogram, not the image.' },
  { id: 'fx06', cls: 'X', num: 9.4, rank: 4, flux: 9.4e-4, name: 'Limb spray', region: 'AR 3405', peak: '07 Dec · 02:31 UTC', duration: '51 min', pos: 'S24 W90', inst: 'C1', frames: 640,
    note: 'The largest event of the run. It erupted over the west limb, so the footpoints are hidden and only the spray and the shock are visible. The coronagraph ran a special 1 s cadence.' },
  { id: 'fx07', cls: 'M', num: 2.0, rank: 3, flux: 2.0e-5, name: 'Sigmoid', region: 'AR 3398', peak: '06 Dec · 16:05 UTC', duration: '18 min', pos: 'N14 W12', inst: 'E4', frames: 270,
    note: 'An S-shaped bundle of hot loops that unwinds as it erupts. The top of the S leaves the frame at 171 Å and reappears in the C1 field two hours later.' },
  { id: 'fx08', cls: 'C', num: 1.4, rank: 2, flux: 1.4e-6, name: 'Network microflare', region: 'AR 3396', peak: '06 Dec · 09:52 UTC', duration: '6 min', pos: 'N19 E70', inst: 'E4', frames: 90,
    note: 'One bright point in the chromospheric network, held for six minutes. Small events like this account for most of the quiet-Sun heating budget.' },
  { id: 'fx09', cls: 'S', num: 0, rank: 2, flux: 0, name: 'Light bridge', region: 'AR 3402', peak: '05 Dec · 22:10 UTC', duration: '—', pos: 'S12 W26', inst: 'C1', frames: 1,
    note: 'A bright bridge crosses the umbra, the signature of a spot that is decaying. Compare it with plate 04, taken three days earlier.' },
  { id: 'fx10', cls: 'C', num: 6.1, rank: 2, flux: 6.1e-6, name: 'Coronal rain', region: 'AR 3401', peak: '05 Dec · 21:18 UTC', duration: '27 min', pos: 'S02 E40', inst: 'E4', frames: 405,
    note: 'Cool plasma condenses at the loop tops and falls along the legs. The droplets are 2–4 arcseconds across and move at about 60 km/s.' },
  { id: 'fx11', cls: 'X', num: 1.1, rank: 4, flux: 1.1e-4, name: 'White-light kernel', region: 'AR 3405', peak: '05 Dec · 04:40 UTC', duration: '19 min', pos: 'S22 W74', inst: 'C1', frames: 190,
    note: 'A rare white-light flare: the kernel is visible in the continuum, not only in the chromospheric lines. It sits on the same region that produced the limb spray two days later.' },
  { id: 'fx12', cls: 'M', num: 4.6, rank: 3, flux: 4.6e-5, name: 'Jet curtain', region: 'AR 3394', peak: '04 Dec · 13:27 UTC', duration: '15 min', pos: 'N24 E80', inst: 'E4 + C1', frames: 180,
    note: 'A collimated jet from a small pore, fanning into a curtain at 40 Mm. Jets like this one feed the slow solar wind above the poles.' },
  { id: 'fx13', cls: 'S', num: 0, rank: 2, flux: 0, name: 'Delta complex', region: 'AR 3405', peak: '04 Dec · 08:00 UTC', duration: '—', pos: 'S22 W62', inst: 'MAG-2', frames: 1,
    note: 'Four umbrae share one penumbra, with opposite polarities closer than 2 arcseconds. This is the configuration that produced the run’s two X-class events.' },
  { id: 'fx14', cls: 'M', num: 1.2, rank: 3, flux: 1.2e-5, name: 'Anemone loops', region: 'AR 3397', peak: '03 Dec · 20:06 UTC', duration: '24 min', pos: 'N18 E34', inst: 'E4', frames: 360,
    note: 'A central spot with loops radiating in every direction, like an anemone. The pattern appears when a pore emerges inside an existing field.' },
  { id: 'fx15', cls: 'M', num: 3.4, rank: 3, flux: 3.4e-5, name: 'Post-flare arcade', region: 'AR 3401', peak: '02 Dec · 11:33 UTC', duration: '41 min', pos: 'S04 E52', inst: 'E4', frames: 615,
    note: 'The arcade after an M3.4, cooling from 8 MK to 2 MK. The two bright footpoint kernels are the last thing to fade.' },
  { id: 'fx16', cls: 'S', num: 0, rank: 2, flux: 0, name: 'Pore group', region: 'AR 3399', peak: '01 Dec · 17:15 UTC', duration: '—', pos: 'N05 E10', inst: 'C1', frames: 1,
    note: 'Small pores without penumbrae, the first stage of a new active region. Three days later this group grew into the pair on plate 05.' }
];

function initFlares() {
  const grid = $('[data-plates]');
  if (!grid) return;
  const empty = $('[data-empty]');
  const pager = $('[data-pager]');
  const pagerBtns = $('[data-pager-btns]');
  const pageNow = $('[data-page-now]');
  const pageTotal = $('[data-page-total]');
  const pageRange = $('[data-page-range]');
  const countEl = $('[data-filter-count]');
  const chips = $$('[data-chip]');
  const classRange = $('[data-class-range]');
  const fluxRange = $('[data-flux-range]');
  const classOut = $('[data-class-out]');
  const fluxOut = $('[data-flux-out]');
  const statCount = $('[data-stat-count]');
  const sheet = $('[data-sheet]');

  const PAGE = 8;
  const state = { chip: 'all', floorRank: 0, minFlux: 0, page: 1, list: [] };
  const LETTERS = ['A', 'B', 'C', 'M', 'X'];
  let lastFocus = null;

  const fluxAt = (v) => (v <= 0 ? 0 : Math.pow(10, -7 + (v / 100) * 4));
  const fmtFlux = (f) => (f <= 0 ? 'sunspot' : f.toExponential(1).replace('e-', ' × 10⁻') + ' W m⁻²');

  function compute() {
    state.list = FLARES.filter((f) => {
      if (state.chip !== 'all' && f.cls !== state.chip) return false;
      if (f.rank < state.floorRank) return false;
      if (state.minFlux > 0 && f.flux < state.minFlux) return false;
      return true;
    });
    const pages = Math.max(1, Math.ceil(state.list.length / PAGE));
    state.page = clamp(state.page, 1, pages);
  }

  function plateHTML(f, i) {
    const idx = String(FLARES.indexOf(f) + 1).padStart(2, '0');
    return `<article class="plate" data-plate="${f.id}">
      <div class="plate-art" aria-hidden="true">${CUTOUTS[f.id] || ''}</div>
      <div class="plate-meta">
        <div class="plate-top">
          <span class="plate-idx">${idx}</span>
          <span class="plate-class" data-class="${f.cls}">${f.cls === 'S' ? 'S · spot' : f.cls + f.num.toFixed(1)}</span>
          <span class="plate-idx" style="margin-left:auto">${f.peak.split(' · ')[0]}</span>
        </div>
        <h3 class="plate-name">${f.name}</h3>
        <p class="plate-sub"><span>${f.region}</span><span>${f.duration === '—' ? 'continuum' : f.duration}</span><span>${f.frames} fr</span></p>
      </div>
      <button class="plate-hit" type="button" data-open="${f.id}" aria-label="Open ${f.cls === 'S' ? 'sunspot' : f.cls + f.num.toFixed(1)} plate, ${f.name}">
        <span>Open plate</span>
      </button>
    </article>`;
  }

  function renderSkeletons() {
    grid.innerHTML = Array.from({ length: 8 }).map(() => `
      <article class="plate plate--skel" aria-hidden="true">
        <div class="sk sk-art"></div>
        <div class="sk sk-line"></div>
        <div class="sk sk-line short"></div>
      </article>`).join('');
    if (empty) empty.dataset.show = 'false';
    if (pager) pager.style.visibility = 'hidden';
  }

  function render() {
    if (pager) pager.style.visibility = '';
    const start = (state.page - 1) * PAGE;
    const slice = state.list.slice(start, start + PAGE);
    grid.innerHTML = slice.map(plateHTML).join('');
    if (empty) empty.dataset.show = state.list.length ? 'false' : 'true';
    grid.style.display = state.list.length ? '' : 'none';
    const pages = Math.max(1, Math.ceil(state.list.length / PAGE));
    if (countEl) countEl.textContent = state.list.length;
    if (statCount) statCount.textContent = state.list.length;
    if (pageNow) pageNow.textContent = state.page;
    if (pageTotal) pageTotal.textContent = pages;
    if (pageRange) {
      const a = state.list.length ? start + 1 : 0;
      const b = Math.min(state.list.length, start + PAGE);
      pageRange.textContent = `${String(a).padStart(2, '0')}–${String(b).padStart(2, '0')}`;
    }
    if (pagerBtns) {
      pagerBtns.innerHTML = '';
      const mk = (label, page, dis, wide) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pg' + (wide ? ' pg--wide' : '');
        b.textContent = label;
        if (dis) b.disabled = true;
        if (page === state.page && !wide) b.setAttribute('aria-current', 'page');
        if (wide) b.setAttribute('aria-label', label === '←' ? 'Previous page' : 'Next page');
        b.addEventListener('click', () => { state.page = page; render(); grid.scrollIntoView({ block: 'start', behavior: REDUCED ? 'auto' : 'smooth' }); });
        pagerBtns.appendChild(b);
      };
      mk('←', state.page - 1, state.page <= 1, true);
      for (let p = 1; p <= pages; p++) mk(String(p), p, false, false);
      mk('→', state.page + 1, state.page >= pages, true);
    }
  }

  function openSheet(id) {
    const item = FLARES.find((f) => f.id === id);
    if (!item || !sheet) return;
    const fill = (sel, text) => { const el = $(sel, sheet); if (el) el.textContent = text; };
    const art = $('[data-sheet-art]', sheet);
    $('[data-sheet-ref]', sheet).textContent = `Plate ${String(FLARES.indexOf(item) + 1).padStart(2, '0')} / 16`;
    if (art) art.innerHTML = CUTOUTS[item.id];
    $('[data-sheet-class]', sheet).textContent = item.cls === 'S' ? 'S · sunspot' : item.cls + item.num.toFixed(1);
    fill('[data-sheet-region]', item.region);
    fill('[data-sheet-title]', item.name);
    fill('[data-sheet-desc]', item.note);
    fill('[data-sheet-peak]', item.peak);
    fill('[data-sheet-duration]', item.duration === '—' ? 'continuum frame' : item.duration);
    fill('[data-sheet-pos]', item.pos);
    fill('[data-sheet-inst]', item.inst);
    fill('[data-sheet-frames]', item.frames === 1 ? 'single frame' : item.frames + ' frames');
    if (sheet.dataset.open !== 'true') lastFocus = document.activeElement;
    sheet.dataset.open = 'true';
    sheet.removeAttribute('aria-hidden');
    document.body.classList.add('is-locked');
    const closeBtn = $('[data-sheet-close]', sheet);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeSheet() {
    if (!sheet || sheet.dataset.open !== 'true') return;
    sheet.dataset.open = 'false';
    sheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open]');
    if (btn) openSheet(btn.getAttribute('data-open'));
  });

  if (sheet) {
    $('[data-sheet-close]', sheet)?.addEventListener('click', closeSheet);
    sheet.addEventListener('pointerdown', (e) => { if (e.target === sheet) closeSheet(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSheet();
      if (e.key === 'Tab' && sheet.dataset.open === 'true') {
        const items = $$('a[href], button:not([disabled])', sheet);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    $('[data-sheet-next]', sheet)?.addEventListener('click', () => {
      const visible = state.list;
      if (!visible.length) return;
      const cur = $('[data-sheet-title]', sheet).textContent;
      const i = visible.findIndex((f) => f.name === cur);
      const next = visible[(i + 1 + visible.length) % visible.length];
      openSheet(next.id);
    });
  }

  chips.forEach((chip) => chip.addEventListener('click', () => {
    state.chip = chip.getAttribute('data-chip');
    state.page = 1;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    compute(); render();
  }));

  classRange?.addEventListener('input', () => {
    state.floorRank = Number(classRange.value);
    if (classOut) classOut.textContent = LETTERS[state.floorRank];
    state.page = 1; compute(); render();
  });

  fluxRange?.addEventListener('input', () => {
    const v = Number(fluxRange.value);
    state.minFlux = fluxAt(v);
    if (fluxOut) fluxOut.textContent = v <= 0 ? 'any' : `10${sup(Math.round(-7 + (v / 100) * 4))}`;
    state.page = 1; compute(); render();
  });

  function sup(n) {
    const map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    return String(n).split('').map((c) => map[c] || c).join('');
  }

  const reset = () => {
    state.chip = 'all'; state.floorRank = 0; state.minFlux = 0; state.page = 1;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.getAttribute('data-chip') === 'all')));
    if (classRange) classRange.value = '0';
    if (fluxRange) fluxRange.value = '0';
    if (classOut) classOut.textContent = 'A';
    if (fluxOut) fluxOut.textContent = 'any';
    compute(); render();
  };
  $('[data-reset]')?.addEventListener('click', reset);
  $('[data-empty-reset]')?.addEventListener('click', reset);

  $('[data-refresh]')?.addEventListener('click', () => {
    renderSkeletons();
    setTimeout(() => { compute(); render(); toast({ title: 'Feed refreshed', body: 'Sixteen plates re-read from the 1–10 December archive.', tone: 'violet', ttl: 4500 }); }, REDUCED ? 120 : 900);
  });

  compute();
  render();
}

/* --------------------------------------------------------------- corona */
function initHeat() {
  const host = $('[data-heat]');
  const grid = $('[data-heat-grid]');
  if (!host || !grid) return;
  const COLS = 24, ROWS = 12;
  const regions = [
    { ar: 'AR 3402', c: 15, r: 5, s: 1.9, pol: 1, cls: 'βγ' },
    { ar: 'AR 3399', c: 8, r: 7.4, s: 1.5, pol: -1, cls: 'β' },
    { ar: 'AR 3405', c: 19.5, r: 3.2, s: 1.7, pol: 1, cls: 'βγδ' },
    { ar: 'AR 3396', c: 4.4, r: 4.2, s: 1.15, pol: 1, cls: 'α' },
    { ar: 'AR 3401', c: 12, r: 8.6, s: 1.35, pol: -1, cls: 'β' }
  ];
  const modeNames = { los: 'Line of sight', radial: 'Radial', diff: 'Difference' };
  let mode = 'los';
  let scale = 800;
  let pinned = null;

  const raw = (x, y) => {
    let v = 0;
    for (const R of regions) {
      const d2 = (x - R.c) * (x - R.c) + (y - R.r) * (y - R.r) * 1.7;
      v += R.pol * Math.exp(-d2 / (2 * R.s * R.s));
      // opposite-polarity lobe, offset along the row
      const d3 = (x - (R.c + R.s * 1.7)) * (x - (R.c + R.s * 1.7)) + (y - (R.r + 0.6)) * (y - (R.r + 0.6)) * 1.7;
      v -= R.pol * 0.78 * Math.exp(-d3 / (2 * (R.s * 0.85) * (R.s * 0.85)));
    }
    return v;
  };

  const valueAt = (x, y, m = mode) => {
    let v = raw(x, y);
    if (m === 'radial') {
      const dx = (x - COLS / 2) / (COLS / 2);
      const dy = (y - ROWS / 2) / (ROWS / 2);
      const cos = Math.max(0.32, Math.sqrt(Math.max(0, 1 - dx * dx * 0.72 - dy * dy * 0.72)));
      v /= cos;
    } else if (m === 'diff') {
      v = v * 0.62 - raw(x - 1.4, y + 0.5) * 0.5 + 0.12 * Math.sin(x * 1.7 + y * 0.8);
    }
    return v;
  };

  const nearestRegion = (x, y) => regions.reduce((best, R) => {
    const d = Math.hypot(x - R.c, y - R.r);
    return d < best.d ? { d, R } : best;
  }, { d: Infinity, R: regions[0] }).R;

  const colorFor = (v) => {
    const a = Math.min(0.95, Math.abs(v) * 1.25);
    return { color: v >= 0 ? '#F59E0B' : '#8B5CF6', a };
  };

  function build() {
    grid.innerHTML = '';
    const frag = document.createDocumentFragment();
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const v = valueAt(x, y);
        const { color, a } = colorFor(v);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'heat-cell';
        cell.tabIndex = -1;
        cell.style.color = color;
        cell.style.setProperty('--a', a.toFixed(2));
        const R = nearestRegion(x, y);
        cell.dataset.x = x; cell.dataset.y = y; cell.dataset.v = v.toFixed(2);
        cell.dataset.ar = R.ar; cell.dataset.cls = R.cls;
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-label', `${R.ar}, longitude ${Math.round((x / (COLS - 1)) * 180 - 90)} degrees, field ${Math.round(v * 800)} gauss`);
        if (v > 0.72) cell.dataset.hot = 'true';
        frag.appendChild(cell);
      }
    }
    grid.appendChild(frag);
  }

  const setReadout = (x, y) => {
    const v = valueAt(x, y);
    const R = nearestRegion(x, y);
    const lon = Math.round((x / (COLS - 1)) * 180 - 90);
    const lat = Math.round(90 - (y / (ROWS - 1)) * 180);
    $('[data-heat-cell]').textContent = `${R.ar} · ${String(x).padStart(2, '0')} / ${String(y).padStart(2, '0')}`;
    $('[data-heat-field]').textContent = `${v >= 0 ? '+' : ''}${Math.round(v * 800)} G`;
    $('[data-heat-pol]').textContent = Math.abs(v) < 0.06 ? 'Neutral line' : v > 0 ? 'Outward' : 'Inward';
    $('[data-heat-proj]').textContent = modeNames[mode];
    $('[data-heat-pin]').textContent = `${R.ar} · ${lon > 0 ? 'E' : 'W'}${Math.abs(lon)}° · ${lat > 0 ? 'N' : 'S'}${Math.abs(lat)}°`;
    $('[data-heat-channel]').textContent = mode === 'diff' ? 'E4 Δ' : 'MAG-2';
    const hint = $('[data-heat-hint]');
    if (hint) hint.textContent = `Pinned ${R.ar}, class ${R.cls}, ${Math.round(v * 800)} G.`;
  };

  grid.addEventListener('pointerover', (e) => {
    const cell = e.target.closest('.heat-cell');
    if (!cell) return;
    const x = Number(cell.dataset.x), y = Number(cell.dataset.y);
    const v = valueAt(x, y);
    const R = nearestRegion(x, y);
    showTip(cell, `${R.ar} · ${R.cls}<br>${v >= 0 ? '+' : ''}${Math.round(v * 800)} G · ${Math.abs(v) < 0.06 ? 'neutral' : v > 0 ? 'outward' : 'inward'}`);
  });
  grid.addEventListener('pointerout', (e) => { if (e.target.closest('.heat-cell')) hideTip(); });
  grid.addEventListener('focusin', (e) => {
    const cell = e.target.closest('.heat-cell');
    if (cell) setReadout(Number(cell.dataset.x), Number(cell.dataset.y));
  });
  grid.addEventListener('click', (e) => {
    const cell = e.target.closest('.heat-cell');
    if (!cell) return;
    $$('.heat-cell[aria-pressed="true"]', grid).forEach((c) => c.setAttribute('aria-pressed', 'false'));
    cell.setAttribute('aria-pressed', 'true');
    pinned = cell;
    setReadout(Number(cell.dataset.x), Number(cell.dataset.y));
    hideTip();
  });

  grid.tabIndex = 0;
  grid.setAttribute('aria-label', 'Magnetogram polarity field. Use the arrow keys to move between cells.');
  let cx = 12, cy = 6;
  grid.addEventListener('keydown', (e) => {
    const map = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const step = map[e.key];
    if (!step) return;
    e.preventDefault();
    cx = clamp(cx + step[0], 0, COLS - 1);
    cy = clamp(cy + step[1], 0, ROWS - 1);
    const cell = grid.children[cy * COLS + cx];
    if (cell) { cell.focus({ preventScroll: true }); setReadout(cx, cy); }
  });

  function setMode(next) {
    mode = next;
    $$('[data-heat-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-heat-mode') === next)));
    build();
    setReadout(pinned ? Number(pinned.dataset.x) : 12, pinned ? Number(pinned.dataset.y) : 6);
  }

  $$('[data-heat-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.getAttribute('data-heat-mode'))));

  build();
  setReadout(12, 4);

  window.HeliosHeat = {
    setChannel(d) {
      mode = d.mode || 'los';
      scale = Number(d.scale) || 800;
      $$('[data-heat-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-heat-mode') === mode)));
      const bar = $('[data-legend-bar]');
      if (bar) bar.style.filter = scale === 600 ? 'saturate(.85)' : '';
      const labels = $$('.legend .mono');
      if (labels[0]) labels[0].textContent = `−${scale} G`;
      if (labels[1]) labels[1].textContent = `+${scale} G`;
      build();
      setReadout(12, 4);
    }
  };
}

/* ------------------------------------------------------------- ascii CME */
function initAscii() {
  const pre = $('[data-ascii-pre]');
  if (!pre) return;
  const range = $('[data-ascii-range]');
  const out = $('[data-ascii-out]');
  const timeLabel = $('[data-ascii-time]');
  const prog = $('[data-ascii-prog]');
  const replay = $('[data-ascii-replay]');
  const COLS = 96, ROWS = 26;
  const chars = ' .:-=+*#%@';
  let t = range ? Number(range.value) / 100 : 0.68;
  let reveal = REDUCED ? 1 : 0;
  let animTime = null;
  let raf = null;
  let visible = true;
  const seed = 7;

  const noise = (x, y) => {
    const v = Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453;
    return v - Math.floor(v);
  };

  function density(cx, cy) {
    const sx = 7, sy = 13;
    const dx = (cx - sx) * 0.92;
    const dy = (cy - sy) * 1.5;
    const d = Math.hypot(dx, dy);
    const R = 3.0 + t * 90;
    const disk = d < 2.4 ? 1 : 0;

    // shock shell
    let v = Math.exp(-Math.pow((d - R) / 2.4, 2)) * 0.98;
    // compressed sheath just behind the shock
    v += Math.exp(-Math.pow((d - R * 0.82) / 3.4, 2)) * 0.32;
    // plasma inside, thinning toward the sun
    v += (d < R ? 0.32 * Math.pow(1 - d / (R + 1), 1.1) : 0);
    // streamer plume along the equator
    const plume = Math.exp(-Math.pow((cy - sy - Math.sin(cx * 0.1) * 1.4) / 2.1, 2)) * Math.exp(-Math.max(0, cx - sx) / 30);
    v += plume * 0.5 * (1 - disk);
    // turbulence
    v *= 0.82 + 0.34 * noise(Math.floor(cx / 2), Math.floor(cy / 2) + Math.floor(t * 6));
    return disk ? 0 : clamp(v, 0, 1);
  }

  function render() {
    const rows = [];
    for (let y = 0; y < ROWS; y++) {
      let line = '';
      for (let x = 0; x < COLS; x++) {
        const d = density(x, y);
        const idx = Math.min(chars.length - 1, Math.round(d * (chars.length - 1)));
        const resolved = reveal >= 0.999 || (x / COLS) < reveal * 1.08;
        line += resolved ? chars[idx] : (noise(x * 3 + y, 11) > 0.55 ? '·' : ' ');
      }
      rows.push(line);
    }
    pre.textContent = rows.join('\n');
    const hours = (t * 6).toFixed(1);
    if (out) out.textContent = `T + ${hours} h`;
    if (timeLabel) timeLabel.textContent = `T + ${hours} h`;
    if (prog) prog.style.width = (t * 100).toFixed(1) + '%';
  }

  let playing = false;
  let target = Number(range ? range.value : 68) / 100;

  function loop(ts) {
    if (animTime === null) animTime = ts;
    const el = (ts - animTime) / 1000;
    if (reveal < 1) reveal = Math.min(1, reveal + 0.03);
    if (playing) {
      t = Math.min(target, el / 3.4);
      if (range) range.value = String(Math.round(t * 100));
      if (t >= target - 0.001) playing = false;
    }
    render();
    if (reveal < 1 || playing) raf = requestAnimationFrame(loop);
    else raf = null;
  }

  function kick() {
    if (REDUCED) { reveal = 1; render(); return; }
    if (raf) cancelAnimationFrame(raf);
    animTime = null;
    raf = requestAnimationFrame(loop);
  }

  range?.addEventListener('input', () => {
    t = Number(range.value) / 100;
    reveal = 1;
    render();
  });

  replay?.addEventListener('click', () => {
    reveal = REDUCED ? 1 : 0;
    t = 0;
    target = clamp(Number(range ? range.value : 68) / 100, 0.05, 1);
    if (range) range.value = '0';
    playing = !REDUCED;
    animTime = null;
    kick();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && reveal < 1 && !raf) kick();
    }, { threshold: 0.15 }).observe(pre.closest('.ascii-wrap') || pre);
  }

  render();
  kick();
}

/* ------------------------------------------------------------- dome eyes */
function initDome() {
  const dome = $('[data-dome]');
  const eyes = $('[data-dome-eyes]');
  if (!dome || !eyes) return;
  let ticking = false, tx = 0, ty = 0;
  const paint = () => {
    ticking = false;
    eyes.setAttribute('transform', `translate(${tx.toFixed(2)} ${ty.toFixed(2)})`);
  };
  window.addEventListener('pointermove', (e) => {
    const b = dome.getBoundingClientRect();
    const cx = b.left + b.width / 2;
    const cy = b.top + b.height / 2;
    const dx = clamp((e.clientX - cx) / (window.innerWidth / 2), -1, 1);
    const dy = clamp((e.clientY - cy) / (window.innerHeight / 2), -1, 1);
    tx = dx * 7; ty = dy * 5;
    if (!ticking) { ticking = true; requestAnimationFrame(paint); }
  }, { passive: true });
}

/* ------------------------------------------------------------- popover */
function initPopover() {
  const btn = $('[data-pop-btn]');
  const pop = $('[data-pop]');
  if (!btn || !pop) return;
  const close = () => {
    pop.dataset.open = 'false';
    pop.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
  };
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = pop.dataset.open === 'true';
    if (open) close();
    else {
      pop.dataset.open = 'true';
      pop.removeAttribute('aria-hidden');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
  document.addEventListener('click', (e) => {
    if (!pop.contains(e.target) && e.target !== btn) close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ------------------------------------------------------------- tooltips */
let tipEl = null;
function showTip(target, html) {
  if (!tipEl) {
    tipEl = $('[data-tip-el]');
    if (!tipEl) {
      tipEl = document.createElement('div');
      tipEl.className = 'tip';
      tipEl.setAttribute('role', 'tooltip');
      document.body.appendChild(tipEl);
    }
  }
  tipEl.innerHTML = html;
  tipEl.dataset.show = 'true';
  const b = target.getBoundingClientRect();
  const tb = tipEl.getBoundingClientRect();
  let left = b.left + b.width / 2 - tb.width / 2;
  let top = b.top - tb.height - 10;
  if (top < 8) top = b.bottom + 10;
  left = clamp(left, 8, window.innerWidth - tb.width - 8);
  tipEl.style.left = left + 'px';
  tipEl.style.top = top + 'px';
}
function hideTip() { if (tipEl) tipEl.dataset.show = 'false'; }

function initTooltips() {
  $$('[data-tip]').forEach((el) => {
    el.addEventListener('pointerenter', () => showTip(el, el.getAttribute('data-tip')));
    el.addEventListener('pointerleave', hideTip);
    el.addEventListener('focus', () => showTip(el, el.getAttribute('data-tip')));
    el.addEventListener('blur', hideTip);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideTip(); });
}

/* ------------------------------------------------------------- carousel */
function initCarousel() {
  const track = $('[data-car-track]');
  if (!track) return;
  const cards = $$('.car-card', track);
  const prev = $('[data-car-prev]');
  const next = $('[data-car-next]');
  const count = $('[data-car-count]');
  let index = 0;

  const cardW = () => (cards[0] ? cards[0].getBoundingClientRect().width + 1 : 320);
  const paint = (i) => {
    index = clamp(i, 0, cards.length - 1);
    cards.forEach((c, n) => c.setAttribute('aria-selected', String(n === index)));
    if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    if (prev) prev.disabled = index === 0;
    if (next) next.disabled = index === cards.length - 1;
  };
  const go = (i) => {
    paint(i);
    track.scrollTo({ left: index * cardW(), behavior: REDUCED ? 'auto' : 'smooth' });
  };

  prev?.addEventListener('click', () => go(index - 1));
  next?.addEventListener('click', () => go(index + 1));

  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      go(i);
      const mode = card.getAttribute('data-mode');
      const scale = card.getAttribute('data-scale');
      if (window.HeliosHeat) window.HeliosHeat.setChannel({ mode, scale });
      toast({ title: `Channel ${String(i + 1).padStart(2, '0')}`, body: `${card.querySelector('h3').textContent} now drives the magnetogram above.`, tone: 'violet', ttl: 4200 });
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); cards[index]?.focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); cards[index]?.focus(); }
    });
  });

  track.addEventListener('scroll', () => {
    if (track.scrollLeft === 0) paint(0);
  }, { passive: true });

  paint(0);
}

/* --------------------------------------------------------------- booking */
function initBooking() {
  const form = $('[data-book-form]');
  if (!form) return;
  const panels = $$('[data-panel]', form);
  const tabs = $$('[data-step-tab]');
  const summary = {
    slot: $('[data-sum-slot]'), date: $('[data-sum-date]'), dome: $('[data-sum-dome]'),
    halpha: $('[data-sum-halpha]'), spec: $('[data-sum-spec]'), party: $('[data-sum-party]'),
    total: $('[data-total]')
  };
  const dateInput = $('[data-date-input]');
  const errSummary = $('[data-err-summary]');
  const errList = $('[data-err-list]');
  const confirm = $('[data-confirm]');
  const state = { step: 0, halpha: false, spec: false };
  const prices = { slot: 180, dome: 0 };
  let lastFocus = null;

  const pad = (n) => String(n).padStart(2, '0');
  const tomorrow = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  })();
  if (dateInput) {
    dateInput.min = tomorrow;
    const d = new Date();
    d.setDate(d.getDate() + 2);
    dateInput.value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  const selected = (name) => {
    const el = form.querySelector(`input[name="${name}"]:checked`);
    return el ? el : null;
  };

  function money(n) { return '$' + n.toLocaleString('en-US'); }

  function total() {
    const dome = selected('dome');
    const slot = selected('slot');
    const base = slot ? Number(slot.dataset.price) : 0;
    const add = dome ? Number(dome.dataset.price) : 0;
    if (!slot) return null;
    return base + add + (state.halpha ? 45 : 0) + (state.spec ? 60 : 0);
  }

  function refresh() {
    const slot = selected('slot');
    const dome = selected('dome');
    const party = $('[data-party]');
    if (summary.slot) summary.slot.textContent = slot ? slot.value : 'Not chosen';
    if (summary.dome) summary.dome.textContent = dome ? dome.value.split(' · ')[0] : '—';
    if (summary.date) {
      const v = dateInput?.value;
      summary.date.textContent = v ? new Date(v + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : '—';
    }
    if (summary.party) summary.party.textContent = party ? party.value : '2';
    if (summary.halpha) summary.halpha.textContent = state.halpha ? '+$45' : '—';
    if (summary.spec) summary.spec.textContent = state.spec ? '+$60' : '—';
    if (summary.total) { const t = total(); summary.total.textContent = t === null ? '—' : money(t); }
  }

  function setStep(n, focus = true) {
    state.step = clamp(n, 0, 2);
    panels.forEach((p, i) => { p.hidden = i !== state.step; });
    tabs.forEach((t, i) => {
      if (i === state.step) t.setAttribute('aria-current', 'step');
      else t.removeAttribute('aria-current');
      t.dataset.done = i < state.step ? 'true' : 'false';
    });
    if (errSummary) errSummary.dataset.show = 'false';
    if (focus) {
      const h = panels[state.step]?.querySelector('h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: REDUCED ? 'auto' : 'smooth' });
    }
    refresh();
  }

  const errs = [];
  function fieldError(name, message) {
    const field = form.querySelector(`[data-field="${name}"]`);
    if (field) field.dataset.err = 'true';
    errs.push({ name, message });
  }
  function clearErrors() {
    errs.length = 0;
    $$('[data-field]', form).forEach((f) => f.dataset.err = 'false');
    $$('.field-err', form).forEach((e) => { if (e.id !== 'consentErr') e.style.display = ''; });
    const ce = $('[data-consent-err]');
    if (ce) ce.style.display = 'none';
    if (errSummary) errSummary.dataset.show = 'false';
  }

  function validate(step) {
    clearErrors();
    if (step === 0) {
      if (!dateInput || !dateInput.value) fieldError('date', 'Choose a night.');
      else if (dateInput.value < tomorrow) fieldError('date', 'Choose a date from tomorrow onward.');
      if (!selected('slot')) fieldError('slot', 'Pick one of the three slots.');
      if (!selected('dome')) fieldError('dome', 'Choose a dome.');
    }
    if (step === 2) {
      const name = $('[data-name]');
      const email = $('[data-email]');
      const consent = $('[data-consent]');
      if (!name || name.value.trim().length < 2) fieldError('name', 'Give a name we can put on the gate list.');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) fieldError('email', 'That address is missing an @ or a domain.');
      if (!consent || !consent.checked) {
        const ce = $('[data-consent-err]');
        if (ce) ce.style.display = 'block';
        errs.push({ name: 'consent', message: 'Confirm the safety brief.' });
      }
    }
    if (errs.length) {
      if (errSummary && errList) {
        errList.innerHTML = errs.map((e) => `<li><a href="#err-${e.name}" data-err-link>${e.message}</a></li>`).join('');
        errSummary.dataset.show = 'true';
        errSummary.focus({ preventScroll: true });
        $$('[data-err-link]', errSummary).forEach((a) => a.addEventListener('click', (ev) => {
          ev.preventDefault();
          const key = a.getAttribute('href').replace('#err-', '');
          const map = { name: '[data-name]', email: '[data-email]', date: '[data-date-input]', slot: 'input[name="slot"]', dome: 'input[name="dome"]', consent: '[data-consent]' };
          const target = form.querySelector(map[key] || 'input');
          if (target) { target.focus({ preventScroll: false }); target.scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' }); }
        }));
      }
      return false;
    }
    return true;
  }

  $$('[data-next]', form).forEach((b) => b.addEventListener('click', () => {
    if (!validate(state.step)) return;
    setStep(state.step + 1);
  }));
  $$('[data-back]', form).forEach((b) => b.addEventListener('click', () => setStep(state.step - 1)));

  form.addEventListener('change', () => refresh());
  $('[data-party]')?.addEventListener('change', refresh);

  $$('[data-switch]', form).forEach((sw) => {
    sw.addEventListener('click', () => {
      const on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(on));
      const key = sw.getAttribute('data-switch');
      if (key === 'halpha') state.halpha = on;
      if (key === 'spec') state.spec = on;
      refresh();
    });
  });

  $$('[data-acc-btn]').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      if (panel) panel.style.height = open ? '0px' : panel.scrollHeight + 'px';
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(2)) return;
    const date = dateInput.value;
    const dome = selected('dome');
    const slot = selected('slot');
    const name = $('[data-name]').value.trim();
    const email = $('[data-email]').value.trim();
    const party = $('[data-party]').value;
    const ref = `HOS-${date.slice(2).replace(/-/g, '')}-${dome.dataset.price === '60' ? 'A' : dome.dataset.price === '30' ? 'C' : 'B'}`;
    const dstr = new Date(date + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
    const totalNum = total() || 0;

    $('[data-ref]').textContent = ref;
    const list = $('[data-confirm-list]');
    if (list) {
      list.innerHTML = `
        <div><dt>Night</dt><dd>${dstr}</dd></div>
        <div><dt>Slot</dt><dd>${slot.value} UTC</dd></div>
        <div><dt>Dome</dt><dd>${dome.value}</dd></div>
        <div><dt>People</dt><dd>${party}</dd></div>
        <div><dt>Add-ons</dt><dd>${[state.halpha ? 'H-alpha filter' : '', state.spec ? 'Spectrograph log' : ''].filter(Boolean).join(' + ') || 'None'}</dd></div>
        <div><dt>Name</dt><dd>${name}</dd></div>
        <div><dt>Email</dt><dd>${email}</dd></div>
        <div><dt>Total at gate</dt><dd>${money(totalNum)}</dd></div>`;
    }
    $('[data-confirm]').dataset.summary = JSON.stringify({ ref, date: dstr, slot: slot.value, dome: dome.value, party, name, email, total: totalNum });
    form.hidden = true;
    $$('.steps')[0].style.display = 'none';
    confirm.dataset.show = 'true';
    confirm.scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' });
    confirm.querySelector('h2').focus?.();
    toast({ title: 'Slot held', body: `Reference ${ref}. The gate desk has a copy; the hold lasts 48 hours.`, tone: 'amber', ttl: 8000 });
  });

  $('[data-copy]')?.addEventListener('click', async () => {
    const data = $('[data-confirm]').dataset.summary || '';
    try {
      await navigator.clipboard.writeText(data);
      toast({ title: 'Copied', body: 'The booking summary is on the clipboard.', tone: 'violet', ttl: 3500 });
    } catch { toast({ title: 'Copy blocked', body: 'Select the summary and copy it by hand.', tone: 'violet' }); }
  });

  $('[data-book-again]')?.addEventListener('click', () => {
    confirm.dataset.show = 'false';
    form.hidden = false;
    $$('.steps')[0].style.display = '';
    form.reset();
    state.halpha = state.spec = false;
    $$('[data-switch]', form).forEach((s) => s.setAttribute('aria-checked', 'false'));
    clearErrors();
    setStep(0, false);
    refresh();
  });

  // keep the booking visible when the page is opened at #book
  $('[data-consent]')?.addEventListener('change', (e) => {
    const ce = $('[data-consent-err]');
    if (ce) ce.style.display = e.target.checked ? 'none' : 'block';
  });

  refresh();
}

/* --------------------------------------------------------------- boot */
safe(initClock);
safe(initDrawer);
safe(initSound);
safe(initReveal);
safe(initHeroWipe);
safe(initFlux);
safe(initGalaxy);
safe(initLedger);
safe(initFlares);
safe(initHeat);
safe(initAscii);
safe(initDome);
safe(initPopover);
safe(initTooltips);
safe(initCarousel);
safe(initBooking);

if ($('[data-hero-stage]')) {
  import('./solar.js')
    .then((mod) => { const r = mod.initSolarHero({ stage: $('[data-hero-stage]'), canvas: $('#solarCanvas') }); window.__helios3d = r; })
    .catch((err) => {
      console.error('[helios] 3d', err);
      const stage = $('[data-hero-stage]');
      if (stage) stage.dataset.gl = 'off';
    });
}
