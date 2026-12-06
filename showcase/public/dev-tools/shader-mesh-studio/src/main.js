/* Refract — studio wiring.
   State lives in one object; the engine, the controls and the export drawer
   all read from it, so what you see is exactly what you copy. */

import { SHADERS, glslFile } from './shaders.js';
import { PALETTES, SHADER_ANGLE } from './palettes.js';
import { Engine, renderThumbnails } from './engine.js';
import { exportSet } from './export.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const DEFAULTS = { speed: 1, scale: 1, warp: 0.35, grain: 0.25 };
const STORE_KEY = 'refract.studio.v1';

const canvas = $('#canvas');
const stage = $('#stage');
const overlay = $('#overlay');
const drawer = $('#drawer');
const codeEl = $('#codeOut');
const toastEl = $('#toast');

const shaderById = (id) => SHADERS.find((s) => s.id === id) || SHADERS[0];
const paletteById = (id) => PALETTES.find((p) => p.id === id) || PALETTES[0];

let state = {
  shaderId: 'aurora',
  paletteId: 'signal',
  colors: PALETTES[0].colors.map((c) => c.toLowerCase()),
  speed: DEFAULTS.speed,
  scale: DEFAULTS.scale,
  warp: DEFAULTS.warp,
  angle: SHADER_ANGLE.aurora,
  grain: DEFAULTS.grain,
  mode: 'full',
  playing: true,
  tab: 'vanilla'
};

/* ------------------------------------------------------------- persistence */
let saveTimer = 0;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (err) {
      /* storage can be unavailable in private mode; the studio still works */
    }
  }, 260);
}

function restore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && typeof saved === 'object') {
      if (SHADERS.some((s) => s.id === saved.shaderId)) state.shaderId = saved.shaderId;
      if (PALETTES.some((p) => p.id === saved.paletteId)) state.paletteId = saved.paletteId;
      if (Array.isArray(saved.colors) && saved.colors.length === 4 && saved.colors.every((c) => /^#[0-9a-f]{6}$/i.test(c))) {
        state.colors = saved.colors.slice();
      } else {
        state.colors = paletteById(state.paletteId).colors.map((c) => c.toLowerCase());
      }
      for (const k of ['speed', 'scale', 'warp', 'angle', 'grain']) {
        if (typeof saved[k] === 'number' && Number.isFinite(saved[k])) state[k] = saved[k];
      }
      if (saved.mode === 'card' || saved.mode === 'full') state.mode = saved.mode;
      if (typeof saved.playing === 'boolean') state.playing = saved.playing;
      if (['vanilla', 'css', 'html'].includes(saved.tab)) state.tab = saved.tab;
    }
  } catch (err) {
    /* ignore malformed state */
  }
}

/* ------------------------------------------------------------------ globals */
let engine = null;
try {
  engine = new Engine(canvas, SHADERS);
} catch (err) {
  const flag = document.createElement('div');
  flag.className = 'paused-flag';
  flag.textContent = 'WebGL unavailable — the CSS fallback in Export still works';
  stage.appendChild(flag);
  console.error(err);
}

const shader = () => shaderById(state.shaderId);
const palette = () => paletteById(state.paletteId);
function paletteLabel() {
  const active = PALETTES.find((p) => p.colors.every((c, i) => c.toLowerCase() === state.colors[i].toLowerCase()));
  return active ? active.name : 'Custom';
}

/* ------------------------------------------------------------ shader list */
const thumbCache = {};
let thumbTimer = 0;

function buildThumbs() {
  try {
    const map = renderThumbnails(SHADERS, state.colors);
    Object.assign(thumbCache, map);
    $$('#shaderList .shader-thumb').forEach((img) => {
      const id = img.dataset.thumb;
      if (thumbCache[id]) img.src = thumbCache[id];
    });
  } catch (err) {
    console.error(err);
  }
}

function scheduleThumbs() {
  clearTimeout(thumbTimer);
  thumbTimer = setTimeout(buildThumbs, 220);
}

function buildShaderList() {
  const list = $('#shaderList');
  list.textContent = '';
  for (const s of SHADERS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'shader';
    b.dataset.shader = s.id;
    b.setAttribute('aria-pressed', String(s.id === state.shaderId));
    b.title = s.blurb;
    b.innerHTML = `
      <img class="shader-thumb" alt="" width="76" height="46" data-thumb="${s.id}">
      <span class="shader-text">
        <span class="shader-name">${s.name}</span>
        <span class="shader-fam">${s.family}</span>
      </span>`;
    b.addEventListener('click', () => setShader(s.id));
    list.appendChild(b);
  }
  $('#shaderCount').textContent = String(SHADERS.length);
}

/* ------------------------------------------------------------- palettes */
function paintPalettes() {
  const list = $('#paletteList');
  list.textContent = '';
  for (const p of PALETTES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'palette';
    b.dataset.palette = p.id;
    b.setAttribute('aria-pressed', String(p.id === state.paletteId));
    b.innerHTML = `<span class="palette-strip">${p.colors.map((c) => `<i style="background:${c}"></i>`).join('')}</span><span class="palette-name">${p.name}</span>`;
    b.addEventListener('click', () => setPalette(p.id));
    list.appendChild(b);
  }
}

/* --------------------------------------------------------------- colours */
const ROLES = ['Base', 'Low', 'High', 'Peak'];

function buildColorRows() {
  const wrap = $('#colorRows');
  wrap.textContent = '';
  state.colors.forEach((hex, i) => {
    const row = document.createElement('div');
    row.className = 'color-row';
    row.innerHTML = `
      <input class="swatch" type="color" value="${hex}" aria-label="${ROLES[i]} colour picker" data-i="${i}">
      <span class="color-role">${ROLES[i]}</span>
      <input class="hex mono" type="text" value="${hex.toUpperCase()}" maxlength="7" spellcheck="false" aria-label="${ROLES[i]} hex value" data-i="${i}">`;
    wrap.appendChild(row);
  });

  $$('#colorRows .swatch').forEach((inp) => {
    inp.addEventListener('input', () => setColor(+inp.dataset.i, inp.value));
  });
  $$('#colorRows .hex').forEach((inp) => {
    inp.addEventListener('change', () => {
      const v = normalizeHex(inp.value);
      if (!v) {
        inp.classList.add('is-bad');
        inp.value = state.colors[+inp.dataset.i].toUpperCase();
        setTimeout(() => inp.classList.remove('is-bad'), 900);
        return;
      }
      inp.classList.remove('is-bad');
      setColor(+inp.dataset.i, v);
    });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') inp.blur();
    });
  });
}

function normalizeHex(raw) {
  let v = String(raw).trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(v)) v = v.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(v)) return null;
  return `#${v.toLowerCase()}`;
}

function syncColorInputs() {
  $$('#colorRows .swatch').forEach((inp) => {
    inp.value = state.colors[+inp.dataset.i];
  });
  $$('#colorRows .hex').forEach((inp) => {
    inp.value = state.colors[+inp.dataset.i].toUpperCase();
  });
  const active = PALETTES.find((p) => p.colors.every((c, i) => c.toLowerCase() === state.colors[i].toLowerCase()));
  if (active) state.paletteId = active.id;
  else state.paletteId = 'custom';
  $('#paletteName').textContent = active ? active.name : 'Custom';
  paintPalettes();
}

function setColor(i, hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return;
  state.colors[i] = hex.toLowerCase();
  if (engine) engine.setColors(state.colors);
  syncColorInputs();
  scheduleThumbs();
  refreshCodeSoon();
  updateCardMeta();
  save();
}

function setPalette(id) {
  const p = paletteById(id);
  state.paletteId = p.id;
  state.colors = p.colors.map((c) => c.toLowerCase());
  if (engine) engine.setColors(state.colors);
  syncColorInputs();
  scheduleThumbs();
  refreshCodeSoon();
  updateCardMeta();
  save();
}

/* --------------------------------------------------------------- controls */
const RANGES = { speed: '#s-speed', scale: '#s-scale', warp: '#s-warp', angle: '#s-angle', grain: '#s-grain' };

function fmt(param, v) {
  if (param === 'speed' || param === 'scale') return `${v.toFixed(2)}×`;
  if (param === 'angle') return `${Math.round(v)}°`;
  return `${Math.round(v * 100)}%`;
}

function paintRange(input) {
  const min = parseFloat(input.min);
  const max = parseFloat(input.max);
  const pct = ((parseFloat(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--fill', `${Math.max(0, Math.min(100, pct))}%`);
}

function syncControls() {
  for (const [param, sel] of Object.entries(RANGES)) {
    const input = $(sel);
    input.value = state[param];
    paintRange(input);
    $(`#v-${param}`).textContent = fmt(param, state[param]);
  }
}

function bindControls() {
  for (const [param, sel] of Object.entries(RANGES)) {
    const input = $(sel);
    input.addEventListener('input', () => {
      const v = parseFloat(input.value);
      state[param] = v;
      paintRange(input);
      $(`#v-${param}`).textContent = fmt(param, v);
      if (engine) engine.setUniforms({ [param]: v });
      refreshCodeSoon();
      updateCardMeta();
      save();
    });
  }

  $('#resetBtn').addEventListener('click', () => {
    Object.assign(state, DEFAULTS);
    state.angle = SHADER_ANGLE[state.shaderId] ?? 0;
    if (engine) engine.setUniforms({ ...DEFAULTS, angle: state.angle });
    syncControls();
    refreshCodeSoon();
    updateCardMeta();
    save();
    toast('Controls reset');
  });
}

function setShader(id) {
  const s = shaderById(id);
  state.shaderId = s.id;
  state.angle = SHADER_ANGLE[s.id] ?? 0;
  if (engine) {
    engine.setShader(s.id);
    engine.setUniforms({ angle: state.angle });
  }
  $$('#shaderList .shader').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.shader === s.id)));
  syncControls();
  $('#statusShader').textContent = s.name;
  $('#glslMeta').innerHTML = `<b>${s.name}</b><br>${s.blurb}<br>${glslFile(s, withNames()).split('\n').length} lines · fragment only`;
  refreshCodeSoon();
  updateCardMeta();
  save();
}

/* ------------------------------------------------------------------- stage */
function setMode(mode) {
  state.mode = mode;
  document.body.dataset.mode = mode;
  overlay.hidden = mode !== 'card';
  $$('.seg [data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  if (engine) engine.resize();
  updateCardMeta();
  save();
}

function setPlaying(v) {
  state.playing = !!v;
  if (engine) engine.setPlaying(state.playing);
  const btn = $('#playBtn');
  btn.setAttribute('aria-pressed', String(state.playing));
  $('.btn-label', btn).textContent = state.playing ? 'Pause' : 'Play';
  $('#pausedBadge').hidden = state.playing;
  if (!state.playing) {
    const t = engine ? engine.time : 0;
    $('#pausedAt').textContent = `${t.toFixed(1)}s`;
  }
  save();
}

function updateCardMeta() {
  if (state.mode !== 'card') return;
  const w = engine ? engine.canvas.width : 0;
  const h = engine ? engine.canvas.height : 0;
  $('#cardSize').textContent = `${w}×${h}`;
  $('#cardWeight').textContent = `${(glslFile(shader(), withNames()).length / 1024).toFixed(1)} KB`;
}

function updateStatus() {
  if (!engine) return;
  $('#statusRes').textContent = `${engine.canvas.width}×${engine.canvas.height}`;
  $('#statusFps').textContent = state.playing ? 'GLSL ES 1.0' : 'paused';
}

/* ------------------------------------------------------------------ drawer */
const FILE_FOR = {
  vanilla: { name: () => `refract-${state.shaderId}.js`, label: 'Download .js', mime: 'text/javascript', note: 'One canvas, ten uniforms, no dependencies.' },
  css: { name: () => `refract-${state.shaderId}.css`, label: 'Download .css', mime: 'text/css', note: 'Layered gradients for builds without WebGL — an approximation.' },
  html: { name: () => `refract-${state.shaderId}.html`, label: 'Download .html', mime: 'text/html', note: 'Self-contained page: open it in a browser and it runs.' }
};

let codeTimer = 0;
let currentCode = '';

function renderCode() {
  const set = exportSet(state, shader());
  currentCode = set[state.tab] || '';
  codeEl.textContent = currentCode;
  const bytes = new Blob([currentCode]).size;
  $('#codeFile').textContent = FILE_FOR[state.tab].name();
  $('#codeSize').textContent = `${(bytes / 1024).toFixed(1)} KB · ${currentCode.split('\n').length} lines`;
  $('#dlBtn').textContent = FILE_FOR[state.tab].label;
  $('#drawerNote').textContent = FILE_FOR[state.tab].note;
  $('#drawerSub').textContent = `${shader().name} · ${paletteLabel()}`;
}

function refreshCodeSoon() {
  if (drawer.classList.contains('is-open')) {
    clearTimeout(codeTimer);
    codeTimer = setTimeout(renderCode, 90);
  }
}

function openDrawer() {
  renderCode();
  $('#drawerSub').textContent = `${shader().name} · ${paletteLabel()}`;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#drawerClose').focus({ preventScroll: true });
}

function closeDrawer() {
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  $('#exportBtn').focus({ preventScroll: true });
}

function setTab(tab) {
  state.tab = tab;
  $$('.xtabs [data-tab]').forEach((b) => {
    const on = b.dataset.tab === tab;
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-selected', String(on));
  });
  renderCode();
  save();
}

function download(name, text, mime) {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

let toastTimer = 0;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 1800);
}

async function flashCopied(btn, label) {
  const old = label ?? btn.textContent;
  const ok = await copyText(currentCode || exportSet(state, shader())[state.tab]);
  btn.textContent = ok ? 'Copied!' : 'Copy failed';
  toast(ok ? 'Code copied to clipboard' : 'Clipboard blocked by the browser');
  setTimeout(() => { btn.textContent = old; }, 1400);
}

/* --------------------------------------------------------------- debug hook */
function withNames() {
  return { ...state, paletteName: paletteLabel() };
}

window.RefractStudio = {
  get state() { return { ...state, colors: state.colors.slice() }; },
  engine,
  setShader,
  setPalette,
  setColor,
  setMode,
  setPlaying,
  openExport: openDrawer,
  closeExport: closeDrawer,
  code: () => exportSet(state, shader()),
  glsl: () => glslFile(shader(), withNames())
};

/* -------------------------------------------------------------------- init */
restore();
buildShaderList();
paintPalettes();
buildColorRows();
if (engine) {
  engine.setShader(state.shaderId);
  engine.setColors(state.colors);
  engine.setUniforms({ speed: state.speed, scale: state.scale, warp: state.warp, angle: state.angle, grain: state.grain });
  engine.setPlaying(state.playing);
}
syncControls();
syncColorInputs();
bindControls();
setShader(state.shaderId);
setMode(state.mode);
setPlaying(state.playing);
updateStatus();

$$('.seg [data-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
$('#playBtn').addEventListener('click', () => setPlaying(!state.playing));
$('#exportBtn').addEventListener('click', openDrawer);
$('#drawerClose').addEventListener('click', closeDrawer);
$('#drawerScrim').addEventListener('click', closeDrawer);
$$('.xtabs [data-tab]').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));

$('#copyBtn').addEventListener('click', (e) => flashCopied(e.currentTarget, 'Copy code'));
$('#dlBtn').addEventListener('click', () => {
  const f = FILE_FOR[state.tab];
  download(f.name(), currentCode, f.mime);
  toast(`${f.name()} downloaded`);
});
$('#glslDl').addEventListener('click', () => {
  const name = `refract-${state.shaderId}.glsl`;
  download(name, glslFile(shader(), withNames()), 'text/plain');
  toast(`${name} downloaded`);
});
$('#copyGlsl').addEventListener('click', async (e) => {
  const btn = e.currentTarget;
  const ok = await copyText(glslFile(shader(), withNames()));
  btn.textContent = ok ? 'Copied!' : 'Copy failed';
  toast(ok ? 'Shader source copied' : 'Clipboard blocked by the browser');
  setTimeout(() => { btn.textContent = 'Copy GLSL'; }, 1400);
});

$$('#s-speed, #s-scale, #s-warp, #s-angle, #s-grain').forEach((inp) => {
  inp.addEventListener('input', () => paintRange(inp));
});

$$('#mtabs [data-mview]').forEach((b) => {
  b.addEventListener('click', () => {
    document.body.dataset.mview = b.dataset.mview;
    $$('#mtabs [data-mview]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
    e.preventDefault();
    closeDrawer();
    return;
  }
  if (e.code === 'Space' && !/^(INPUT|TEXTAREA|SELECT|BUTTON|PRE|A)$/.test(document.activeElement?.tagName || '')) {
    e.preventDefault();
    setPlaying(!state.playing);
  }
});

/* the shader draws once even when paused, so a resize never leaves it blank */
const ro = new ResizeObserver(() => {
  if (!engine) return;
  engine.resize();
  updateStatus();
  updateCardMeta();
});
ro.observe($('.canvas-wrap', stage));
window.addEventListener('resize', () => { if (engine) engine.resize(); });

setTimeout(buildThumbs, 60);
setTimeout(() => { if (engine) engine.resize(); updateStatus(); }, 220);

window.addEventListener('beforeunload', () => { if (engine) engine.dispose(); });
