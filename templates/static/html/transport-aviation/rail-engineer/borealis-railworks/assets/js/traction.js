/* Borealis Railworks — traction library: family chips, mass and height
   sliders, skeleton loading, empty state, pagination, assembly detail sheet
   and the catenary tension rig. */

import { PARTS, FAMILIES, RIG } from '../data/traction.js';
import { FLEET } from '../data/fleet.js';
import { partArt } from './traction-art.js';
import { toast } from './site.js';

const PER_PAGE = 6;
const state = { family: 'all', maxMass: 9.5, maxHeight: 3, page: 1 };

const grid = document.querySelector('[data-grid]');
const chipWrap = document.querySelector('[data-chips]');
const countOut = document.querySelector('[data-count]');
const pager = document.querySelector('[data-pager]');
const pagerInfo = document.querySelector('[data-pager-info]');
const pagerBtns = document.querySelector('[data-pager-btns]');
const empty = document.querySelector('[data-empty]');
const massInput = document.querySelector('[data-mass]');
const massOut = document.querySelector('[data-mass-val]');
const heightInput = document.querySelector('[data-height]');
const heightOut = document.querySelector('[data-height-val]');

const modal = document.querySelector('[data-modal]');
const modalBody = document.querySelector('[data-modal-body]');
let lastFocus = null;

const massT = (p) => p.mass / 1000;
const famLabel = (id) => FAMILIES.find((f) => f.id === id)?.label || id;

function filtered() {
  return PARTS.filter((p) => (
    (state.family === 'all' || p.family === state.family)
    && massT(p) <= state.maxMass + 0.001
    && p.height <= state.maxHeight + 0.001
  ));
}

function renderChips() {
  chipWrap.innerHTML = FAMILIES.map((f) => {
    const n = f.id === 'all' ? PARTS.length : PARTS.filter((p) => p.family === f.id).length;
    return `<button class="chip" type="button" data-family="${f.id}" aria-pressed="${f.id === state.family}">
      ${f.label}<span class="chip__n">${String(n).padStart(2, '0')}</span>
    </button>`;
  }).join('');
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
}

function cardHTML(p) {
  return `
    <button class="card" type="button" data-open="${p.id}" aria-label="Open ${p.name}, ${p.id}">
      <span class="card__top">
        <span>${p.id}</span>
        <span class="card__fam card__fam--${p.family}">${famLabel(p.family)}</span>
      </span>
      <span class="card__art">${partArt(p)}</span>
      <span class="card__name">${p.name}</span>
      <span class="card__sub">${p.short} · ${p.line}</span>
      <span class="card__stats">
        <span class="card__stat"><em>Rating</em><b>${p.rating}</b></span>
        <span class="card__stat"><em>Mass</em><b>${massT(p).toFixed(2)} t</b></span>
        <span class="card__stat"><em>Height</em><b>${p.height.toFixed(2)} m</b></span>
        <span class="card__stat"><em>Fitted</em><b>${p.year}</b></span>
      </span>
    </button>`;
}

function render() {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * PER_PAGE;
  const slice = list.slice(start, start + PER_PAGE);

  countOut.innerHTML = `<b>${String(list.length).padStart(2, '0')}</b> of ${PARTS.length} assemblies match`;

  if (!list.length) {
    grid.hidden = true;
    empty.hidden = false;
    pager.hidden = true;
    pagerInfo.textContent = 'No assemblies in this window';
    return;
  }

  empty.hidden = true;
  grid.hidden = false;
  grid.innerHTML = slice.map(cardHTML).join('');
  pager.hidden = false;
  pagerInfo.innerHTML = `Showing <b>${String(start + 1).padStart(2, '0')}–${String(Math.min(start + PER_PAGE, list.length)).padStart(2, '0')}</b> of <b>${list.length}</b>`;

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
    setTimeout(render, 380);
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

function paintRange(input, out, value, unit, digits = 0) {
  const min = Number(input.min);
  const max = Number(input.max);
  const pct = ((value - min) / (max - min)) * 100;
  input.style.setProperty('--fill', `${pct}%`);
  out.textContent = `${Number(value).toFixed(digits)}${unit}`;
}

massInput.addEventListener('input', () => {
  state.maxMass = Number(massInput.value);
  state.page = 1;
  paintRange(massInput, massOut, state.maxMass, ' t', 1);
  refresh();
});
heightInput.addEventListener('input', () => {
  state.maxHeight = Number(heightInput.value);
  state.page = 1;
  paintRange(heightInput, heightOut, state.maxHeight, ' m', 2);
  refresh();
});

document.querySelectorAll('[data-reset]').forEach((btn) => btn.addEventListener('click', () => {
  state.family = 'all';
  state.maxMass = Number(massInput.max);
  state.maxHeight = Number(heightInput.max);
  state.page = 1;
  massInput.value = String(state.maxMass);
  heightInput.value = String(state.maxHeight);
  paintRange(massInput, massOut, state.maxMass, ' t', 1);
  paintRange(heightInput, heightOut, state.maxHeight, ' m', 2);
  renderChips();
  render();
  toast('Filters cleared. All sixteen assemblies are back on the register.', { label: 'Traction register', icon: 'check' });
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

/* ---------------- detail sheet ---------------- */
function openSheet(html, focusSel = '[data-copy]') {
  lastFocus = document.activeElement;
  modalBody.innerHTML = html;
  modal.classList.add('is-on');
  modal.removeAttribute('aria-hidden');
  modal.inert = false;
  document.body.classList.add('is-locked');
  setTimeout(() => modal.querySelector(focusSel)?.focus(), 60);
}

function closeSheet() {
  if (!modal || !modal.classList.contains('is-on')) return;
  modal.classList.remove('is-on');
  modal.setAttribute('aria-hidden', 'true');
  modal.inert = true;
  document.body.classList.remove('is-locked');
  history.replaceState(null, '', location.pathname + location.search);
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

function openPart(id) {
  const p = PARTS.find((x) => x.id === id);
  if (!p || !modal) return;
  openSheet(`
    <div class="unit">
      <div class="unit__art">
        ${partArt(p)}
        <div class="unit__art-foot"><span>${famLabel(p.family).toUpperCase()} · SCALE 1:20</span><span>${p.id}</span></div>
      </div>
      <div class="unit__body">
        <span class="unit__id">${p.id} · ${famLabel(p.family)}</span>
        <h2>${p.name}</h2>
        <p class="unit__note">${p.note}</p>
        <div class="unit__specs">
          <div class="unit__spec"><em>Rating</em><b>${p.rating}</b></div>
          <div class="unit__spec"><em>Mass</em><b>${massT(p).toFixed(2)} t</b></div>
          <div class="unit__spec"><em>Height</em><b>${p.height.toFixed(2)} m</b></div>
          <div class="unit__spec"><em>Mounting</em><b>${p.mounting}</b></div>
          <div class="unit__spec"><em>Fitted to</em><b>${p.line}</b></div>
          <div class="unit__spec"><em>In register</em><b>${p.year}</b></div>
        </div>
        <div class="unit__actions">
          <button class="btn btn--solid btn--sm" type="button" data-copy="${p.id}">Copy assembly ID</button>
          <a class="btn btn--ghost btn--sm" href="charter.html">Charter a haul</a>
        </div>
      </div>
    </div>`);
  history.replaceState(null, '', `#${p.id}`);
}

function openClass(id) {
  const f = FLEET.find((x) => x.id === id);
  if (!f || !modal) return;
  const parts = (f.parts || []).map((pid) => PARTS.find((p) => p.id === pid)).filter(Boolean);
  openSheet(`
    <div class="unit unit--class">
      <div class="unit__art">
        <span class="unit__id">${f.id} · ${f.duty}</span>
        <h2 style="font-family:var(--sans);font-size:clamp(1.6rem,3vw,2.2rem);font-weight:500;letter-spacing:-.03em;line-height:1.05;margin:10px 0 6px">${f.name}</h2>
        <p class="unit__note">${f.note}</p>
        <div class="unit__specs" style="margin-top:14px">
          <div class="unit__spec"><em>Power</em><b>${f.power} kW</b></div>
          <div class="unit__spec"><em>Tractive effort</em><b>${f.te} kN</b></div>
          <div class="unit__spec"><em>Mass</em><b>${f.mass} t</b></div>
          <div class="unit__spec"><em>Axles</em><b>${f.axles}</b></div>
        </div>
      </div>
      <div class="unit__body">
        <span class="unit__id">Assembly fit · ${f.id}</span>
        <h2>Four of the sixteen.</h2>
        <p class="unit__note">Every class on the register draws its running gear, current collection and traction from the same sixteen assemblies. These are the ones ${f.name} is built with.</p>
        <div class="fit">
          ${parts.map((p) => `<button class="fit__row" type="button" data-open="${p.id}">
            <span>${p.id}</span><b>${p.name}</b><em>${p.rating}</em>
          </button>`).join('')}
        </div>
        <div class="unit__actions">
          <button class="btn btn--ghost btn--sm" type="button" data-close>Close</button>
          <a class="btn btn--solid btn--sm" href="charter.html">Charter ${f.id}</a>
        </div>
      </div>
    </div>`);
  history.replaceState(null, '', `#${f.id}`);
}

grid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-open]');
  if (card) openPart(card.dataset.open);
});

modal?.addEventListener('click', (e) => {
  if (e.target === modal || e.target.closest('[data-close]')) closeSheet();
  const fit = e.target.closest('.unit__body [data-open]');
  if (fit) openPart(fit.dataset.open);
  const copy = e.target.closest('[data-copy]');
  if (copy) {
    const id = copy.dataset.copy;
    const done = () => toast(`Assembly <b>${id}</b> copied to the clipboard.`, { label: 'Register', icon: 'check' });
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(id).then(done).catch(() => toast(`Assembly ID is <b>${id}</b>. Clipboard is blocked in this frame.`));
    else toast(`Assembly ID is <b>${id}</b>. Clipboard is blocked in this frame.`);
  }
});

document.addEventListener('keydown', (e) => {
  if (!modal?.classList.contains('is-on')) return;
  if (e.key === 'Escape') { e.preventDefault(); closeSheet(); }
  if (e.key === 'Tab') {
    const items = [...modal.querySelectorAll('a, button')].filter((n) => n.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------------- catenary tension rig ---------------- */
const rigStage = document.querySelector('[data-rig]');
if (rigStage) {
  const blade = rigStage.querySelector('[data-blade]');
  const states = [...document.querySelectorAll('[data-tension]')];
  const out = {
    tension: document.querySelector('[data-rig-tension]'),
    force: document.querySelector('[data-rig-force]'),
    stagger: document.querySelector('[data-rig-stagger]'),
    limit: document.querySelector('[data-rig-limit]'),
    note: document.querySelector('[data-rig-note]'),
  };
  const set = (id) => {
    states.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tension === id)));
    const d = RIG[id];
    blade.style.transform = id === 'light' ? 'translateY(10px) rotate(-3deg)' : id === 'heavy' ? 'translateY(-10px) rotate(3deg)' : 'none';
    out.tension.textContent = d.tension;
    out.force.textContent = d.force;
    out.stagger.textContent = d.stagger;
    out.limit.textContent = d.limit;
    out.note.textContent = d.note;
  };
  states.forEach((btn) => btn.addEventListener('click', () => {
    set(btn.dataset.tension);
    toast(`Catenary set to <b>${RIG[btn.dataset.tension].tension}</b>. ${RIG[btn.dataset.tension].limit} permitted.`, { label: 'Catenary rig', icon: 'check' });
  }));
  set('standard');
}

/* ---------------- boot ---------------- */
if (grid) {
  renderChips();
  paintRange(massInput, massOut, Number(massInput.value), ' t', 1);
  paintRange(heightInput, heightOut, Number(heightInput.value), ' m', 2);
  render();

  const hash = location.hash.replace('#', '').split('?')[0];
  if (hash && PARTS.some((p) => p.id === hash)) openPart(hash);
  else if (hash && FLEET.some((f) => f.id === hash)) openClass(hash);
}
