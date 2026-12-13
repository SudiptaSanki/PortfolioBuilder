/* Kuroda Robotics — home page
   hero scene, hover-reveal ledger, pour-scroll crush gauge, dive console, sonar audio */

import { $$, $, REDUCED } from './site.js';
import { startHero } from './hero3d.js';
import { buildRov } from './rov-art.js';
import { MISSIONS } from './data.js';

/* ==========================================================================
   hero
   ========================================================================== */
startHero($('[data-hero-canvas]'));

/* ==========================================================================
   mission ledger — cutouts + pointer-follow reveal
   ========================================================================== */
const ledger = $('[data-ledger]');
if (ledger) {
  const rows = $$('[data-ledger-row]', ledger);
  rows.forEach((row, i) => {
    const slot = $('[data-art-slot]', row);
    const spec = MISSIONS.find((m) => m.unit === row.dataset.unit);
    if (slot) {
      slot.innerHTML = buildRov({
        chassis: row.dataset.chassis,
        uid: row.dataset.unit.replace('KR-', ''),
        label: `${row.dataset.unit} ${row.dataset.name} drawing`,
        accent: i % 3 === 1 ? '#22d3ee' : undefined
      });
    }
    if (spec) row.setAttribute('aria-label', `${spec.site}, ${spec.unit}, ${spec.depth} metres, ${spec.hours} hours bottom time`);
  });

  const float = $('[data-ledger-float]');
  const floatArt = $('[data-ledger-float-art]');
  const floatId = $('[data-ledger-float-id]');
  const floatName = $('[data-ledger-float-name]');
  if (float && floatArt) {
    let tx = 0, ty = 0, cx = 0, cy = 0, visible = false, raf = null;

    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      float.style.transform = `translate3d(${cx - 160}px, ${cy - 190}px, 0)`;
      if (visible || Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) raf = requestAnimationFrame(loop);
      else raf = null;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };

    rows.forEach((row) => {
      row.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        tx = e.clientX; ty = e.clientY;
        if (!visible) {
          cx = tx; cy = ty;
          floatArt.innerHTML = buildRov({
            chassis: row.dataset.chassis,
            uid: row.dataset.unit.replace('KR-', ''),
            label: '',
            accent: '#22d3ee'
          });
          floatId.textContent = row.dataset.unit;
          floatName.textContent = row.dataset.name;
          float.classList.add('is-on');
          visible = true;
        }
        start();
      });
      row.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        tx = e.clientX; ty = e.clientY;
        start();
      });
      row.addEventListener('pointerleave', () => {
        visible = false;
        float.classList.remove('is-on');
      });
      row.addEventListener('focus', () => {
        const r = row.getBoundingClientRect();
        tx = r.left + r.width * 0.72; ty = r.top + r.height / 2;
        if (!visible) {
          cx = tx; cy = ty;
          floatArt.innerHTML = buildRov({ chassis: row.dataset.chassis, uid: row.dataset.unit.replace('KR-', ''), label: '' });
          floatId.textContent = row.dataset.unit;
          floatName.textContent = row.dataset.name;
          float.classList.add('is-on');
          visible = true;
        }
        start();
      });
      row.addEventListener('blur', () => {
        visible = false;
        float.classList.remove('is-on');
      });
    });
  }
}

/* ==========================================================================
   pour scroll — 0 → 6,000 m pressure gauge
   ========================================================================== */
const pour = $('[data-pour]');
if (pour) {
  const fill = $('[data-pour-fill]', pour);
  const meniscus = $('[data-pour-meniscus]', pour);
  const depthEl = $('[data-pour-depth]', pour);
  const pressureEl = $('[data-pour-pressure]', pour);
  const tempEl = $('[data-pour-temp]', pour);
  const loadEl = $('[data-pour-load]', pour);
  const strata = $$('.stratum', pour);
  const MAX = 6000;

  const temperature = (d) => {
    const table = [[0, 21.4], [200, 16.8], [1000, 8.2], [4000, 4.1], [6000, 1.6]];
    for (let i = 1; i < table.length; i++) {
      if (d <= table[i][0]) {
        const [d0, t0] = table[i - 1];
        const [d1, t1] = table[i];
        return t0 + ((d - d0) / (d1 - d0)) * (t1 - t0);
      }
    }
    return 1.6;
  };

  let currentDepth = 0;

  const render = () => {
    const rect = pour.getBoundingClientRect();
    const span = Math.max(pour.offsetHeight - window.innerHeight, 1);
    const p = Math.max(0, Math.min(1, -rect.top / span));
    const depth = Math.round(p * MAX);
    currentDepth = depth;

    const pct = p * 100;
    if (fill) fill.style.height = `${pct}%`;
    if (meniscus) meniscus.style.bottom = `${pct}%`;

    if (depthEl) depthEl.textContent = depth.toLocaleString('en-US');
    if (pressureEl) pressureEl.textContent = (1 + depth / 10).toFixed(1);
    if (tempEl) tempEl.textContent = temperature(depth).toFixed(1);
    if (loadEl) loadEl.textContent = Math.round((depth / MAX) * 100);

    strata.forEach((s) => {
      const from = Number(s.dataset.from);
      const to = Number(s.dataset.to);
      const active = depth >= from && depth < to;
      s.classList.toggle('is-active', active);
      s.setAttribute('aria-pressed', String(active));
    });
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { render(); ticking = false; });
  };
  render();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  strata.forEach((s) => {
    s.addEventListener('click', () => {
      const from = Number(s.dataset.from);
      const to = Number(s.dataset.to);
      const target = from + (to - from) * 0.55;
      const span = pour.offsetHeight - window.innerHeight;
      const y = pour.offsetTop + (target / MAX) * span + 2;
      window.scrollTo({ top: y, behavior: REDUCED ? 'auto' : 'smooth' });
    });
  });

  /* expose for the first paint after fonts load */
  window.addEventListener('load', render);
}

/* ==========================================================================
   sonar audio — synthesised, opt-in, never autoplay
   ========================================================================== */
const Audio2 = (() => {
  let ctx = null;
  let master = null;
  let analyser = null;
  let data = null;
  let pingTimer = null;
  let on = false;
  let waveRaf = null;
  const listeners = new Set();
  const waveCanvas = $('[data-sonar-wave]');
  const toggleButtons = $$('[data-audio-toggle]');

  const b64 = (v) => (v ? 1 : 0);

  /* a short bright ping with two returning echoes */
  function voice(t0, freq, gainValue, decay, pan) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.82, t0 + decay * 0.9);
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = 3.4;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainValue, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
    osc.connect(filter);
    filter.connect(gain);
    if (panner) {
      panner.pan.value = pan;
      gain.connect(panner);
      panner.connect(master);
    } else {
      gain.connect(master);
    }
    osc.start(t0);
    osc.stop(t0 + decay + 0.05);
  }

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.72;
    data = new Uint8Array(analyser.frequencyBinCount);
    master.connect(analyser);

    return ctx;
  }

  function ping() {
    if (!on || !ctx) return;
    const t = ctx.currentTime + 0.02;
    voice(t, 1180, 0.16, 0.7, 0);
    voice(t + 0.28, 980, 0.05, 0.5, -0.35);
    voice(t + 0.61, 860, 0.028, 0.6, 0.4);
    const ret = $('[data-sonar-return]');
    if (ret) {
      ret.textContent = '…';
      setTimeout(() => { if (on) ret.textContent = `${(420 + Math.random() * 90).toFixed(0)} m`; }, 380);
    }
    logEvent('ACO', 'Sonar ping 7.2 kHz · echo 0.31 s', 'ok');
  }

  function start() {
    const c = ensure();
    if (!c) return false;
    if (c.state === 'suspended') c.resume();
    on = true;
    master.gain.cancelScheduledValues(c.currentTime);
    master.gain.setTargetAtTime(0.9, c.currentTime, 0.15);
    ping();
    clearInterval(pingTimer);
    pingTimer = setInterval(ping, 4200);
    drawWave();
    notify();
    return true;
  }

  function stop() {
    on = false;
    if (ctx) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
    clearInterval(pingTimer);
    pingTimer = null;
    notify();
  }

  function toggle() { return on ? (stop(), false) : start(); }

  function notify() {
    toggleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(on));
      if (btn.classList.contains('sonar-toggle')) {
        const label = btn.querySelector('[data-sonar-label]');
        if (label) label.textContent = on ? 'Mute sonar audio' : 'Enable sonar audio';
      }
    });
    const badge = $('[data-sonar-badge]');
    if (badge) {
      badge.textContent = on ? 'Live' : 'Muted';
      badge.classList.toggle('cp-badge--ghost', !on);
    }
    $('.sonar-panel')?.classList.toggle('is-live', on);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && waveCanvas) {
      drawWave();
    }
    listeners.forEach((fn) => fn(on));
  }

  /* waveform */
  const waveCtx = waveCanvas ? waveCanvas.getContext('2d') : null;
  function drawWave() {
    if (!waveCtx || !waveCanvas) return;
    const w = waveCanvas.width;
    const h = waveCanvas.height;
    waveCtx.clearRect(0, 0, w, h);
    waveCtx.lineWidth = 1.6;
    waveCtx.strokeStyle = on ? 'rgba(34, 211, 238, 0.95)' : 'rgba(142, 161, 180, 0.45)';
    waveCtx.beginPath();
    if (on && analyser) {
      analyser.getByteTimeDomainData(data);
      for (let i = 0; i < w; i++) {
        const v = data[Math.floor((i / w) * data.length)] / 128 - 1;
        const y = h / 2 + v * (h * 0.42);
        if (i === 0) waveCtx.moveTo(i, y); else waveCtx.lineTo(i, y);
      }
    } else {
      for (let i = 0; i < w; i++) {
        const y = h / 2 + Math.sin(i * 0.05) * 1.2;
        if (i === 0) waveCtx.moveTo(i, y); else waveCtx.lineTo(i, y);
      }
    }
    waveCtx.stroke();

    /* a faint baseline */
    waveCtx.strokeStyle = 'rgba(241, 245, 249, 0.14)';
    waveCtx.beginPath();
    waveCtx.moveTo(0, h / 2);
    waveCtx.lineTo(w, h / 2);
    waveCtx.stroke();

    if (on && !REDUCED) waveRaf = requestAnimationFrame(drawWave);
    else waveRaf = null;
  }

  toggleButtons.forEach((btn) => btn.addEventListener('click', () => toggle()));

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && on) { clearInterval(pingTimer); pingTimer = null; }
    else if (!document.hidden && on) { clearInterval(pingTimer); pingTimer = setInterval(ping, 4200); }
  });

  return {
    toggle, start, stop,
    isOn: () => on,
    on: (fn) => { listeners.add(fn); return () => listeners.delete(fn); }
  };
})();

/* ==========================================================================
   console: toasts, hull ring, event log
   ========================================================================== */
const stack = document.createElement('div');
stack.className = 'toast-stack';
stack.setAttribute('role', 'region');
stack.setAttribute('aria-live', 'polite');
stack.setAttribute('aria-label', 'Hull integrity alerts');
document.body.appendChild(stack);

const logList = $('[data-event-log]');
const logCount = $('[data-log-count]');
let logEvents = logList ? logList.children.length : 0;

function stamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

let toastPaused = false;
stack.addEventListener('pointerenter', () => { toastPaused = true; });
stack.addEventListener('pointerleave', () => { toastPaused = false; });
stack.addEventListener('focusin', () => { toastPaused = true; });
stack.addEventListener('focusout', () => { toastPaused = false; });

const timers = new Map();

function dismissToast(el) {
  if (!el || el.classList.contains('is-out')) return;
  el.classList.add('is-out');
  clearTimeout(timers.get(el));
  timers.delete(el);
  setTimeout(() => el.remove(), 300);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const last = stack.lastElementChild;
    if (last) dismissToast(last);
  }
});

function pushToast(kind, title, text) {
  while (stack.children.length >= 3) stack.firstElementChild.remove();
  const el = document.createElement('div');
  el.className = `toast${kind === 'warn' ? ' is-warn' : kind === 'ok' ? ' is-ok' : ''}`;
  el.setAttribute('role', 'status');
  el.innerHTML = `
    <span class="toast-icon" aria-hidden="true">${kind === 'warn' ? '!' : kind === 'ok' ? '✓' : 'i'}</span>
    <div class="toast-body">
      <p class="toast-title">${title}</p>
      <p class="toast-text">${text}</p>
      <p class="toast-time">${stamp()} · DIVE 0411</p>
    </div>
    <button class="toast-close" type="button" aria-label="Dismiss alert">
      <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" stroke-width="1.4"/></svg>
    </button>`;
  el.querySelector('.toast-close').addEventListener('click', () => dismissToast(el));
  stack.appendChild(el);

  const tick = () => {
    if (toastPaused) { timers.set(el, setTimeout(tick, 800)); return; }
    dismissToast(el);
  };
  timers.set(el, setTimeout(tick, 7200));
}

function logEvent(tag, text, kind = '') {
  if (!logList) return;
  const li = document.createElement('li');
  li.className = `ev${kind === 'warn' ? ' ev--warn' : kind === 'ok' ? ' ev--ok' : ''}`;
  li.innerHTML = `<span class="ev-t mono">${stamp()}</span><span class="ev-tag mono">${tag}</span><p>${text}</p>`;
  logList.prepend(li);
  while (logList.children.length > 40) logList.lastElementChild.remove();
  logEvents += 1;
  if (logCount) logCount.textContent = `${logEvents} events`;
}

const ring = $('[data-hull-ring]');
const strainEl = $('[data-hull-strain]');
const badge = $('[data-hull-badge]');

function setStrain(mm) {
  if (strainEl) strainEl.textContent = mm.toFixed(2);
  if (ring) {
    const pct = Math.min(mm / 0.4, 1);
    ring.style.strokeDashoffset = String(314 - 314 * pct);
    ring.style.stroke = mm > 0.32 ? '#F97316' : mm > 0.2 ? '#FBBF24' : '#06B6D4';
  }
  if (badge) {
    badge.textContent = mm > 0.32 ? 'Alarm' : mm > 0.2 ? 'Watch' : 'Nominal';
    badge.classList.toggle('is-warn', mm > 0.32);
  }
}

const ALERTS = {
  strain: {
    kind: 'warn',
    title: 'Frame 4 strain, 0.34 mm',
    text: 'Six percent over the alarm at 601 bar. Ease the descent to 0.4 m/s; the log is annotated.',
    run: () => { setStrain(0.34); logEvent('STR', 'Frame 4 strain 0.34 mm at 601 bar · alarm threshold crossed', 'warn'); }
  },
  thruster: {
    kind: 'warn',
    title: 'Thruster 2 current spike',
    text: '18.4 A for 240 ms on the starboard vertical. Fouling or a wrapped line — the pilot will pulse it.',
    run: () => logEvent('THR', 'Starboard vertical drew 18.4 A for 240 ms', 'warn')
  },
  seal: {
    kind: 'warn',
    title: 'Compensator pressure drift',
    text: 'ΔP 0.6 bar across the oil compensator. Within tolerance, trending the wrong way over 12 minutes.',
    run: () => logEvent('SEA', 'Oil compensator ΔP 0.6 bar, trending up', 'warn')
  },
  clear: {
    kind: 'ok',
    title: 'All clear',
    text: 'Strain back to 0.04 mm. The dive continues; the alarm is cleared from the console.',
    run: () => { setStrain(0.04); logEvent('STR', 'Strain normalised at 0.04 mm · alarm cleared', 'ok'); }
  }
};

$$('[data-toast]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const alert = ALERTS[btn.dataset.toast];
    if (!alert) return;
    alert.run();
    pushToast(alert.kind, alert.title, alert.text);
  });
});

/* ==========================================================================
   audio consent prompt — non-blocking, once per session
   ========================================================================== */
(function audioPrompt() {
  const KEY = 'kd-sonar-choice';
  let choice = null;
  try { choice = sessionStorage.getItem(KEY); } catch (err) { choice = null; }
  if (choice || REDUCED) return;

  const el = document.createElement('div');
  el.className = 'audio-prompt';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Sonar audio');
  el.innerHTML = `
    <p class="ap-kicker">This dive has sonar</p>
    <p>The console can ping at 7.2 kHz while you look around. Sound stays off unless you turn it on.</p>
    <div class="ap-actions">
      <button class="btn btn--primary btn--sm" type="button" data-ap-on>Enable sonar</button>
      <button class="btn btn--ghost btn--sm" type="button" data-ap-off>Keep quiet</button>
    </div>`;
  document.body.appendChild(el);
  const hero = $('[data-hero]');
  if (hero) {
    el.classList.add('audio-prompt--hero');
    hero.appendChild(el);
  }

  const close = (value) => {
    try { sessionStorage.setItem(KEY, value); } catch (err) { /* private mode */ }
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 320);
  };

  el.querySelector('[data-ap-on]').addEventListener('click', () => { Audio2.start(); close('on'); });
  el.querySelector('[data-ap-off]').addEventListener('click', () => close('off'));
  setTimeout(() => { if (el.isConnected) el.classList.add('is-in'); }, 2600);
})();

/* ==========================================================================
   page furniture
   ========================================================================== */
const progress = $('[data-dock-progress]');
if (progress) {
  const hero = $('[data-hero]');
  const onScroll = () => {
    const h = hero.offsetHeight;
    const p = Math.max(0, Math.min(1, window.scrollY / Math.max(h, 1)));
    progress.style.width = `${p * 100}%`;
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

const ctaArt = $('[data-cta-art]');
if (ctaArt) {
  ctaArt.innerHTML = buildRov({ chassis: 'work', uid: '114', label: '' });
}

setStrain(0.04);
