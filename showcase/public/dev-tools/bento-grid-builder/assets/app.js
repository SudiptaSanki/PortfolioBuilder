/* ==========================================================================
   Bento Blueprint — interactive CSS grid / bento layout composer
   No dependencies. State → canvas → export.
   ========================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const STORE_KEY = 'bento-blueprint-v1';
const MAX_COLS = 12;
const MAX_ROWS = 8;
const TABLET_MAX = 1023;
const MOBILE_MAX = 639;
const WIDTHS = { desktop: 1440, tablet: 768, mobile: 390 };
const MOBILE_CANVAS = 390;
const TABLET_CANVAS = 720;

const LABEL_POOL = ['Hero', 'Feature', 'Media', 'Stats', 'Feed', 'Rail', 'Note', 'Gallery', 'Panel', 'Card'];

/* ── presets ─────────────────────────────────────────────────────────────── */

const PRESETS = [
  {
    id: 'asymmetric', name: 'Asymmetric Bento', cols: 5, rows: 4, gap: 12, radius: 20, rowHeight: 104,
    cells: [
      { label: 'Hero', col: 1, row: 1, cs: 2, rs: 2 },
      { label: 'Ledger', col: 3, row: 1, cs: 3, rs: 1 },
      { label: 'Metrics', col: 3, row: 2, cs: 1, rs: 2 },
      { label: 'Note', col: 4, row: 2, cs: 1, rs: 1 },
      { label: 'Feed', col: 5, row: 2, cs: 1, rs: 2 },
      { label: 'Ticker', col: 1, row: 3, cs: 1, rs: 2 },
      { label: 'Gallery', col: 2, row: 3, cs: 1, rs: 1 },
      { label: 'Map', col: 4, row: 3, cs: 1, rs: 1 },
      { label: 'Footer', col: 2, row: 4, cs: 3, rs: 1 },
      { label: 'Status', col: 5, row: 4, cs: 1, rs: 1 }
    ]
  },
  {
    id: 'broadsheet', name: 'Editorial Broadsheet', cols: 6, rows: 4, gap: 8, radius: 3, rowHeight: 108,
    cells: [
      { label: 'Masthead', col: 1, row: 1, cs: 6, rs: 1 },
      { label: 'Lead', col: 1, row: 2, cs: 4, rs: 2 },
      { label: 'Bulletin', col: 5, row: 2, cs: 2, rs: 1 },
      { label: 'Notices', col: 5, row: 3, cs: 2, rs: 1 },
      { label: 'Archive', col: 1, row: 4, cs: 3, rs: 1 },
      { label: 'Weather', col: 4, row: 4, cs: 3, rs: 1 }
    ]
  },
  {
    id: 'dashboard', name: 'Dashboard 12-Col', cols: 12, rows: 4, gap: 16, radius: 14, rowHeight: 92,
    cells: [
      { label: 'Revenue', col: 1, row: 1, cs: 3, rs: 1 },
      { label: 'Sessions', col: 4, row: 1, cs: 3, rs: 1 },
      { label: 'Conversion', col: 7, row: 1, cs: 3, rs: 1 },
      { label: 'Latency', col: 10, row: 1, cs: 3, rs: 1 },
      { label: 'Trend', col: 1, row: 2, cs: 8, rs: 2 },
      { label: 'Queue', col: 9, row: 2, cs: 4, rs: 1 },
      { label: 'Breakdown', col: 9, row: 3, cs: 4, rs: 1 },
      { label: 'Log', col: 1, row: 4, cs: 12, rs: 1 }
    ]
  },
  {
    id: 'masonry', name: 'Masonry-Style Grid', cols: 4, rows: 5, gap: 10, radius: 16, rowHeight: 88,
    cells: [
      { label: 'Story', col: 1, row: 1, cs: 1, rs: 2 },
      { label: 'Quote', col: 2, row: 1, cs: 1, rs: 1 },
      { label: 'Index', col: 3, row: 1, cs: 1, rs: 3 },
      { label: 'Photo', col: 4, row: 1, cs: 1, rs: 2 },
      { label: 'Brief', col: 2, row: 2, cs: 1, rs: 2 },
      { label: 'Note', col: 1, row: 3, cs: 1, rs: 1 },
      { label: 'Chart', col: 4, row: 3, cs: 1, rs: 1 },
      { label: 'Essay', col: 1, row: 4, cs: 1, rs: 2 },
      { label: 'Tag', col: 2, row: 4, cs: 1, rs: 1 },
      { label: 'Gallery', col: 3, row: 4, cs: 1, rs: 2 },
      { label: 'Stat', col: 4, row: 4, cs: 1, rs: 2 },
      { label: 'Link', col: 2, row: 5, cs: 1, rs: 1 }
    ]
  },
  {
    id: 'split', name: 'Split Hero + Rail', cols: 5, rows: 4, gap: 14, radius: 22, rowHeight: 96,
    cells: [
      { label: 'Hero', col: 1, row: 1, cs: 3, rs: 4 },
      { label: 'Ticker', col: 4, row: 1, cs: 2, rs: 1 },
      { label: 'Index', col: 4, row: 2, cs: 2, rs: 1 },
      { label: 'Feed', col: 4, row: 3, cs: 2, rs: 1 },
      { label: 'Search', col: 4, row: 4, cs: 2, rs: 1 }
    ]
  },
  {
    id: 'subgrid', name: 'Holy Grail Subgrid', cols: 6, rows: 3, gap: 14, radius: 12, rowHeight: 124,
    cells: [
      { label: 'Header', col: 1, row: 1, cs: 6, rs: 1 },
      { label: 'Nav', col: 1, row: 2, cs: 1, rs: 1 },
      { label: 'Main', col: 2, row: 2, cs: 4, rs: 1, sub: true },
      { label: 'Aside', col: 6, row: 2, cs: 1, rs: 1 },
      { label: 'Footer', col: 1, row: 3, cs: 6, rs: 1 }
    ]
  }
];

/* ── helpers ─────────────────────────────────────────────────────────────── */

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const clampInt = (n, min, max) => clamp(Math.round(Number(n) || 0), min, max);
const clone = (v) => JSON.parse(JSON.stringify(v));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function slugify(text) {
  const s = String(text).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24);
  return s || 'slot';
}

let seq = 0;
const uid = () => 'c' + (++seq);

const occKey = (c, r) => c + ',' + r;

function occupiedMap(cells, excludeId) {
  const map = new Map();
  for (const cell of cells) {
    if (cell.id === excludeId) continue;
    for (let x = cell.col; x < cell.col + cell.cs; x++) {
      for (let y = cell.row; y < cell.row + cell.rs; y++) map.set(occKey(x, y), cell);
    }
  }
  return map;
}

function blockerFor(candidate, cells) {
  const map = occupiedMap(cells, candidate.id);
  for (let x = candidate.col; x < candidate.col + candidate.cs; x++) {
    for (let y = candidate.row; y < candidate.row + candidate.rs; y++) {
      if (map.has(occKey(x, y))) return map.get(occKey(x, y));
    }
  }
  return null;
}

function firstFreeSlot(cells, cols, rows) {
  const map = occupiedMap(cells);
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      if (!map.has(occKey(c, r))) return { col: c, row: r };
    }
  }
  return null;
}

/** Find the free spot closest to a wanted position for a cs × rs block. */
function findSpot(map, cols, rows, wantCol, wantRow, cs, rs) {
  let best = null;
  let bestDist = Infinity;
  for (let r = 1; r + rs - 1 <= rows; r++) {
    for (let c = 1; c + cs - 1 <= cols; c++) {
      let free = true;
      for (let x = c; x < c + cs && free; x++) {
        for (let y = r; y < r + rs; y++) {
          if (map.has(occKey(x, y))) { free = false; break; }
        }
      }
      if (!free) continue;
      const d = Math.abs(c - wantCol) + Math.abs(r - wantRow);
      if (d < bestDist) { bestDist = d; best = { col: c, row: r }; }
    }
  }
  return best;
}

/** Re-seat cells after a grid resize; keeps every slot when capacity allows. */
function reflow(cells, cols, rows) {
  const map = new Map();
  const out = [];
  let moved = 0;
  let lost = 0;

  for (const cell of cells) {
    let cs = clampInt(cell.cs, 1, cols);
    let rs = clampInt(cell.rs, 1, rows);
    let wantCol = clampInt(cell.col, 1, cols);
    let wantRow = clampInt(cell.row, 1, rows);
    const wanted = {
      col: Math.min(wantCol, cols - cs + 1),
      row: Math.min(wantRow, rows - rs + 1)
    };

    let spot = null;
    if (!blockerFor({ ...cell, ...wanted, cs, rs }, out)) {
      spot = wanted;
    } else {
      spot = findSpot(map, cols, rows, wantCol, wantRow, cs, rs)
        || findSpot(map, cols, rows, wantCol, wantRow, cs, 1)
        || findSpot(map, cols, rows, wantCol, wantRow, 1, 1);
      if (spot && (spot.col !== wanted.col || spot.row !== wanted.row)) {
        rs = Math.min(rs, rows - spot.row + 1);
        cs = Math.min(cs, cols - spot.col + 1);
      }
    }

    if (!spot) { lost++; continue; }
    if (spot.col !== cell.col || spot.row !== cell.row) moved++;
    const next = { ...cell, col: spot.col, row: spot.row, cs, rs };
    if (next.cs < 2) next.sub = false;
    for (let x = next.col; x < next.col + next.cs; x++) {
      for (let y = next.row; y < next.row + next.rs; y++) map.set(occKey(x, y), next);
    }
    out.push(next);
  }
  return { cells: out, moved, lost };
}

/* ── state ───────────────────────────────────────────────────────────────── */

const state = {
  cols: 12,
  rows: 4,
  gap: 16,
  radius: 14,
  rowHeight: 92,
  cq: false,
  bp: 'desktop',
  cells: [],
  selected: null,
  preset: 'dashboard'
};

let history = [];
let future = [];
let pendingSnapshot = null;
let statusTimer = 0;
let activeTab = 'html';
let exportText = { html: '', css: '', tw: '' };
let lastFocused = null;
let drawerOpen = false;

function snapshot() { return clone(state); }

function pushHistory() {
  history.push(snapshot());
  if (history.length > 60) history.shift();
  future.length = 0;
  syncUndo();
}

function syncUndo() {
  const btn = $('#undoBtn');
  btn.disabled = history.length === 0;
  btn.title = history.length ? 'Undo the last change' : 'Nothing to undo';
}

function presetState(preset) {
  return {
    cols: preset.cols,
    rows: preset.rows,
    gap: preset.gap,
    radius: preset.radius,
    rowHeight: preset.rowHeight,
    cells: preset.cells.map((c, i) => ({
      id: uid(),
      label: c.label,
      col: c.col,
      row: c.row,
      cs: c.cs,
      rs: c.rs || 1,
      sub: !!c.sub
    })),
    selected: null,
    preset: preset.id
  };
}

function applyPreset(preset) {
  pushHistory();
  const keep = { cq: state.cq, bp: state.bp };
  Object.assign(state, presetState(preset), keep);
  state.selected = state.cells[0]?.id ?? null;
  normalizeState();
  renderAll();
  say(`${preset.name} — ${state.cells.length} slots`, 'good');
  if (isNarrow()) revealInspector();
}

function normalizeState() {
  state.cols = clampInt(state.cols, 2, MAX_COLS);
  state.rows = clampInt(state.rows, 2, MAX_ROWS);
  state.gap = clampInt(state.gap, 0, 48);
  state.radius = clampInt(state.radius, 0, 32);
  state.rowHeight = clampInt(state.rowHeight, 72, 220);
  state.bp = ['desktop', 'tablet', 'mobile'].includes(state.bp) ? state.bp : 'desktop';

  state.cells = (Array.isArray(state.cells) ? state.cells : [])
    .filter((c) => c && typeof c === 'object' && Number.isFinite(Number(c.col)))
    .map((c) => {
      const cell = {
        id: String(c.id || uid()),
        label: String(c.label ?? 'Slot').slice(0, 28) || 'Slot',
        col: clampInt(c.col, 1, state.cols),
        row: clampInt(c.row, 1, state.rows),
        cs: clampInt(c.cs || 1, 1, state.cols),
        rs: clampInt(c.rs || 1, 1, state.rows),
        sub: !!c.sub
      };
      cell.cs = Math.min(cell.cs, state.cols - cell.col + 1);
      cell.rs = Math.min(cell.rs, state.rows - cell.row + 1);
      if (cell.cs < 2) cell.sub = false;
      return cell;
    });

  const result = reflow(state.cells, state.cols, state.rows);
  state.cells = result.cells;
  if (state.selected && !state.cells.some((c) => c.id === state.selected)) state.selected = null;
}

function loadState() {
  let stored = null;
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) stored = JSON.parse(raw);
  } catch { stored = null; }

  if (stored && Array.isArray(stored.cells) && stored.cells.length) {
    Object.assign(state, stored);
    normalizeState();
    const maxId = state.cells.reduce((m, c) => Math.max(m, Number(String(c.id).replace(/\D/g, '')) || 0), 0);
    seq = Math.max(seq, maxId);
    if (state.selected && !state.cells.some((c) => c.id === state.selected)) state.selected = null;
    if (!state.selected) state.selected = state.cells[0]?.id ?? null;
  } else {
    Object.assign(state, presetState(PRESETS[2]));
    normalizeState();
    state.selected = state.cells[0]?.id ?? null;
  }
}

let saveTimer = 0;
function saveState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* storage unavailable */ }
  }, 220);
}

/* ── geometry ───────────────────────────────────────────────────────────── */

function effCols(bp) {
  if (bp === 'desktop') return state.cols;
  if (bp === 'tablet') return Math.min(state.cols, 6);
  return Math.min(state.cols, 2);
}

function mobileRowHeight() { return Math.max(56, Math.round(state.rowHeight * 0.78)); }

function placementFor(cell, bp) {
  if (bp === 'desktop') {
    return { col: cell.col, cs: cell.cs, row: cell.row, rs: cell.rs };
  }
  const cols = effCols(bp);
  return { col: null, cs: Math.min(cell.cs, cols), row: null, rs: 1 };
}

function classNames() {
  const seen = new Map();
  return state.cells.map((cell) => {
    const base = slugify(cell.label);
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return 'cell-' + (count === 0 ? base : `${base}-${count + 1}`);
  });
}

/* ── rendering ──────────────────────────────────────────────────────────── */

const canvas = $('#canvas');
const canvasShell = $('#canvasShell');
const colRuler = $('#colRuler');
const rowRuler = $('#rowRuler');
const statusEl = $('#status');

function say(text, tone = '', hold = 4600) {
  clearTimeout(statusTimer);
  statusEl.textContent = text;
  statusEl.dataset.kind = tone ? 'message' : 'hint';
  statusEl.className = 'status' + (tone ? ` is-${tone}` : '');
  if (tone) {
    statusTimer = setTimeout(() => {
      statusEl.className = 'status';
      statusEl.textContent = defaultHint();
      statusEl.dataset.kind = 'hint';
    }, hold);
  }
}

function defaultHint() {
  if (state.bp !== 'desktop') return 'Breakpoint preview — placement edits happen in the Desktop view';
  if (!firstFreeSlot(state.cells, state.cols, state.rows)) return 'Every track is filled — select a slot, or raise the row count';
  return 'Click an empty track to place a slot';
}

function renderCanvas() {
  const bp = state.bp;
  const cols = effCols(bp);
  const gap = state.gap;

  canvasShell.style.setProperty('--canvas-max', bp === 'tablet' ? TABLET_CANVAS + 'px' : bp === 'mobile' ? MOBILE_CANVAS + 'px' : '100%');
  canvasShell.classList.toggle('is-preview', bp !== 'desktop');
  canvasShell.style.setProperty('--canvas-gap', gap + 'px');
  canvasShell.style.setProperty('--canvas-rows', String(state.rows));
  canvasShell.style.setProperty('--canvas-rowh', state.rowHeight + 'px');
  canvasShell.style.setProperty('--canvas-radius', state.radius + 'px');

  canvas.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
  canvas.style.gap = gap + 'px';
  if (bp !== 'desktop') {
    canvas.style.gridTemplateRows = 'none';
    canvas.style.gridAutoRows = (bp === 'mobile' ? mobileRowHeight() : state.rowHeight) + 'px';
  } else {
    canvas.style.gridTemplateRows = `repeat(${state.rows}, ${state.rowHeight}px)`;
    canvas.style.gridAutoRows = '';
  }
  canvas.setAttribute('aria-label', `Grid canvas, ${state.cols} columns by ${state.rows} rows, ${state.cells.length} slots`);

  const frag = document.createDocumentFragment();
  const selected = state.cells.find((c) => c.id === state.selected) || null;
  const showSelection = bp === 'desktop' && selected;

  if (bp === 'desktop') {
    const map = occupiedMap(state.cells);
    for (let r = 1; r <= state.rows; r++) {
      for (let c = 1; c <= state.cols; c++) {
        if (map.has(occKey(c, r))) continue;
        const slot = document.createElement('button');
        slot.type = 'button';
        slot.className = 'slot';
        slot.tabIndex = -1;
        slot.dataset.col = c;
        slot.dataset.row = r;
        slot.style.gridColumn = `${c} / span 1`;
        slot.style.gridRow = `${r} / span 1`;
        slot.style.borderRadius = Math.max(4, state.radius - 8) + 'px';
        slot.textContent = '+';
        slot.setAttribute('aria-label', `Place a slot at column ${c}, row ${r}`);
        frag.appendChild(slot);
      }
    }
  }

  for (const cell of state.cells) {
    const p = placementFor(cell, bp);
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'cell';
    el.dataset.id = cell.id;
    el.setAttribute('aria-pressed', String(cell.id === state.selected));
    el.style.borderRadius = state.radius + 'px';
    if (p.col == null) {
      el.style.gridColumn = `span ${p.cs}`;
      el.style.gridRow = 'auto';
    } else {
      el.style.gridColumn = `${p.col} / span ${p.cs}`;
      el.style.gridRow = `${p.row} / span ${p.rs}`;
    }

    const label = document.createElement('span');
    label.className = 'cell-label';
    label.textContent = cell.label;

    const size = document.createElement('span');
    size.className = 'cell-size mono';
    size.textContent = `${p.cs} × ${p.rs}`;

    el.append(label, size);

    if (cell.sub && p.cs >= 2) {
      const sub = document.createElement('span');
      sub.className = 'subcells';
      sub.style.setProperty('--sub-n', String(p.cs));
      for (let i = 0; i < p.cs; i++) {
        const item = document.createElement('span');
        item.className = 'subcell';
        sub.appendChild(item);
      }
      el.appendChild(sub);
    }

    frag.appendChild(el);
  }

  canvas.replaceChildren(frag);

  /* rulers */
  colRuler.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
  colRuler.style.gap = gap + 'px';
  const ticks = document.createDocumentFragment();
  for (let c = 1; c <= cols; c++) {
    const tick = document.createElement('span');
    tick.textContent = String(c);
    if (showSelection && c >= selected.col && c < selected.col + selected.cs) tick.className = 'is-on';
    ticks.appendChild(tick);
  }
  colRuler.replaceChildren(ticks);

  rowRuler.classList.toggle('is-auto', bp !== 'desktop');
  rowRuler.style.gap = gap + 'px';
  rowRuler.style.gridTemplateRows = `repeat(${state.rows}, ${state.rowHeight}px)`;
  const rows = document.createDocumentFragment();
  for (let r = 1; r <= state.rows; r++) {
    const tick = document.createElement('span');
    tick.textContent = String(r);
    if (showSelection && r >= selected.row && r < selected.row + selected.rs) tick.className = 'is-on';
    rows.appendChild(tick);
  }
  rowRuler.replaceChildren(rows);

  $('#widthLabel').textContent = WIDTHS[bp] + ' px';
  $('#effLabel').textContent = `${cols} column${cols === 1 ? '' : 's'}` + (cols !== state.cols ? ' · clamped' : '');
}

function renderAxis(el, count, start, span) {
  const frag = document.createDocumentFragment();
  for (let i = 1; i <= count; i++) {
    const seg = document.createElement('i');
    if (i >= start && i < start + span) seg.className = 'on';
    frag.appendChild(seg);
  }
  el.style.gridTemplateColumns = `repeat(${count}, minmax(0, 1fr))`;
  el.replaceChildren(frag);
}

function renderInspector() {
  const cell = state.cells.find((c) => c.id === state.selected) || null;
  $('#inspectorEmpty').hidden = !!cell;
  $('#inspectorBody').hidden = !cell;
  if (!cell) return;

  const index = state.cells.indexOf(cell);
  $('#slotIndex').textContent = 'S' + (index + 1);
  const labelInput = $('#labelInput');
  if (document.activeElement !== labelInput) labelInput.value = cell.label;

  $('#colStartOut').textContent = cell.col;
  $('#colSpanOut').textContent = cell.cs;
  $('#rowStartOut').textContent = cell.row;
  $('#rowSpanOut').textContent = cell.rs;
  $('#colRange').textContent = `${cell.col}–${cell.col + cell.cs - 1} of ${state.cols}`;
  $('#rowRange').textContent = `${cell.row}–${cell.row + cell.rs - 1} of ${state.rows}`;

  renderAxis($('#colVisual'), state.cols, cell.col, cell.cs);
  renderAxis($('#rowVisual'), state.rows, cell.row, cell.rs);

  $('#colStartOut').parentElement.querySelector('[data-delta="-1"]').disabled = cell.col <= 1;
  $('#colStartOut').parentElement.querySelector('[data-delta="1"]').disabled = cell.col + cell.cs - 1 >= state.cols;
  $('#colSpanOut').parentElement.querySelector('[data-delta="-1"]').disabled = cell.cs <= 1;
  $('#colSpanOut').parentElement.querySelector('[data-delta="1"]').disabled = cell.col + cell.cs - 1 >= state.cols;
  $('#rowStartOut').parentElement.querySelector('[data-delta="-1"]').disabled = cell.row <= 1;
  $('#rowStartOut').parentElement.querySelector('[data-delta="1"]').disabled = cell.row + cell.rs - 1 >= state.rows;
  $('#rowSpanOut').parentElement.querySelector('[data-delta="-1"]').disabled = cell.rs <= 1;
  $('#rowSpanOut').parentElement.querySelector('[data-delta="1"]').disabled = cell.row + cell.rs - 1 >= state.rows;

  const subToggle = $('#subToggle');
  subToggle.setAttribute('aria-checked', String(cell.sub));
  subToggle.disabled = cell.cs < 2;
  $('#subNote').textContent = cell.cs < 2 ? 'Needs a span of 2 or more' : 'Children snap to the parent tracks';

  $('#orderBack').disabled = index <= 0;
  $('#orderFwd').disabled = index >= state.cells.length - 1;
}

function renderControls() {
  const rows = [
    ['#cols', '#colsVal', state.cols, String(state.cols)],
    ['#rows', '#rowsVal', state.rows, String(state.rows)],
    ['#gap', '#gapVal', state.gap, state.gap + ' px'],
    ['#radius', '#radiusVal', state.radius, state.radius + ' px'],
    ['#rowH', '#rowHVal', state.rowHeight, state.rowHeight + ' px']
  ];
  for (const [sel, out, value, text] of rows) {
    const input = $(sel);
    if (input.value !== String(value)) input.value = String(value);
    const min = Number(input.min);
    const max = Number(input.max);
    input.style.setProperty('--fill', `${((value - min) / (max - min)) * 100}%`);
    $(out).textContent = text;
  }

  $('#cqToggle').setAttribute('aria-checked', String(state.cq));

  $$('#bpGroup button').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.bp === state.bp));
  });

  const presetMatch = PRESETS.find((p) => presetSignature(p) === layoutSignature());
  $('#presetName').textContent = presetMatch ? presetMatch.name : 'Custom layout';
  $('#trackMeta').textContent = `${state.cols} × ${state.rows} tracks · ${state.cells.length} slot${state.cells.length === 1 ? '' : 's'}`;

  $$('.preset').forEach((btn) => {
    btn.classList.toggle('is-active', !!presetMatch && btn.dataset.preset === presetMatch.id);
  });

  if (!statusEl.textContent) statusEl.textContent = defaultHint();
}

function presetSignature(p) {
  const cells = p.cells.map((c) => [c.col, c.row, c.cs, c.rs || 1, !!c.sub]).sort(cmpCell).join('|');
  return `${p.cols}x${p.rows}|${p.gap}|${p.radius}|${p.rowHeight}|${cells}`;
}

const cmpCell = (a, b) => String(a).localeCompare(String(b));

function layoutSignature() {
  const cells = state.cells.map((c) => [c.col, c.row, c.cs, c.rs, !!c.sub]).sort(cmpCell).join('|');
  return `${state.cols}x${state.rows}|${state.gap}|${state.radius}|${state.rowHeight}|${cells}`;
}

function renderPresets() {
  const wrap = $('#presets');
  const frag = document.createDocumentFragment();
  for (const preset of PRESETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset';
    btn.dataset.preset = preset.id;

    const glyph = document.createElement('div');
    glyph.className = 'preset-glyph';
    glyph.style.gridTemplateColumns = `repeat(${preset.cols}, minmax(0, 1fr))`;
    glyph.style.gridTemplateRows = `repeat(${preset.rows}, minmax(0, 1fr))`;
    for (const cell of preset.cells) {
      const i = document.createElement('i');
      i.style.gridColumn = `${cell.col} / span ${cell.cs}`;
      i.style.gridRow = `${cell.row} / span ${cell.rs || 1}`;
      glyph.appendChild(i);
    }

    const name = document.createElement('span');
    name.className = 'preset-name';
    name.textContent = preset.name;

    const count = document.createElement('span');
    count.className = 'preset-count mono';
    count.textContent = String(preset.cells.length);

    btn.append(glyph, name, count);
    btn.addEventListener('click', () => applyPreset(preset));
    frag.appendChild(btn);
  }
  wrap.replaceChildren(frag);
}

function renderAll() {
  renderCanvas();
  renderInspector();
  renderControls();
  if (statusEl.dataset.kind === 'hint') statusEl.textContent = defaultHint();
  syncUndo();
  if (drawerOpen) renderExport();
  saveState();
}

/* ── selection & editing ────────────────────────────────────────────────── */

const isNarrow = () => window.matchMedia('(max-width: 1199px)').matches;

function revealInspector() {
  const panel = $('.rail-inspector');
  const rect = panel.getBoundingClientRect();
  if (rect.top > window.innerHeight - 80 || rect.bottom < 40) {
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function select(id) {
  state.selected = id;
  renderCanvas();
  renderInspector();
  saveState();
  if (id && isNarrow()) revealInspector();
}

function commit(message, tone = '') {
  normalizeState();
  renderAll();
  if (message) say(message, tone);
}

function findCell(id) { return state.cells.find((c) => c.id === id) || null; }

function updateCell(id, patch, message = '') {
  const cell = findCell(id);
  if (!cell) return false;
  const next = { ...cell, ...patch };
  next.cs = clampInt(next.cs, 1, state.cols - next.col + 1);
  next.rs = clampInt(next.rs, 1, state.rows - next.row + 1);

  if (next.cs < 2) next.sub = false;

  const others = state.cells.filter((c) => c.id !== id);
  const blocker = blockerFor(next, others);
  if (blocker) {
    say(`Blocked by ${blocker.label} — that space is taken`, 'warn');
    flashBlocked(blocker.id);
    return false;
  }

  pushHistory();
  Object.assign(cell, next);
  commit(message);
  return true;
}

function flashBlocked(id) {
  const el = canvas.querySelector(`.cell[data-id="${CSS.escape(id)}"]`);
  if (!el) return;
  el.classList.remove('is-blocked');
  void el.offsetWidth;
  el.classList.add('is-blocked');
  setTimeout(() => el.classList.remove('is-blocked'), 420);
}

function nudge(dx, dy) {
  const cell = findCell(state.selected);
  if (!cell) return;
  const col = clamp(cell.col + dx, 1, state.cols - cell.cs + 1);
  const row = clamp(cell.row + dy, 1, state.rows - cell.rs + 1);
  if (col === cell.col && row === cell.row) return;
  updateCell(cell.id, { col, row });
}

function addCellAt(col, row) {
  if (state.cells.length >= state.cols * state.rows) {
    say('Every track is occupied — add rows or remove a slot', 'warn');
    return;
  }
  const map = occupiedMap(state.cells);
  if (map.has(occKey(col, row))) {
    select(map.get(occKey(col, row)).id);
    return;
  }
  pushHistory();
  const used = new Set(state.cells.map((c) => c.label));
  const label = LABEL_POOL.find((l) => !used.has(l)) || `Slot ${state.cells.length + 1}`;
  const cell = { id: uid(), label, col, row, cs: 1, rs: 1, sub: false };
  state.cells.push(cell);
  state.selected = cell.id;
  commit('Slot placed — set its span in the inspector');
  if (isNarrow()) revealInspector();
}

function addCellAuto() {
  const slot = firstFreeSlot(state.cells, state.cols, state.rows);
  if (!slot) {
    say('Every track is occupied — add rows or remove a slot', 'warn');
    return;
  }
  addCellAt(slot.col, slot.row);
}

function deleteSelected() {
  const cell = findCell(state.selected);
  if (!cell) return;
  pushHistory();
  const index = state.cells.indexOf(cell);
  state.cells = state.cells.filter((c) => c.id !== cell.id);
  const next = state.cells[index] || state.cells[index - 1] || null;
  state.selected = next ? next.id : null;
  commit(`Removed ${cell.label}`, 'good');
}

function moveOrder(delta) {
  const cell = findCell(state.selected);
  if (!cell) return;
  const i = state.cells.indexOf(cell);
  const j = i + delta;
  if (j < 0 || j >= state.cells.length) return;
  pushHistory();
  const [moved] = state.cells.splice(i, 1);
  state.cells.splice(j, 0, moved);
  commit(`Moved ${cell.label} ${delta < 0 ? 'back' : 'forward'} in source order`);
}

/* ── export ─────────────────────────────────────────────────────────────── */

function cellRuleLines(cell, cls) {
  const lines = [];
  lines.push(`.bento > .${cls} {`);
  lines.push(`  grid-column: ${cell.col} / span ${cell.cs};`);
  lines.push(`  grid-row: ${cell.row} / span ${cell.rs};`);
  if (cell.sub) {
    lines.push('  display: grid;');
    lines.push('  grid-template-columns: subgrid;');
    if (cell.rs > 1) lines.push('  grid-template-rows: subgrid;');
  }
  lines.push('}');
  return lines;
}

function buildCss() {
  const cls = classNames();
  const cols = state.cols;
  const rows = state.rows;
  const tabletCols = effCols('tablet');
  const mobileCols = effCols('mobile');
  const at = state.cq ? '@container bento' : '@media';

  const lines = [];
  lines.push(`/* Bento Blueprint · ${cols} columns · ${rows} rows · gap ${state.gap}px */`);

  if (state.cq) {
    lines.push('.bento-frame {');
    lines.push('  container-type: inline-size;');
    lines.push('  container-name: bento;');
    lines.push('}');
    lines.push('');
  }

  lines.push('.bento {');
  lines.push(`  --bento-gap: ${state.gap}px;`);
  lines.push(`  --bento-radius: ${state.radius}px;`);
  lines.push('  display: grid;');
  lines.push(`  grid-template-columns: repeat(${cols}, minmax(0, 1fr));`);
  lines.push(`  grid-template-rows: repeat(${rows}, ${state.rowHeight}px);`);
  lines.push('  gap: var(--bento-gap);');
  lines.push('}');
  lines.push('');
  lines.push('.bento > .bento__cell {');
  lines.push('  border-radius: var(--bento-radius);');
  lines.push('  background: #141414;');
  lines.push('  min-width: 0;');
  lines.push('}');

  state.cells.forEach((cell, i) => {
    lines.push('');
    lines.push(...cellRuleLines(cell, cls[i]));
  });

  const subIndexes = state.cells.map((c, i) => (c.sub ? i : -1)).filter((i) => i >= 0);
  if (subIndexes.length) {
    lines.push('');
    lines.push('/* subgrid children snap to the parent tracks */');
    lines.push(subIndexes.map((i) => `.bento > .${cls[i]} > .bento__item`).join(',\n') + ' {');
    lines.push('  border-radius: max(4px, calc(var(--bento-radius) - 6px));');
    lines.push('  background: #1F1F1F;');
    lines.push('}');
  }

  const tabletOverrides = state.cells
    .map((cell, i) => ({ cell, i, p: placementFor(cell, 'tablet') }))
    .filter(({ p }) => p.cs > 1);

  const mobileOverrides = state.cells
    .map((cell, i) => ({ cell, i, p: placementFor(cell, 'mobile') }))
    .filter(({ p }) => p.cs > 1);

  lines.push('');
  lines.push(`${at} (max-width: ${TABLET_MAX}px) {`);
  lines.push('  .bento {');
  lines.push(`    grid-template-columns: repeat(${tabletCols}, minmax(0, 1fr));`);
  lines.push('    grid-template-rows: none;');
  lines.push(`    grid-auto-rows: ${state.rowHeight}px;`);
  lines.push('  }');
  lines.push('  .bento > .bento__cell {');
  lines.push('    grid-column: span 1;');
  lines.push('    grid-row: auto;');
  lines.push('  }');
  if (tabletOverrides.length) {
    lines.push('');
    for (const { i, p } of tabletOverrides) {
      lines.push(`  .bento > .${cls[i]} { grid-column: span ${p.cs}; }`);
    }
  }
  lines.push('}');

  lines.push('');
  lines.push(`${at} (max-width: ${MOBILE_MAX}px) {`);
  lines.push('  .bento {');
  lines.push(`    grid-template-columns: repeat(${mobileCols}, minmax(0, 1fr));`);
  lines.push('    grid-template-rows: none;');
  lines.push(`    grid-auto-rows: ${mobileRowHeight()}px;`);
  lines.push('  }');
  lines.push('  .bento > .bento__cell {');
  lines.push('    grid-column: span 1;');
  lines.push('    grid-row: auto;');
  lines.push('  }');
  if (mobileOverrides.length) {
    lines.push('');
    for (const { i, p } of mobileOverrides) {
      lines.push(`  .bento > .${cls[i]} { grid-column: span ${p.cs}; }`);
    }
  }
  lines.push('}');

  return lines.join('\n');
}

function buildHtml() {
  const cls = classNames();
  const lines = [`<!-- Bento Blueprint · ${state.cols} columns · ${state.cells.length} slots -->`];

  if (state.cq) {
    lines.push('<div class="bento-frame">');
    lines.push('  <div class="bento">');
  } else {
    lines.push('<div class="bento">');
  }

  const pad = state.cq ? '    ' : '  ';
  state.cells.forEach((cell, i) => {
    lines.push(`${pad}<div class="bento__cell ${cls[i]}">`);
    lines.push(`${pad}  <!-- ${esc(cell.label)} -->`);
    if (cell.sub) {
      for (let n = 0; n < cell.cs; n++) lines.push(`${pad}  <div class="bento__item"></div>`);
    }
    lines.push(`${pad}</div>`);
  });

  if (state.cq) {
    lines.push('  </div>');
    lines.push('</div>');
  } else {
    lines.push('</div>');
  }
  return lines.join('\n');
}

function tailwindPlacement(p, prefix) {
  const out = [];
  if (p.col != null) {
    out.push(`${prefix}col-start-${p.col}`);
    out.push(`${prefix}col-span-${p.cs}`);
  } else {
    out.push(`${prefix}col-span-${p.cs}`);
  }
  if (p.row != null) {
    out.push(`${prefix}row-start-${p.row}`);
    if (p.rs > 1) out.push(`${prefix}row-span-${p.rs}`);
  }
  return out;
}

function buildTailwind() {
  const lines = [`<!-- Bento Blueprint · Tailwind v4 · base = mobile, sm = tablet, lg = desktop -->`];
  const wrapper = [
    'grid',
    `grid-cols-${effCols('mobile')}`,
    `sm:grid-cols-${effCols('tablet')}`,
    `lg:grid-cols-${state.cols}`,
    `auto-rows-[${mobileRowHeight()}px]`,
    `sm:auto-rows-[${state.rowHeight}px]`,
    `gap-[${state.gap}px]`
  ];
  lines.push(`<div class="${wrapper.join(' ')}">`);

  state.cells.forEach((cell, i) => {
    const mobile = placementFor(cell, 'mobile');
    const tablet = placementFor(cell, 'tablet');
    const desktop = placementFor(cell, 'desktop');
    const classes = [
      ...tailwindPlacement(mobile, ''),
      ...tailwindPlacement(tablet, 'sm:'),
      ...tailwindPlacement(desktop, 'lg:'),
      `rounded-[${state.radius}px]`,
      'bg-[#141414]'
    ];
    if (cell.sub) classes.push('grid', 'grid-cols-subgrid');
    lines.push(`  <div class="${classes.join(' ')}">`);
    lines.push(`    <!-- ${esc(cell.label)} -->`);
    if (cell.sub) {
      const itemClass = `rounded-[${Math.max(4, state.radius - 6)}px] bg-[#1F1F1F]`;
      for (let n = 0; n < cell.cs; n++) lines.push(`    <div class="${itemClass}"></div>`);
    }
    lines.push('  </div>');
  });

  lines.push('</div>');
  return lines.join('\n');
}

function assembleHtmlCss() {
  const css = buildCss();
  return `${buildHtml()}\n\n<style>\n${css}\n</style>\n`;
}

/* ── syntax tinting ─────────────────────────────────────────────────────── */

function tintCss(code) {
  return code.split('\n').map((line) => {
    const t = line.trim();
    if (!t) return '';
    if (t.startsWith('/*')) return `<span class="c">${esc(line)}</span>`;
    const at = line.match(/^(\s*)(@[\w-]+)(.*)$/);
    if (at) return at[1] + `<span class="k">${esc(at[2])}</span>` + esc(at[3]);
    if (t.endsWith('{')) return `<span class="s">${esc(line)}</span>`;
    if (t === '}') return esc(line);
    const decl = line.match(/^(\s*)([-a-zA-Z]+)\s*:\s*(.+)$/);
    if (decl) return decl[1] + `<span class="p">${esc(decl[2])}</span>: <span class="v">${esc(decl[3])}</span>`;
    return esc(line);
  }).join('\n');
}

function tintHtml(code) {
  return code.split('\n').map((line) => {
    if (line.trim().startsWith('<!--')) return `<span class="c">${esc(line)}</span>`;
    let out = esc(line);
    out = out.replace(/(&lt;\/?)([a-zA-Z][\w-]*)/g, (m, a, b) => `${a}<span class="t">${b}</span>`);
    out = out.replace(/(\s)([a-zA-Z-]+)=(&quot;.*?&quot;)/g, (m, s, a, v) => `${s}<span class="a">${a}</span>=<span class="v">${v}</span>`);
    return out;
  }).join('\n');
}

/* ── drawer ─────────────────────────────────────────────────────────────── */

function renderExport() {
  exportText = {
    html: assembleHtmlCss(),
    css: buildCss(),
    tw: buildTailwind()
  };
  const text = exportText[activeTab];
  const lang = activeTab === 'tw' ? 'html' : activeTab === 'css' ? 'css' : 'html';
  const bytes = new TextEncoder().encode(text).length;
  const size = bytes > 1024 ? (bytes / 1024).toFixed(1) + ' KB' : bytes + ' B';
  const lines = text.split('\n').length;
  $('#exportMeta').textContent = `${lines} lines · ${size} · ${state.cols} × ${state.rows}`;
  $('#codeText').innerHTML = lang === 'css' ? tintCss(text) : tintHtml(text);
  $('#codeArea').classList.toggle('is-wrap', activeTab === 'tw');
}

function setTab(tab) {
  activeTab = tab;
  $$('.tabs button').forEach((btn) => btn.setAttribute('aria-selected', String(btn.dataset.tab === tab)));
  const activeBtn = $('.tabs button[aria-selected="true"]');
  $('#codePanel').setAttribute('aria-labelledby', activeBtn.id);
  renderExport();
  $('#codeArea').scrollTop = 0;
}

function openDrawer() {
  drawerOpen = true;
  lastFocused = document.activeElement;
  const drawer = $('#drawer');
  drawer.inert = false;
  drawer.setAttribute('aria-hidden', 'false');
  drawer.classList.add('is-open');
  $('#scrim').classList.add('is-open');
  document.body.style.overflow = 'hidden';
  renderExport();
  setTimeout(() => $('#copyBtn').focus(), 60);
}

function closeDrawer() {
  drawerOpen = false;
  const drawer = $('#drawer');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.inert = true;
  $('#scrim').classList.remove('is-open');
  document.body.style.overflow = '';
  if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
}

async function copyActive() {
  const text = exportText[activeTab] || '';
  let ok = false;
  if (navigator.clipboard && window.isSecureContext !== false) {
    try { await navigator.clipboard.writeText(text); ok = true; } catch { ok = false; }
  }
  if (!ok) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
  }

  const btn = $('#copyBtn');
  const label = btn.querySelector('span');
  clearTimeout(copyActive.timer);
  if (ok) {
    label.textContent = 'Copied!';
    $('#copyStatus').textContent = `Copied ${$('.tabs button[aria-selected="true"]').textContent} to clipboard`;
    $('#copyStatus').className = 'status is-good';
    copyActive.timer = setTimeout(() => {
      label.textContent = 'Copy';
      $('#copyStatus').textContent = '';
      $('#copyStatus').className = 'status';
    }, 1600);
  } else {
    $('#copyStatus').textContent = 'Clipboard blocked — select the code and copy it';
    $('#copyStatus').className = 'status is-warn';
    $('#codeArea').focus();
  }
}

/* ── bindings ───────────────────────────────────────────────────────────── */

function bindRange(selector, key) {
  const input = $(selector);
  input.addEventListener('pointerdown', () => { pendingSnapshot = snapshot(); });
  input.addEventListener('keydown', () => { if (!pendingSnapshot) pendingSnapshot = snapshot(); });
  input.addEventListener('input', () => {
    if (pendingSnapshot) { history.push(pendingSnapshot); if (history.length > 60) history.shift(); future.length = 0; pendingSnapshot = null; syncUndo(); }
    const value = clampInt(input.value, Number(input.min), Number(input.max));
    const previous = state[key];
    if (value === previous) return;
    const capacity = key === 'cols' ? value * state.rows : key === 'rows' ? state.cols * value : Infinity;
    if (capacity < state.cells.length) {
      say(`${value} × ${key === 'cols' ? state.rows : state.cols} holds ${capacity} slots — remove some first`, 'warn');
      input.value = String(previous);
      renderControls();
      return;
    }
    state[key] = value;
    const res = reflow(state.cells, state.cols, state.rows);
    let note = '';
    if (res.lost > 0) {
      state.cells = state.cells.map((cell, index) => ({
        ...cell,
        col: (index % state.cols) + 1,
        row: Math.floor(index / state.cols) + 1,
        cs: 1,
        rs: 1,
        sub: false
      }));
      note = `Grid resized — ${state.cells.length} slots collapsed to single tracks`;
    } else {
      state.cells = res.cells;
      if (res.moved && (key === 'cols' || key === 'rows')) note = `${res.moved} slot${res.moved === 1 ? '' : 's'} re-flowed to fit`;
    }
    renderAll();
    if (note) say(note, res.lost > 0 ? 'warn' : '');
  });
  input.addEventListener('change', () => { pendingSnapshot = null; });
  input.addEventListener('pointerup', () => { pendingSnapshot = null; });
  input.addEventListener('blur', () => { pendingSnapshot = null; });
}

bindRange('#cols', 'cols');
bindRange('#rows', 'rows');
bindRange('#gap', 'gap');
bindRange('#radius', 'radius');
bindRange('#rowH', 'rowHeight');

$('#cqToggle').addEventListener('click', () => {
  pushHistory();
  state.cq = !state.cq;
  renderAll();
  say(state.cq ? 'Container queries on — breakpoints follow the wrapper width' : 'Media queries on — breakpoints follow the viewport', 'good');
});

$('#bpGroup').addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-bp]');
  if (!btn) return;
  state.bp = btn.dataset.bp;
  renderCanvas();
  renderControls();
  saveState();
  say(defaultHint());
});

canvas.addEventListener('click', (event) => {
  const cellEl = event.target.closest('.cell');
  if (cellEl) { select(cellEl.dataset.id); return; }
  const slotEl = event.target.closest('.slot');
  if (slotEl) {
    if (state.bp !== 'desktop') { say('Switch to Desktop to place slots at exact tracks', 'warn'); return; }
    addCellAt(Number(slotEl.dataset.col), Number(slotEl.dataset.row));
  }
});

$('#addBtn').addEventListener('click', addCellAuto);
$('#deleteBtn').addEventListener('click', deleteSelected);
$('#orderBack').addEventListener('click', () => moveOrder(-1));
$('#orderFwd').addEventListener('click', () => moveOrder(1));

$('#labelInput').addEventListener('focus', () => { pendingSnapshot = snapshot(); });
$('#labelInput').addEventListener('input', (event) => {
  const cell = findCell(state.selected);
  if (!cell) return;
  if (pendingSnapshot) { history.push(pendingSnapshot); if (history.length > 60) history.shift(); future.length = 0; pendingSnapshot = null; syncUndo(); }
  cell.label = event.target.value;
  renderCanvas();
  renderControls();
  if (drawerOpen) renderExport();
  saveState();
});
$('#labelInput').addEventListener('blur', (event) => {
  pendingSnapshot = null;
  const cell = findCell(state.selected);
  if (!cell) return;
  if (!event.target.value.trim()) {
    cell.label = 'Slot';
    event.target.value = 'Slot';
    renderCanvas();
    renderControls();
    saveState();
  }
});

$('#inspectorBody').addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-prop]');
  if (!btn) return;
  const cell = findCell(state.selected);
  if (!cell) return;
  const prop = btn.dataset.prop;
  const delta = Number(btn.dataset.delta);
  const next = { [prop]: cell[prop] + delta };
  if (prop === 'col') next.col = clamp(cell.col + delta, 1, state.cols - cell.cs + 1);
  if (prop === 'row') next.row = clamp(cell.row + delta, 1, state.rows - cell.rs + 1);
  if (prop === 'cs') next.cs = clamp(cell.cs + delta, 1, state.cols - cell.col + 1);
  if (prop === 'rs') next.rs = clamp(cell.rs + delta, 1, state.rows - cell.row + 1);
  updateCell(cell.id, next);
});

$('#subToggle').addEventListener('click', () => {
  const cell = findCell(state.selected);
  if (!cell) return;
  updateCell(cell.id, { sub: !cell.sub }, cell.sub ? 'Subgrid off' : 'Subgrid on — children snap to parent tracks');
});

$('#undoBtn').addEventListener('click', undo);

function undo() {
  if (!history.length) return;
  future.push(snapshot());
  const prev = history.pop();
  Object.assign(state, prev);
  normalizeState();
  renderAll();
  say('Undone', 'good', 2000);
}

function redo() {
  if (!future.length) return;
  history.push(snapshot());
  const next = future.pop();
  Object.assign(state, next);
  normalizeState();
  renderAll();
  say('Redone', 'good', 2000);
}

$('#exportOpen').addEventListener('click', openDrawer);
$('#drawerClose').addEventListener('click', closeDrawer);
$('#scrim').addEventListener('click', closeDrawer);
$('#copyBtn').addEventListener('click', copyActive);

$$('.tabs button').forEach((btn) => btn.addEventListener('click', () => setTab(btn.dataset.tab)));

document.addEventListener('keydown', (event) => {
  const el = document.activeElement;
  const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
    event.preventDefault();
    if (event.shiftKey) redo(); else undo();
    return;
  }

  if (event.key === 'Escape') {
    if (drawerOpen) { closeDrawer(); return; }
    if (typing) { el.blur(); return; }
    if (state.selected) { select(null); return; }
  }

  if (typing || drawerOpen) return;

  if (state.selected && event.key.startsWith('Arrow')) {
    const map = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = map[event.key];
    if (d) { event.preventDefault(); nudge(d[0], d[1]); }
    return;
  }

  if ((event.key === 'Delete' || event.key === 'Backspace') && state.selected) {
    event.preventDefault();
    deleteSelected();
  }
});

/* ── boot ───────────────────────────────────────────────────────────────── */

renderPresets();
loadState();
if (window.innerWidth < 720) state.bp = 'mobile';
$('#drawer').inert = true;
renderAll();
say(defaultHint());

/* expose a tiny read-only hook for verification scripts */
window.bentoBlueprint = {
  get state() { return clone(state); },
  export: () => ({ html: assembleHtmlCss(), css: buildCss(), tw: buildTailwind() })
};
