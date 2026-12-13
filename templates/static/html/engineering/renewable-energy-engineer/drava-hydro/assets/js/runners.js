/* ==========================================================================
   DRAVA HYDRO — the register
   chips · search · two fit sliders · skeleton · pagination · empty state ·
   part sheet (modal on desktop, bottom sheet on phones)
   ========================================================================== */

import { $, $$, clamp, toast, fmt } from './site.js';
import { PARTS } from './runners-data.js';

const grid = $('[data-grid]');
const skeleton = $('[data-skeleton]');
const empty = $('[data-empty]');
const status = $('[data-status]');
const pagesHost = $('[data-pages]');
const prevBtn = $('[data-prev]');
const nextBtn = $('[data-next]');
const diaInput = $('[data-dia]');
const headInput = $('[data-head]');
const diaVal = $('[data-dia-val]');
const headVal = $('[data-head-val]');
const fitCount = $('[data-fit-count]');
const fitDesc = $('[data-fit-desc]');
const qInput = $('#q');
const clearBtn = $('[data-clear]');
const chips = $$('.chip[data-family]');

const PER_PAGE = 8;
const state = { family: 'all', q: '', dia: 800, head: 12, page: 1 };
let filtering = 0;

/* --------------------------------------------------------------- filtering */
function filtered() {
  const q = state.q.trim().toLowerCase();
  return PARTS.filter((part) => {
    if (state.family !== 'all' && part.family !== state.family) return false;
    if (q && !(`${part.name} ${part.code} ${part.familyLabel}`.toLowerCase().includes(q))) return false;
    if (state.dia < part.dia[0] || state.dia > part.dia[1]) return false;
    if (state.head < part.head[0] || state.head > part.head[1]) return false;
    return true;
  });
}

function card(part, index) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'cut';
  el.dataset.id = part.id;
  el.setAttribute('aria-haspopup', 'dialog');
  el.innerHTML = `
    <span class="cut__top">
      <span class="cut__no">${String(index + 1).padStart(2, '0')} · ${part.code}</span>
      <span class="cut__fam">${part.familyLabel}</span>
    </span>
    <span class="cut__art">${part.art()}</span>
    <span class="cut__body">
      <b>${part.name}</b>
      <i>Ø ${fmt(part.dia[0])}–${fmt(part.dia[1])} mm · H ${part.head[0]}–${part.head[1]} m</i>
    </span>
    <span class="cut__spec">
      <span>${part.material} · ${part.mass}</span>
      <span class="cut__open">Open</span>
    </span>`;
  el.addEventListener('click', () => openSheet(part));
  return el;
}

function paint() {
  const items = filtered();
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  state.page = clamp(state.page, 1, pages);
  const start = (state.page - 1) * PER_PAGE;
  const slice = items.slice(start, start + PER_PAGE);

  grid.innerHTML = '';
  slice.forEach((part, i) => grid.appendChild(card(part, start + i)));

  const hasSome = items.length > 0;
  empty.hidden = hasSome;
  grid.hidden = !hasSome;
  pagesHost.hidden = !hasSome;
  prevBtn.disabled = !hasSome || state.page <= 1;
  nextBtn.disabled = !hasSome || state.page >= pages;

  if (hasSome) {
    status.textContent = `Showing ${start + 1}–${start + slice.length} of ${items.length}`;
  } else {
    status.textContent = 'No parts match the current window';
  }
  fitCount.textContent = hasSome ? String(items.length).padStart(2, '0') : '00';
  fitDesc.textContent = `Ø ${state.dia} · H ${state.head.toFixed(1)} m`;

  pagesHost.innerHTML = '';
  for (let p = 1; p <= pages; p += 1) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pager__num';
    b.textContent = String(p);
    b.dataset.page = String(p);
    b.setAttribute('aria-label', `Page ${p}`);
    b.setAttribute('aria-current', String(p === state.page));
    b.addEventListener('click', () => {
      if (state.page === p) return;
      state.page = p;
      paint();
      scrollToGrid();
    });
    pagesHost.appendChild(b);
  }
}

function scrollToGrid() {
  const rect = grid.getBoundingClientRect();
  if (rect.top < 74) {
    window.scrollTo({ top: window.scrollY + rect.top - 96, behavior: 'smooth' });
  }
}

function showSkeletonThenPaint() {
  filtering += 1;
  const token = filtering;
  skeleton.hidden = false;
  grid.hidden = true;
  empty.hidden = true;
  setTimeout(() => {
    if (token !== filtering) return;
    skeleton.hidden = true;
    paint();
  }, 420);
}

/* ------------------------------------------------------------------ inputs */
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    state.family = chip.dataset.family;
    state.page = 1;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    showSkeletonThenPaint();
  });
});

let qTimer = 0;
qInput.addEventListener('input', () => {
  clearBtn.hidden = qInput.value.length === 0;
  clearTimeout(qTimer);
  qTimer = setTimeout(() => {
    state.q = qInput.value;
    state.page = 1;
    showSkeletonThenPaint();
  }, 260);
});
clearBtn.addEventListener('click', () => {
  qInput.value = '';
  clearBtn.hidden = true;
  state.q = '';
  state.page = 1;
  showSkeletonThenPaint();
  qInput.focus();
});
clearBtn.hidden = true;

function onSlide(which) {
  if (which === 'dia') {
    state.dia = Number(diaInput.value);
    diaVal.textContent = `${state.dia} mm`;
  } else {
    state.head = Number(headInput.value);
    headVal.textContent = `${state.head.toFixed(1)} m`;
  }
  state.page = 1;
  clearTimeout(onSlide.timer);
  onSlide.timer = setTimeout(showSkeletonThenPaint, 200);
}
diaInput.addEventListener('input', () => onSlide('dia'));
headInput.addEventListener('input', () => onSlide('head'));

prevBtn.addEventListener('click', () => {
  if (state.page <= 1) return;
  state.page -= 1;
  paint();
});
nextBtn.addEventListener('click', () => {
  state.page += 1;
  paint();
});

/* ------------------------------------------------------------------ sheet */
const sheet = $('[data-sheet]');
const scrim = $('[data-sheet-scrim]');
const sheetClose = $('[data-sheet-close]');
const sheetAdd = $('[data-sheet-add]');
let lastFocus = null;
let current = null;

const fill = (key, value) => {
  const el = $(`[data-sheet-${key}]`);
  if (el) el.textContent = value;
};

function openSheet(part) {
  if (!sheet) return;
  current = part;
  lastFocus = document.activeElement;
  $('[data-sheet-art]').innerHTML = part.art();
  fill('code', part.code);
  fill('name', part.name);
  fill('note', part.note);
  fill('family', part.familyLabel);
  fill('dia', `Ø ${part.dia[0]}–${part.dia[1]} mm`);
  fill('head', `${part.head[0]}–${part.head[1]} m`);
  fill('mass', part.mass);
  fill('material', part.material);
  fill('finish', part.finish);
  sheetAdd.disabled = false;
  sheetAdd.textContent = 'Add to enquiry';
  scrim.hidden = false;
  sheet.hidden = false;
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => {
    scrim.classList.add('is-open');
    sheet.classList.add('is-open');
    sheetClose.focus({ preventScroll: true });
  });
}

function closeSheet() {
  if (!sheet || sheet.hidden) return;
  scrim.classList.remove('is-open');
  sheet.classList.remove('is-open');
  document.body.classList.remove('is-locked');
  setTimeout(() => {
    sheet.hidden = true;
    scrim.hidden = true;
  }, 320);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

if (sheet) {
  sheetClose.addEventListener('click', closeSheet);
  scrim.addEventListener('click', closeSheet);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) { e.preventDefault(); closeSheet(); }
  });
  sheet.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const items = $$('button, a[href]', sheet).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  sheetAdd.addEventListener('click', () => {
    if (!current) return;
    sheetAdd.disabled = true;
    sheetAdd.textContent = 'In the enquiry';
    toast({
      label: `Enquiry · ${current.code}`,
      msg: `${current.name} is on the list. Send it from the plant-fit form when you are ready.`,
      tone: 'cyan'
    });
  });
}

$('[data-reset]')?.addEventListener('click', () => {
  state.family = 'all';
  state.q = '';
  state.dia = 800;
  state.head = 12;
  state.page = 1;
  qInput.value = '';
  clearBtn.hidden = true;
  diaInput.value = '800';
  headInput.value = '12';
  diaInput.dispatchEvent(new Event('input'));
  headInput.dispatchEvent(new Event('input'));
  chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.family === 'all')));
  showSkeletonThenPaint();
});

/* ------------------------------------------------------------------- start */
paint();
