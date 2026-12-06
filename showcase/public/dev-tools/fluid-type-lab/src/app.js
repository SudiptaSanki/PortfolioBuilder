/* Fluid Type Lab — zero-dependency workbench */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const STORAGE_KEY = 'fluid-type-lab:v1';

const STEPS = [
  { id: 'h1', name: 'H1', exp: 4, leading: 1.02, tracking: '-0.03em', note: 'Display' },
  { id: 'h2', name: 'H2', exp: 3, leading: 1.08, tracking: '-0.02em', note: 'Section' },
  { id: 'h3', name: 'H3', exp: 2, leading: 1.15, tracking: '-0.015em', note: 'Subhead' },
  { id: 'h4', name: 'H4', exp: 1, leading: 1.25, tracking: '-0.01em', note: 'Label' },
  { id: 'body', name: 'Body', exp: 0, leading: 1.6, tracking: '0', note: 'Reading' },
  { id: 'small', name: 'Small', exp: -1, leading: 1.5, tracking: '0.005em', note: 'Caption' },
  { id: 'mono', name: 'Mono', exp: 0, leading: 1.5, tracking: '0', note: '0.9 × body', factor: 0.9, mono: true }
];

const RATIO_NAMES = {
  1.125: 'Major Second', 1.2: 'Minor Third', 1.25: 'Major Third',
  1.333: 'Perfect Fourth', 1.414: 'Augmented Fourth', 1.618: 'Golden Ratio'
};

const CURATED_PAIRS = [
  { name: 'Ink / charcoal', fg: '#F2F2F2', bg: '#0E0E0E' },
  { name: 'Acid / charcoal', fg: '#D2F800', bg: '#0E0E0E' },
  { name: 'Charcoal / acid', fg: '#0E0E0E', bg: '#D2F800' },
  { name: 'Emerald / pine', fg: '#10B981', bg: '#04140E' },
  { name: 'White / navy', fg: '#FFFFFF', bg: '#0B1B3A' },
  { name: 'Charcoal / emerald', fg: '#0E0E0E', bg: '#10B981' }
];

const DEFAULT_STATE = {
  scale: { vwMin: 320, vwMax: 1600, baseMin: 18, baseMax: 22, ratio: 1.25, previewVw: 768 },
  bench: { family: 'switzer', weight: 540, tracking: -0.01, leading: 1.55, measure: 66 },
  contrast: { fg: '#F2F2F2', bg: '#0E0E0E' }
};

let state = loadState();
let activeTab = 'vars';
let lastFocus = null;
let drawerTimer = 0;

function loadState() {
  const copy = structuredClone(DEFAULT_STATE);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return copy;
    const saved = JSON.parse(raw);
    if (saved.scale) Object.assign(copy.scale, saved.scale);
    if (saved.bench) Object.assign(copy.bench, saved.bench);
    if (saved.contrast) Object.assign(copy.contrast, saved.contrast);
  } catch (_) { /* storage can be unavailable; defaults still work */ }
  return copy;
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { /* ignore */ }
}

/* ---------- number + colour helpers ---------- */
const f4 = (n) => {
  let out = n.toFixed(4).replace(/\.?0+$/, '');
  if (out === '-0' || out === '') out = '0';
  return out;
};
const f1 = (n) => n.toFixed(1).replace(/\.0$/, '');
const f2 = (n) => n.toFixed(2);
const clampNum = (n, min, max) => Math.min(max, Math.max(min, n));

function hexToRgb(hex) {
  let h = String(hex).trim().replace(/^#/, '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

function relLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
  const a = relLuminance(fg);
  const b = relLuminance(bg);
  const [hi, lo] = a >= b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

function normaliseHex(value) {
  let h = String(value).trim();
  if (!h.startsWith('#')) h = '#' + h;
  if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h)) return null;
  if (h.length === 4) h = '#' + h.slice(1).split('').map((c) => c + c).join('');
  return h.toUpperCase();
}

/* ---------- fluid scale maths ---------- */
function stepSizes(step) {
  const { baseMin, baseMax, ratio } = state.scale;
  const factor = step.factor || 1;
  const pow = Math.pow(ratio, step.exp);
  return { min: baseMin * pow * factor, max: baseMax * pow * factor };
}

function fluidAt(step, vw) {
  const { min, max } = stepSizes(step);
  const { vwMin, vwMax } = state.scale;
  const span = vwMax - vwMin || 1;
  const slope = (max - min) / span;
  const intercept = min - slope * vwMin;
  const raw = intercept + slope * vw;
  return clampNum(raw, Math.min(min, max), Math.max(min, max));
}

function clampExprFor(step) {
  const { min, max } = stepSizes(step);
  const { vwMin, vwMax } = state.scale;
  const slope = (max - min) / (vwMax - vwMin || 1);
  const intercept = min - slope * vwMin;
  const a = f4(min / 16);
  const b = f4(intercept / 16);
  const c = f4(slope * 100);
  const d = f4(max / 16);
  const sign = Number(c) < 0 ? '-' : '+';
  return `clamp(${a}rem, ${b}rem ${sign} ${f4(Math.abs(Number(c)))}vw, ${d}rem)`;
}

/* ---------- rendering: scale ---------- */
const els = {
  vpMin: $('#vpMin'), vpMax: $('#vpMax'), vpOut: $('#vpOut'),
  vpMinOut: $('#vpMinOut'), vpMaxOut: $('#vpMaxOut'), vpViz: $('#vpViz'),
  baseMin: $('#baseMin'), baseMax: $('#baseMax'), baseOut: $('#baseOut'),
  baseMinOut: $('#baseMinOut'), baseMaxOut: $('#baseMaxOut'), baseViz: $('#baseViz'),
  ratioOut: $('#ratioOut'), ratioGrid: $('#ratioGrid'),
  h1Formula: $('#h1Formula'), scaleRows: $('#scaleRows'),
  device: $('#device'), viewportSeg: $('#viewportSeg'), stageMeta: $('#stageMeta'),
  specAA: $('#specAA'), specH2: $('#specH2'), specBody: $('#specBody'),
  specSmall: $('#specSmall'), specMono: $('#specMono'), specDisplayMeta: $('#specDisplayMeta'),
  liveContrast: $('#liveContrast'), liveRange: $('#liveRange'), liveRatio: $('#liveRatio'),
  introFormula: $('#introFormula'), introSpecMeta: $('#introSpecMeta'), introRatio: $('#introRatio')
};

function setFill(input) {
  const min = Number(input.min);
  const max = Number(input.max);
  const pct = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--fill', `${pct}%`);
}

function setViz(el, min, max, floor, ceil) {
  const span = ceil - floor || 1;
  const i = el.querySelector('i');
  i.style.left = `${((min - floor) / span) * 100}%`;
  i.style.right = `${100 - ((max - floor) / span) * 100}%`;
}

function renderScaleControls() {
  const s = state.scale;
  els.vpMin.value = s.vwMin;
  els.vpMax.value = s.vwMax;
  els.baseMin.value = s.baseMin;
  els.baseMax.value = s.baseMax;
  els.vpOut.textContent = `${Math.round(s.vwMin)}–${Math.round(s.vwMax)}px`;
  els.vpMinOut.textContent = `${Math.round(s.vwMin)}px`;
  els.vpMaxOut.textContent = `${Math.round(s.vwMax)}px`;
  els.baseOut.textContent = `${f1(s.baseMin)}–${f1(s.baseMax)}px`;
  els.baseMinOut.textContent = `${f1(s.baseMin)}px`;
  els.baseMaxOut.textContent = `${f1(s.baseMax)}px`;
  [els.vpMin, els.vpMax, els.baseMin, els.baseMax].forEach(setFill);
  setViz(els.vpViz, s.vwMin, s.vwMax, 320, 1600);
  setViz(els.baseViz, s.baseMin, s.baseMax, 12, 32);

  els.ratioOut.textContent = s.ratio.toFixed(3);
  $$('.ratio', els.ratioGrid).forEach((btn) => {
    const on = Number(btn.dataset.ratio) === s.ratio;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-checked', String(on));
    btn.tabIndex = on ? 0 : -1;
  });

  els.liveRange.textContent = `${Math.round(s.vwMin)}–${Math.round(s.vwMax)}px`;
  els.liveRatio.textContent = s.ratio.toFixed(3);
  els.introRatio.textContent = s.ratio.toFixed(3);
}

function renderTable() {
  const widths = [375, 768, 1440];
  const ratio = state.scale.ratio;
  const rows = STEPS.map((step) => {
    const cells = widths.map((vw) => {
      const px = fluidAt(step, vw);
      return `<td><span class="v-px">${f1(px)}<em>px</em></span><span class="v-rem">${(px / 16).toFixed(3)}rem</span></td>`;
    }).join('');
    const multiplier = step.factor ? `×${(Math.pow(ratio, step.exp) * step.factor).toFixed(2)}` : step.exp === 0 ? 'base' : `×${Math.pow(ratio, step.exp).toFixed(2)}`;
    return `<tr data-step="${step.id}">
      <th scope="row">
        <span class="step-name">${step.name}<span class="step-exp">${multiplier}</span></span>
        <span class="step-token">--text-${step.id}</span>
      </th>
      ${cells}
    </tr>`;
  }).join('');
  els.scaleRows.innerHTML = rows;
}

function renderStage() {
  const vw = state.scale.previewVw;
  const s = state.scale;
  const h1 = fluidAt(STEPS[0], vw);
  const h2 = fluidAt(STEPS[1], vw);
  const h3 = fluidAt(STEPS[2], vw);
  const body = fluidAt(STEPS[4], vw);
  const small = fluidAt(STEPS[5], vw);
  const mono = fluidAt(STEPS[6], vw);

  els.device.style.setProperty('--h1px', `${h1}px`);
  els.device.style.setProperty('--h2px', `${h2}px`);
  els.device.style.setProperty('--h3px', `${h3}px`);
  els.device.style.setProperty('--bodypx', `${body}px`);
  els.device.style.setProperty('--smallpx', `${small}px`);
  els.device.style.setProperty('--monopx', `${mono}px`);
  els.device.style.width = `${Math.min(vw, 1440)}px`;

  els.specAA.style.fontSize = `${h1}px`;
  els.specH2.style.fontSize = `${h2}px`;
  els.specBody.style.fontSize = `${body}px`;
  els.specSmall.style.fontSize = `${small}px`;
  els.specMono.style.fontSize = `${mono}px`;
  els.specDisplayMeta.textContent = `H1 · ${f1(h1)}px / ${(h1 / 16).toFixed(3)}rem`;
  els.specSmall.textContent = `Small print · ${f1(small)}px at ${vw} · chartreuse on charcoal`;
  els.specMono.textContent = clampExprFor(STEPS[6]);
  els.stageMeta.textContent = `Simulated ${vw}px · H1 ${f1(h1)}px`;

  $$('#viewportSeg button').forEach((btn) => {
    const on = Number(btn.dataset.vw) === vw;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-pressed', String(on));
  });

  const at1440 = fluidAt(STEPS[0], 1440);
  els.introSpecMeta.textContent = `H1 ${f1(at1440)}px at 1440`;
  els.introFormula.textContent = clampExprFor(STEPS[0]);
  els.h1Formula.textContent = clampExprFor(STEPS[0]);
  els.liveRatio.textContent = s.ratio.toFixed(3);
}

function renderScale() {
  renderScaleControls();
  renderTable();
  renderStage();
  if (!$('#drawer').hidden) renderCode();
  saveState();
}

/* ---------- rendering: bench ---------- */
const benchEls = {
  bench: $('#benchPanel'), familySeg: $('#familySeg'), weight: $('#weight'), weightOut: $('#weightOut'),
  tracking: $('#tracking'), trackingOut: $('#trackingOut'), leading: $('#leading'), leadingOut: $('#leadingOut'),
  measure: $('#measure'), measureOut: $('#measureOut'), glyph: $('#benchGlyph'), cap: $('#glyphCap'),
  ramp: $('#weightRamp'), decl: $('#benchDecl'), text: $('#benchText'),
  chipWeight: $('#chipWeight'), chipTrack: $('#chipTrack'), chipLead: $('#chipLead'), chipMeasure: $('#chipMeasure'),
  weightRangeNote: $('#weightRangeNote')
};

const FAMILIES = {
  switzer: { label: 'Switzer', css: '"Switzer", ui-sans-serif, system-ui, sans-serif', min: 100, max: 900 },
  mono: { label: 'Commit Mono', css: '"Commit Mono", ui-monospace, SFMono-Regular, Menlo, monospace', min: 200, max: 700 }
};

function renderBench() {
  const b = state.bench;
  const fam = FAMILIES[b.family] || FAMILIES.switzer;

  $$('#familySeg button').forEach((btn) => {
    const on = btn.dataset.family === b.family;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-pressed', String(on));
  });

  benchEls.bench.style.setProperty('--bench-font', fam.css);
  benchEls.bench.style.setProperty('--bench-wght', b.weight);
  benchEls.bench.style.setProperty('--bench-track', `${b.tracking}em`);
  benchEls.bench.style.setProperty('--bench-leading', b.leading);
  benchEls.bench.style.setProperty('--bench-measure', `${b.measure}ch`);
  benchEls.bench.classList.toggle('is-mono', b.family === 'mono');

  benchEls.weight.min = fam.min;
  benchEls.weight.max = fam.max;
  benchEls.weight.value = b.weight;
  benchEls.weightOut.textContent = b.weight;
  benchEls.weightRangeNote.textContent = `${fam.label} ${fam.min}–${fam.max}`;
  setFill(benchEls.weight);

  benchEls.tracking.value = b.tracking;
  benchEls.leading.value = b.leading;
  benchEls.measure.value = b.measure;
  benchEls.trackingOut.textContent = `${trimNum(b.tracking, 3)}em`;
  benchEls.leadingOut.textContent = Number(b.leading).toFixed(2);
  benchEls.measureOut.textContent = `${b.measure}ch`;
  [benchEls.tracking, benchEls.leading, benchEls.measure].forEach(setFill);

  benchEls.glyph.style.fontWeight = b.weight;
  benchEls.cap.textContent = `${fam.label} · wght ${b.weight}`;
  benchEls.text.style.fontFamily = fam.css;
  benchEls.text.style.fontWeight = b.weight;
  benchEls.text.style.letterSpacing = `${b.tracking}em`;
  benchEls.text.style.lineHeight = b.leading;
  benchEls.text.style.maxWidth = `${b.measure}ch`;

  benchEls.chipWeight.textContent = b.weight;
  benchEls.chipTrack.textContent = `${trimNum(b.tracking, 3)}em`;
  benchEls.chipLead.textContent = Number(b.leading).toFixed(2);
  benchEls.chipMeasure.textContent = `${b.measure}ch`;

  benchEls.decl.textContent = `font: ${b.weight} 1.25rem/${Number(b.leading).toFixed(2)} "${fam.label}"; letter-spacing: ${trimNum(b.tracking, 3)}em; max-width: ${b.measure}ch;`;

  renderRamp(fam);
  if (!$('#drawer').hidden) renderCode();
  saveState();
}

function trimNum(n, p = 3) {
  const out = Number(n).toFixed(p).replace(/\.?0+$/, '');
  return out === '-0' ? '0' : out;
}

function renderRamp(fam) {
  const weights = [];
  for (let w = fam.min; w <= fam.max; w += 100) weights.push(w);
  if (!weights.includes(fam.max)) weights.push(fam.max);
  const nearest = weights.reduce((a, w) => (Math.abs(w - state.bench.weight) < Math.abs(a - state.bench.weight) ? w : a), weights[0]);
  benchEls.ramp.innerHTML = weights.map((w) => `
    <button type="button" class="ramp-item${w === nearest ? ' is-active' : ''}" data-weight="${w}" aria-label="Set weight ${w}" aria-pressed="${w === nearest}">
      <span class="ramp-glyph" style="font-weight:${w}">Aa</span>
      <span class="ramp-num">${w}</span>
    </button>`).join('');
}

function autosizeText() {
  /* the specimen fills its panel; long copy scrolls inside the field */
}

/* ---------- rendering: contrast ---------- */
const contrastEls = {
  preview: $('#contrastPreview'), ratio: $('#cpRatio'), name: $('#cpName'), hexes: $('#cpHexes'),
  summary: $('#cpSummary'), headline: $('#cpHeadline'), body: $('#cpBody'), aa: $('.cp-aa'),
  fgColor: $('#fgColor'), fgHex: $('#fgHex'), bgColor: $('#bgColor'), bgHex: $('#bgHex'),
  pairs: $('#pairs'), checks: $('#checks'), footer: $('#footerContrast'), drawer: $('#drawerSummary')
};

const CHECKS = [
  { id: 'aa-normal', threshold: 4.5 },
  { id: 'aaa-normal', threshold: 7 },
  { id: 'aa-large', threshold: 3 },
  { id: 'aaa-large', threshold: 4.5 },
  { id: 'ui', threshold: 3 }
];

function currentPairName() {
  const { fg, bg } = state.contrast;
  const match = CURATED_PAIRS.find((p) => p.fg.toUpperCase() === fg.toUpperCase() && p.bg.toUpperCase() === bg.toUpperCase());
  return match ? match.name : 'Custom pair';
}

function renderContrast() {
  const { fg, bg } = state.contrast;
  const ratio = contrastRatio(fg, bg);
  const ratioText = f2(ratio);

  contrastEls.preview.style.background = bg;
  contrastEls.preview.style.color = fg;
  contrastEls.ratio.textContent = ratioText;
  contrastEls.name.textContent = currentPairName();
  contrastEls.hexes.textContent = `${fg} on ${bg}`;
  contrastEls.headline.textContent = 'Readable at every size';
  contrastEls.headline.style.fontSize = 'clamp(24px, 3vw, 38px)';
  contrastEls.body.textContent = 'Body copy, captions and interface labels all borrow the same two values. If the ratio clears 4.5 the paragraph is safe at body size.';
  contrastEls.aa.style.fontSize = 'clamp(64px, 9vw, 112px)';

  contrastEls.fgColor.value = fg;
  contrastEls.bgColor.value = bg;
  if (document.activeElement !== contrastEls.fgHex) contrastEls.fgHex.value = fg;
  if (document.activeElement !== contrastEls.bgHex) contrastEls.bgHex.value = bg;
  contrastEls.fgHex.classList.remove('is-invalid');
  contrastEls.bgHex.classList.remove('is-invalid');

  const passAA = ratio >= 4.5;
  const passAAA = ratio >= 7;
  const summary = ratio >= 7 ? 'AA pass · AAA pass' : ratio >= 4.5 ? 'AA pass · AAA fail' : ratio >= 3 ? 'AA large only' : 'Fails AA';
  contrastEls.summary.textContent = summary;

  $$('.check', contrastEls.checks).forEach((row) => {
    const def = CHECKS.find((c) => c.id === row.dataset.check);
    const badge = $('.badge', row);
    const pass = ratio >= def.threshold;
    badge.textContent = pass ? 'Pass' : 'Fail';
    badge.className = `badge ${pass ? 'pass' : 'fail'}`;
  });

  const short = `${ratioText}:1 ${ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large' : 'Fail'}`;
  els.liveContrast.textContent = short;
  contrastEls.footer.textContent = `${ratioText}:1`;
  contrastEls.drawer.textContent = `${ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'Below AA'} · ${ratioText}:1`;

  renderPairs();
  if (!$('#drawer').hidden) renderCode();
  saveState();
}

function renderPairs() {
  contrastEls.pairs.innerHTML = CURATED_PAIRS.map((pair) => {
    const ratio = contrastRatio(pair.fg, pair.bg);
    return `<button type="button" class="pair" data-fg="${pair.fg}" data-bg="${pair.bg}" aria-label="${pair.name}, contrast ${f2(ratio)} to 1">
      <span class="pair-swatch" aria-hidden="true"><i style="background:${pair.fg}"></i><i style="background:${pair.bg}"></i></span>
      <span class="pair-name">${pair.name}</span>
      <span class="pair-ratio">${f2(ratio)}</span>
    </button>`;
  }).join('');
}

/* ---------- export code ---------- */
function pad(num, len = 2) { return String(num).padStart(len, ' '); }

function tokensBlock() {
  const lines = STEPS.map((step) => `  --text-${step.id}: ${clampExprFor(step)};`);
  const leading = STEPS.map((step) => {
    const value = step.id === 'body' ? Number(state.bench.leading).toFixed(2) : step.leading.toFixed(2);
    return `  --leading-${step.id}: ${value};`;
  });
  const b = state.bench;
  const { fg, bg } = state.contrast;
  return [
    ...lines,
    ...leading,
    `  --font-sans: "Switzer", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;`,
    `  --font-mono: "Commit Mono", ui-monospace, SFMono-Regular, Menlo, monospace;`,
    `  --font-weight-body: ${b.weight};`,
    `  --tracking-body: ${trimNum(b.tracking, 3)}em;`,
    `  --measure: ${b.measure}ch;`,
    `  --color-ink: ${fg};`,
    `  --color-canvas: ${bg};`
  ].join('\n');
}

function headerComment() {
  const s = state.scale;
  const ratio = contrastRatio(state.contrast.fg, state.contrast.bg);
  return `/* Fluid Type Lab
   ratio ${s.ratio.toFixed(3)} · base ${f1(s.baseMin)}–${f1(s.baseMax)}px · viewport ${Math.round(s.vwMin)}–${Math.round(s.vwMax)}px
   text ${state.contrast.fg} on ${state.contrast.bg} · ${f2(ratio)}:1 ${ratio >= 7 ? '(AAA)' : ratio >= 4.5 ? '(AA)' : '(below AA)'} */`;
}

function buildVars() {
  return `${headerComment()}
:root {
${tokensBlock()}
}`;
}

function buildTailwind() {
  const textLines = STEPS.map((step) => {
    const lh = step.id === 'body' ? Number(state.bench.leading).toFixed(2) : step.leading.toFixed(2);
    return `  --text-${step.id}: ${clampExprFor(step)};\n  --text-${step.id}--line-height: ${lh};`;
  }).join('\n');
  return `/* Fluid Type Lab — Tailwind CSS v4 theme */
@import "tailwindcss";

@theme {
  --font-sans: "Switzer", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Commit Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

${textLines}

  --leading-body: ${Number(state.bench.leading).toFixed(2)};
  --tracking-body: ${trimNum(state.bench.tracking, 3)}em;
  --measure: ${state.bench.measure}ch;
  --color-ink: ${state.contrast.fg.toLowerCase()};
  --color-canvas: ${state.contrast.bg.toLowerCase()};
}`;
}

function buildFull() {
  const b = state.bench;
  return `/* Fluid Type Lab — full stylesheet
   Drop the two WOFF2 files beside this stylesheet, or swap the URLs. */
@font-face {
  font-family: "Switzer";
  src: url("./fonts/Switzer-Variable.woff2") format("woff2-variations");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Commit Mono";
  src: url("./fonts/CommitMonoV143-VF.woff2") format("woff2-variations");
  font-weight: 200 700;
  font-style: normal;
  font-display: swap;
}

:root {
${tokensBlock()}
}

*,
*::before,
*::after { box-sizing: border-box; }

html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }

body {
  margin: 0;
  background: var(--color-canvas);
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-body);
  letter-spacing: var(--tracking-body);
  font-weight: var(--font-weight-body);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

h1, h2, h3, h4 { margin: 0 0 0.5em; text-wrap: balance; }

h1 { font-size: var(--text-h1); line-height: var(--leading-h1); letter-spacing: -0.03em; }
h2 { font-size: var(--text-h2); line-height: var(--leading-h2); letter-spacing: -0.02em; }
h3 { font-size: var(--text-h3); line-height: var(--leading-h3); letter-spacing: -0.015em; }
h4 { font-size: var(--text-h4); line-height: var(--leading-h4); letter-spacing: -0.01em; }

p { margin: 0 0 1em; max-width: var(--measure); }

small { font-size: var(--text-small); line-height: var(--leading-small); }

code, kbd, pre, samp {
  font-family: var(--font-mono);
  font-size: var(--text-mono);
  line-height: var(--leading-mono);
}

.prose { max-width: var(--measure); }`;
}

const TABS = {
  vars: { build: buildVars, meta: () => `7 tokens · ${state.scale.ratio.toFixed(3)} ratio`, foot: () => `Base ${f1(state.scale.baseMin)}–${f1(state.scale.baseMax)}px at ${Math.round(state.scale.vwMin)}–${Math.round(state.scale.vwMax)}px. Paste inside :root.` },
  tailwind: { build: buildTailwind, meta: () => '12 theme tokens · @theme', foot: () => 'Paste into your Tailwind v4 entry stylesheet. Text sizes ship with their line-height pair.' },
  full: { build: buildFull, meta: () => 'tokens + base styles · ~80 lines', foot: () => 'Includes the two @font-face declarations. Point the URLs at your local WOFF2 files.' }
};

function renderCode() {
  const tab = TABS[activeTab];
  $('#codeBlock').textContent = tab.build();
  $('#codeMeta').textContent = tab.meta();
  $('#codeFoot').textContent = tab.foot();
}

/* ---------- drawer ---------- */
function setTab(name, focus = false) {
  if (!TABS[name]) return;
  activeTab = name;
  $$('.tab').forEach((btn) => {
    const on = btn.dataset.tab === name;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-selected', String(on));
    btn.tabIndex = on ? 0 : -1;
    if (on) $('#codePanel').setAttribute('aria-labelledby', btn.id);
  });
  renderCode();
  if (focus) $(`.tab[data-tab="${name}"]`).focus();
}

function openDrawer(tab = 'vars') {
  clearTimeout(drawerTimer);
  lastFocus = document.activeElement;
  const drawer = $('#drawer');
  const backdrop = $('#backdrop');
  drawer.hidden = false;
  backdrop.hidden = false;
  setTab(tab);
  document.body.classList.add('drawer-open');
  requestAnimationFrame(() => {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
  });
  $('#drawerClose').focus();
}

function closeDrawer() {
  const drawer = $('#drawer');
  const backdrop = $('#backdrop');
  if (drawer.hidden) return;
  drawer.classList.remove('is-open');
  backdrop.classList.remove('is-open');
  document.body.classList.remove('drawer-open');
  drawerTimer = window.setTimeout(() => {
    drawer.hidden = true;
    backdrop.hidden = true;
  }, 280);
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

/* ---------- clipboard ---------- */
async function copyText(text, button) {
  const original = button.dataset.originalLabel || button.textContent.trim();
  button.dataset.originalLabel = original;
  let ok = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch (_) { ok = false; }
  if (!ok) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    } catch (_) { ok = false; }
  }
  button.textContent = ok ? 'Copied!' : 'Copy failed';
  button.classList.toggle('is-copied', ok);
  window.clearTimeout(button._timer);
  button._timer = window.setTimeout(() => {
    button.textContent = original;
    button.classList.remove('is-copied');
  }, 1600);
  return ok;
}

/* ---------- events ---------- */
function bindScale() {
  const onRange = (which, value) => {
    const s = state.scale;
    const v = Number(value);
    if (which === 'vpMin') {
      s.vwMin = clampNum(v, 320, 1600);
      if (s.vwMin > s.vwMax) s.vwMax = s.vwMin;
    } else if (which === 'vpMax') {
      s.vwMax = clampNum(v, 320, 1600);
      if (s.vwMax < s.vwMin) s.vwMin = s.vwMax;
    } else if (which === 'baseMin') {
      s.baseMin = clampNum(v, 12, 26);
      if (s.baseMin > s.baseMax) s.baseMax = Math.min(32, s.baseMin);
    } else if (which === 'baseMax') {
      s.baseMax = clampNum(v, 14, 32);
      if (s.baseMax < s.baseMin) s.baseMin = Math.max(12, s.baseMax);
    }
    renderScale();
  };

  ['vpMin', 'vpMax', 'baseMin', 'baseMax'].forEach((id) => {
    els[id].addEventListener('input', (e) => onRange(id, e.target.value));
  });

  els.ratioGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.ratio');
    if (!btn) return;
    state.scale.ratio = Number(btn.dataset.ratio);
    renderScale();
  });

  els.ratioGrid.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const buttons = $$('.ratio', els.ratioGrid);
    const index = buttons.findIndex((b) => Number(b.dataset.ratio) === state.scale.ratio);
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = buttons[(index + dir + buttons.length) % buttons.length];
    state.scale.ratio = Number(next.dataset.ratio);
    renderScale();
    next.focus();
  });

  els.viewportSeg.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    state.scale.previewVw = Number(btn.dataset.vw);
    renderStage();
    saveState();
  });

  $('#scaleReset').addEventListener('click', () => {
    state.scale = structuredClone(DEFAULT_STATE.scale);
    renderScale();
  });
}

function bindBench() {
  $('#familySeg').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    state.bench.family = btn.dataset.family;
    const fam = FAMILIES[state.bench.family];
    state.bench.weight = clampNum(state.bench.weight, fam.min, fam.max);
    renderBench();
  });

  benchEls.weight.addEventListener('input', (e) => {
    state.bench.weight = Number(e.target.value);
    renderBench();
  });
  benchEls.tracking.addEventListener('input', (e) => {
    state.bench.tracking = Number(e.target.value);
    renderBench();
  });
  benchEls.leading.addEventListener('input', (e) => {
    state.bench.leading = Number(e.target.value);
    renderBench();
  });
  benchEls.measure.addEventListener('input', (e) => {
    state.bench.measure = Number(e.target.value);
    renderBench();
  });

  benchEls.ramp.addEventListener('click', (e) => {
    const btn = e.target.closest('.ramp-item');
    if (!btn) return;
    state.bench.weight = Number(btn.dataset.weight);
    renderBench();
  });

  benchEls.text.addEventListener('input', autosizeText);
}

function bindContrast() {
  const syncFromHex = (which, value) => {
    const hex = normaliseHex(value);
    if (!hex) return false;
    state.contrast[which] = hex;
    renderContrast();
    return true;
  };

  contrastEls.fgHex.addEventListener('input', (e) => {
    const ok = syncFromHex('fg', e.target.value);
    e.target.classList.toggle('is-invalid', !ok && e.target.value.trim().length >= 4);
  });
  contrastEls.bgHex.addEventListener('input', (e) => {
    const ok = syncFromHex('bg', e.target.value);
    e.target.classList.toggle('is-invalid', !ok && e.target.value.trim().length >= 4);
  });
  contrastEls.fgHex.addEventListener('blur', () => { contrastEls.fgHex.value = state.contrast.fg; contrastEls.fgHex.classList.remove('is-invalid'); });
  contrastEls.bgHex.addEventListener('blur', () => { contrastEls.bgHex.value = state.contrast.bg; contrastEls.bgHex.classList.remove('is-invalid'); });

  contrastEls.fgColor.addEventListener('input', (e) => {
    state.contrast.fg = e.target.value.toUpperCase();
    renderContrast();
  });
  contrastEls.bgColor.addEventListener('input', (e) => {
    state.contrast.bg = e.target.value.toUpperCase();
    renderContrast();
  });

  $('#swapColors').addEventListener('click', () => {
    const { fg, bg } = state.contrast;
    state.contrast.fg = bg;
    state.contrast.bg = fg;
    renderContrast();
    const btn = $('#swapColors');
    btn.classList.add('is-spun');
    setTimeout(() => btn.classList.remove('is-spun'), 260);
  });

  contrastEls.pairs.addEventListener('click', (e) => {
    const btn = e.target.closest('.pair');
    if (!btn) return;
    state.contrast.fg = btn.dataset.fg;
    state.contrast.bg = btn.dataset.bg;
    renderContrast();
  });
}

function bindExport() {
  $('#exportTop').addEventListener('click', () => openDrawer(activeTab));
  $$('.export-card').forEach((card) => {
    card.addEventListener('click', () => openDrawer(card.dataset.tab));
  });

  $('#drawerClose').addEventListener('click', closeDrawer);
  $('#backdrop').addEventListener('click', closeDrawer);

  $$('.tab').forEach((tab) => {
    tab.addEventListener('click', () => setTab(tab.dataset.tab));
    tab.addEventListener('keydown', (e) => {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      const tabs = $$('.tab', $('.tabs'));
      const i = tabs.indexOf(tab);
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      setTab(next.dataset.tab, true);
    });
  });

  $('#copyCode').addEventListener('click', () => copyText($('#codeBlock').textContent, $('#copyCode')));
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = document.getElementById(btn.dataset.copy);
      if (src) copyText(src.textContent, btn);
    });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'e') {
      e.preventDefault();
      if ($('#drawer').hidden) openDrawer(activeTab); else closeDrawer();
    }
    if (e.key === 'Escape' && !$('#drawer').hidden) closeDrawer();
  });

  $('#drawer').addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', $('#drawer'))
      .filter((el) => !el.disabled && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

/* ---------- boot ---------- */
function boot() {
  bindScale();
  bindBench();
  bindContrast();
  bindExport();
  renderScale();
  renderBench();
  autosizeText();
  renderContrast();
  setTab('vars');
  // expose a tiny read API for verification and power users
  window.fluidTypeLab = {
    getState: () => structuredClone(state),
    fluidAt: (stepId, vw) => {
      const step = STEPS.find((s) => s.id === stepId);
      return step ? fluidAt(step, vw) : null;
    },
    clampFor: (stepId) => {
      const step = STEPS.find((s) => s.id === stepId);
      return step ? clampExprFor(step) : null;
    },
    contrast: () => contrastRatio(state.contrast.fg, state.contrast.bg),
    openExport: (tab) => openDrawer(tab)
  };
  document.documentElement.classList.add('is-ready');
}

boot();
