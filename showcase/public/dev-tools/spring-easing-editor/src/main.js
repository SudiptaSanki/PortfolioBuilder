import {
  SPRING_PRESETS,
  BEZIER_PRESETS,
  DEFAULT_SPRING,
  DEFAULT_BEZIER,
  DEFAULT_DURATION,
  SPRING_RANGES,
  makeSpring,
  makeBezier,
  sampleModel,
  summarize,
  compact,
  linearStops,
  clamp,
} from './motion.js';
import { buildExport, traceRows } from './exporters.js';

const $ = (id) => document.getElementById(id);
const SVG_NS = 'http://www.w3.org/2000/svg';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const els = {
  bench: $('bench'),
  curveSub: $('curveSub'),
  curveTrace: $('curveTrace'),
  curveDur: $('curveDur'),
  graphWrap: $('graphWrap'),
  graph: $('graph'),
  gridLayer: $('gridLayer'),
  compareLine: $('compareLine'),
  curveLine: $('curveLine'),
  curveFillPath: $('curveFillPath'),
  handleLayer: $('handleLayer'),
  playhead: $('playhead'),
  playheadDot: $('playheadDot'),
  modeSpring: $('modeSpring'),
  modeBezier: $('modeBezier'),
  presetList: $('presetList'),
  fieldList: $('fieldList'),
  springPresetsBlock: $('springPresetsBlock'),
  springFieldsBlock: $('springFieldsBlock'),
  bezierBlock: $('bezierBlock'),
  bezierFieldsBlock: $('bezierFieldsBlock'),
  bezierPresetList: $('bezierPresetList'),
  bx1: $('bx1'), by1: $('by1'), bx2: $('bx2'), by2: $('by2'),
  durationInput: $('durationInput'),
  traceList: $('traceList'),
  traceMeta: $('traceMeta'),
  timeline: document.querySelector('.timeline'),
  playBtn: $('playBtn'),
  replayBtn: $('replayBtn'),
  scrub: $('scrub'),
  timeRead: $('timeRead'),
  loopChk: $('loopChk'),
  compareSel: $('compareSel'),
  trackLine: $('trackLine'),
  targetTranslate: $('targetTranslate'),
  targetScale: $('targetScale'),
  targetDrawer: $('targetDrawer'),
  targetScrim: $('targetScrim'),
  targetRotate: $('targetRotate'),
  readTranslate: $('readTranslate'),
  readScale: $('readScale'),
  readDrawer: $('readDrawer'),
  readRotate: $('readRotate'),
  cmpCurrent: $('cmpCurrent'),
  cmpCompare: $('cmpCompare'),
  copyCode: $('copyCode'),
  copyLabel: $('copyLabel'),
  code: $('code'),
  codeBlock: $('codeBlock'),
  codeFormat: $('codeFormat'),
  codeMeta: $('codeMeta'),
  codeNote: $('codeNote'),
  exportCompat: $('exportCompat'),
  exportSub: $('exportSub'),
  copyLink: $('copyLink'),
  resetAll: $('resetAll'),
  statusText: $('statusText'),
  toast: $('toast'),
};

const state = {
  mode: 'spring',
  spring: { ...DEFAULT_SPRING },
  bezier: { ...DEFAULT_BEZIER },
  duration: DEFAULT_DURATION,
  compare: '0.4,0,0.2,1',
  loop: true,
  playing: false,
  progress: 0,
  tab: 'css',
};

const SPRING_FIELDS = [
  { key: 'stiffness', label: 'Stiffness', unit: 'k', range: [50, 800, 1] },
  { key: 'damping', label: 'Damping', unit: 'c', range: [4, 60, 0.5] },
  { key: 'mass', label: 'Mass', unit: 'm', range: [0.5, 4, 0.1] },
  { key: 'velocity', label: 'Initial velocity', unit: 'v₀', range: [-6, 10, 0.1] },
];

let model = null;
let summary = null;
let stops = null;
let domain = { lo: 0, hi: 1 };
let geometry = { w: 0, h: 0, x0: 0, x1: 0, y0: 0, y1: 0 };
let usableTranslate = 0;
let travelCompare = 0;
let travelCompareAlt = 0;
let frameId = 0;
let startedAt = 0;
let startProgress = 0;
let scrubbing = false;
let hashTimer = 0;

/* ------------------------------------------------------------------ */
/* DOM builders                                                        */
/* ------------------------------------------------------------------ */

function fmtSpring(key, value) {
  if (key === 'mass') return compact(value, 2);
  if (key === 'velocity') return compact(value, 1);
  if (key === 'stiffness') return String(Math.round(value));
  return compact(value, 1);
}

function buildFields() {
  const frag = document.createDocumentFragment();
  for (const field of SPRING_FIELDS) {
    const [lo, hi, step] = field.range;
    const wrap = document.createElement('div');
    wrap.className = 'field';

    const top = document.createElement('div');
    top.className = 'field-top';
    const label = document.createElement('label');
    label.htmlFor = `num-${field.key}`;
    label.textContent = field.label;
    const numWrap = document.createElement('div');
    numWrap.className = 'num-wrap';
    const input = document.createElement('input');
    input.className = 'num-input';
    input.type = 'number';
    input.id = `num-${field.key}`;
    input.min = String(lo);
    input.max = String(hi);
    input.step = String(step);
    input.inputMode = 'decimal';
    input.setAttribute('aria-label', `${field.label}, ${field.unit}`);
    const unit = document.createElement('span');
    unit.className = 'unit';
    unit.textContent = field.unit;
    numWrap.append(input, unit);
    top.append(label, numWrap);

    const range = document.createElement('input');
    range.className = 'range';
    range.type = 'range';
    range.id = `range-${field.key}`;
    range.min = String(lo);
    range.max = String(hi);
    range.step = String(step);
    range.setAttribute('aria-label', `${field.label} slider`);

    const scale = document.createElement('div');
    scale.className = 'field-scale';
    const minEl = document.createElement('span');
    minEl.textContent = String(lo);
    const maxEl = document.createElement('span');
    maxEl.textContent = String(hi);
    scale.append(minEl, maxEl);

    wrap.append(top, range, scale);
    frag.append(wrap);

    input.addEventListener('input', () => {
      const v = Number(input.value);
      if (!Number.isFinite(v) || v < lo || v > hi) return;
      setSpring(field.key, v, { from: 'number' });
    });
    input.addEventListener('change', () => {
      let v = Number(input.value);
      if (!Number.isFinite(v)) v = state.spring[field.key];
      v = clamp(v, lo, hi);
      setSpring(field.key, v, { from: 'number', commit: true });
      input.value = fmtSpring(field.key, v);
    });
    input.addEventListener('blur', () => {
      input.value = fmtSpring(field.key, state.spring[field.key]);
    });

    range.addEventListener('input', () => {
      setSpring(field.key, Number(range.value), { from: 'range' });
    });
    range.addEventListener('change', () => {
      commitChange();
    });
  }
  els.fieldList.append(frag);
}

function sparkPath(values, width = 46, height = 16, pad = 2) {
  let min = 0;
  let max = 1;
  for (const v of values) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  const span = Math.max(0.001, max - min);
  return values
    .map((v, i) => {
      const x = pad + (i / (values.length - 1)) * (width - pad * 2);
      const y = height - pad - ((v - min) / span) * (height - pad * 2);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

function presetSpark(modelLike) {
  const vals = [];
  for (let i = 0; i <= 28; i += 1) vals.push(modelLike.valueAt(i / 28));
  return sparkPath(vals);
}

function buildSpringPresets() {
  const frag = document.createDocumentFragment();
  for (const preset of SPRING_PRESETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-row';
    btn.dataset.preset = preset.id;
    btn.setAttribute('aria-pressed', 'false');
    btn.title = `${preset.name} — ${preset.blurb}`;

    const name = document.createElement('span');
    name.className = 'preset-name';
    name.textContent = preset.name;
    const spec = document.createElement('span');
    spec.className = 'preset-spec';
    spec.textContent = `${preset.stiffness} / ${compact(preset.damping, 1)} / ${compact(preset.mass, 2)}`;

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'preset-spark');
    svg.setAttribute('viewBox', '0 0 46 16');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', presetSpark(makeSpring(preset)));
    svg.append(path);

    btn.append(name, spec, svg);
    btn.addEventListener('click', () => {
      state.spring = {
        stiffness: preset.stiffness,
        damping: preset.damping,
        mass: preset.mass,
        velocity: preset.velocity || 0,
      };
      refresh({ commit: true });
    });
    frag.append(btn);
  }
  els.presetList.append(frag);
}

function buildBezierPresets() {
  const frag = document.createDocumentFragment();
  for (const preset of BEZIER_PRESETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-row';
    btn.dataset.preset = preset.id;
    btn.setAttribute('aria-pressed', 'false');
    btn.title = `${preset.name} — ${preset.blurb}`;

    const name = document.createElement('span');
    name.className = 'preset-name';
    name.textContent = preset.name;
    const spec = document.createElement('span');
    spec.className = 'preset-spec';
    spec.textContent = `${compact(preset.x1, 2)} ${compact(preset.y1, 2)} ${compact(preset.x2, 2)} ${compact(preset.y2, 2)}`;

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'preset-spark');
    svg.setAttribute('viewBox', '0 0 46 16');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', presetSpark(makeBezier(preset, 500)));
    svg.append(path);

    btn.append(name, spec, svg);
    btn.addEventListener('click', () => {
      state.bezier = { x1: preset.x1, y1: preset.y1, x2: preset.x2, y2: preset.y2 };
      refresh({ commit: true });
    });
    frag.append(btn);
  }
  els.bezierPresetList.append(frag);
}

/* ------------------------------------------------------------------ */
/* state sync                                                          */
/* ------------------------------------------------------------------ */

function setSpring(key, value, opts = {}) {
  state.spring[key] = clamp(value, SPRING_RANGES[key][0], SPRING_RANGES[key][1]);
  refresh();
  if (opts.commit) commitChange();
}

function syncSpringUI() {
  for (const field of SPRING_FIELDS) {
    const { key } = field;
    const [lo, hi] = field.range;
    const value = state.spring[key];
    const num = $(`num-${key}`);
    const range = $(`range-${key}`);
    if (document.activeElement !== num) num.value = fmtSpring(key, value);
    if (document.activeElement !== range) range.value = String(value);
    const pct = ((value - lo) / (hi - lo)) * 100;
    range.style.setProperty('--fill', `${pct.toFixed(2)}%`);
  }
}

function syncBezierUI() {
  const pairs = [
    [els.bx1, 'x1'], [els.by1, 'y1'], [els.bx2, 'x2'], [els.by2, 'y2'],
  ];
  for (const [input, key] of pairs) {
    if (document.activeElement !== input) input.value = compact(state.bezier[key], 2);
  }
  if (document.activeElement !== els.durationInput) els.durationInput.value = String(state.duration);
}

function syncPressed() {
  const p = state.spring;
  for (const btn of els.presetList.children) {
    const preset = SPRING_PRESETS.find((x) => x.id === btn.dataset.preset);
    if (!preset) continue;
    const match = ['stiffness', 'damping', 'mass', 'velocity'].every(
      (k) => Math.abs(p[k] - (preset[k] || 0)) < 1e-6,
    );
    btn.setAttribute('aria-pressed', String(match));
  }
  const b = state.bezier;
  for (const btn of els.bezierPresetList.children) {
    const preset = BEZIER_PRESETS.find((x) => x.id === btn.dataset.preset);
    if (!preset) continue;
    const match = ['x1', 'y1', 'x2', 'y2'].every((k) => Math.abs(b[k] - preset[k]) < 1e-6);
    btn.setAttribute('aria-pressed', String(match));
  }
}

function syncMode() {
  const spring = state.mode === 'spring';
  els.modeSpring.setAttribute('aria-selected', String(spring));
  els.modeBezier.setAttribute('aria-selected', String(!spring));
  els.springPresetsBlock.hidden = !spring;
  els.springFieldsBlock.hidden = !spring;
  els.bezierBlock.hidden = spring;
  els.bezierFieldsBlock.hidden = spring;
  els.graph.setAttribute(
    'aria-label',
    spring ? 'Spring response curve: value over time' : 'Cubic bezier easing curve with two draggable control points',
  );
}

function syncHash(immediate = false) {
  clearTimeout(hashTimer);
  const write = () => {
    const q = new URLSearchParams();
    q.set('m', state.mode);
    if (state.mode === 'spring') {
      q.set('k', String(state.spring.stiffness));
      q.set('c', String(state.spring.damping));
      q.set('mass', String(state.spring.mass));
      q.set('v', String(state.spring.velocity));
    } else {
      q.set('x1', String(state.bezier.x1));
      q.set('y1', String(state.bezier.y1));
      q.set('x2', String(state.bezier.x2));
      q.set('y2', String(state.bezier.y2));
      q.set('d', String(state.duration));
    }
    q.set('cmp', state.compare);
    try {
      history.replaceState(null, '', `${location.pathname}${location.search}#${q.toString()}`);
    } catch { /* file:// in some browsers */ }
  };
  if (immediate) write();
  else hashTimer = setTimeout(write, 260);
}

function readHash() {
  if (!location.hash || location.hash.length < 2) return;
  const q = new URLSearchParams(location.hash.slice(1));
  const num = (key, fallback) => {
    const v = Number(q.get(key));
    return Number.isFinite(v) ? v : fallback;
  };
  if (q.get('m') === 'bezier') state.mode = 'bezier';
  state.spring = {
    stiffness: clamp(num('k', DEFAULT_SPRING.stiffness), 50, 800),
    damping: clamp(num('c', DEFAULT_SPRING.damping), 4, 60),
    mass: clamp(num('mass', DEFAULT_SPRING.mass), 0.5, 4),
    velocity: clamp(num('v', DEFAULT_SPRING.velocity), -6, 10),
  };
  state.bezier = {
    x1: clamp(num('x1', DEFAULT_BEZIER.x1), 0, 1),
    y1: clamp(num('y1', DEFAULT_BEZIER.y1), -0.6, 1.6),
    x2: clamp(num('x2', DEFAULT_BEZIER.x2), 0, 1),
    y2: clamp(num('y2', DEFAULT_BEZIER.y2), -0.6, 1.6),
  };
  state.duration = clamp(Math.round(num('d', DEFAULT_DURATION)), 100, 3000);
  const cmp = q.get('cmp');
  if (cmp && /^-?[\d.]+(,-?[\d.]+){3}$/.test(cmp)) state.compare = cmp;
}

/* ------------------------------------------------------------------ */
/* rendering                                                           */
/* ------------------------------------------------------------------ */

function refresh(opts = {}) {
  model = state.mode === 'spring'
    ? makeSpring(state.spring)
    : makeBezier(state.bezier, state.duration);
  summary = summarize(model);
  model.peak = summary.max;
  model.dip = summary.min;
  model.overshoot = summary.overshoot;
  stops = state.mode === 'spring' ? linearStops(model) : sampleModel(model, 60);

  syncMode();
  syncSpringUI();
  syncBezierUI();
  syncPressed();
  renderGraph();
  renderTrace();
  renderExport();
  updateMeta();
  applyFrame(state.progress);
  syncHash();

  if (opts.commit) commitChange();
}

function updateMeta() {
  const ms = model.duration;
  const spring = model.kind === 'spring';
  els.curveSub.textContent = spring
    ? `spring · settles in ${ms} ms`
    : `cubic bezier · ${ms} ms`;
  els.curveDur.textContent = `${ms} ms`;
  els.curveTrace.textContent = spring
    ? `overshoot ${(summary.overshoot * 100).toFixed(1)}% · ζ ${model.zeta.toFixed(3)} · ${(model.w0 / (2 * Math.PI)).toFixed(2)} Hz`
    : `peak ${compact(summary.max, 3)} · dip ${compact(summary.min, 3)} · ${stops.length} path points`;
  els.exportSub.textContent = spring
    ? `${stops.length} stops · ${ms} ms`
    : `cubic-bezier · ${ms} ms`;
  els.statusText.textContent = spring ? `spring · ${ms} ms` : `cubic-bezier · ${ms} ms`;
  els.timeRead.textContent = `${(state.progress * ms / 1000).toFixed(2)} / ${(ms / 1000).toFixed(2)} s`;
}

function measureGraph() {
  const rect = els.graphWrap.getBoundingClientRect();
  const w = Math.max(220, Math.round(rect.width));
  const h = Math.max(140, Math.round(rect.height));
  els.graph.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const padL = w < 460 ? 34 : 42;
  geometry = {
    w,
    h,
    x0: padL,
    x1: w - 12,
    y0: 14,
    y1: h - 26,
  };
}

const X = (v) => geometry.x0 + v * (geometry.x1 - geometry.x0);
const Y = (v) =>
  geometry.y1 - ((v - domain.lo) / Math.max(1e-6, domain.hi - domain.lo)) * (geometry.y1 - geometry.y0);

function svgEl(name, attrs = {}) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function renderGraph() {
  if (!model) return;
  measureGraph();

  const values = summary.values;
  let lo = Math.min(0, summary.min);
  let hi = Math.max(1, summary.max);
  if (model.kind === 'bezier') {
    // The draggable handles must stay on-canvas, even when they sit outside the curve.
    lo = Math.min(lo, model.params.y1, model.params.y2);
    hi = Math.max(hi, model.params.y1, model.params.y2);
  }
  const pad = Math.max(0.06, (hi - lo) * 0.045);
  domain = { lo: lo - pad, hi: hi + pad };

  const frag = document.createDocumentFragment();

  // x grid: quarters of the timeline
  for (let i = 0; i <= 4; i += 1) {
    const x = X(i / 4);
    frag.append(svgEl('line', {
      class: `grid-line x${i % 2 === 0 ? ' x-major' : ''}`,
      x1: x, y1: geometry.y0, x2: x, y2: geometry.y1,
    }));
    const msLabel = Math.round((i / 4) * model.duration);
    const label = svgEl('text', {
      x,
      y: geometry.y1 + 15,
      'text-anchor': i === 0 ? 'start' : i === 4 ? 'end' : 'middle',
    });
    label.textContent = i === 0 ? `0 ms` : i === 4 ? `${msLabel} ms` : String(msLabel);
    frag.append(label);
  }

  // y grid: every 0.5 inside the visible domain
  for (let v = -2; v <= 2.0001; v += 0.5) {
    if (v < domain.lo || v > domain.hi) continue;
    const y = Y(v);
    frag.append(svgEl('line', {
      class: 'grid-line',
      x1: geometry.x0, y1: y, x2: geometry.x1, y2: y,
    }));
    const label = svgEl('text', {
      x: geometry.x0 - 7,
      y: y + 3,
      'text-anchor': 'end',
    });
    label.textContent = compact(v, 1);
    frag.append(label);
  }

  // start and target
  for (const v of [0, 1]) {
    const y = Y(v);
    frag.append(svgEl('line', {
      class: 'target-line',
      x1: geometry.x0, y1: y, x2: geometry.x1, y2: y,
    }));
  }

  els.gridLayer.replaceChildren(frag);

  // curve
  const n = values.length - 1;
  let line = '';
  for (let i = 0; i <= n; i += 1) {
    line += `${i === 0 ? 'M' : 'L'}${X(i / n).toFixed(2)} ${Y(values[i]).toFixed(2)}`;
  }
  els.curveLine.setAttribute('d', line);

  // dashed reference curve for the comparison easing
  let altLine = '';
  for (let i = 0; i <= 120; i += 1) {
    altLine += `${i === 0 ? 'M' : 'L'}${X(i / 120).toFixed(2)} ${Y(compareValueAt(i / 120)).toFixed(2)}`;
  }
  els.compareLine.setAttribute('d', altLine);

  const baseline = Y(0);
  els.curveFillPath.setAttribute('d', `${line}L${X(1).toFixed(2)} ${baseline.toFixed(2)}L${X(0).toFixed(2)} ${baseline.toFixed(2)}Z`);

  renderHandles();
  positionPlayhead();
}

function renderHandles() {
  els.handleLayer.replaceChildren();
  if (state.mode !== 'bezier') return;

  const p = model.params;
  const p1 = { x: X(p.x1), y: Y(p.y1) };
  const p2 = { x: X(p.x2), y: Y(p.y2) };
  const start = { x: X(0), y: Y(0) };
  const end = { x: X(1), y: Y(1) };

  const frag = document.createDocumentFragment();
  frag.append(svgEl('line', { class: 'handle-line p1', x1: start.x, y1: start.y, x2: p1.x, y2: p1.y }));
  frag.append(svgEl('line', { class: 'handle-line p2', x1: end.x, y1: end.y, x2: p2.x, y2: p2.y }));

  for (const which of ['p1', 'p2']) {
    const pt = which === 'p1' ? p1 : p2;
    const dot = svgEl('circle', { class: `handle-dot ${which}`, cx: pt.x, cy: pt.y, r: 5.5 });
    const hit = svgEl('circle', {
      class: 'handle-hit', cx: pt.x, cy: pt.y, r: 17,
      tabindex: 0, role: 'slider',
      'aria-label': `${which.toUpperCase()} control point: x ${compact(which === 'p1' ? p.x1 : p.x2, 2)}, y ${compact(which === 'p1' ? p.y1 : p.y2, 2)}`,
      'aria-valuemin': which === 'p1' ? 0 : -0.6,
      'aria-valuemax': 1,
      'aria-valuetext': `x ${compact(which === 'p1' ? p.x1 : p.x2, 2)}, y ${compact(which === 'p1' ? p.y1 : p.y2, 2)}`,
    });
    frag.append(dot, hit);

    const nearTop = pt.y - 9 < geometry.y0 + 9;
    const label = svgEl('text', {
      class: `handle-label ${which}`,
      x: pt.x + (which === 'p1' ? 12 : -12),
      y: nearTop ? pt.y + 20 : pt.y - 10,
      'text-anchor': which === 'p1' ? 'start' : 'end',
    });
    label.textContent = which.toUpperCase();
    frag.append(label);

    hit.addEventListener('pointerdown', (evt) => beginDrag(which, evt));
    hit.addEventListener('keydown', (evt) => {
      const step = evt.shiftKey ? 0.05 : 0.01;
      let dx = 0;
      let dy = 0;
      if (evt.key === 'ArrowLeft') dx = -step;
      else if (evt.key === 'ArrowRight') dx = step;
      else if (evt.key === 'ArrowUp') dy = step;
      else if (evt.key === 'ArrowDown') dy = -step;
      else return;
      evt.preventDefault();
      evt.stopPropagation();
      nudgeHandle(which, dx, dy);
    });
  }

  els.handleLayer.append(frag);
}

function nudgeHandle(which, dx, dy) {
  const p = state.bezier;
  if (which === 'p1') {
    p.x1 = clamp(p.x1 + dx, 0, 1);
    p.y1 = clamp(p.y1 + dy, -0.6, 1.6);
  } else {
    p.x2 = clamp(p.x2 + dx, 0, 1);
    p.y2 = clamp(p.y2 + dy, -0.6, 1.6);
  }
  refresh();
}

let drag = null;

function beginDrag(which, evt) {
  evt.preventDefault();
  if (state.playing) pause();
  drag = { which };
  els.graph.classList.add('dragging');
  moveDrag(evt);
  window.addEventListener('pointermove', moveDrag);
  window.addEventListener('pointerup', endDrag, { once: true });
  window.addEventListener('pointercancel', endDrag, { once: true });
}

function moveDrag(evt) {
  if (!drag) return;
  const rect = els.graph.getBoundingClientRect();
  const px = ((evt.clientX - rect.left) / Math.max(1, rect.width)) * geometry.w;
  const py = ((evt.clientY - rect.top) / Math.max(1, rect.height)) * geometry.h;
  const x = clamp((px - geometry.x0) / Math.max(1, geometry.x1 - geometry.x0), 0, 1);
  const y = clamp(
    domain.lo + ((geometry.y1 - py) / Math.max(1, geometry.y1 - geometry.y0)) * (domain.hi - domain.lo),
    -0.6,
    1.6,
  );
  if (drag.which === 'p1') {
    state.bezier.x1 = x;
    state.bezier.y1 = y;
  } else {
    state.bezier.x2 = x;
    state.bezier.y2 = y;
  }
  refresh();
}

function endDrag() {
  if (!drag) return;
  drag = null;
  els.graph.classList.remove('dragging');
  window.removeEventListener('pointermove', moveDrag);
  commitChange();
}

function positionPlayhead() {
  if (!model) return;
  const x = X(state.progress);
  els.playhead.setAttribute('x1', x);
  els.playhead.setAttribute('y1', geometry.y0);
  els.playhead.setAttribute('x2', x);
  els.playhead.setAttribute('y2', geometry.y1);
  const v = model.valueAt(state.progress);
  els.playheadDot.setAttribute('cx', x);
  els.playheadDot.setAttribute('cy', clamp(Y(v), geometry.y0 - 6, geometry.y1 + 6));
}

function renderTrace() {
  els.traceMeta.textContent = model.kind === 'spring' ? 'spring' : 'bezier';
  const rows = traceRows(model, stops, summary);
  const frag = document.createDocumentFragment();
  for (const [term, value] of rows) {
    const dt = document.createElement('dt');
    dt.textContent = term;
    const dd = document.createElement('dd');
    dd.textContent = value;
    frag.append(dt, dd);
  }
  els.traceList.replaceChildren(frag);
}

function renderExport() {
  const built = buildExport(state.tab, model, stops);
  els.code.textContent = built.code;
  els.codeFormat.textContent = built.format;
  els.codeMeta.textContent = built.meta;
  els.codeNote.textContent = built.note;
  els.exportCompat.textContent = built.compat;
  for (const btn of document.querySelectorAll('.export-tab')) {
    btn.setAttribute('aria-selected', String(btn.dataset.tab === state.tab));
  }
}

/* ------------------------------------------------------------------ */
/* preview application                                                 */
/* ------------------------------------------------------------------ */

function measureTargets() {
  const stage = els.targetTranslate.parentElement;
  usableTranslate = Math.max(0, stage.clientWidth - 24 - els.targetTranslate.offsetWidth);
  const cmpTrack = els.cmpCurrent.parentElement;
  travelCompare = Math.max(0, cmpTrack.clientWidth - els.cmpCurrent.offsetWidth);
  travelCompareAlt = Math.max(0, cmpTrack.clientWidth - els.cmpCompare.offsetWidth);
}

function applyFrame(p) {
  if (!model) return;
  const e = model.valueAt(clamp(p, 0, 1));
  // Leave room on the right for the overshoot, and end the track line at the rest pose.
  const over = Math.max(0, (summary ? summary.max : 1) - 1);
  const travel = usableTranslate / (1 + over);
  const px = Math.round(e * travel);
  els.targetTranslate.style.transform = `translateX(${e * travel}px)`;
  els.readTranslate.textContent = `${px} px`;
  els.trackLine.style.width = `${Math.min(usableTranslate + els.targetTranslate.offsetWidth, travel + els.targetTranslate.offsetWidth)}px`;

  const scaleValue = 0.7 + 0.3 * e;
  els.targetScale.style.transform = `scale(${scaleValue})`;
  els.targetScale.style.opacity = String(clamp(0.3 + 0.7 * e, 0, 1));
  els.readScale.textContent = `${scaleValue.toFixed(2)}×`;

  const off = clamp(1 - e, 0, 1);
  els.targetDrawer.style.transform = `translateX(${off * 100}%)`;
  els.targetScrim.style.opacity = String(clamp(e, 0, 1) * 0.5);
  els.readDrawer.textContent = e > 0.995 ? 'seated' : `${Math.round(off * 100)}% out`;

  const deg = (1 - e) * 90;
  els.targetRotate.style.transform = `rotateY(${deg.toFixed(1)}deg)`;
  els.readRotate.textContent = `${Math.round(deg)}°`;

  // The comparison lane is about timing, not overshoot: keep both pills inside the track.
  const alt = compareValueAt(p);
  els.cmpCurrent.style.transform = `translateX(${clamp(e, 0, 1) * travelCompare}px)`;
  els.cmpCompare.style.transform = `translateX(${clamp(alt, 0, 1) * travelCompareAlt}px)`;
}

let compareModel = null;
function compareValueAt(p) {
  if (!compareModel) compareModel = makeBezier(parseCompare(state.compare), state.duration);
  return compareModel.valueAt(p);
}

function parseCompare(value) {
  const [x1, y1, x2, y2] = value.split(',').map(Number);
  return { x1, y1, x2, y2 };
}

/* ------------------------------------------------------------------ */
/* clock                                                               */
/* ------------------------------------------------------------------ */

function setProgress(p) {
  state.progress = clamp(p, 0, 1);
  applyFrame(state.progress);
  positionPlayhead();
  const ms = model.duration;
  els.timeRead.textContent = `${(state.progress * ms / 1000).toFixed(2)} / ${(ms / 1000).toFixed(2)} s`;
  if (!scrubbing) els.scrub.value = String(Math.round(state.progress * 1000));
  els.scrub.style.setProperty('--scrub', `${(state.progress * 100).toFixed(2)}%`);
}

function startPlayback(from) {
  cancelAnimationFrame(frameId);
  state.playing = true;
  startProgress = from ?? (state.progress >= 0.999 ? 0 : state.progress);
  startedAt = performance.now();
  updatePlayUI();
  frameId = requestAnimationFrame(step);
}

function step(now) {
  if (!state.playing) return;
  const elapsed = now - startedAt;
  let p = startProgress + elapsed / model.duration;
  if (p >= 1) {
    if (state.loop) {
      startedAt = now;
      startProgress = 0;
      p = 0;
    } else {
      p = 1;
      state.playing = false;
    }
  }
  setProgress(p);
  if (state.playing) frameId = requestAnimationFrame(step);
  else updatePlayUI();
}

function pause() {
  if (!state.playing) return;
  state.playing = false;
  cancelAnimationFrame(frameId);
  updatePlayUI();
}

function updatePlayUI() {
  els.timeline.classList.toggle('is-playing', state.playing);
  els.playBtn.setAttribute('aria-label', state.playing ? 'Pause preview' : 'Play preview');
}

function commitChange() {
  syncHash();
  if (reducedMotion) return;
  startPlayback(0);
}

/* ------------------------------------------------------------------ */
/* actions                                                             */
/* ------------------------------------------------------------------ */

function replay() {
  setProgress(0);
  startPlayback(0);
}

function togglePlay() {
  if (state.playing) pause();
  else startPlayback(state.progress >= 0.999 ? 0 : state.progress);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }
}

function flash(button, label, text, original) {
  if (button._timer) clearTimeout(button._timer);
  label.textContent = text;
  button.classList.add('copied');
  button._timer = setTimeout(() => {
    label.textContent = original;
    button.classList.remove('copied');
  }, 1500);
}

let toastTimer = 0;
function showToast(message) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 1700);
}

function resetAll() {
  state.spring = { ...DEFAULT_SPRING };
  state.bezier = { ...DEFAULT_BEZIER };
  state.duration = DEFAULT_DURATION;
  state.compare = '0.4,0,0.2,1';
  state.loop = true;
  els.loopChk.checked = true;
  els.compareSel.value = state.compare;
  compareModel = null;
  refresh();
  setProgress(0);
  if (!reducedMotion) startPlayback(0);
  syncHash(true);
}

function setMode(mode) {
  if (state.mode === mode) return;
  state.mode = mode;
  pause();
  compareModel = null;
  refresh();
  setProgress(0);
  if (!reducedMotion) startPlayback(0);
  syncHash(true);
}

/* ------------------------------------------------------------------ */
/* wiring                                                              */
/* ------------------------------------------------------------------ */

buildFields();
buildSpringPresets();
buildBezierPresets();
readHash();

els.modeSpring.addEventListener('click', () => setMode('spring'));
els.modeBezier.addEventListener('click', () => setMode('bezier'));
els.modeSpring.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { e.preventDefault(); setMode('bezier'); els.modeBezier.focus(); }
});
els.modeBezier.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); setMode('spring'); els.modeSpring.focus(); }
});

els.playBtn.addEventListener('click', togglePlay);
els.replayBtn.addEventListener('click', replay);

els.scrub.addEventListener('pointerdown', () => { scrubbing = true; pause(); });
els.scrub.addEventListener('pointerup', () => { scrubbing = false; });
els.scrub.addEventListener('pointercancel', () => { scrubbing = false; });
els.scrub.addEventListener('input', () => {
  pause();
  setProgress(Number(els.scrub.value) / 1000);
});
els.scrub.addEventListener('change', () => { scrubbing = false; });

els.loopChk.addEventListener('change', () => {
  state.loop = els.loopChk.checked;
  if (state.loop && state.progress >= 0.999) {
    setProgress(0);
    startPlayback(0);
  }
});

els.compareSel.addEventListener('change', () => {
  state.compare = els.compareSel.value;
  compareModel = null;
  syncHash();
  renderGraph();
  applyFrame(state.progress);
});

for (const input of [els.bx1, els.by1, els.bx2, els.by2]) {
  const key = input.id.slice(1);
  input.addEventListener('input', () => {
    const v = Number(input.value);
    if (!Number.isFinite(v)) return;
    if ((key === 'x1' || key === 'x2') && (v < 0 || v > 1)) return;
    if ((key === 'y1' || key === 'y2') && (v < -0.6 || v > 1.6)) return;
    state.bezier[key] = v;
    refresh();
  });
  input.addEventListener('change', () => {
    let v = Number(input.value);
    if (!Number.isFinite(v)) v = state.bezier[key];
    if (key === 'x1' || key === 'x2') v = clamp(v, 0, 1);
    else v = clamp(v, -0.6, 1.6);
    state.bezier[key] = v;
    input.value = compact(v, 2);
    refresh({ commit: true });
  });
}

els.durationInput.addEventListener('input', () => {
  const v = Number(els.durationInput.value);
  if (!Number.isFinite(v) || v < 100 || v > 3000) return;
  state.duration = Math.round(v);
  compareModel = null;
  refresh();
});
els.durationInput.addEventListener('change', () => {
  let v = Number(els.durationInput.value);
  if (!Number.isFinite(v)) v = state.duration;
  state.duration = clamp(Math.round(v), 100, 3000);
  els.durationInput.value = String(state.duration);
  refresh({ commit: true });
});

const exportTabs = [...document.querySelectorAll('.export-tab')];
for (const btn of exportTabs) {
  btn.addEventListener('click', () => {
    state.tab = btn.dataset.tab;
    els.codeBlock.scrollTop = 0;
    els.codeBlock.scrollLeft = 0;
    renderExport();
  });
  btn.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const i = exportTabs.indexOf(btn);
    const next = exportTabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + exportTabs.length) % exportTabs.length];
    next.focus();
    next.click();
  });
}

els.copyCode.addEventListener('click', async () => {
  const ok = await copyText(els.code.textContent);
  flash(els.copyCode, els.copyLabel, ok ? 'Copied!' : 'Press ⌘C', 'Copy');
});

els.copyLink.addEventListener('click', async () => {
  syncHash(true);
  const ok = await copyText(location.href);
  const label = els.copyLink.querySelector('span');
  if (label) {
    const original = 'Copy link';
    label.textContent = ok ? 'Link copied' : 'Copy failed';
    if (els.copyLink._timer) clearTimeout(els.copyLink._timer);
    els.copyLink._timer = setTimeout(() => { label.textContent = original; }, 1600);
  }
  showToast(ok ? 'Share link copied' : 'Copy failed — select the address bar instead');
});

els.resetAll.addEventListener('click', resetAll);

window.addEventListener('keydown', (e) => {
  const active = document.activeElement;
  const tag = active ? active.tagName : '';
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
  // Space belongs to a focused control; don't steal it from buttons and links.
  if (e.code === 'Space' && active && active.closest && active.closest('button, a, [role="button"]')) return;
  if (e.code === 'Space') {
    e.preventDefault();
    togglePlay();
  } else if (e.key === 'r' || e.key === 'R') {
    e.preventDefault();
    replay();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    pause();
    setProgress(state.progress - (e.shiftKey ? 0.05 : 0.01));
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    pause();
    setProgress(state.progress + (e.shiftKey ? 0.05 : 0.01));
  }
});

let resizeTimer = 0;
const onResize = () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (!model) return;
    renderGraph();
    measureTargets();
    applyFrame(state.progress);
  }, 80);
};
new ResizeObserver(onResize).observe(els.bench);
new ResizeObserver(onResize).observe(els.graphWrap);

document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});

/* ------------------------------------------------------------------ */
/* boot                                                                */
/* ------------------------------------------------------------------ */

els.loopChk.checked = state.loop;
els.compareSel.value = state.compare;
if (!els.compareSel.value) {
  state.compare = '0.4,0,0.2,1';
  els.compareSel.value = state.compare;
}

refresh();
requestAnimationFrame(() => {
  measureTargets();
  renderGraph();
  setProgress(0);
  if (!reducedMotion) startPlayback(0);
  else updatePlayUI();
  document.fonts?.ready?.then(() => {
    measureTargets();
    renderGraph();
    applyFrame(state.progress);
  });
});
