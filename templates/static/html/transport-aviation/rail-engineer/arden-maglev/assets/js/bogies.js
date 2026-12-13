/* Arden Maglev — bogie library: chips, ranges, skeleton, empty state,
   pagination, detail modal / bottom sheet, guideway switch. */

import { BOGIES, FAMILIES } from '../data/bogies.js';
import { bogieArt } from './bogie-art.js';
import { toast } from './site.js';

const PER_PAGE = 6;

const state = { family: 'all', minLift: 0, maxTemp: 9.6, page: 1 };

const grid = document.querySelector('[data-grid]');
const chipWrap = document.querySelector('[data-chips]');
const countOut = document.querySelector('[data-count]');
const pager = document.querySelector('[data-pager]');
const pagerInfo = document.querySelector('[data-pager-info]');
const pagerBtns = document.querySelector('[data-pager-btns]');
const empty = document.querySelector('[data-empty]');
const liftInput = document.querySelector('[data-lift]');
const liftOut = document.querySelector('[data-lift-val]');
const tempInput = document.querySelector('[data-temp]');
const tempOut = document.querySelector('[data-temp-val]');

const modal = document.querySelector('[data-modal]');
const modalBody = document.querySelector('[data-modal-body]');
let lastFocus = null;

function filtered() {
  return BOGIES.filter((b) => (
    (state.family === 'all' || b.family === state.family)
    && b.lift >= state.minLift
    && b.temp <= state.maxTemp + 0.001
  ));
}

function chipCounts() {
  return FAMILIES.map((f) => ({
    ...f,
    n: f.id === 'all' ? BOGIES.length : BOGIES.filter((b) => b.family === f.id).length,
  }));
}

function renderChips() {
  chipWrap.innerHTML = chipCounts().map((f) => `
    <button class="chip" type="button" data-family="${f.id}" aria-pressed="${f.id === state.family}">
      ${f.label}<span class="chip__n">${String(f.n).padStart(2, '0')}</span>
    </button>`).join('');
}

function skeleton() {
  grid.innerHTML = Array.from({ length: PER_PAGE }).map(() => `
    <div class="skel" aria-hidden="true">
      <i></i><b></b><em></em><u></u>
      <div style="display:flex;gap:18px"><i style="width:30%"></i><i style="width:24%"></i><i style="width:20%"></i></div>
    </div>`).join('');
  grid.hidden = false;
  empty.hidden = true;
  pager.hidden = true;
  pagerInfo.textContent = 'Reading unit register…';
}

function cardHTML(b) {
  return `
    <button class="card" type="button" data-open="${b.id}" aria-label="Open ${b.name}, ${b.id}">
      <span class="card__top">
        <span>${b.id}</span>
        <span class="card__fam card__fam--${b.family}">${FAMILIES.find((f) => f.id === b.family)?.label || b.family}</span>
      </span>
      <span class="card__art">${bogieArt(b)}</span>
      <span class="card__name">${b.name}</span>
      <span class="card__sub">${b.short} · ${b.corridor}</span>
      <span class="card__stats">
        <span class="card__stat"><em>Lift</em><b>${b.lift} kN</b></span>
        <span class="card__stat"><em>Gap</em><b>${b.gap.toFixed(1)} mm</b></span>
        <span class="card__stat"><em>Coils</em><b>${b.coils}</b></span>
        <span class="card__stat"><em>Cold head</em><b>${b.temp.toFixed(2)} K</b></span>
      </span>
    </button>`;
}

function render() {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * PER_PAGE;
  const slice = list.slice(start, start + PER_PAGE);

  countOut.innerHTML = `<b>${String(list.length).padStart(2, '0')}</b> of ${BOGIES.length} units match`;

  if (!list.length) {
    grid.hidden = true;
    empty.hidden = false;
    pager.hidden = true;
    pagerInfo.textContent = 'No units in this window';
    return;
  }

  empty.hidden = true;
  grid.hidden = false;
  grid.innerHTML = slice.map(cardHTML).join('');
  pager.hidden = false;

  pagerInfo.innerHTML = list.length
    ? `Showing <b>${String(start + 1).padStart(2, '0')}–${String(Math.min(start + PER_PAGE, list.length)).padStart(2, '0')}</b> of <b>${list.length}</b>`
    : 'No units';

  const nums = Array.from({ length: pages }, (_, i) => i + 1);
  pagerBtns.innerHTML = `
    <button class="pg" type="button" data-page="prev" ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M7.5 2 3.5 6l4 4"/></svg>
    </button>
    ${nums.map((n) => `<button class="pg" type="button" data-page="${n}" ${n === state.page ? 'aria-current="page"' : ''} aria-label="Page ${n}">${String(n).padStart(2, '0')}</button>`).join('')}
    <button class="pg" type="button" data-page="next" ${state.page === pages ? 'disabled' : ''} aria-label="Next page">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4.5 2 8.5 6l-4 4"/></svg>
    </button>`;
}

function refresh({ load = false } = {}) {
  if (load) {
    skeleton();
    setTimeout(render, 420);
  } else {
    render();
  }
}

/* ---------------- filters ---------------- */
chipWrap.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-family]');
  if (!chip) return;
  state.family = chip.dataset.family;
  state.page = 1;
  renderChips();
  refresh({ load: true });
});

function paintRange(input, out, value, unit) {
  const min = Number(input.min);
  const max = Number(input.max);
  const pct = ((value - min) / (max - min)) * 100;
  input.style.setProperty('--fill', `${pct}%`);
  out.textContent = `${value}${unit}`;
}

liftInput.addEventListener('input', () => {
  state.minLift = Number(liftInput.value);
  state.page = 1;
  paintRange(liftInput, liftOut, state.minLift, ' kN');
  refresh();
});
tempInput.addEventListener('input', () => {
  state.maxTemp = Number(tempInput.value);
  state.page = 1;
  paintRange(tempInput, tempOut, state.maxTemp.toFixed(1), ' K');
  refresh();
});

document.querySelectorAll('[data-reset]').forEach((btn) => btn.addEventListener('click', () => {
  state.family = 'all';
  state.minLift = Number(liftInput.min);
  state.maxTemp = Number(tempInput.max);
  state.page = 1;
  liftInput.value = String(state.minLift);
  tempInput.value = String(state.maxTemp);
  paintRange(liftInput, liftOut, state.minLift, ' kN');
  paintRange(tempInput, tempOut, state.maxTemp.toFixed(1), ' K');
  renderChips();
  render();
  toast('Filters cleared. All sixteen units are back on the register.', { label: 'Bogie register', icon: 'check' });
}));

/* ---------------- pagination ---------------- */
pager.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-page]');
  if (!btn || btn.disabled) return;
  const dir = btn.dataset.page;
  const pages = Math.max(1, Math.ceil(filtered().length / PER_PAGE));
  if (dir === 'prev') state.page = Math.max(1, state.page - 1);
  else if (dir === 'next') state.page = Math.min(pages, state.page + 1);
  else state.page = Number(dir);
  render();
  document.querySelector('.library')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ---------------- modal ---------------- */
function openUnit(id) {
  const b = BOGIES.find((x) => x.id === id);
  if (!b || !modal) return;
  lastFocus = document.activeElement;
  modalBody.innerHTML = `
    <div class="unit">
      <div class="unit__art">
        ${bogieArt(b)}
        <div class="unit__art-foot"><span>${b.art.kind.toUpperCase()} · SCALE 1:20</span><span>${b.id}</span></div>
      </div>
      <div class="unit__body">
        <span class="unit__id">${b.id} · ${FAMILIES.find((f) => f.id === b.family)?.label}</span>
        <h2>${b.name}</h2>
        <p class="unit__note">${b.note}</p>
        <div class="unit__specs">
          <div class="unit__spec"><em>Lift capacity</em><b>${b.lift} kN</b></div>
          <div class="unit__spec"><em>Levitating gap</em><b>${b.gap.toFixed(1)} mm</b></div>
          <div class="unit__spec"><em>Coil current</em><b>${b.current.toFixed(1)} kA</b></div>
          <div class="unit__spec"><em>Cold head</em><b>${b.temp.toFixed(2)} K</b></div>
          <div class="unit__spec"><em>Coil count</em><b>${b.coils}</b></div>
          <div class="unit__spec"><em>Dry mass</em><b>${b.mass.toFixed(1)} t</b></div>
          <div class="unit__spec"><em>Corridor</em><b>${b.corridor}</b></div>
          <div class="unit__spec"><em>In service</em><b>${b.year}</b></div>
        </div>
        <div class="unit__actions">
          <button class="btn btn--solid btn--sm" type="button" data-copy="${b.id}">Copy unit ID</button>
          <a class="btn btn--ghost btn--sm" href="corridor.html">Plan a run</a>
        </div>
      </div>
    </div>`;
  modal.classList.add('is-on');
  modal.removeAttribute('aria-hidden');
  modal.inert = false;
  document.body.classList.add('is-locked');
  history.replaceState(null, '', `#${b.id}`);
  setTimeout(() => modal.querySelector('[data-copy]')?.focus(), 60);
}

function closeUnit() {
  if (!modal || !modal.classList.contains('is-on')) return;
  modal.classList.remove('is-on');
  modal.setAttribute('aria-hidden', 'true');
  modal.inert = true;
  document.body.classList.remove('is-locked');
  history.replaceState(null, '', location.pathname + location.search);
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

grid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-open]');
  if (card) openUnit(card.dataset.open);
});

modal?.addEventListener('click', (e) => {
  if (e.target === modal || e.target.closest('[data-close]')) closeUnit();
  const copy = e.target.closest('[data-copy]');
  if (copy) {
    const id = copy.dataset.copy;
    const done = () => toast(`Unit <b>${id}</b> copied to the clipboard.`, { label: 'Register', icon: 'check' });
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(id).then(done).catch(() => toast(`Unit ID is <b>${id}</b>. Clipboard is blocked in this frame.`));
    else toast(`Unit ID is <b>${id}</b>. Clipboard is blocked in this frame.`);
  }
});

document.addEventListener('keydown', (e) => {
  if (!modal?.classList.contains('is-on')) return;
  if (e.key === 'Escape') { e.preventDefault(); closeUnit(); }
  if (e.key === 'Tab') {
    const items = [...modal.querySelectorAll('a, button')].filter((n) => n.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------------- guideway switch ---------------- */
const swStage = document.querySelector('[data-switch]');
if (swStage) {
  const blade = swStage.querySelector('[data-blade]');
  const states = [...document.querySelectorAll('[data-sw]')];
  const out = {
    pos: document.querySelector('[data-sw-pos]'),
    lock: document.querySelector('[data-sw-lock]'),
    cryo: document.querySelector('[data-sw-cryo]'),
    limit: document.querySelector('[data-sw-limit]'),
    note: document.querySelector('[data-sw-note]'),
  };
  const DATA = {
    straight: { pos: '0.0 m', lock: 'Engaged', cryo: 'Loop live · 4.21 K', limit: '580 km/h', note: 'Blade seated on the through rail. Continuous cryo loop, 580 km/h permitted.' },
    diverging: { pos: '2.4 m', lock: 'Released', cryo: 'Loop live · 4.24 K', limit: '240 km/h', note: 'Blade swung 2.4 m to the Hollin spur. Through speed limited to 240 km/h while the crossover is cold.' },
    locked: { pos: '2.4 m', lock: 'Pinned', cryo: 'Isolated', limit: 'Held at Veyra', note: 'Maintenance lock. Blade pinned, cryo loop isolated, corridor control holds all traffic at Veyra.' },
  };
  const set = (id) => {
    states.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sw === id)));
    const d = DATA[id];
    blade.style.transform = id === 'straight' ? 'rotate(0deg)' : 'rotate(8.4deg)';
    out.pos.textContent = d.pos;
    out.lock.textContent = d.lock;
    out.pos.classList.toggle('is-cyan', id === 'straight');
    out.lock.classList.toggle('is-cyan', id === 'locked');
    out.cryo.textContent = d.cryo;
    out.limit.textContent = d.limit;
    out.note.textContent = d.note;
  };
  states.forEach((btn) => btn.addEventListener('click', () => {
    set(btn.dataset.sw);
    toast(`Crossover set to <b>${btn.textContent.trim().split(' ')[0]}</b>. ${DATA[btn.dataset.sw].limit}`, { label: 'Guideway switch', icon: 'check' });
  }));
  set('straight');
}

/* ---------------- boot ---------------- */
if (grid) {
  renderChips();
  paintRange(liftInput, liftOut, Number(liftInput.value), ' kN');
  paintRange(tempInput, tempOut, Number(tempInput.value).toFixed(1), ' K');
  render();
  const hash = location.hash.replace('#', '');
  if (hash && BOGIES.some((b) => b.id === hash)) openUnit(hash);
}
