/* ==========================================================================
   KESTREL CRYOGENICS — valve register behaviour
   chips · range filters · skeleton · pagination · empty state · unit sheet
   ========================================================================== */

import { UNITS, TYPES } from './valves-data.js';
import { $, $$, toast, audio } from './site.js';

const PAGE_SIZE = 6;
const grid = $('[data-grid]');
const chipsEl = $('[data-chips]');
const countEl = $('[data-count-label]');
const rangeEl = $('[data-range]');
const filterStateEl = $('[data-filter-state]');
const pagerEl = $('[data-pager]');
const emptyEl = $('[data-empty]');
const emptyCopyEl = $('[data-empty-copy]');
const boreInput = $('[data-bore]');
const pressureInput = $('[data-pressure]');
const boreOut = $('[data-bore-out]');
const barOut = $('[data-bar-out]');

const state = { type: 'all', bore: 15, pressure: 3, page: 1, loading: false };
const pad = (n) => String(n).padStart(2, '0');

/* ------------------------------------------------------------------ chips */
function renderChips() {
  chipsEl.innerHTML = TYPES.map((t) => {
    const n = t.key === 'all' ? UNITS.length : UNITS.filter((u) => u.type === t.key).length;
    return `<button class="chip" type="button" data-chip="${t.key}" aria-pressed="${state.type === t.key}">
      ${t.label}<i>${pad(n)}</i></button>`;
  }).join('');
  $$('[data-chip]', chipsEl).forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.type === btn.dataset.chip) return;
      state.type = btn.dataset.chip;
      state.page = 1;
      $$('[data-chip]', chipsEl).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      audio.valve();
      load();
    });
  });
}

/* ------------------------------------------------------------------ filtering */
function filtered() {
  return UNITS.filter((u) =>
    (state.type === 'all' || u.type === state.type) &&
    u.dn >= state.bore &&
    u.bar >= state.pressure
  );
}

/* ------------------------------------------------------------------ cards */
function cardHTML(unit, i) {
  return `<article class="cutout-card" data-unit="${unit.id}">
    <div class="cutout-top">
      <i>${pad(i + 1)}</i>
      <span class="badge">${unit.type}</span>
    </div>
    <div class="cutout-art">${unit.art}</div>
    <h3 class="cutout-name">${unit.name}</h3>
    <span class="cutout-sub">${unit.specs[0][1]} · ${unit.specs[3][1]}</span>
    <div class="cutout-specs">
      <span>DN ${unit.dn}</span>
      <span>${unit.bar} bar</span>
      <span>${unit.temp} °C</span>
      <span>${unit.weight} kg</span>
    </div>
    <button class="cutout-open" type="button" data-open="${unit.id}" aria-label="Open drawing and specification for ${unit.name}">
      Open drawing <span aria-hidden="true">→</span>
    </button>
  </article>`;
}

function skeletonHTML(n = PAGE_SIZE) {
  return Array.from({ length: n }, () =>
    `<div class="skeleton-card"><div class="sk sk-art"></div><div class="sk sk-line short"></div><div class="sk sk-line long"></div><div class="sk sk-line"></div></div>`
  ).join('');
}

/* ------------------------------------------------------------------ pager */
function renderPager(total, pages) {
  if (total === 0 || pages <= 1) { pagerEl.innerHTML = ''; return; }
  let html = `<button type="button" data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page">← Prev</button>`;
  for (let p = 1; p <= pages; p++) {
    html += `<button type="button" data-page="${p}" ${p === state.page ? 'aria-current="page"' : ''} aria-label="Page ${p}">${pad(p)}</button>`;
  }
  html += `<button type="button" data-page="${state.page + 1}" ${state.page === pages ? 'disabled' : ''} aria-label="Next page">Next →</button>`;
  pagerEl.innerHTML = html;
  $$('[data-page]', pagerEl).forEach((b) => {
    b.addEventListener('click', () => {
      const p = Number(b.dataset.page);
      if (!p || p === state.page) return;
      state.page = p;
      render(false);
      document.getElementById('cutouts').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ------------------------------------------------------------------ render */
function render(showSkeleton) {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * PAGE_SIZE;
  const slice = list.slice(start, start + PAGE_SIZE);

  if (showSkeleton) {
    grid.innerHTML = skeletonHTML(Math.min(PAGE_SIZE, Math.max(3, list.length || 3)));
    grid.setAttribute('aria-busy', 'true');
    return;
  }

  grid.innerHTML = slice.map((u) => cardHTML(u, UNITS.indexOf(u))).join('');
  grid.setAttribute('aria-busy', 'false');
  grid.hidden = list.length === 0;

  emptyEl.hidden = list.length !== 0;
  pagerEl.hidden = list.length === 0;

  countEl.textContent = `${list.length} unit${list.length === 1 ? '' : 's'}`;
  rangeEl.textContent = list.length
    ? `showing ${start + 1}–${Math.min(start + PAGE_SIZE, list.length)} of ${list.length}`
    : 'nothing to show';
  filterStateEl.textContent = describeFilters();
  renderPager(list.length, pages);

  $$('[data-open]', grid).forEach((b) => {
    b.addEventListener('click', () => openSheet(b.dataset.open));
  });
}

function describeFilters() {
  const bits = [];
  if (state.type !== 'all') bits.push(state.type);
  if (state.bore > 15) bits.push(`≥ DN ${state.bore}`);
  if (state.pressure > 3) bits.push(`≥ ${state.pressure} bar`);
  return bits.length ? bits.join(' · ') : 'No filters';
}

let loadTimer = null;
function load() {
  clearTimeout(loadTimer);
  state.loading = true;
  render(true);
  loadTimer = setTimeout(() => {
    state.loading = false;
    render(false);
  }, 380);
}

/* ------------------------------------------------------------------ ranges */
function paintRange(input) {
  const min = Number(input.min);
  const max = Number(input.max);
  const p = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--p', p.toFixed(1) + '%');
}

if (boreInput) {
  boreInput.addEventListener('input', () => {
    state.bore = Number(boreInput.value);
    boreOut.textContent = `DN ${state.bore}`;
    paintRange(boreInput);
    state.page = 1;
    load();
  });
  paintRange(boreInput);
}
if (pressureInput) {
  pressureInput.addEventListener('input', () => {
    state.pressure = Number(pressureInput.value);
    barOut.textContent = `${state.pressure} bar`;
    paintRange(pressureInput);
    state.page = 1;
    load();
  });
  paintRange(pressureInput);
}

$$('[data-reset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.type = 'all';
    state.bore = 15;
    state.pressure = 3;
    state.page = 1;
    boreInput.value = '15';
    pressureInput.value = '3';
    boreOut.textContent = 'DN 15';
    barOut.textContent = '3 bar';
    paintRange(boreInput);
    paintRange(pressureInput);
    $$('[data-chip]', chipsEl).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.chip === 'all')));
    audio.valve();
    load();
  });
});

/* ------------------------------------------------------------------ sheet */
const sheet = $('[data-modal]');
const sheetName = $('[data-sheet-name]');
const sheetKicker = $('[data-sheet-kicker]');
const sheetArt = $('[data-sheet-art]');
const sheetNote = $('[data-sheet-note]');
const sheetSpecs = $('[data-sheet-specs]');
let lastFocus = null;
let activeUnit = null;

function openSheet(id) {
  const unit = UNITS.find((u) => u.id === id);
  if (!unit || !sheet) return;
  activeUnit = unit;
  lastFocus = document.activeElement;
  sheetName.textContent = unit.name;
  sheetKicker.textContent = `${unit.type} · DN ${unit.dn} · ${unit.bar} bar`;
  sheetArt.innerHTML = unit.art;
  sheetNote.textContent = unit.note;
  sheetSpecs.innerHTML = unit.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  sheet.dataset.open = 'true';
  sheet.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  const close = $('[data-sheet-close]', sheet);
  if (close) close.focus({ preventScroll: true });
}

function closeSheet(restore = true) {
  if (!sheet || sheet.dataset.open !== 'true') return;
  sheet.dataset.open = 'false';
  sheet.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
}

$$('[data-sheet-close]').forEach((b) => b.addEventListener('click', () => closeSheet()));
if (sheet) {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sheet.dataset.open === 'true') { e.preventDefault(); closeSheet(); }
  });
  sheet.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
    if (e.key !== 'Tab') return;
    const items = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', sheet).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

const addBtn = $('[data-sheet-add]');
if (addBtn) {
  addBtn.addEventListener('click', () => {
    if (!activeUnit) return;
    draft.push(activeUnit.id);
    audio.valve();
    toast({
      label: 'Dispatch draft',
      msg: `${activeUnit.name} added. ${draft.length} unit${draft.length === 1 ? '' : 's'} held in the draft — nothing ordered yet.`,
      tone: 'cyan',
      life: 5200,
    });
    closeSheet();
  });
}

/* the draft is held in memory for this session; the dispatch page starts a fresh one */
window.__kestrelDraft = [];
const draft = window.__kestrelDraft;

/* ------------------------------------------------------------------ boot */
renderChips();
render(false);
