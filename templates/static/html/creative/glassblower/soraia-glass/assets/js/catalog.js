/* Soraia Glass — the section library: chips, two range sliders, pagination,
   first-paint skeleton, empty state and the section dialog (bottom sheet on
   narrow screens). */

import { PIECES, FAMILIES, art } from './prism-art.js';

const grid = document.querySelector('[data-grid]');
const countEl = document.querySelector('[data-count]');
const countWord = document.querySelector('[data-count-word]');
const pagerEl = document.querySelector('[data-pager]');
const emptyEl = document.querySelector('[data-empty]');
const emptyWhat = document.querySelector('[data-empty-what]');
const chipWrap = document.querySelector('[data-chips]');
const riInput = document.querySelector('[data-ri]');
const riOut = document.querySelector('[data-ri-out]');
const thInput = document.querySelector('[data-th]');
const thOut = document.querySelector('[data-th-out]');
const clearBtn = document.querySelector('[data-clear]');
const dialog = document.querySelector('[data-dialog]');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const TONE = { cyan: 'cyan', amber: 'amber', rose: 'rose', smoke: 'smoke', clear: 'clear', mixed: 'mixed' };
const TONE_BY_FINISH = (f) => {
  const s = f.toLowerCase();
  if (s.includes('amber')) return 'amber';
  if (s.includes('rose')) return 'rose';
  if (s.includes('smoke')) return 'smoke';
  if (s.includes('clear')) return 'clear';
  if (s.includes('mixed')) return 'mixed';
  return 'cyan';
};

const state = { family: 'all', iorMax: 1.9, thickMax: 38, page: 1, perPage: 8 };

const HASH_FAMILY = {
  'prism-array': 'prism', 'cast-fin': 'fin', laminate: 'laminate', 'kiln-formed': 'kiln'
};
const famLabel = (k) => (FAMILIES.find((f) => f.key === k) || { label: k }).label;

/* ---------------- filtering ---------------- */
function filtered() {
  return PIECES.filter((p) =>
    (state.family === 'all' || p.family === state.family) &&
    p.ior <= state.iorMax + 1e-9 &&
    p.thickness <= state.thickMax
  );
}

/* ---------------- chips ---------------- */
function buildChips() {
  chipWrap.innerHTML = FAMILIES.map((f) => {
    const n = f.key === 'all' ? PIECES.length : PIECES.filter((p) => p.family === f.key).length;
    return `<button type="button" class="chip" data-chip="${f.key}" aria-pressed="${f.key === state.family}">
      <span>${f.label}</span><em>${String(n).padStart(2, '0')}</em>
    </button>`;
  }).join('');
  chipWrap.querySelectorAll('[data-chip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.family = btn.dataset.chip;
      state.page = 1;
      chipWrap.querySelectorAll('[data-chip]').forEach((b) => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      if (window.Soraia) window.Soraia.chime('row');
      render();
    });
  });
}

/* ---------------- card ---------------- */
function cardHTML(p, i) {
  const tone = TONE_BY_FINISH(p.finish) || TONE.cyan;
  const uid = `${p.id}-${i}`;
  return `<li class="card" data-piece="${p.id}">
    <button class="card-hit" type="button" data-open="${p.id}" aria-label="${p.name} — open the section">
      <span class="card-top">
        <span class="card-idx">${p.idx}</span>
        <span class="card-fam">${famLabel(p.family)}</span>
      </span>
      <span class="card-artwrap">${art(p.kind, tone, uid)}</span>
      <span class="card-name">${p.name}</span>
      <span class="card-specs">
        <span><em>IOR</em>${p.ior.toFixed(2)}</span>
        <span><em>Thk</em>${p.thickness} mm</span>
        <span><em>Size</em>${p.dims}</span>
      </span>
      <span class="card-foot">
        <span class="card-finish"><i class="dot dot--${tone}" aria-hidden="true"></i>${p.finish}</span>
        <span class="card-arrow" aria-hidden="true">
          <svg width="13" height="10" viewBox="0 0 13 10"><path d="M0 5h11M7 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
        </span>
      </span>
    </button>
  </li>`;
}

function skeletonHTML(n) {
  let out = '';
  for (let i = 0; i < n; i++) {
    out += `<li class="card card--skeleton" aria-hidden="true">
      <div class="sk-top"><span class="sk sk--idx"></span><span class="sk sk--fam"></span></div>
      <div class="sk sk--art"></div>
      <div class="sk sk--name"></div>
      <div class="sk sk--specs"><span class="sk"></span><span class="sk"></span><span class="sk"></span></div>
    </li>`;
  }
  return out;
}

/* ---------------- pagination ---------------- */
function pagerHTML(pages, page) {
  if (pages < 2) return '';
  let out = `<button class="pg-btn" type="button" data-page="${page - 1}" ${page === 1 ? 'disabled' : ''} aria-label="Previous page">
      <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true"><path d="M14 5H2M5.5 1 1 5l4.5 4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
    </button>`;
  for (let i = 1; i <= pages; i++) {
    out += `<button class="pg-num" type="button" data-page="${i}" ${i === page ? 'aria-current="page"' : ''}>${String(i).padStart(2, '0')}</button>`;
  }
  out += `<button class="pg-btn" type="button" data-page="${page + 1}" ${page === pages ? 'disabled' : ''} aria-label="Next page">
      <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true"><path d="M0 5h12M8.5 1 13 5l-4.5 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
    </button>`;
  return out;
}

/* ---------------- render ---------------- */
function render() {
  const list = filtered();
  const pages = Math.max(1, Math.ceil(list.length / state.perPage));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * state.perPage;
  const slice = list.slice(start, start + state.perPage);

  grid.innerHTML = slice.map(cardHTML).join('');
  grid.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => openPiece(btn.dataset.open));
  });

  if (countEl) countEl.textContent = String(list.length);
  if (countWord) countWord.textContent = list.length === 1 ? 'section' : 'sections';
  if (pagerEl) {
    pagerEl.innerHTML = pagerHTML(pages, state.page);
    pagerEl.querySelectorAll('[data-page]').forEach((b) => {
      b.addEventListener('click', () => {
        const target = Number(b.dataset.page);
        if (!target || target === state.page) return;
        state.page = target;
        render();
        const top = grid.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
        if (window.Soraia) window.Soraia.chime('row');
      });
    });
  }

  const note = document.querySelector('[data-pager-note]');
  if (note) {
    const from = list.length ? start + 1 : 0;
    const to = Math.min(list.length, start + state.perPage);
    note.textContent = `Sections ${String(from).padStart(2, '0')}–${String(to).padStart(2, '0')} of ${list.length} · drawn 1:20`;
  }

  if (emptyEl) {
    const empty = list.length === 0;
    emptyEl.hidden = !empty;
    grid.hidden = empty;
    if (pagerEl) pagerEl.hidden = empty;
    const wrap = document.querySelector('[data-pager-wrap]');
    if (wrap) wrap.hidden = empty;
    if (empty && emptyWhat) {
      emptyWhat.textContent = `${famLabel(state.family).toLowerCase()} up to RI ${state.iorMax.toFixed(2)} and ${state.thickMax} mm`;
    }
  }

  if (clearBtn) {
    const dirty = state.family !== 'all' || state.iorMax < 1.9 || state.thickMax < 38;
    clearBtn.hidden = !dirty;
  }

  const live = document.querySelector('[data-result-live]');
  if (live) {
    live.textContent = emptyEl && !emptyEl.hidden
      ? 'No sections match these limits.'
      : `${list.length} sections, showing page ${state.page} of ${pages}.`;
  }
}

/* ---------------- sliders ---------------- */
function wireSlider(input, out, key, fmt) {
  if (!input) return;
  const apply = () => {
    const v = Number(input.value);
    state[key] = v;
    if (out) out.textContent = fmt(v);
    state.page = 1;
    render();
  };
  input.addEventListener('input', () => {
    if (out) out.textContent = fmt(Number(input.value));
  });
  input.addEventListener('change', apply);
  // keyboard and pointer both settle on change; keep the readout live as it moves
  input.addEventListener('input', () => {
    const v = Number(input.value);
    state[key] = v;
    render();
  });
  if (out) out.textContent = fmt(Number(input.value));
}

/* ---------------- dialog ---------------- */
let lastFocus = null;
function openPiece(id) {
  const p = PIECES.find((x) => x.id === id);
  if (!p || !dialog) return;
  lastFocus = document.activeElement;
  const tone = TONE_BY_FINISH(p.finish);
  dialog.querySelector('[data-d-name]').textContent = p.name;
  dialog.querySelector('[data-d-idx]').textContent = `Section ${p.idx} — ${famLabel(p.family)}`;
  dialog.querySelector('[data-d-art]').innerHTML = art(p.kind, tone, `dlg-${p.id}`);
  dialog.querySelector('[data-d-note]').textContent = p.note;
  dialog.querySelector('[data-d-specs]').innerHTML = [
    ['Refractive index', p.ior.toFixed(2)],
    ['Thickness', `${p.thickness} mm`],
    ['Section size', p.dims],
    ['Finish', p.finish],
    ['Application', p.application],
    ['First cut', String(p.year)]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  dialog.querySelector('[data-d-cta]').href = `commission.html?spec=${p.id}`;
  dialog.dataset.tone = tone;

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
  document.body.dataset.locked = 'true';
  const close = dialog.querySelector('[data-d-close]');
  if (close) window.setTimeout(() => close.focus(), 60);
  if (window.Soraia) window.Soraia.chime('row');
}

function closePiece() {
  if (!dialog) return;
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
  delete document.body.dataset.locked;
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

if (dialog) {
  dialog.querySelectorAll('[data-d-close]').forEach((b) => b.addEventListener('click', closePiece));
  dialog.addEventListener('close', () => {
    delete document.body.dataset.locked;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });
  // click on the backdrop area closes
  dialog.addEventListener('click', (e) => {
    const rect = dialog.getBoundingClientRect();
    const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) closePiece();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closePiece();
    }
  });
}

/* ---------------- reset ---------------- */
function resetFilters() {
  state.family = 'all';
  state.iorMax = 1.9;
  state.thickMax = 38;
  state.page = 1;
  if (riInput) riInput.value = '1.90';
  if (thInput) thInput.value = '38';
  if (riOut) riOut.textContent = '1.90';
  if (thOut) thOut.textContent = '38 mm';
  chipWrap.querySelectorAll('[data-chip]').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.chip === 'all' ? 'true' : 'false');
  });
  render();
}
if (clearBtn) clearBtn.addEventListener('click', resetFilters);
const emptyReset = document.querySelector('[data-empty-reset]');
if (emptyReset) emptyReset.addEventListener('click', resetFilters);

/* ---------------- boot ---------------- */
buildChips();
wireSlider(riInput, riOut, 'iorMax', (v) => v.toFixed(2));
wireSlider(thInput, thOut, 'thickMax', (v) => `${v} mm`);

// deep links from the studio sheet
const hash = (location.hash || '').replace('#', '');
if (HASH_FAMILY[hash]) {
  state.family = HASH_FAMILY[hash];
  chipWrap.querySelectorAll('[data-chip]').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.chip === state.family ? 'true' : 'false');
  });
}
const qs = new URLSearchParams(location.search);
const wanted = qs.get('piece');

// first paint: a real skeleton, then the sheet
grid.innerHTML = skeletonHTML(state.perPage);
if (emptyEl) emptyEl.hidden = true;
window.setTimeout(() => {
  render();
  if (wanted) openPiece(wanted);
}, reduce ? 60 : 520);
