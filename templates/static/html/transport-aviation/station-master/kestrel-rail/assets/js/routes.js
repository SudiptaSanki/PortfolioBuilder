/* Kestrel Rail — route directory: chips, sliders, skeleton, pagination, detail sheet. */

import { ROUTES, ROUTE, STATION, TYPES } from '../data/line.js';
import { hoursLabel, reduceMotion } from './site.js';

const PER_PAGE = 6;
const state = { type: 'all', dur: 12, elev: 2100, page: 1 };
let dir, pager, pagerBtns, pagerInfo, countEl, emptyEl, chips, durIn, elevIn, outDur, outElev;
let busy = false;
let sheet, sheetVeil, lastTrigger = null;

const typeLabel = (t) => TYPES[t]?.label || t;
const station = (id) => STATION[id];

function matches(r) {
  const dest = station(r.to);
  if (state.type !== 'all' && r.type !== state.type) return false;
  if (r.hours > state.dur + 0.001) return false;
  if (dest.elev > state.elev) return false;
  return true;
}

function filtered() {
  return ROUTES.filter(matches);
}

function rowHTML(r, i) {
  const from = station(r.from);
  const to = station(r.to);
  const no = String(i + 1).padStart(2, '0');
  return `
  <button class="route" type="button" data-code="${r.code}" aria-haspopup="dialog" aria-label="Open ${r.code} ${r.name}, ${from.name} to ${to.name}, ${hoursLabel(r.hours)}">
    <span class="route__no mono">${no}</span>
    <span class="route__svc">
      <span class="route__code mono">${r.code}</span>
      <span class="route__name">${r.name}</span>
      <span class="route__sub mono">${r.nights ? 'Overnight · 1 night' : 'Day service'}</span>
    </span>
    <span class="route__path">
      <span class="route__stations">
        <span>${from.name}</span>
        <svg viewBox="0 0 20 10" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M1 5h18M15 1.5 18.5 5 15 8.5"/></svg>
        <span>${to.name}</span>
      </span>
      <span class="route__km mono">${from.km.toFixed(1)} → ${to.km.toFixed(1)} km</span>
    </span>
    <span class="route__type"><span class="pill ${r.type === 'sleeper' ? 'pill--emerald' : r.type === 'express' || r.type === 'dining' ? 'pill--amber' : ''}">${typeLabel(r.type)}</span></span>
    <span class="route__dur mono">${hoursLabel(r.hours)}</span>
    <span class="route__elev mono">${to.elev.toLocaleString('en-GB')} m</span>
    <span class="route__arr" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"/></svg></span>
  </button>`;
}

function skeletonHTML(n = PER_PAGE) {
  return Array.from({ length: n }).map(() => `
    <div class="skel" aria-hidden="true">
      <span class="skel__b" style="width:28px"></span>
      <span class="skel__b" style="width:64%"></span>
      <span class="skel__b" style="width:52%"></span>
      <span class="skel__b" style="width:56px"></span>
      <span class="skel__b" style="width:52px"></span>
      <span class="skel__b" style="width:44px"></span>
    </div>`).join('');
}

function shimmer(then) {
  if (busy) return;
  busy = true;
  dir.innerHTML = skeletonHTML();
  dir.classList.add('is-loading');
  emptyEl.hidden = true;
  pager.hidden = true;
  const wait = reduceMotion ? 60 : 380;
  setTimeout(() => {
    dir.classList.remove('is-loading');
    busy = false;
    then();
  }, wait);
}

function render() {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * PER_PAGE;
  const slice = list.slice(start, start + PER_PAGE);

  const hasResults = list.length > 0;
  emptyEl.hidden = hasResults;
  pager.hidden = !hasResults;
  dir.hidden = !hasResults;

  if (hasResults) {
    dir.innerHTML = slice.map((r, i) => rowHTML(r, start + i)).join('');
    countEl.textContent = `Showing ${start + 1}–${start + slice.length} of ${list.length}`;
    pagerInfo.textContent = `Page ${state.page} of ${pages}`;
    renderPager(pages);
  } else {
    const bits = [];
    if (state.type !== 'all') bits.push(typeLabel(state.type).toLowerCase());
    if (state.dur < 12) bits.push(`under ${state.dur}h`);
    if (state.elev < 2100) bits.push(`below ${state.elev.toLocaleString('en-GB')} m`);
    emptyEl.querySelector('[data-empty-note]').textContent = bits.length
      ? `No service is ${bits.join(', ')}. Try widening one filter.`
      : 'Adjust the filters or reset to the full directory.';
    countEl.textContent = 'No segments';
    pagerInfo.textContent = '—';
  }

  chips.querySelectorAll('.chip').forEach((c) => {
    c.setAttribute('aria-pressed', String(c.dataset.type === state.type));
  });
  outDur.textContent = state.dur >= 12 ? 'Any' : `≤ ${state.dur % 1 === 0 ? state.dur : state.dur.toFixed(1)} h`;
  outElev.textContent = state.elev >= 2100 ? 'Any' : `≤ ${state.elev.toLocaleString('en-GB')} m`;

  const url = new URL(window.location.href);
  if (state.type === 'all') url.searchParams.delete('type');
  else url.searchParams.set('type', state.type);
  history.replaceState(null, '', url.pathname + url.search + url.hash);
}

function renderPager(pages) {
  const items = [];
  items.push(`<button class="pager__b" type="button" data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5"/></svg>
  </button>`);
  for (let p = 1; p <= pages; p += 1) {
    items.push(`<button class="pager__b mono" type="button" data-page="${p}" ${p === state.page ? 'aria-current="page"' : ''} aria-label="Page ${p}">${String(p).padStart(2, '0')}</button>`);
  }
  items.push(`<button class="pager__b" type="button" data-page="${state.page + 1}" ${state.page === pages ? 'disabled' : ''} aria-label="Next page">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"/></svg>
  </button>`);
  pagerBtns.innerHTML = items.join('');
}

/* ------------------------------- detail sheet ------------------------------- */
function profileSVG(r) {
  const stops = r.stops.map(station);
  const eMin = Math.min(...stops.map((s) => s.elev));
  const eMax = Math.max(...stops.map((s) => s.elev));
  const span = eMax - eMin || 1;
  const pts = stops.map((s, i) => {
    const x = 6 + (i / (stops.length - 1)) * 388;
    const y = 78 - ((s.elev - eMin) / span) * 62;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const area = `M 6 88 L ${pts.join(' L ')} L 394 88 Z`;
  const last = pts[pts.length - 1].split(',');
  return `<defs><linearGradient id="sheetFill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#10B981" stop-opacity=".38"/><stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
    </linearGradient></defs>
    <path d="${area}" fill="url(#sheetFill)"/>
    <polyline points="${pts.join(' ')}" fill="none" stroke="#047857" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="3" fill="#047857"/>`;
}

function openSheet(code, trigger) {
  const r = ROUTE[code];
  if (!r) return;
  lastTrigger = trigger || document.activeElement;

  sheet.querySelector('[data-sheet-code]').textContent = r.code;
  sheet.querySelector('[data-sheet-type]').textContent = typeLabel(r.type);
  sheet.querySelector('[data-sheet-name]').textContent = r.name;
  sheet.querySelector('[data-sheet-route]').innerHTML = `${station(r.from).name} <span aria-hidden="true">→</span> ${station(r.to).name}`;
  sheet.querySelector('[data-sheet-note]').textContent = r.note;
  sheet.querySelector('[data-sheet-svg]').innerHTML = profileSVG(r);
  sheet.querySelector('[data-sheet-axis]').innerHTML = `<span>${station(r.from).elev.toLocaleString('en-GB')} m</span><span>${station(r.to).elev.toLocaleString('en-GB')} m</span>`;

  const list = sheet.querySelector('[data-sheet-stops]');
  const stopIds = r.type === 'local' && r.stops.length > 8 ? r.stops : r.stops;
  list.innerHTML = stopIds.map((id, i) => {
    const s = station(id);
    const end = i === 0 ? 'Origin' : i === stopIds.length - 1 ? 'Terminus' : '';
    return `<li class="${end ? 'is-end' : ''}"><span class="mono stop__i">${String(i + 1).padStart(2, '0')}</span><span class="stop__name">${s.name}</span><span class="mono stop__elev">${s.elev.toLocaleString('en-GB')} m</span>${end ? `<span class="mono stop__end">${end}</span>` : ''}</li>`;
  }).join('');

  sheet.querySelector('[data-sheet-dur]').textContent = hoursLabel(r.hours);
  sheet.querySelector('[data-sheet-fare]').textContent = `€${r.fare}`;
  sheet.querySelector('[data-sheet-stops-n]').textContent = String(r.stops.length);
  sheet.querySelector('[data-sheet-grade]').textContent = `${r.grade.toFixed(1)}%`;

  sheet.classList.add('is-on');
  sheetVeil.classList.add('is-on');
  sheet.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  history.replaceState(null, '', `#${code.replace(' ', '-')}`);
  setTimeout(() => sheet.querySelector('[data-sheet-close]').focus(), 60);
}

function closeSheet() {
  if (!sheet.classList.contains('is-on')) return;
  sheet.classList.remove('is-on');
  sheetVeil.classList.remove('is-on');
  sheet.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  history.replaceState(null, '', window.location.pathname + window.location.search);
  if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
}

function trapFocus(e) {
  if (e.key !== 'Tab' || !sheet.classList.contains('is-on')) return;
  const items = [...sheet.querySelectorAll('button, a, input')].filter((n) => !n.disabled && n.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ---------------------------------- init ---------------------------------- */
export function initRoutes() {
  dir = document.querySelector('[data-dir]');
  if (!dir) return;
  pager = document.querySelector('[data-pager]');
  pagerBtns = document.querySelector('[data-pager-btns]');
  pagerInfo = document.querySelector('[data-pager-info]');
  countEl = document.querySelector('[data-count]');
  emptyEl = document.querySelector('[data-empty]');
  chips = document.querySelector('[data-chips]');
  durIn = document.querySelector('[data-dur]');
  elevIn = document.querySelector('[data-elev]');
  outDur = document.querySelector('[data-out-dur]');
  outElev = document.querySelector('[data-out-elev]');
  sheet = document.querySelector('[data-sheet]');
  sheetVeil = document.querySelector('[data-sheet-veil]');

  const qType = new URLSearchParams(window.location.search).get('type');
  if (qType && TYPES[qType]) state.type = qType;

  chips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.type = chip.dataset.type;
    state.page = 1;
    shimmer(render);
  });

  durIn.addEventListener('input', () => {
    state.dur = Number(durIn.value);
    state.page = 1;
    outDur.textContent = state.dur >= 12 ? 'Any' : `≤ ${state.dur % 1 === 0 ? state.dur : state.dur.toFixed(1)} h`;
  });
  durIn.addEventListener('change', () => shimmer(render));
  elevIn.addEventListener('input', () => {
    state.elev = Number(elevIn.value);
    state.page = 1;
    outElev.textContent = state.elev >= 2100 ? 'Any' : `≤ ${state.elev.toLocaleString('en-GB')} m`;
  });
  elevIn.addEventListener('change', () => shimmer(render));

  document.querySelector('[data-reset]').addEventListener('click', () => {
    state.type = 'all'; state.dur = 12; state.elev = 2100; state.page = 1;
    durIn.value = 12; elevIn.value = 2100;
    shimmer(render);
  });
  document.querySelector('[data-empty-reset]').addEventListener('click', () => {
    document.querySelector('[data-reset]').click();
  });
  document.querySelector('[data-reload]').addEventListener('click', () => shimmer(render));

  pagerBtns.addEventListener('click', (e) => {
    const b = e.target.closest('[data-page]');
    if (!b || b.disabled) return;
    state.page = Number(b.dataset.page);
    render();
    const top = document.querySelector('.dir-head');
    if (top) window.scrollTo({ top: top.getBoundingClientRect().top + window.scrollY - 90, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  dir.addEventListener('click', (e) => {
    const row = e.target.closest('.route');
    if (row) openSheet(row.dataset.code, row);
  });

  sheetVeil.addEventListener('click', closeSheet);
  sheet.querySelector('[data-sheet-close]').addEventListener('click', closeSheet);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSheet();
    trapFocus(e);
  });

  const fill = (el) => {
    const min = Number(el.min), max = Number(el.max);
    el.style.setProperty('--p', `${((Number(el.value) - min) / (max - min)) * 100}%`);
  };
  durIn.addEventListener('input', () => fill(durIn));
  elevIn.addEventListener('input', () => fill(elevIn));

  durIn.value = 12;
  elevIn.value = 2100;
  fill(durIn); fill(elevIn);
  render();

  const hash = decodeURIComponent(window.location.hash.replace('#', '')).replace('-', ' ');
  if (hash && ROUTE[hash]) {
    setTimeout(() => openSheet(hash, null), 500);
  }

  window.addEventListener('resize', () => { /* sheet is CSS-responsive */ });
}
