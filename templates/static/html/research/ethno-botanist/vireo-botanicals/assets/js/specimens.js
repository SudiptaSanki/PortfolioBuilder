/* Vireo Botanicals — specimens: chips, two range sliders, skeleton, pagination,
   empty state and the specimen sheet. */

import { bootSite, toast, sound } from './site.js';
import { specimenSVG } from './art.js';
import { SPECIMENS, GROUPS } from './data.js';

bootSite();

const PER = 8;
const state = { group: 'all', rh: 95, light: 1, page: 1 };

const grid = document.querySelector('[data-grid]');
const skeleton = document.querySelector('[data-skeleton]');
const empty = document.querySelector('[data-empty]');
const pager = document.querySelector('[data-pager]');
const statusEl = document.querySelector('[data-status]');
const countLine = document.querySelector('[data-count-line]');
const chipsEl = document.querySelector('[data-chips]');
const rhInput = document.querySelector('[data-rh]');
const lightInput = document.querySelector('[data-light]');
const rhVal = document.querySelector('[data-rh-val]');
const lightVal = document.querySelector('[data-light-val]');

const groupLabel = (id) => (GROUPS.find((g) => g.id === id) || {}).label || id;
const groupCount = (id) => (id === 'all' ? SPECIMENS.length : SPECIMENS.filter((s) => s.group === id).length);

/* ------------------------------------------------------------------ chips -- */
GROUPS.forEach((g) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.setAttribute('aria-pressed', g.id === 'all' ? 'true' : 'false');
  b.dataset.group = g.id;
  b.innerHTML = `${g.label} <span class="chip-n">${String(groupCount(g.id)).padStart(2, '0')}</span>`;
  b.addEventListener('click', () => {
    state.group = g.id;
    state.page = 1;
    chipsEl.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b ? 'true' : 'false'));
    render();
  });
  chipsEl.appendChild(b);
});

/* ----------------------------------------------------------------- ranges -- */
function paintRange(input, valEl, format) {
  const min = Number(input.min);
  const max = Number(input.max);
  const p = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--fill', p + '%');
  valEl.textContent = format(Number(input.value));
}
const paintRanges = () => {
  paintRange(rhInput, rhVal, (v) => v + '%');
  paintRange(lightInput, lightVal, (v) => v + ' / 5');
};
rhInput.addEventListener('input', () => {
  state.rh = Number(rhInput.value);
  state.page = 1;
  paintRanges();
  render();
});
lightInput.addEventListener('input', () => {
  state.light = Number(lightInput.value);
  state.page = 1;
  paintRanges();
  render();
});
paintRanges();

/* ------------------------------------------------------------------- data -- */
function filtered() {
  return SPECIMENS.filter(
    (s) => (state.group === 'all' || s.group === state.group) && s.humidity <= state.rh && s.light >= state.light
  );
}

function cardHTML(s) {
  return `
  <button class="spec-card" type="button" data-id="${s.id}" aria-label="Open the sheet for ${s.name}">
    <div class="spec-top"><span class="mono">${s.acc}</span><span class="spec-group">${groupLabel(s.group)}</span></div>
    <div class="spec-art">${specimenSVG(s.id)}</div>
    <div class="spec-foot">
      <b>${s.name}</b>
      <i>${s.latin}</i>
      <div class="spec-tags"><span>${s.humidity}% RH</span><span>Light ${s.light}</span></div>
    </div>
    <span class="spec-open">Open sheet</span>
  </button>`;
}

let renderToken = 0;
function render({ instant = false } = {}) {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER));
  state.page = Math.min(state.page, pages);
  const start = (state.page - 1) * PER;
  const slice = list.slice(start, start + PER);
  const token = ++renderToken;

  statusEl.textContent = list.length
    ? `Showing ${start + 1}—${start + slice.length} of ${list.length}`
    : 'Nothing on this bench';
  countLine.textContent = `${list.length} accession${list.length === 1 ? '' : 's'}`;

  const paint = () => {
    if (token !== renderToken) return;
    skeleton.hidden = true;
    grid.hidden = false;
    pager.hidden = false;
    grid.innerHTML = slice.map(cardHTML).join('');
    empty.hidden = list.length !== 0;
    if (!list.length) { grid.hidden = true; pager.hidden = true; }
    renderPager(pages);
  };

  if (instant) { paint(); return; }
  grid.hidden = true;
  pager.hidden = true;
  empty.hidden = true;
  skeleton.hidden = false;
  setTimeout(paint, 320);
}

function renderPager(pages) {
  pager.innerHTML = '';
  if (pages <= 1) { pager.hidden = true; return; }
  const mk = (label, page, opts = {}) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    if (opts.current) b.setAttribute('aria-current', 'page');
    if (opts.disabled) b.disabled = true;
    if (opts.label) b.setAttribute('aria-label', opts.label);
    b.addEventListener('click', () => {
      state.page = page;
      render();
      document.querySelector('.filter-board').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    pager.appendChild(b);
  };
  mk('←', state.page - 1, { disabled: state.page === 1, label: 'Previous page' });
  for (let i = 1; i <= pages; i++) {
    mk(String(i).padStart(2, '0'), i, { current: i === state.page, label: `Page ${i}` });
  }
  mk('→', state.page + 1, { disabled: state.page === pages, label: 'Next page' });
}

/* ------------------------------------------------------------------ reset -- */
function reset() {
  state.group = 'all';
  state.rh = 95;
  state.light = 1;
  state.page = 1;
  rhInput.value = '95';
  lightInput.value = '1';
  paintRanges();
  chipsEl.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.group === 'all' ? 'true' : 'false'));
  render();
}
document.querySelectorAll('[data-reset]').forEach((b) => b.addEventListener('click', reset));

/* ------------------------------------------------------------------ sheet -- */
const sheet = document.querySelector('[data-sheet]');
const panel = document.querySelector('[data-sheet-panel]');
const sheetBody = document.querySelector('[data-sheet-body]');
let lastFocus = null;

function sheetHTML(s) {
  return `
    <div class="sheet-art">
      <div class="sheet-art-top"><span class="mono">${s.acc}</span><span>Wool cutout · 1:3</span></div>
      <div class="art">${specimenSVG(s.id, { title: `${s.name}, felt cutout` })}</div>
      <div class="sheet-art-foot"><span>Vireo Botanical Archive</span><span>Sheet ${s.acc.slice(-3)}</span></div>
    </div>
    <div class="sheet-info">
      <span class="eyebrow eyebrow--ink">${groupLabel(s.group)} · ${s.difficulty}</span>
      <h3 id="sheet-title">${s.name}</h3>
      <p class="sheet-latin">${s.latin}</p>
      <p class="sheet-note">${s.note}</p>
      <dl class="care-grid">
        <div><dt>Humidity</dt><dd>${s.humidity}%</dd></div>
        <div><dt>Light</dt><dd>${s.light} / 5</dd></div>
        <div><dt>Bench</dt><dd>${s.bench.split(' · ')[1] || '—'}</dd></div>
      </dl>
      <ul class="care-list">${s.care.map((c) => `<li>${c}</li>`).join('')}</ul>
      <div class="sheet-meta">
        <div><span>Origin</span><b>${s.origin}</b></div>
        <div><span>Bench</span><b>${s.bench}</b></div>
        <div><span>Accessioned</span><b>${s.acc}</b></div>
      </div>
      <div class="sheet-actions">
        <a class="btn btn--coral btn--sm" href="adopt.html?spec=${s.id}">Adopt this specimen</a>
        <button class="btn btn--ghost btn--sm" type="button" data-next-sheet>Next sheet →</button>
      </div>
    </div>`;
}

function openSheet(id, { updateHash = true } = {}) {
  const s = SPECIMENS.find((x) => x.id === id);
  if (!s) return;
  lastFocus = document.activeElement;
  document.querySelectorAll('.toast').forEach((t) => t.remove());
  sheetBody.innerHTML = sheetHTML(s);
  sheet.setAttribute('data-open', 'true');
  sheet.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  panel.scrollTop = 0;
  if (updateHash) history.replaceState(null, '', '#sheet-' + id);
  setTimeout(() => sheet.querySelector('.sheet-x').focus(), 80);
  sound.chime(2);
  sheetBody.querySelector('[data-next-sheet]')?.addEventListener('click', () => {
    const list = filtered();
    const i = list.findIndex((x) => x.id === id);
    const next = list[(i + 1) % Math.max(1, list.length)] || list[0];
    if (next) openSheet(next.id);
  });
}

function closeSheet() {
  if (sheet.getAttribute('data-open') !== 'true') return;
  sheet.setAttribute('data-open', 'false');
  sheet.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (location.hash.startsWith('#sheet-')) history.replaceState(null, '', location.pathname + location.search);
  lastFocus?.focus?.();
}

grid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-id]');
  if (card) openSheet(card.getAttribute('data-id'));
});
sheet.querySelectorAll('[data-sheet-close]').forEach((el) => el.addEventListener('click', closeSheet));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSheet();
  if (e.key !== 'Tab' || sheet.getAttribute('data-open') !== 'true') return;
  const items = Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* ------------------------------------------------------------------- boot -- */
render({ instant: false });

const hash = location.hash;
if (hash.startsWith('#sheet-')) {
  const id = hash.replace('#sheet-', '');
  setTimeout(() => openSheet(id, { updateHash: false }), 650);
}

/* a first-visit note on the archive, once per session */
try {
  if (!sessionStorage.getItem('vireo:archive-note')) {
    setTimeout(() => {
      toast('ARCHIVE', '16 cutouts, 212 accessions. The other 196 are in the wool drawer.', { ttl: 6000 });
      sessionStorage.setItem('vireo:archive-note', '1');
    }, 1400);
  }
} catch (e) { /* private mode */ }
