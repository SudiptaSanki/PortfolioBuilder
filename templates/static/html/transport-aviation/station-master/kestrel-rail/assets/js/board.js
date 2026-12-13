/* Kestrel Rail — live departure board: split-flap times, statuses, row ↔ map linking. */

import { BOARD, ROUTE, STATION, BOARD_STATUS, STATUS_LABEL } from '../data/line.js';
import { season, fmtHM, minutesLabel } from './site.js';

let wrap = null;
let rows = [];
const start = Date.now();

function chars(str) {
  return [...str].map((ch) => (ch === ':'
    ? '<span class="flap__cell flap__cell--sep"><span class="flap__ch">:</span></span>'
    : `<span class="flap__cell"><span class="flap__ch">${ch}</span></span>`)).join('');
}

function spark(route) {
  const a = STATION[route.from].km;
  const b = STATION[route.to].km;
  const stops = route.stops.map((id) => STATION[id]).filter((s) => s.km >= Math.min(a, b) && s.km <= Math.max(a, b));
  if (stops.length < 2) return '';
  const minE = Math.min(...stops.map((s) => s.elev));
  const maxE = Math.max(...stops.map((s) => s.elev));
  const span = maxE - minE || 1;
  const pts = stops.map((s, i) => {
    const x = (i / (stops.length - 1)) * 100;
    const y = 20 - ((s.elev - minE) / span) * 16;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const [ex, ey] = pts.split(' ').slice(-1)[0].split(',');
  return `<svg class="board__spark" viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true">
      <polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.1" vector-effect="non-scaling-stroke"/>
      <circle cx="${ex}" cy="${ey}" r="1.8" fill="currentColor" vector-effect="non-scaling-stroke"/>
    </svg>`;
}

function rowHTML(service, idx) {
  const route = ROUTE[service.code];
  const dest = STATION[service.to];
  return `
    <div class="board__row" role="row" data-code="${service.code}" data-to="${service.to}" data-idx="${idx}">
      <span class="board__idx mono" role="cell"></span>
      <span class="board__svc" role="cell">
        <span class="board__code mono">${service.code}</span>
        <span class="board__name">
          <b><a href="routes.html#${service.code.replace(' ', '-')}" class="board__link">${route.name}</a></b>
          <i><em>${route.type === 'sleeper' ? 'Sleeper · 1 night' : route.type}</em><span> · ${service.cars} cars · stand ${service.stand}</span></i>
        </span>
      </span>
      <span class="board__spark-cell" role="cell" aria-hidden="true">${spark(route)}</span>
      <span class="board__to" role="cell">
        <span class="board__station">${dest.name}</span>
        <span class="board__elev mono">${dest.elev.toLocaleString('en-GB')} m · ${dest.km.toFixed(1)} km</span>
      </span>
      <span class="board__pf mono" role="cell"><i>PF</i>${service.platform}</span>
      <span class="board__dep" role="cell">
        <span class="flap" data-flap>${chars('--:--')}</span>
        <span class="board__in mono" data-in>—</span>
      </span>
      <span class="board__status-cell" role="cell"><span class="status" data-status><i></i><span data-status-label>On time</span></span></span>
    </div>`;
}

function serviceTime(service) {
  return new Date(start + service.offset * 60000);
}

function setStatus(row, service, seasonName) {
  const i = Number(row.dataset.idx);
  const key = BOARD_STATUS[i][seasonName] || 'ontime';
  const label = STATUS_LABEL[key];
  const el = row.querySelector('[data-status]');
  el.className = `status status--${key}`;
  row.querySelector('[data-status-label]').textContent = label;
  let extra = row.querySelector('[data-status] small');
  if (extra) extra.remove();
  if (key === 'delayed') {
    const mins = i === 2 ? 12 : 25;
    const small = document.createElement('small');
    small.textContent = `+${mins}`;
    el.append(small);
  }
  row.dataset.status = key;
}

function paintTime(row, service, animate) {
  const time = serviceTime(service);
  const str = fmtHM(time);
  const flap = row.querySelector('[data-flap]');
  const cells = [...flap.children];
  const digits = [...str];
  digits.forEach((ch, i) => {
    const cell = cells[i];
    if (!cell) return;
    const chEl = cell.querySelector('.flap__ch');
    if (chEl.textContent === ch) return;
    if (!animate) { chEl.textContent = ch; return; }
    cell.classList.add('is-flip');
    setTimeout(() => { chEl.textContent = ch; }, 180);
    setTimeout(() => cell.classList.remove('is-flip'), 400);
  });
}

function paintRelative() {
  rows.forEach((row) => {
    const service = BOARD[Number(row.dataset.idx)];
    const left = service.offset - (Date.now() - start) / 60000;
    const label = row.querySelector('[data-in]');
    label.innerHTML = left <= 0 ? 'due' : `in <b>${minutesLabel(left)}</b>`;
  });
}

function paintHead() {
  const upd = document.querySelector('[data-updated]');
  if (upd) upd.textContent = fmtHM(new Date());
  const count = document.querySelector('[data-alert-count]');
  if (count) {
    const delayed = BOARD_STATUS.filter((s) => s[season.current] === 'delayed').length;
    count.textContent = String(delayed + 1);
  }
  const temp = document.querySelector('[data-wx-temp]');
  if (temp) temp.textContent = season.current === 'blizzard' ? '−9 °C' : '−14 °C';
  const wx = document.querySelector('[data-wx-line]');
  if (wx) {
    const copy = season.copy();
    wx.textContent = season.current === 'blizzard'
      ? 'Heavy snow · −9 °C · north portal on snow clearing'
      : 'Clear sky · −14 °C · aurora above 1,600 m';
    wx.dataset.note = copy.note;
  }
  rows.forEach((row) => setStatus(row, BOARD[Number(row.dataset.idx)], season.current));
}

function linkStation(stationId, code) {
  rows.forEach((row) => {
    const match = stationId ? row.dataset.to === stationId : false;
    row.classList.toggle('is-linked', match);
  });
  const list = document.querySelector('[data-board-rows]');
  if (list) list.classList.toggle('is-focused', Boolean(stationId));
  window.dispatchEvent(new CustomEvent('kestrel:stationfocus', { detail: { stationId, code } }));
}

export function initBoard() {
  wrap = document.querySelector('[data-board-rows]');
  if (!wrap) return;

  wrap.innerHTML = BOARD.map(rowHTML).join('');
  rows = [...wrap.querySelectorAll('.board__row')];

  rows.forEach((row, i) => {
    row.querySelector('.board__idx').textContent = String(i + 1).padStart(2, '0');
    const service = BOARD[i];
    const flap = row.querySelector('[data-flap]');
    const cells = [...flap.querySelectorAll('.flap__cell:not(.flap__cell--sep)')];
    // scramble first, then settle into the real departure time
    cells.forEach((cell) => { cell.querySelector('.flap__ch').textContent = String(Math.floor(Math.random() * 10)); });
    setTimeout(() => paintTime(row, service, true), 220 + i * 55);
  });

  paintHead();
  paintRelative();
  setTimeout(paintRelative, 1200);
  setInterval(paintRelative, 30000);

  window.addEventListener('kestrel:season', () => { paintHead(); });

  wrap.addEventListener('mouseover', (e) => {
    const row = e.target.closest('.board__row');
    if (row) linkStation(row.dataset.to, row.dataset.code);
  });
  wrap.addEventListener('mouseout', (e) => {
    const row = e.target.closest('.board__row');
    if (row && !row.contains(e.relatedTarget)) linkStation(null, null);
  });
  wrap.addEventListener('focusin', (e) => {
    const row = e.target.closest('.board__row');
    if (row) linkStation(row.dataset.to, row.dataset.code);
  });
  wrap.addEventListener('focusout', (e) => {
    const row = e.target.closest('.board__row');
    if (row && !row.contains(e.relatedTarget)) linkStation(null, null);
  });
  wrap.addEventListener('click', (e) => {
    const row = e.target.closest('.board__row');
    if (!row || e.target.closest('a')) return;
    window.location.href = `routes.html#${row.dataset.code.replace(' ', '-')}`;
  });

  // map pin hover highlights matching departures
  window.addEventListener('kestrel:pinfocus', (e) => {
    const { stationId } = e.detail;
    rows.forEach((row) => row.classList.toggle('is-linked', Boolean(stationId) && row.dataset.to === stationId));
    wrap.classList.toggle('is-focused', Boolean(stationId));
  });
}
