/* Hesperia Geothermal — parts rack
   filter chips · search · skeleton · empty state · pagination · modal · trim bench */
import { PARTS } from './parts-art.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const PER = 8;

const grid = $('[data-grid]');
const skel = $('[data-skel]');
const empty = $('[data-empty]');
const countEl = $('[data-count]');
const rangeEl = $('[data-range]');
const pagerNote = $('.pager__note');
const prevBtn = $('[data-page-prev]');
const nextBtn = $('[data-page-next]');
const pageBtns = $$('.pager__btn[data-page]');

const state = { filter: 'all', query: '', page: 1 };
let paintTimer = null;

function filtered() {
  const q = state.query.trim().toLowerCase();
  return PARTS.filter((part) => {
    if (state.filter !== 'all' && part.cat !== state.filter) return false;
    if (!q) return true;
    return (part.name + ' ' + part.code + ' ' + part.tags.join(' ') + ' ' + part.spec).toLowerCase().includes(q);
  });
}

function card(part, i) {
  const el = document.createElement('article');
  el.className = 'pcard';
  el.innerHTML =
    '<div class="pcard__art">' +
      '<span class="pcard__no">' + part.code + '</span>' +
      '<span class="pcard__open" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12 12 4M6 4h6v6"/></svg></span>' +
      '<svg class="cut" viewBox="0 0 400 300" role="img" aria-label="' + part.name + ' drawing">' + part.art() + '</svg>' +
    '</div>' +
    '<div class="pcard__body">' +
      '<span class="pcard__cat">' + part.cat + ' · ' + String(part.code).slice(0, 1) + '</span>' +
      '<span class="pcard__name">' + part.name + '</span>' +
      '<span class="pcard__spec">' + part.spec + '</span>' +
      '<div class="pcard__tags">' + part.tags.map((t) => '<span>' + t + '</span>').join('') + '</div>' +
    '</div>' +
    '<button class="pcard__btn" type="button" aria-label="Open ' + part.name + '"></button>';
  el.style.setProperty('--i', String(i));
  return el;
}

function paint() {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / PER));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * PER;
  const slice = list.slice(start, start + PER);

  grid.innerHTML = '';
  slice.forEach((part, i) => {
    const el = card(part, i);
    grid.appendChild(el);
    $('.pcard__btn', el).addEventListener('click', () => openPart(part));
    if (i < 2) {
      /* first two cards get the accent wash */
      el.classList.add('pcard--accent');
    }
  });

  const isFiltered = list.length !== PARTS.length;
  empty.hidden = list.length !== 0;
  grid.hidden = list.length === 0;
  $('.pager').style.display = list.length === 0 ? 'none' : '';
  skel.hidden = true;

  countEl.textContent = String(list.length);
  $('[data-empty-q]').textContent = state.query.trim() || state.filter;
  const first = list.length ? start + 1 : 0;
  const last = Math.min(start + PER, list.length);
  rangeEl.textContent = String(first).padStart(2, '0') + '—' + String(last).padStart(2, '0');
  if (pagerNote) pagerNote.innerHTML = '<b data-range>' + String(first).padStart(2, '0') + '—' + String(last).padStart(2, '0') + '</b> of ' + list.length + ' · 8 per page';
  pageBtns.forEach((b) => {
    const n = Number(b.dataset.page);
    b.setAttribute('aria-current', n === state.page ? 'true' : 'false');
    b.disabled = n > pages;
  });
  prevBtn.disabled = state.page <= 1;
  nextBtn.disabled = state.page >= pages;
  grid.setAttribute('aria-busy', 'false');
}

function render(withSkeleton = true) {
  if (!withSkeleton) { paint(); return; }
  clearTimeout(paintTimer);
  grid.setAttribute('aria-busy', 'true');
  skel.hidden = false;
  empty.hidden = true;
  grid.innerHTML = '';
  grid.hidden = true;
  paintTimer = setTimeout(() => { skel.hidden = true; grid.hidden = false; paint(); }, 380);
}

/* ---------- filters ---------- */
$$('[data-filter]').forEach((chip) => {
  chip.addEventListener('click', () => {
    state.filter = chip.dataset.filter;
    state.page = 1;
    $$('[data-filter]').forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
    render();
  });
});

let searchTimer = null;
const input = $('#q');
input.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.query = input.value;
    state.page = 1;
    render();
  }, 160);
});

/* ---------- paging ---------- */
pageBtns.forEach((b) => b.addEventListener('click', () => {
  if (b.disabled) return;
  state.page = Number(b.dataset.page);
  render();
  const top = grid.getBoundingClientRect().top + window.scrollY - 140;
  if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
}));
prevBtn.addEventListener('click', () => { if (state.page > 1) { state.page -= 1; render(); } });
nextBtn.addEventListener('click', () => { if (!nextBtn.disabled) { state.page += 1; render(); } });

/* ---------- reset ---------- */
$('[data-reset]').addEventListener('click', () => {
  state.filter = 'all';
  state.query = '';
  state.page = 1;
  input.value = '';
  $$('[data-filter]').forEach((c) => c.setAttribute('aria-pressed', c.dataset.filter === 'all' ? 'true' : 'false'));
  render(false);
  window.Hesperia.toast('reset');
});

/* ---------- modal ---------- */
const modal = $('[data-modal]');
let lastFocus = null;

function openPart(part) {
  lastFocus = document.activeElement;
  $('[data-m-art]').innerHTML = '<svg class="cut" viewBox="0 0 400 300" role="img" aria-label="' + part.name + ' drawing">' + part.art() + '</svg>';
  $('[data-m-code]').textContent = part.code + ' · ' + part.cat;
  $('[data-m-name]').textContent = part.name;
  $('[data-m-blurb]').textContent = part.blurb;
  $('[data-m-specs]').innerHTML =
    '<div><dt>Rating</dt><dd>' + part.spec + '</dd></div>' +
    '<div><dt>Material</dt><dd>' + part.material + '</dd></div>' +
    '<div><dt>Mass</dt><dd>' + part.mass + '</dd></div>' +
    '<div><dt>Location</dt><dd>Building 2, rack ' + part.code.charAt(0) + '</dd></div>';
  $('[data-m-tags]').innerHTML = part.tags.map((t) => '<span>' + t + '</span>').join('') + '<span>' + part.code + '</span>';
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  $('.modal__x', modal).focus({ preventScroll: true });
}

function closePart() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

$$('[data-modal-close]').forEach((b) => b.addEventListener('click', closePart));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) closePart();
  if (e.key !== 'Tab' || !modal.classList.contains('is-open')) return;
  const items = $$('button, a, [tabindex="0"]', modal).filter((el) => el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

$('[data-m-add]').addEventListener('click', () => {
  window.Hesperia.toast('add');
  closePart();
});

/* ---------- trim bench ---------- */
const tip = $('[data-tip]');
const dt = $('[data-dt]');
const tipVal = $('[data-tip-val]');
const dtVal = $('[data-dt-val]');
const eff = $('[data-eff]');
const out = $('[data-out]');
const stress = $('[data-stress]');
const benchTag = $('[data-bench-tag]');

function bench() {
  if (!tip) return;
  const t = Number(tip.value);
  const d = Number(dt.value);
  tipVal.textContent = String(t);
  dtVal.textContent = String(d);
  const e = 88 + ((t - 180) / 240) * 6.5 - Math.abs(d - 70) / 50 * 2.2;
  const mw = 4.2 + ((t - 180) / 240) * 1.5 + ((d - 40) / 80) * 0.7;
  const s = 0.42 + ((t - 180) / 240) * 0.5 + Math.max(0, d - 95) / 25 * 0.12;
  eff.textContent = e.toFixed(1);
  out.textContent = mw.toFixed(1);
  stress.textContent = s.toFixed(2);
  const over = t > 385 || d > 98 || s > 0.8;
  benchTag.textContent = over ? 'outside envelope · review' : 'within envelope';
  benchTag.style.color = over ? '#B45309' : '';
}
tip.addEventListener('input', bench);
dt.addEventListener('input', bench);
bench();

/* ---------- first paint ---------- */
render(false);
