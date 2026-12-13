/* Borealis Railworks — index-first directory: rows, floating preview, row toasts. */

import { FLEET } from '../data/fleet.js';
import { locoArt } from './loco-art.js';
import { toast } from './site.js';

const dir = document.querySelector('[data-directory]');
const rowsWrap = document.querySelector('[data-rows]');
const preview = document.querySelector('[data-preview]');

const ROW_ARROW = '<svg class="dir-row__arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';

function rowHTML(f) {
  return `
    <a class="dir-row" href="traction.html#${f.id}" data-row="${f.id}">
      <span class="dir-row__i">${String(FLEET.indexOf(f) + 1).padStart(2, '0')}</span>
      <span class="dir-row__name">${f.name}<i>${f.duty}</i></span>
      <span class="dir-row__specs">
        <span>${f.te} kN</span>
        <span>${f.mass} t</span>
        <span>${f.axles} axles</span>
      </span>
      <span class="dir-row__power">${f.power}<u>kW</u></span>
      <span class="dir-row__status is-${f.statusKind}">${f.status}</span>
      ${ROW_ARROW}
    </a>`;
}

let hideTimer = 0;

function fill(f) {
  if (!preview) return;
  preview.innerHTML = `
    <div class="fleet-preview__top"><span>Class <b>${f.id}</b></span><span>${f.length}</span></div>
    <div class="fleet-preview__art">${locoArt(f)}</div>
    <div class="fleet-preview__name" id="fleet-preview-name">${f.name}</div>
    <p class="fleet-preview__note">${f.note}</p>
    <div class="fleet-preview__specs">
      <span><em>Power</em><b>${f.power} kW</b></span>
      <span><em>Effort</em><b>${f.te} kN</b></span>
      <span><em>Mass</em><b>${f.mass} t</b></span>
    </div>`;
}

function place(row) {
  if (!preview || !dir) return;
  const rowTop = row.offsetTop;
  const rowH = row.offsetHeight;
  const h = preview.offsetHeight || 300;
  const maxTop = Math.max(0, dir.offsetHeight - h);
  let top = rowTop + rowH / 2 - h / 2;
  top = Math.max(-20, Math.min(top, maxTop));
  preview.style.top = `${top}px`;
}

function show(row) {
  if (!preview || window.innerWidth < 1080) return;
  clearTimeout(hideTimer);
  const f = FLEET.find((x) => x.id === row.dataset.row);
  if (!f) return;
  document.querySelectorAll('.dir-row.is-active').forEach((r) => r.classList.remove('is-active'));
  row.classList.add('is-active');
  fill(f);
  place(row);
  preview.classList.add('is-on');
  preview.setAttribute('aria-hidden', 'false');
}

function hide() {
  if (!preview) return;
  hideTimer = setTimeout(() => {
    preview.classList.remove('is-on');
    preview.setAttribute('aria-hidden', 'true');
    document.querySelectorAll('.dir-row.is-active').forEach((r) => r.classList.remove('is-active'));
  }, 90);
}

if (rowsWrap) {
  rowsWrap.innerHTML = FLEET.map(rowHTML).join('');
  rowsWrap.querySelectorAll('[data-row]').forEach((row) => {
    row.addEventListener('pointerenter', () => show(row));
    row.addEventListener('focus', () => show(row));
    row.addEventListener('pointerleave', hide);
    row.addEventListener('blur', hide);
    row.addEventListener('click', (e) => {
      /* middle-click and modified clicks keep the browser's own behaviour */
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      const f = FLEET.find((x) => x.id === row.dataset.row);
      if (f) toast(`Opening <b>${f.name}</b> in the traction library.`, { label: 'Works index', icon: 'check', timeout: 3200 });
    });
  });
  preview?.addEventListener('pointerenter', () => clearTimeout(hideTimer));
  preview?.addEventListener('pointerleave', hide);
  window.addEventListener('resize', hide);
}
