import { FILMS, FORMS, getFilm } from './data.js';
import { paintStill } from './still.js';

const list = document.getElementById('progList');
const count = document.getElementById('progCount');
const filters = document.getElementById('filters');
const screenCanvas = document.getElementById('screenCanvas');
const screenTitle = document.getElementById('screenTitle');
const screenBlurb = document.getElementById('screenBlurb');
const screenTag = document.getElementById('screenTag');
const screenMeta = document.getElementById('screenMeta');
const screenCrew = document.getElementById('screenCrew');
const compare = document.getElementById('compare');
const cmpBase = document.getElementById('cmpBase');
const cmpLog = document.getElementById('cmpLog');
const wipe = document.getElementById('wipe');
const wipeRead = document.getElementById('wipeRead');
const resetBtn = document.getElementById('wipeReset');

let active = 'salt-hours';
let filter = 'All';
let wipePct = 50;

// ---- programme rows
function renderList() {
  const shown = FILMS.filter((f) => filter === 'All' || f.form === filter);
  list.innerHTML = '';
  shown.forEach((film) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'prog-row';
    row.dataset.slug = film.slug;
    row.setAttribute('aria-current', film.slug === active ? 'true' : 'false');
    row.innerHTML = `
      <span class="p-title">${film.title}</span>
      <span class="p-dir">${film.director}</span>
      <span class="p-form">${film.form}</span>
      <span class="p-run">${film.runtime}</span>`;
    row.addEventListener('click', () => select(film.slug));
    list.appendChild(row);
  });
  if (!shown.length) {
    list.innerHTML = '<p class="prog-empty">Nothing in this form yet.</p>';
  }
  count.textContent = `${shown.length} ${shown.length === 1 ? 'film' : 'films'}`;
  // keep the selected row in view inside the filtered list
  const sel = list.querySelector('[aria-current="true"]');
  if (sel) sel.setAttribute('aria-current', 'true');
}

function select(slug, opts = {}) {
  const film = getFilm(slug);
  if (!film) return;
  active = slug;
  list.querySelectorAll('.prog-row').forEach((row) => {
    row.setAttribute('aria-current', row.dataset.slug === slug ? 'true' : 'false');
  });
  screenTitle.textContent = film.title;
  screenBlurb.textContent = film.blurb;
  screenTag.textContent = `${film.form} · ${film.year} · ${film.runtime} · ${film.ratio}`;
  screenMeta.innerHTML = `
    <div><dt>Director</dt><dd>${film.director}</dd></div>
    <div><dt>Form</dt><dd>${film.form}</dd></div>
    <div><dt>Year</dt><dd>${film.year}</dd></div>
    <div><dt>Length</dt><dd>${film.runtime} · ${film.ratio}</dd></div>`;
  screenCrew.innerHTML = `
    <div><dt>Camera</dt><dd>${film.crew.camera}</dd></div>
    <div><dt>Edit</dt><dd>${film.crew.edit}</dd></div>
    <div><dt>Sound</dt><dd>${film.crew.sound}</dd></div>
    <div><dt>Grade</dt><dd>${film.crew.grade}</dd></div>`;
  paintStill(screenCanvas, film, { width: 1500, height: 844, bars: true });
  paintCompare(film);
  if (!opts.silent) {
    history.replaceState(null, '', `#${slug}`);
  }
}

// ---- filters
filters.querySelectorAll('.filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    filters.querySelectorAll('.filter').forEach((b) => {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    renderList();
  });
});

// ---- grade comparator
function paintCompare(film) {
  if (!film) film = getFilm(active);
  paintStill(cmpBase, film, { width: 1400, height: 788, bars: false, grade: 'graded' });
  paintStill(cmpLog, film, { width: 1400, height: 788, bars: false, grade: 'log' });
}

function setWipe(pct, announce = true) {
  wipePct = Math.min(100, Math.max(0, pct));
  const clip = wipePct / 100;
  document.getElementById('cmpClip').style.clipPath = `inset(0 ${100 - wipePct}% 0 0)`;
  wipe.style.left = `${wipePct}%`;
  compare.setAttribute('aria-valuenow', String(Math.round(wipePct)));
  compare.setAttribute('aria-valuetext', `${Math.round(wipePct)} percent log, ${Math.round(100 - wipePct)} percent graded`);
  if (wipeRead) wipeRead.textContent = `Log ${Math.round(wipePct)}% / graded ${Math.round(100 - wipePct)}%`;
}

let wipeDrag = false;
function wipeFromEvent(e) {
  const r = compare.getBoundingClientRect();
  setWipe(((e.clientX - r.left) / r.width) * 100);
}
compare.addEventListener('pointerdown', (e) => {
  wipeDrag = true;
  compare.setPointerCapture(e.pointerId);
  compare.focus({ preventScroll: true });
  wipeFromEvent(e);
});
compare.addEventListener('pointermove', (e) => { if (wipeDrag) wipeFromEvent(e); });
compare.addEventListener('pointerup', (e) => {
  wipeDrag = false;
  try { compare.releasePointerCapture(e.pointerId); } catch (err) { /* already released */ }
});
compare.addEventListener('pointercancel', () => { wipeDrag = false; });
compare.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setWipe(wipePct + 2); }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setWipe(wipePct - 2); }
  if (e.key === 'Home') { e.preventDefault(); setWipe(0); }
  if (e.key === 'End') { e.preventDefault(); setWipe(100); }
});
resetBtn?.addEventListener('click', () => setWipe(50));

// ---- boot
const fromHash = location.hash.replace('#', '');
const initial = getFilm(fromHash) ? fromHash : 'salt-hours';

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    renderList();
    select(initial, { silent: true });
    setWipe(50);
  });
} else {
  renderList();
  select(initial, { silent: true });
  setWipe(50);
}

window.addEventListener('hashchange', () => {
  const slug = location.hash.replace('#', '');
  if (getFilm(slug) && slug !== active) select(slug, { silent: true });
});
