/* ==========================================================================
   NORDEN POLAR — fleet register
   filters · skeleton · pagination · unit sheet
   ========================================================================== */

import { vessels, artFor, statusLabel, ART_TAGS } from './cutouts.js';
import { toast, $, $$ } from './site.js';

const PAGE_SIZE = 6;
const state = { tag: 'all', minLen: 0, sort: 'register', page: 1 };

const grid = $('[data-grid]');
const chipsEl = $('[data-chips]');
const countEl = $('[data-count-label]');
const emptyEl = $('[data-empty]');
const rangeEl = $('[data-length]');
const rangeOut = $('[data-length-out]');
const sortEl = $('[data-sort]');
const rangeInfo = $('[data-range]');
const pagesEl = $('[data-pages]');
const prevBtn = $('[data-prev]');
const nextBtn = $('[data-next]');

const tagLabel = (id) => (ART_TAGS.find((t) => t.id === id) || { label: id }).label;

/* ------------------------------------------------------------------ chips */
function renderChips() {
  chipsEl.innerHTML = ART_TAGS.map((t) => {
    const n = t.id === 'all' ? vessels.length : vessels.filter((v) => v.tag === t.id).length;
    return `<button class="chip" type="button" data-chip="${t.id}" aria-pressed="${state.tag === t.id}">
      ${t.label} <small>${String(n).padStart(2, '0')}</small>
    </button>`;
  }).join('');
  $$('[data-chip]', chipsEl).forEach((b) => {
    b.addEventListener('click', () => {
      if (state.tag === b.dataset.chip) return;
      state.tag = b.dataset.chip;
      state.page = 1;
      renderChips();
      load();
    });
  });
}

/* ------------------------------------------------------------------ filter */
function filtered() {
  let list = vessels.filter((v) => (state.tag === 'all' || v.tag === state.tag) && v.length >= state.minLen);
  if (state.sort === 'length') list = [...list].sort((a, b) => b.length - a.length);
  else if (state.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function cardHTML(v, i) {
  const no = String(i + 1).padStart(2, '0');
  return `<button class="unit-card" type="button" data-unit="${v.id}" aria-label="Open ${v.name}, ${v.type}">
    <div class="unit-card__art">
      <span class="unit-card__num">${no}</span>
      <span class="unit-card__tag">${tagLabel(v.tag)}</span>
      ${artFor(v.id)}
    </div>
    <div class="unit-card__body">
      <span class="unit-card__type">${v.type} · ${v.length} m</span>
      <span class="unit-card__name">${v.name}</span>
      <span class="unit-card__row">
        <span class="unit-card__spec">${v.specs[3][0]} ${v.specs[3][1]}</span>
        <span class="unit-card__open">Sheet
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>
        </span>
      </span>
    </div>
  </button>`;
}

function skeletonHTML(n = PAGE_SIZE) {
  return Array.from({ length: n }).map(() => `
    <div class="unit-card skeleton" aria-hidden="true">
      <div class="sk sk-art"></div>
      <div class="sk-body">
        <div class="sk sk-line w40"></div>
        <div class="sk sk-line w80"></div>
        <div class="sk sk-line w60"></div>
      </div>
    </div>`).join('');
}

let loadTimer = null;
function load(withSkeleton = true) {
  const list = filtered();
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  state.page = Math.min(state.page, totalPages);
  const start = (state.page - 1) * PAGE_SIZE;
  const pageItems = list.slice(start, start + PAGE_SIZE);

  countEl.textContent = `${list.length} ${list.length === 1 ? 'unit' : 'units'}`;
  if (rangeInfo) rangeInfo.textContent = list.length ? `${start + 1}–${start + pageItems.length} of ${list.length}` : '0 of 0';

  const draw = () => {
    if (!pageItems.length) {
      grid.innerHTML = '';
      grid.hidden = true;
      emptyEl.hidden = false;
      $('[data-empty-length]', emptyEl).textContent = `${state.minLen} m`;
      $('[data-empty-tag]', emptyEl).textContent = tagLabel(state.tag).toLowerCase();
      $('[data-pager]').hidden = true;
      return;
    }
    grid.hidden = false;
    emptyEl.hidden = true;
    $('[data-pager]').hidden = false;
    grid.innerHTML = pageItems.map((v, i) => cardHTML(v, start + i)).join('');
    $$('[data-unit]', grid).forEach((b) => b.addEventListener('click', () => openSheet(b.dataset.unit, true)));
    buildPager(totalPages);
  };

  if (withSkeleton && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    grid.hidden = false;
    emptyEl.hidden = true;
    grid.innerHTML = skeletonHTML(Math.min(PAGE_SIZE, Math.max(1, list.length || 3)));
    clearTimeout(loadTimer);
    loadTimer = setTimeout(draw, shadows.load || 360);
  } else {
    draw();
  }
}

const shadows = { load: 360 };

function buildPager(totalPages) {
  pagesEl.innerHTML = Array.from({ length: totalPages }).map((_, i) => `
    <button class="pager__page" type="button" data-page="${i + 1}" aria-current="${state.page === i + 1 ? 'page' : 'false'}">${i + 1}</button>
  `).join('');
  $$('[data-page]', pagesEl).forEach((b) => b.addEventListener('click', () => {
    const p = Number(b.dataset.page);
    if (p === state.page) return;
    state.page = p;
    load();
    document.getElementById('fleet-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  prevBtn.disabled = state.page <= 1;
  nextBtn.disabled = state.page >= totalPages;
}

/* ------------------------------------------------------------------ range */
function paintRange() {
  const pct = (Number(rangeEl.value) / Number(rangeEl.max)) * 100;
  rangeEl.style.setProperty('--fill', `${pct}%`);
  rangeOut.textContent = `${rangeEl.value} m`;
}
if (rangeEl) {
  paintRange();
  rangeEl.addEventListener('input', () => {
    state.minLen = Number(rangeEl.value);
    paintRange();
    state.page = 1;
    clearTimeout(shadows.range);
    shadows.range = setTimeout(() => load(), 140);
  });
}

sortEl.addEventListener('change', () => {
  state.sort = sortEl.value;
  state.page = 1;
  load();
});

prevBtn.addEventListener('click', () => {
  if (state.page <= 1) return;
  state.page -= 1;
  load();
});
nextBtn.addEventListener('click', () => {
  const total = Math.max(1, Math.ceil(filtered().length / PAGE_SIZE));
  if (state.page >= total) return;
  state.page += 1;
  load();
});

$('[data-reset]').addEventListener('click', () => {
  state.tag = 'all';
  state.minLen = 0;
  rangeEl.value = 0;
  paintRange();
  state.page = 1;
  renderChips();
  load();
  toast({ label: 'Filters reset', msg: 'The full register of sixteen units is back.' });
});

/* ------------------------------------------------------------------ sheet */
const backdrop = $('[data-modal-backdrop]');
const sheet = $('[data-modal]');
let lastFocus = null;

function openSheet(id, announce = false) {
  const v = vessels.find((x) => x.id === id);
  if (!v) return;
  lastFocus = document.activeElement;
  $('[data-sheet-art]', sheet).innerHTML = artFor(v.id);
  $('[data-sheet-type]', sheet).textContent = v.type;
  $('[data-sheet-status]', sheet).textContent = statusLabel(v.status);
  $('[data-sheet-name]', sheet).textContent = v.name;
  $('[data-sheet-blurb]', sheet).textContent = v.blurb;
  $('[data-sheet-specs]', sheet).innerHTML = v.specs
    .map(([k, val]) => `<div><dt>${k}</dt><dd>${val}</dd></div>`).join('');
  $('[data-sheet-cta]', sheet).href = `charter.html?unit=${v.id}`;

  backdrop.hidden = false;
  sheet.hidden = false;
  document.body.classList.add('is-locked');
  history.replaceState(null, '', `#${v.id}`);
  const close = $('[data-modal-close]', sheet);
  close.focus({ preventScroll: true });
  sheet.querySelector('.sheet__body').scrollTop = 0;
  sheet.scrollTop = 0;
}

function closeSheet() {
  backdrop.hidden = true;
  sheet.hidden = true;
  document.body.classList.remove('is-locked');
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}

if (sheet) {
  $$('[data-modal-close]', sheet).forEach((b) => b.addEventListener('click', closeSheet));
  backdrop.addEventListener('click', closeSheet);
  document.addEventListener('keydown', (e) => {
    if (sheet.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
    if (e.key !== 'Tab') return;
    const items = $$('a[href], button:not([disabled])', sheet).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

/* ------------------------------------------------------------------ boot */
renderChips();
const tagParam = new URLSearchParams(location.search).get('tag');
if (tagParam && ART_TAGS.some((t) => t.id === tagParam)) {
  state.tag = tagParam;
  renderChips();
}
load(false);

if (location.hash && location.hash.length > 1) {
  const id = location.hash.slice(1);
  if (vessels.some((v) => v.id === id)) {
    state.page = Math.max(1, Math.ceil((vessels.findIndex((v) => v.id === id) + 1) / PAGE_SIZE));
    load(false);
    setTimeout(() => openSheet(id), 120);
  }
}

/* keyboard paging */
document.addEventListener('keydown', (e) => {
  if (!sheet.hidden) return;
  if (e.target.matches('input, select, textarea, button, a')) return;
  if (e.key === 'ArrowRight' && !nextBtn.disabled) nextBtn.click();
  if (e.key === 'ArrowLeft' && !prevBtn.disabled) prevBtn.click();
});
