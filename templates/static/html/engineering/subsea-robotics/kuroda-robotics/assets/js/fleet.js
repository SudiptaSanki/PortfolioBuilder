/* Kuroda Robotics — fleet board
   chips, range sliders, skeleton, pagination, empty state, unit sheet */

import { $, $$, REDUCED } from './site.js';
import { buildRov } from './rov-art.js';
import { FLEET, CLASSES } from './data.js';

const PER_PAGE = 9;

const grid = $('[data-grid]');
const empty = $('[data-empty]');
const pagerInfo = $('[data-pager-info]');
const pagerNums = $('[data-pager-nums]');
const prevBtn = $('[data-page-prev]');
const nextBtn = $('[data-page-next]');
const statusEl = $('[data-filter-status]');
const chipsWrap = $('[data-chips]');

const depthInput = $('[data-depth-range]');
const payloadInput = $('[data-payload-range]');
const depthOut = $('[data-depth-out]');
const payloadOut = $('[data-payload-out]');

const state = { klass: CLASSES[0], depth: 0, payload: 0, page: 1 };

const compact = (n) => n.toLocaleString('en-US');

function matches(unit, { klass, depth, payload }) {
  if (klass !== CLASSES[0] && unit.klass !== klass) return false;
  if (unit.depth < depth) return false;
  if (unit.payload < payload) return false;
  return true;
}

function card(unit, index) {
  const art = buildRov({
    chassis: unit.chassis,
    uid: unit.id.replace('KR-', ''),
    label: `${unit.id} ${unit.name}, ${unit.klass} vehicle drawing`,
    accent: unit.accent ? '#22d3ee' : undefined
  });
  const el = document.createElement('article');
  el.className = 'unit-card';
  el.style.animationDelay = `${Math.min(index * 45, 300)}ms`;
  el.id = unit.id;
  el.innerHTML = `
    <div class="uc-art">
      <span class="uc-status" data-state="${unit.status}"><i></i>${unit.status}</span>
      ${art}
    </div>
    <div class="uc-body">
      <div class="uc-top">
        <span class="uc-id mono">${unit.id}</span>
        <span class="tag">${unit.klass}</span>
      </div>
      <h3>${unit.name}</h3>
      <dl class="uc-specs">
        <div><dt>Depth</dt><dd>${compact(unit.depth)} m</dd></div>
        <div><dt>Payload</dt><dd>${unit.payload} kg</dd></div>
        <div><dt>Endurance</dt><dd>${compact(unit.endurance)} h</dd></div>
        <div><dt>Thrusters</dt><dd>${unit.thrusters || '—'}</dd></div>
      </dl>
      <button class="uc-open" type="button" data-open-unit="${unit.id}" aria-haspopup="dialog">
        Open sheet
        <svg width="14" height="9" viewBox="0 0 14 9" aria-hidden="true"><path d="M0 4.5h11.5M8 1l3.5 3.5L8 8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
      </button>
    </div>`;
  return el;
}

function skeletons(n = PER_PAGE) {
  grid.innerHTML = Array.from({ length: n }, () => `
    <div class="sk-card" aria-hidden="true">
      <div class="sk-art"></div>
      <div class="sk-body">
        <div class="sk-line sk-line--s"></div>
        <div class="sk-line sk-line--m"></div>
        <div class="sk-line sk-line--w"></div>
        <div class="sk-line"></div>
      </div>
    </div>`).join('');
}

function filtered() {
  return FLEET.filter((u) => matches(u, state));
}

function renderChips() {
  chipsWrap.innerHTML = CLASSES.map((c) => {
    const n = FLEET.filter((u) => (c === CLASSES[0] || u.klass === c) && u.depth >= state.depth && u.payload >= state.payload).length;
    return `<button class="chip" type="button" data-chip="${c}" aria-pressed="${c === state.klass}">${c}<span class="chip-n">${n}</span></button>`;
  }).join('');
}

function renderPager(pages, total) {
  pagerInfo.textContent = `Page ${state.page} of ${pages} · ${total} vehicle${total === 1 ? '' : 's'}`;
  pagerNums.innerHTML = Array.from({ length: pages }, (_, i) => `
    <button class="pager-num" type="button" data-page="${i + 1}" aria-current="${state.page === i + 1 ? 'page' : 'false'}" aria-label="Page ${i + 1}">${String(i + 1).padStart(2, '0')}</button>
  `).join('');
  prevBtn.disabled = state.page <= 1;
  nextBtn.disabled = state.page >= pages;
}

function renderStatus(total) {
  const bits = [`${total} vehicle${total === 1 ? '' : 's'}`, state.klass === CLASSES[0] ? 'all classes' : state.klass];
  if (state.depth > 0) bits.push(`≥ ${compact(state.depth)} m`);
  if (state.payload > 0) bits.push(`≥ ${state.payload} kg`);
  statusEl.innerHTML = bits.map((b, i) => (i === 0 ? `<b>${b}</b>` : b)).join(' · ');
}

function paint() {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (state.page > pages) state.page = pages;

  if (list.length === 0) {
    grid.innerHTML = '';
    grid.hidden = true;
    empty.hidden = false;
    renderPager(1, 0);
    pagerInfo.textContent = 'No vehicles match';
    renderStatus(0);
    return;
  }

  grid.hidden = false;
  empty.hidden = true;
  const start = (state.page - 1) * PER_PAGE;
  const slice = list.slice(start, start + PER_PAGE);
  grid.innerHTML = '';
  slice.forEach((u, i) => grid.appendChild(card(u, i)));
  renderPager(pages, list.length);
  renderStatus(list.length);
}

let busyTimer = null;
function refresh({ skeleton = true } = {}) {
  if (skeleton && !REDUCED) {
    if (busyTimer) clearTimeout(busyTimer);
    skeletons(Math.min(PER_PAGE, Math.max(3, filtered().length || 3)));
    grid.hidden = false;
    empty.hidden = true;
    busyTimer = setTimeout(() => { paint(); busyTimer = null; }, 420);
  } else {
    paint();
  }
}

/* chips */
chipsWrap.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-chip]');
  if (!btn) return;
  state.klass = btn.dataset.chip;
  state.page = 1;
  renderChips();
  refresh();
});

/* sliders */
function syncRange(input, out, unit) {
  const val = Number(input.value);
  const min = Number(input.min);
  const max = Number(input.max);
  const p = ((val - min) / (max - min)) * 100;
  input.style.setProperty('--p', `${p}%`);
  out.textContent = `${compact(val)}${unit}`;
}

if (depthInput) {
  syncRange(depthInput, depthOut, ' m');
  depthInput.addEventListener('input', () => {
    state.depth = Number(depthInput.value);
    syncRange(depthInput, depthOut, ' m');
    state.page = 1;
    renderChips();
    refresh();
  });
}
if (payloadInput) {
  syncRange(payloadInput, payloadOut, ' kg');
  payloadInput.addEventListener('input', () => {
    state.payload = Number(payloadInput.value);
    syncRange(payloadInput, payloadOut, ' kg');
    state.page = 1;
    renderChips();
    refresh();
  });
}

/* reset */
$$('[data-reset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.klass = CLASSES[0];
    state.depth = 0;
    state.payload = 0;
    state.page = 1;
    if (depthInput) { depthInput.value = '0'; syncRange(depthInput, depthOut, ' m'); }
    if (payloadInput) { payloadInput.value = '0'; syncRange(payloadInput, payloadOut, ' kg'); }
    renderChips();
    refresh();
  });
});

/* pager */
prevBtn?.addEventListener('click', () => {
  if (state.page > 1) { state.page -= 1; paint(); scrollToBoard(); }
});
nextBtn?.addEventListener('click', () => {
  const pages = Math.max(1, Math.ceil(filtered().length / PER_PAGE));
  if (state.page < pages) { state.page += 1; paint(); scrollToBoard(); }
});
pagerNums?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-page]');
  if (!btn) return;
  state.page = Number(btn.dataset.page);
  paint();
  scrollToBoard();
});

function scrollToBoard() {
  const board = $('.filters');
  if (!board) return;
  const y = board.getBoundingClientRect().top + window.scrollY - 88;
  window.scrollTo({ top: y, behavior: REDUCED ? 'auto' : 'smooth' });
}

/* --------------------------------------------------------------------------
   unit sheet
   -------------------------------------------------------------------------- */
const layer = $('[data-sheet-layer]');
const sheet = $('[data-sheet]');
const sheetArt = $('[data-sheet-art]');
const sheetId = $('[data-sheet-id]');
const sheetName = $('[data-sheet-name]');
const sheetBlurb = $('[data-sheet-blurb]');
const sheetSpecs = $('[data-sheet-specs]');
const sheetStatus = $('[data-sheet-status]');
const sheetSerial = $('[data-sheet-serial]');
const sheetCharter = $('[data-sheet-charter]');
let lastFocus = null;

function openSheet(unit) {
  if (!layer || !unit) return;
  lastFocus = document.activeElement;
  sheetId.textContent = unit.id;
  sheetName.textContent = unit.name;
  sheetBlurb.textContent = unit.blurb;
  sheetStatus.textContent = unit.status;
  sheetStatus.dataset.state = unit.status;
  sheetSerial.textContent = `Serial ${unit.serial} · built ${unit.year}`;
  sheetSpecs.innerHTML = `
    <div><dt>Class</dt><dd>${unit.klass}</dd></div>
    <div><dt>Rated depth</dt><dd>${compact(unit.depth)} m</dd></div>
    <div><dt>Payload</dt><dd>${unit.payload} kg</dd></div>
    <div><dt>Endurance</dt><dd>${compact(unit.endurance)} h</dd></div>
    <div><dt>Thrusters</dt><dd>${unit.thrusters || 'none · buoyancy drive'}</dd></div>
    <div><dt>Serial</dt><dd>${unit.serial}</dd></div>`;
  sheetArt.innerHTML = buildRov({
    chassis: unit.chassis,
    uid: unit.id.replace('KR-', ''),
    label: `${unit.id} ${unit.name} drawing`,
    accent: '#22d3ee'
  });
  sheetArt.classList.add('is-live');
  sheetCharter.href = `charter.html?vehicle=${unit.id}`;
  layer.dataset.open = 'true';
  layer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  history.replaceState(null, '', `#${unit.id}`);
  setTimeout(() => sheet.querySelector('[data-sheet-close]')?.focus(), 160);
}

function closeSheet() {
  if (!layer) return;
  layer.dataset.open = 'false';
  layer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lastFocus) lastFocus.focus();
  if (location.hash.startsWith('#KR-')) history.replaceState(null, '', location.pathname + location.search);
}

layer?.addEventListener('click', (e) => {
  if (e.target.closest('[data-sheet-close]') || e.target.closest('[data-sheet-scrim]')) closeSheet();
});

document.addEventListener('keydown', (e) => {
  if (!layer || layer.dataset.open !== 'true') return;
  if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
  if (e.key === 'Tab') {
    const items = $$('a[href], button:not([disabled])', sheet).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

grid?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open-unit]');
  if (!btn) return;
  const unit = FLEET.find((u) => u.id === btn.dataset.openUnit);
  openSheet(unit);
});

function openFromHash() {
  const id = location.hash.replace('#', '').toUpperCase();
  if (!id.startsWith('KR-')) return;
  const unit = FLEET.find((u) => u.id === id);
  if (unit) openSheet(unit);
}
window.addEventListener('hashchange', openFromHash);

/* empty-state cutout */
const emptyArt = $('[data-empty-art]');
if (emptyArt) {
  emptyArt.innerHTML = buildRov({ chassis: 'inspection', uid: '---', label: 'No vehicle matches', accent: '#22d3ee' });
}

/* first paint */
renderChips();
paint();
openFromHash();
