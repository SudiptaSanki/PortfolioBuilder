/* ==========================================================================
   Foley — interface
   ========================================================================== */

import {
  SOUNDS,
  getSound,
  defaultTuning,
  layersFor,
  durationOf,
  nodeCount,
} from './recipes.js';
import * as engine from './audio.js';
import { snippetFor, moduleCode, kb } from './codegen.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const STORE_KEY = 'foley:v1';
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------- state */

const state = {
  selected: SOUNDS[0].id,
  tuning: Object.fromEntries(SOUNDS.map((s) => [s.id, defaultTuning(s.id)])),
  tab: 'snippet',
  drawerOpen: false,
};

let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {};
} catch {
  saved = {};
}

for (const s of SOUNDS) {
  const t = saved.tuning && saved.tuning[s.id];
  if (!t) continue;
  const base = defaultTuning(s.id);
  const next = { ...base };
  if (typeof t.wave === 'string' && ['sine', 'triangle', 'square', 'sawtooth'].includes(t.wave)) next.wave = t.wave;
  for (const key of ['pitch', 'decay', 'cutoff', 'gain']) {
    if (Number.isFinite(t[key])) next[key] = t[key];
  }
  next.pitch = Math.min(4000, Math.max(60, next.pitch));
  next.decay = Math.min(1200, Math.max(20, next.decay));
  next.cutoff = Math.min(14000, Math.max(140, next.cutoff));
  next.gain = Math.min(0.9, Math.max(0.05, next.gain));
  state.tuning[s.id] = next;
}

let muted = saved.muted === true;
let volume = Number.isFinite(saved.volume) ? Math.min(1, Math.max(0, saved.volume)) : 0.85;

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ tuning: state.tuning, muted, volume }));
  } catch {
    /* private mode — tuning still works for the session */
  }
}

/* ---------------------------------------------------------------- format */

const fmtHz = (hz) => (hz >= 1000 ? `${(hz / 1000).toFixed(1)} kHz` : `${Math.round(hz)} Hz`);
const fmtMs = (ms) => (ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`);

const PITCH_MIN = 80;
const PITCH_MAX = 4000;
const CUT_MIN = 140;
const CUT_MAX = 14000;
const LOG_PITCH = Math.log(PITCH_MAX / PITCH_MIN);
const LOG_CUT = Math.log(CUT_MAX / CUT_MIN);

const hzToSlider = (hz) => Math.min(100, Math.max(0, (Math.log(hz / PITCH_MIN) / LOG_PITCH) * 100));
const sliderToHz = (v) => PITCH_MIN * Math.pow(PITCH_MAX / PITCH_MIN, v / 100);
const cutToSlider = (hz) => Math.min(100, Math.max(0, (Math.log(hz / CUT_MIN) / LOG_CUT) * 100));
const sliderToCut = (v) => CUT_MIN * Math.pow(CUT_MAX / CUT_MIN, v / 100);

/* ---------------------------------------------------------------- engine */

engine.setVolume(volume);
engine.setMuted(muted);

const dot = $('#engineDot');
const engineLabel = $('#engineLabel');
const rateLabel = $('#rateLabel');
const muteBtn = $('#muteBtn');
const vol = $('#vol');

engine.subscribe((s) => {
  dot.dataset.state = !s.created ? 'idle' : s.muted ? 'muted' : s.state;
  engineLabel.textContent = !s.created ? 'audio idle' : s.muted ? 'audio muted' : `audio ${s.state}`;
  rateLabel.textContent = s.sampleRate ? `${(s.sampleRate / 1000).toFixed(1)} kHz` : '—';
});
muteBtn.setAttribute('aria-pressed', String(muted));
muteBtn.classList.toggle('is-on', muted);
vol.value = String(Math.round(volume * 100));

function setMuted(next) {
  muted = next;
  engine.setMuted(muted);
  muteBtn.setAttribute('aria-pressed', String(muted));
  muteBtn.classList.toggle('is-on', muted);
  save();
}

muteBtn.addEventListener('click', () => setMuted(!muted));
vol.addEventListener('input', () => {
  volume = Number(vol.value) / 100;
  engine.setVolume(volume);
  vol.style.setProperty('--p', `${vol.value}%`);
  save();
});
vol.style.setProperty('--p', `${vol.value}%`);

/* ---------------------------------------------------------------- cards */

const cards = new Map($$('.pad').map((el) => [el.dataset.sound, el]));

function currentLayers(id = state.selected, variant) {
  return layersFor(id, state.tuning[id], variant);
}

function trigger(id, variant = {}, opts = {}) {
  if (opts.select !== false) select(id);
  const layers = currentLayers(id, variant);
  const ok = engine.play(id, layers);
  if (!ok) {
    muteBtn.classList.remove('is-nudge');
    void muteBtn.offsetWidth;
    muteBtn.classList.add('is-nudge');
    clearTimeout(muteBtn._t);
    muteBtn._t = setTimeout(() => muteBtn.classList.remove('is-nudge'), 600);
  }
  if (ok) {
    const card = cards.get(id);
    if (card) {
      card.classList.remove('is-playing');
      // restart the indicator even on a rapid repeat
      void card.offsetWidth;
      card.classList.add('is-playing');
      clearTimeout(card._pt);
      card._pt = setTimeout(() => card.classList.remove('is-playing'), Math.min(700, durationOf(layers) + 120));
    }
    animateHead(durationOf(layers));
  }
  return ok;
}

/* ---------------------------------------------------------------- meta */

function updateCardMeta(id) {
  const card = cards.get(id);
  if (!card) return;
  const t = state.tuning[id];
  const layers = layersFor(id, t);
  $('[data-m-wave]', card).textContent = t.wave;
  $('[data-m-hz]', card).textContent = fmtHz(t.pitch);
  $('[data-m-ms]', card).textContent = fmtMs(t.decay);
  $('[data-m-kb]', card).textContent = `${kb(snippetFor(getSound(id), layers))} KB`;
}

function updateAllMeta() {
  for (const s of SOUNDS) updateCardMeta(s.id);
}

/* ---------------------------------------------------------------- rack */

const rackIdx = $('#rackIdx');
const rackName = $('#rackName');
const rackBlurb = $('#rackBlurb');
const waveVal = $('#waveVal');
const pitch = $('#pitch');
const decay = $('#decay');
const cutoff = $('#cutoff');
const gain = $('#gain');
const pitchVal = $('#pitchVal');
const decayVal = $('#decayVal');
const cutoffVal = $('#cutoffVal');
const gainVal = $('#gainVal');

const canvas = $('#wave');
const ctx2d = canvas.getContext('2d');
let scope = null;


function select(id) {
  const changed = state.selected !== id;
  state.selected = id;
  for (const [sid, card] of cards) card.setAttribute('aria-current', String(sid === id));
  if (changed) renderRack();
}

function fillTrack(input) {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const p = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--p', `${p}%`);
}

function renderRack() {
  const s = getSound(state.selected);
  const t = state.tuning[s.id];

  rackIdx.textContent = s.n;
  rackName.textContent = s.name;
  rackBlurb.textContent = s.blurb;
  waveVal.textContent = t.wave;
  for (const b of $$('[data-wave]')) b.setAttribute('aria-checked', String(b.dataset.wave === t.wave));

  pitch.value = String(Math.round(hzToSlider(t.pitch)));
  decay.value = String(Math.round(t.decay));
  cutoff.value = String(Math.round(cutToSlider(t.cutoff)));
  gain.value = String(Math.round(t.gain * 100));

  pitchVal.textContent = fmtHz(t.pitch);
  decayVal.textContent = fmtMs(t.decay);
  cutoffVal.textContent = fmtHz(t.cutoff);
  gainVal.textContent = `${Math.round(t.gain * 100)}%`;
  for (const input of [pitch, decay, cutoff, gain, vol]) fillTrack(input);

  updateScope();
  updateCardMeta(s.id);
}

function updateScope() {
  const layers = currentLayers();
  scope = engine.sample(layers);
  $('#scopePeak').textContent = `peak ${scope.peak.toFixed(2)}`;
  $('#scopeDur').textContent = fmtMs(scope.duration);
  $('#scopeEnd').textContent = fmtMs(scope.duration);
  $('#scopeLayers').textContent = `${layers.length} layers · ${nodeCount(layers)} nodes`;
  resizeCanvas();
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawScope();
}

function drawScope(progress = null) {
  if (!scope) return;
  const w = canvas.width / (Math.min(2, window.devicePixelRatio || 1));
  const h = canvas.height / (Math.min(2, window.devicePixelRatio || 1));
  const { data, duration, peak } = scope;
  const mid = h / 2;

  ctx2d.clearRect(0, 0, w, h);
  ctx2d.fillStyle = '#0A0A0A';
  ctx2d.fillRect(0, 0, w, h);

  // dotted grid
  ctx2d.fillStyle = 'rgba(242,242,242,0.055)';
  for (let x = 0; x < w; x += 18) {
    for (let y = 8; y < h; y += 18) ctx2d.fillRect(x, y, 1, 1);
  }
  ctx2d.strokeStyle = 'rgba(242,242,242,0.1)';
  ctx2d.beginPath();
  ctx2d.moveTo(0, mid + 0.5);
  ctx2d.lineTo(w, mid + 0.5);
  ctx2d.stroke();

  const scale = (h * 0.4) / Math.max(0.45, peak * 1.05);
  const cols = Math.max(2, Math.floor(w));

  // envelope (per-column peak) mirror
  ctx2d.beginPath();
  const tops = [];
  for (let i = 0; i < cols; i += 1) {
    const a = Math.floor((i / cols) * data.length);
    const b = Math.max(a + 1, Math.floor(((i + 1) / cols) * data.length));
    let m = 0;
    for (let j = a; j < b && j < data.length; j += 1) m = Math.max(m, Math.abs(data[j]));
    tops.push(m);
  }
  tops.forEach((m, i) => {
    const y = mid - m * scale;
    if (i === 0) ctx2d.moveTo(i, y);
    else ctx2d.lineTo(i, y);
  });
  for (let i = tops.length - 1; i >= 0; i -= 1) ctx2d.lineTo(i, mid + tops[i] * scale);
  ctx2d.closePath();
  const fill = ctx2d.createLinearGradient(0, 0, 0, h);
  fill.addColorStop(0, 'rgba(200,255,41,0.16)');
  fill.addColorStop(1, 'rgba(200,255,41,0.03)');
  ctx2d.fillStyle = fill;
  ctx2d.fill();
  ctx2d.strokeStyle = 'rgba(200,255,41,0.34)';
  ctx2d.lineWidth = 1;
  ctx2d.stroke();

  // waveform, min/max per column
  ctx2d.strokeStyle = 'rgba(242,242,242,0.66)';
  ctx2d.lineWidth = 1;
  ctx2d.beginPath();
  for (let i = 0; i < cols; i += 1) {
    const a = Math.floor((i / cols) * data.length);
    const b = Math.max(a + 1, Math.floor(((i + 1) / cols) * data.length));
    let lo = 0;
    let hi = 0;
    for (let j = a; j < b && j < data.length; j += 1) {
      if (data[j] < lo) lo = data[j];
      if (data[j] > hi) hi = data[j];
    }
    ctx2d.moveTo(i + 0.5, mid - hi * scale);
    ctx2d.lineTo(i + 0.5, mid - lo * scale);
  }
  ctx2d.stroke();

  // playhead
  if (progress != null) {
    const x = Math.min(1, Math.max(0, progress)) * w;
    ctx2d.strokeStyle = 'rgba(200,255,41,0.95)';
    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.moveTo(x, 4);
    ctx2d.lineTo(x, h - 4);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C8FF29';
    ctx2d.beginPath();
    ctx2d.arc(x, 8, 2.2, 0, Math.PI * 2);
    ctx2d.fill();
  }
}

let headToken = 0;
function animateHead(ms) {
  if (reduced) return;
  const token = ++headToken;
  const start = performance.now();
  const step = () => {
    if (token !== headToken) return;
    const p = (performance.now() - start) / ms;
    if (p >= 1) {
      drawScope();
      return;
    }
    drawScope(p);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function syncRack() {
  const t = state.tuning[state.selected];
  waveVal.textContent = t.wave;
  for (const b of $$('[data-wave]')) b.setAttribute('aria-checked', String(b.dataset.wave === t.wave));
  pitchVal.textContent = fmtHz(t.pitch);
  decayVal.textContent = fmtMs(t.decay);
  cutoffVal.textContent = fmtHz(t.cutoff);
  gainVal.textContent = `${Math.round(t.gain * 100)}%`;
  for (const input of [pitch, decay, cutoff, gain]) fillTrack(input);
  updateScope();
  updateCardMeta(state.selected);
  if (state.drawerOpen) renderCode();
  save();
}

pitch.addEventListener('input', () => {
  state.tuning[state.selected].pitch = Math.round(sliderToHz(Number(pitch.value)));
  syncRack();
});
decay.addEventListener('input', () => {
  state.tuning[state.selected].decay = Number(decay.value);
  syncRack();
});
cutoff.addEventListener('input', () => {
  state.tuning[state.selected].cutoff = Math.round(sliderToCut(Number(cutoff.value)));
  syncRack();
});
gain.addEventListener('input', () => {
  state.tuning[state.selected].gain = Number(gain.value) / 100;
  syncRack();
});

let previewTimer = 0;
function previewSoon() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(() => trigger(state.selected), 130);
}

for (const input of [pitch, decay, cutoff, gain]) {
  input.addEventListener('input', previewSoon);
  input.addEventListener('change', () => trigger(state.selected));
}

for (const b of $$('[data-wave]')) {
  b.addEventListener('click', () => {
    state.tuning[state.selected].wave = b.dataset.wave;
    syncRack();
    trigger(state.selected);
  });
}

$('#rackPlay').addEventListener('click', () => trigger(state.selected));
$('#rackReset').addEventListener('click', () => {
  state.tuning[state.selected] = defaultTuning(state.selected);
  renderRack();
  trigger(state.selected);
});

new ResizeObserver(() => resizeCanvas()).observe(canvas);

/* ---------------------------------------------------------------- widgets */

// 01 · switch
{
  const rocker = $('.rocker');
  rocker.addEventListener('click', () => {
    const on = rocker.getAttribute('aria-checked') !== 'true';
    rocker.setAttribute('aria-checked', String(on));
    trigger('switch-click', { pitchScale: on ? 1 : 0.82 });
  });
}

// 02 · soft toggle
{
  const soft = $('.soft');
  soft.addEventListener('click', () => {
    const on = soft.getAttribute('aria-checked') !== 'true';
    soft.setAttribute('aria-checked', String(on));
    trigger('soft-toggle', { pitchScale: on ? 1.03 : 0.95 });
  });
}

// 03 · detent slider
{
  const tick = $('[data-tick]');
  const out = $('[data-tick-val]');
  const marks = $('.tick-marks', tick.closest('.pad-stage'));
  let last = Number(tick.value);
  const paint = () => {
    out.textContent = `${Math.round((Number(tick.value) / 20) * 100)}%`;
    marks.style.setProperty('--p', `${(Number(tick.value) / 20) * 100}%`);
    tick.style.setProperty('--p', `${(Number(tick.value) / 20) * 100}%`);
  };
  paint();
  tick.addEventListener('input', () => {
    const now = Number(tick.value);
    if (now === last) return;
    last = now;
    paint();
    trigger('slider-tick', { pitchScale: 0.86 + now * 0.014 });
  });
}

// 04 · success
{
  const btn = $('[data-success]');
  btn.addEventListener('click', () => {
    btn.classList.add('is-done');
    trigger('success-chime');
    clearTimeout(btn._t);
    btn._t = setTimeout(() => btn.classList.remove('is-done'), 2100);
  });
}

// 05 · error
{
  const pad = cards.get('error-thud');
  const btn = $('[data-error]', pad);
  btn.addEventListener('click', () => {
    pad.classList.add('is-error');
    trigger('error-thud');
    clearTimeout(pad._t);
    pad._t = setTimeout(() => pad.classList.remove('is-error'), 1800);
  });
}

// 06 · copy
{
  const btn = $('[data-copy]');
  const label = $('[data-copy-label]');
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('import { playSound } from "./ui-foley.js";');
    } catch {
      /* clipboard blocked — the snap still plays */
    }
    label.textContent = 'Copied';
    btn.classList.add('is-done');
    trigger('copy-snap');
    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      label.textContent = 'Copy';
      btn.classList.remove('is-done');
    }, 1500);
  });
}

// 07 · drawer
{
  const app = $('[data-drawer-app]');
  const btn = $('[data-drawer-toggle]');
  btn.addEventListener('click', () => {
    const open = !app.classList.contains('is-open');
    app.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close drawer' : 'Open drawer';
    trigger('drawer-whoosh', { pitchScale: open ? 1 : 0.78, gainScale: open ? 1 : 0.86 });
  });
}

// 08 · modal open
{
  const launch = $('[data-modal-open]');
  const modal = launch.closest('.mini-canvas').querySelector('[data-modal]');
  launch.addEventListener('click', () => {
    modal.classList.add('is-open');
    trigger('modal-open');
    clearTimeout(modal._t);
    modal._t = setTimeout(() => modal.classList.remove('is-open'), 2000);
  });
}

// 09 · modal close
{
  const panel = $('[data-modal-open-panel]');
  const close = $('[data-modal-close]');
  const reopen = $('[data-modal-reopen]');
  close.addEventListener('click', () => {
    panel.classList.remove('is-open');
    reopen.hidden = false;
    trigger('modal-close');
  });
  reopen.addEventListener('click', () => {
    panel.classList.add('is-open');
    reopen.hidden = true;
  });
}

// 10 · notification
{
  const bell = $('[data-ping]');
  const toast = $('[data-toast]');
  bell.addEventListener('click', () => {
    bell.classList.remove('is-ringing');
    void bell.offsetWidth;
    bell.classList.add('is-ringing');
    toast.classList.add('is-in');
    trigger('notification-ping');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('is-in'), 2400);
  });
}

// 11 · hover
{
  const rows = $$('.hover-row');
  let last = 0;
  rows.forEach((row, i) => {
    const fire = () => {
      const now = performance.now();
      if (now - last < 70) return;
      last = now;
      trigger('hover-detent', { pitchScale: 1 + i * 0.05, gainScale: 0.8 });
    };
    row.addEventListener('pointerenter', fire);
    row.addEventListener('focus', fire);
    row.addEventListener('click', () => {
      rows.forEach((r) => r.classList.toggle('is-active', r === row));
      fire();
    });
  });
}

// 12 · countdown
{
  const out = $('[data-count]');
  const btn = $('[data-count-start]');
  let timers = [];
  const clear = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };
  btn.addEventListener('click', () => {
    clear();
    out.textContent = '3';
    out.classList.remove('is-go');
    trigger('countdown-pulse');
    for (const [i, n] of [[1, '2'], [2, '1']]) {
      timers.push(setTimeout(() => {
        out.textContent = n;
        trigger('countdown-pulse', {}, { select: false });
      }, i * 620));
    }
    timers.push(setTimeout(() => {
      out.textContent = 'Go';
      out.classList.add('is-go');
      trigger('countdown-pulse', { pitchScale: 1.5 }, { select: false });
    }, 1860));
    timers.push(setTimeout(() => {
      out.textContent = '3';
      out.classList.remove('is-go');
    }, 3200));
  });
}

/* cards: select and play */
for (const [id, card] of cards) {
  $('[data-play]', card).addEventListener('click', (e) => {
    e.stopPropagation();
    trigger(id);
  });
  card.addEventListener('click', () => select(id));
}

/* ---------------------------------------------------------------- drawer */

const layer = $('#drawerLayer');
const drawer = $('.drawer');
const drawerSize = $('#drawerSize');
const codeOut = $('#codeOut');
const codeEl = codeOut.querySelector('code');
const drawerNote = $('#drawerNote');
const copyCode = $('#copyCode');
const downloadCode = $('#downloadCode');
const SNIPPET_NOTE = 'The exact layers this page is playing, as one standalone function. Paste it into a <code>&lt;script&gt;</code> and call <code>playSound()</code>.';
const MODULE_NOTE = 'A single ES module with all twelve sounds at your current tuning. Import <code>playSound</code>, call it by name.';

let codeText = '';
let lastFocus = null;
let hideTimer = 0;

function highlight(code) {
  const re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(const|let|function|return|if|else|for|of|new|true|false|null|window|Math|export|default|import|from)\b|\b(\d+(?:\.\d+)?)\b/g;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let out = '';
  let at = 0;
  let m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(at, m.index));
    if (m[1]) out += `<span class="tok-c">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="tok-s">${esc(m[2])}</span>`;
    else if (m[3]) out += `<span class="tok-k">${esc(m[3])}</span>`;
    else out += `<span class="tok-n">${esc(m[4])}</span>`;
    at = m.index + m[0].length;
  }
  out += esc(code.slice(at));
  return out;
}

function renderCode() {
  const s = getSound(state.selected);
  if (state.tab === 'snippet') {
    codeText = snippetFor(s, currentLayers());
    drawerSize.textContent = `${kb(codeText)} KB · 1 sound`;
  } else {
    codeText = moduleCode(state.tuning);
    drawerSize.textContent = `${kb(codeText)} KB · 12 sounds`;
  }
  codeEl.innerHTML = highlight(codeText);
  codeOut.parentElement.scrollTop = 0;
  drawerNote.innerHTML = state.tab === 'snippet' ? SNIPPET_NOTE : MODULE_NOTE;
  for (const tab of $$('[data-tab]')) tab.setAttribute('aria-selected', String(tab.dataset.tab === state.tab));
}

function openDrawer(tab = state.tab) {
  state.tab = tab;
  state.drawerOpen = true;
  lastFocus = document.activeElement;
  clearTimeout(hideTimer);
  layer.hidden = false;
  renderCode();
  requestAnimationFrame(() => layer.classList.add('is-open'));
  document.body.classList.add('is-locked');
  drawer.focus({ preventScroll: true });
}

function closeDrawer() {
  if (!state.drawerOpen) return;
  state.drawerOpen = false;
  layer.classList.remove('is-open');
  document.body.classList.remove('is-locked');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    layer.hidden = true;
  }, 260);
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

$('#exportTop').addEventListener('click', () => openDrawer('snippet'));
$('#rackExport').addEventListener('click', () => openDrawer('snippet'));
$('#drawerClose').addEventListener('click', closeDrawer);
$('[data-close-export]').addEventListener('click', closeDrawer);

for (const tab of $$('[data-tab]')) {
  tab.addEventListener('click', () => {
    state.tab = tab.dataset.tab;
    renderCode();
  });
}

copyCode.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(codeText);
    copyCode.textContent = 'Copied';
    copyCode.classList.add('is-done');
    setTimeout(() => {
      copyCode.textContent = 'Copy';
      copyCode.classList.remove('is-done');
    }, 1500);
  } catch {
    copyCode.textContent = 'Clipboard blocked';
    setTimeout(() => {
      copyCode.textContent = 'Copy';
    }, 1800);
  }
});

downloadCode.addEventListener('click', () => {
  const text = moduleCode(state.tuning);
  const blob = new Blob([text], { type: 'text/javascript' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ui-foley.js';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  downloadCode.textContent = 'Saved';
  setTimeout(() => {
    downloadCode.textContent = 'Download ui-foley.js';
  }, 1500);
});

drawer.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const focusable = $$('button, [href], input, [tabindex]:not([tabindex="-1"])', drawer).filter((el) => !el.disabled && el.offsetParent);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

/* ---------------------------------------------------------------- keyboard */

document.addEventListener('keydown', (e) => {
  const onField = e.target instanceof Element && e.target.matches('input, textarea, select');
  if (e.key === 'Escape' && state.drawerOpen) {
    closeDrawer();
    return;
  }
  if (onField) return;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'e') {
    e.preventDefault();
    if (state.drawerOpen) closeDrawer();
    else openDrawer();
    return;
  }
  if (e.key.toLowerCase() === 'm' && !e.metaKey && !e.ctrlKey && !e.altKey) {
    setMuted(!muted);
    return;
  }
  if (/^[1-9]$/.test(e.key)) {
    const sound = SOUNDS[Number(e.key) - 1];
    if (sound) trigger(sound.id);
  }
});

/* ---------------------------------------------------------------- boot */

updateAllMeta();
renderRack();
select(state.selected);

const avg = SOUNDS.reduce((sum, s) => sum + Number(kb(snippetFor(s, layersFor(s.id, defaultTuning(s.id))))), 0) / SOUNDS.length;
$('#statAvg').textContent = `${avg.toFixed(1)} KB`;

window.__foley = {
  state,
  engine,
  trigger,
  select,
  openDrawer,
  closeDrawer,
  renderCode,
  get code() {
    return codeText;
  },
  setMuted,
  snippet: (id = state.selected) => snippetFor(getSound(id), currentLayers(id)),
  module: () => moduleCode(state.tuning),
};
