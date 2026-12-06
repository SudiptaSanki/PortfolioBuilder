/* Shape Forge — router, catalogue, editor. No framework, no build step. */

import { PATTERNS, BY_SLUG, defaults } from './patterns/index.js';
import { CATEGORIES, CAT_NAME, buildSVG, fmt, clamp } from './util.js';
import { loadSaved, persistSaved, loadStage, persistStage, copyText, downloadSVG } from './store.js';

const app = document.getElementById('app');
const searchInput = document.getElementById('searchInput');
const savedCountEl = document.getElementById('savedCount');
const stageButtons = Array.from(document.querySelectorAll('[data-stage]'));

const state = {
  query: '',
  category: 'all',
  saved: loadSaved(),
  stage: loadStage(),
  params: new Map(),
  view: 'catalogue'
};

let editor = null; // { slug, pattern }
let paintQueued = false;

/* ------------------------------------------------------------------- icons */
const ICON = {
  heart:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13.1C6.4 11.9 2.5 9.3 2.5 6a2.9 2.9 0 0 1 5-2l.5.6.5-.6a2.9 2.9 0 0 1 5 2c0 3.3-3.9 5.9-5.5 7.1Z"/></svg>',
  copy:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5.4" y="5.4" width="8" height="8.2" rx="1.6"/><path d="M10.6 5.4V3.9c0-.8-.7-1.5-1.5-1.5H4.4c-.8 0-1.5.7-1.5 1.5v4.7c0 .8.7 1.5 1.5 1.5h1"/></svg>',
  download:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.6v7.6M4.9 7.4 8 10.5l3.1-3.1M2.9 13h10.2"/></svg>',
  shuffle:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.4 5.2h2.1l6.1 5.6h2.9M2.4 10.8h2.1l2.2-2M10.6 5.2h2.9M12.1 3.7l1.4 1.5-1.4 1.5M12.1 8.9l1.4 1.5-1.4 1.5"/></svg>',
  reset:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.6M3 4.3V8h3.7"/></svg>',
  left: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>',
  right: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>',
  back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3.4M7.6 4 3.6 8l4 4"/></svg>',
  check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.4 3.1 3.1L13 4.7"/></svg>'
};

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const trimNum = (n) => {
  const r = Math.round(n * 100) / 100;
  return String(r);
};

/* --------------------------------------------------------------- parameters */
function paramsFor(slug) {
  const pattern = BY_SLUG.get(slug);
  const p = defaults(pattern);
  const ov = state.params.get(slug) || {};
  Object.assign(p, ov);
  if (!('ink' in ov)) p.ink = state.stage === 'light' ? '#141414' : '#EDEDED';
  if (!('bg' in ov)) p.bg = state.stage === 'light' ? '#F7F7F5' : '#0E0E0E';
  return p;
}

function setParam(slug, key, value) {
  const ov = state.params.get(slug) || {};
  ov[key] = value;
  state.params.set(slug, ov);
}

/* -------------------------------------------------------------------- toast */
let toastEl = null;
let toastTimer = 0;
function toast(message) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.innerHTML = ICON.check + `<span>${esc(message)}</span>`;
  toastEl.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 1800);
}

/* ------------------------------------------------------------------ gallery */
function galleryHero(mode, total) {
  if (mode === 'saved') {
    return `<section class="hero">
      <p class="eyebrow">Your shelf</p>
      <h1>Saved patterns</h1>
      <p class="hero-line">${total ? `${total} ${total === 1 ? 'pattern' : 'patterns'} kept in this browser. Open one to keep tuning it, or press the heart again to let it go.` : 'Nothing kept yet. Every card in the catalogue has a heart — press it and the pattern waits here.'}</p>
    </section>`;
  }
  return `<section class="hero">
      <p class="eyebrow">Generative SVG · 32 engines</p>
      <h1>A catalogue of drawn fields.</h1>
      <p class="hero-line">Eight families, thirty-two parametric engines. <b>Every tile here is live vector geometry</b> — open one, move a slider, and the SVG redraws itself while you hold it.</p>
    </section>`;
}

function cardHTML(pattern, stage) {
  const params = paramsFor(pattern.slug);
  const background = stage === 'transparent' ? null : params.bg;
  const { markup } = buildSVG(pattern, params, { background });
  const saved = state.saved.includes(pattern.slug);
  const text = `${pattern.title} ${CAT_NAME[pattern.category]} ${(pattern.tags || []).join(' ')}`.toLowerCase();
  return `<article class="card" data-slug="${pattern.slug}" data-category="${pattern.category}" data-text="${esc(text)}">
    <a class="card-open" href="#/pattern/${pattern.slug}" aria-label="Open ${esc(pattern.title)}">
      <div class="card-stage">${markup}</div>
    </a>
    <div class="card-meta">
      <a class="card-title" href="#/pattern/${pattern.slug}">
        <span class="card-name">${esc(pattern.title)}</span>
        <span class="card-cat">${CAT_NAME[pattern.category]}</span>
      </a>
      <button type="button" class="heart" data-save="${pattern.slug}" aria-pressed="${saved}" aria-label="${saved ? 'Remove' : 'Save'} ${esc(pattern.title)}" title="${saved ? 'Saved' : 'Save'}">
        ${ICON.heart}
      </button>
    </div>
  </article>`;
}

function renderGallery(mode) {
  editor = null;
  const items = mode === 'saved' ? PATTERNS.filter((p) => state.saved.includes(p.slug)) : PATTERNS;
  const stage = state.stage === 'transparent' ? 'dark' : state.stage;
  const chips = [{ id: 'all', name: 'All' }, ...CATEGORIES];
  const chipCounts = { all: items.length };
  for (const p of items) chipCounts[p.category] = (chipCounts[p.category] || 0) + 1;

  const chipsHTML = chips
    .map(
      (c) => `<button type="button" class="chip${c.id === state.category ? ' is-active' : ''}" data-cat="${c.id}" aria-pressed="${c.id === state.category}">
        ${c.name}<span class="chip-n">${chipCounts[c.id] || 0}</span>
      </button>`
    )
    .join('');

  app.innerHTML = `${galleryHero(mode, items.length)}
    <div class="filters" role="group" aria-label="Filter by family">${chipsHTML}</div>
    <div class="results-bar">
      <span id="resultCount">${items.length} ${items.length === 1 ? 'pattern' : 'patterns'}</span>
      <span class="rb-right" id="resultExtra"></span>
    </div>
    <div class="grid" id="grid" data-total="${items.length}">
      ${items.map((p) => cardHTML(p, stage)).join('')}
      <div class="empty" id="empty" hidden></div>
    </div>`;

  applyFilter();
}

function applyFilter() {
  const grid = document.getElementById('grid');
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll('.card'));
  const q = state.query.trim().toLowerCase();
  let shown = 0;
  const counts = { all: 0 };

  for (const card of cards) {
    const cat = card.dataset.category;
    const matchQ = !q || card.dataset.text.includes(q);
    const matchCat = state.category === 'all' || cat === state.category;
    card.hidden = !(matchQ && matchCat);
    if (matchQ) {
      counts.all++;
      counts[cat] = (counts[cat] || 0) + 1;
    }
    if (!card.hidden) shown++;
  }

  document.querySelectorAll('.chip').forEach((chip) => {
    const key = chip.dataset.cat;
    const n = counts[key] || 0;
    chip.querySelector('.chip-n').textContent = n;
    const active = key === state.category;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  });

  const total = Number(grid.dataset.total || 0);
  const resultEl = document.getElementById('resultCount');
  if (resultEl) {
    const filtered = shown !== total || q || state.category !== 'all';
    resultEl.textContent = filtered
      ? `${shown} of ${total} ${total === 1 ? 'pattern' : 'patterns'}`
      : `${total} ${total === 1 ? 'pattern' : 'patterns'}`;
  }

  const extra = document.getElementById('resultExtra');
  if (extra) {
    if (q) {
      extra.innerHTML = `<span>“${esc(state.query.trim())}”</span><button type="button" class="clear-search" data-clear>Clear</button>`;
    } else {
      extra.textContent = state.category === 'all' ? '' : CAT_NAME[state.category].toLowerCase();
    }
  }

  const empty = document.getElementById('empty');
  if (empty) {
    if (shown === 0) {
      empty.hidden = false;
      empty.innerHTML =
        total === 0
          ? `<h3>Nothing saved yet</h3><p>Open any pattern from the catalogue and press the heart. It will be waiting here next time.</p><a class="btn" href="#/">Browse the catalogue</a>`
          : `<h3>No patterns match</h3><p>${q ? `Nothing here is called “${esc(state.query.trim())}”. Try a family, or a word like “rings”, “grid” or “wave”.` : 'This family has no patterns in the current view.'}</p><button type="button" class="btn" data-clear>Clear filters</button>`;
    } else {
      empty.hidden = true;
    }
  }
}

/* ------------------------------------------------------------------- editor */
function renderEditor(slug) {
  const pattern = BY_SLUG.get(slug);
  if (!pattern) {
    editor = null;
    app.innerHTML = `<section class="hero"><p class="eyebrow">Not found</p><h1>No engine by that name.</h1>
      <p class="hero-line">The catalogue holds thirty-two engines, each with a short slug. <a href="#/" style="border-bottom:1px solid #3A3A3A">Back to the catalogue</a>.</p></section>`;
    return;
  }
  editor = { slug, pattern };
  const params = paramsFor(slug);
  const index = PATTERNS.indexOf(pattern);
  const prev = PATTERNS[(index - 1 + PATTERNS.length) % PATTERNS.length];
  const next = PATTERNS[(index + 1) % PATTERNS.length];
  const saved = state.saved.includes(slug);

  const rangeParams = pattern.params.filter((p) => p.type === 'range');
  const colorParams = pattern.params.filter((p) => p.type === 'color');

  const rowsHTML = rangeParams
    .map(
      (p) => `<div class="p-row">
        <div class="p-top">
          <label class="p-label" for="r-${p.key}">${esc(p.label)}</label>
          <input class="p-val" id="v-${p.key}" data-key="${p.key}" type="number" inputmode="decimal"
            min="${p.min}" max="${p.max}" step="${p.step}" value="${trimNum(params[p.key])}" aria-label="${esc(p.label)} value">
        </div>
        <input id="r-${p.key}" data-key="${p.key}" type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${trimNum(params[p.key])}" aria-label="${esc(p.label)}">
      </div>`
    )
    .join('');

  const colorRows = colorParams
    .map(
      (p) => `<div class="col-row">
        <label class="col-label" for="c-${p.key}">${esc(p.label)}</label>
        <span class="col-right">
          <span class="col-hex" id="hx-${p.key}">${params[p.key].toUpperCase()}</span>
          <input class="swatch" id="c-${p.key}" data-key="${p.key}" type="color" value="${params[p.key]}" aria-label="${esc(p.label)}">
        </span>
      </div>`
    )
    .join('');

  const mode = state.stage === 'transparent' ? 'checker' : state.stage;

  app.innerHTML = `<div class="ed-head">
      <a class="back" href="#/">${ICON.back}Catalogue</a>
      <div class="ed-title"><h1>${esc(pattern.title)}</h1><span class="tag">${CAT_NAME[pattern.category]}</span></div>
      <div class="ed-actions">
        <div class="pager">
          <button type="button" data-goto="${prev.slug}" aria-label="Previous pattern: ${esc(prev.title)}" title="${esc(prev.title)}">${ICON.left}</button>
          <button type="button" data-goto="${next.slug}" aria-label="Next pattern: ${esc(next.title)}" title="${esc(next.title)}">${ICON.right}</button>
        </div>
        <button type="button" class="btn" data-save="${slug}" aria-pressed="${saved}" aria-label="${saved ? 'Remove from saved' : 'Save pattern'}">
          <span class="heart-icon">${ICON.heart}</span><span class="lbl" data-save-label>${saved ? 'Saved' : 'Save'}</span>
        </button>
        <button type="button" class="btn btn-primary" data-copy>${ICON.copy}<span class="lbl">Copy SVG</span></button>
        <button type="button" class="btn" data-download>${ICON.download}<span class="lbl">Download<span class="ext">.svg</span></span></button>
      </div>
    </div>
    <div class="ed-body">
      <div class="stage-col">
        <div class="stage-bar">
          <div class="seg" role="group" aria-label="Stage background">
            <button type="button" data-mode="dark" aria-pressed="${mode === 'dark'}">Dark</button>
            <button type="button" data-mode="light" aria-pressed="${mode === 'light'}">Light</button>
            <button type="button" data-mode="checker" aria-pressed="${mode === 'checker'}">Checker</button>
          </div>
          <div class="readout">
            <span><b id="nodeCount">0</b> nodes</span><span class="dot">·</span><span><b id="pathCount">0</b> paths</span>
          </div>
        </div>
        <div class="stage" id="stage" data-stage="${mode}"><div id="host"></div></div>
        <div class="ed-note">
          <h2>How it is drawn</h2>
          <p>${esc(pattern.how)}</p>
        </div>
      </div>
      <aside class="panel" aria-label="Pattern parameters">
        <div class="panel-head"><span>Parameters</span><span>${rangeParams.length + colorParams.length}</span></div>
        <div class="params" id="params">
          <div class="p-group">
            <div class="p-group-name">Geometry</div>
            ${rowsHTML}
          </div>
          <div class="p-group">
            <div class="p-group-name">Colour</div>
            ${colorRows}
          </div>
        </div>
        <div class="panel-foot">
          <button type="button" class="btn" data-randomize ${pattern.params.some((p) => p.key === 'seed') ? '' : 'disabled'}>${ICON.shuffle}<span>Randomize seed</span></button>
          <button type="button" class="btn" data-reset>${ICON.reset}<span>Reset</span></button>
        </div>
      </aside>
    </div>`;

  paintEditor();
}

function paintEditor() {
  if (!editor) return;
  const { slug, pattern } = editor;
  const params = paramsFor(slug);
  const host = document.getElementById('host');
  if (!host) return;
  const background = state.stage === 'transparent' ? null : params.bg;
  const { markup, stats } = buildSVG(pattern, params, { background });
  host.innerHTML = markup;
  const nodeEl = document.getElementById('nodeCount');
  const pathEl = document.getElementById('pathCount');
  if (nodeEl) nodeEl.textContent = fmt(stats.nodes);
  if (pathEl) pathEl.textContent = fmt(stats.paths);

  for (const key of ['ink', 'bg']) {
    const input = document.getElementById('c-' + key);
    const hex = document.getElementById('hx-' + key);
    if (input && input.value.toLowerCase() !== params[key].toLowerCase()) input.value = params[key];
    if (hex) hex.textContent = params[key].toUpperCase();
  }
}

function schedulePaint() {
  if (paintQueued) return;
  paintQueued = true;
  requestAnimationFrame(() => {
    paintQueued = false;
    paintEditor();
  });
}

/* --------------------------------------------------------------- save + nav */
function toggleSave(slug, fromButton) {
  const i = state.saved.indexOf(slug);
  const removing = i >= 0;
  if (removing) state.saved.splice(i, 1);
  else state.saved.push(slug);
  persistSaved(state.saved);
  syncSaved();
  toast(removing ? 'Removed from saved' : 'Saved to your shelf');

  if (state.view === 'saved' && removing) {
    const card = document.querySelector(`.card[data-slug="${slug}"]`);
    if (card) card.remove();
    const grid = document.getElementById('grid');
    if (grid) {
      grid.dataset.total = String(Number(grid.dataset.total || 1) - 1);
    }
    applyFilter();
    const heroLine = document.querySelector('.hero-line');
    const n = state.saved.length;
    if (heroLine) heroLine.textContent = n
      ? `${n} ${n === 1 ? 'pattern' : 'patterns'} kept in this browser. Open one to keep tuning it, or press the heart again to let it go.`
      : 'Nothing kept yet. Every card in the catalogue has a heart — press it and the pattern waits here.';
  }
  void fromButton;
}

function syncSaved() {
  if (savedCountEl) savedCountEl.textContent = `(${state.saved.length})`;
  document.querySelectorAll('[data-save]').forEach((btn) => {
    const slug = btn.dataset.save;
    const on = state.saved.includes(slug);
    btn.setAttribute('aria-pressed', String(on));
    if (btn.classList.contains('heart')) {
      btn.setAttribute('aria-label', `${on ? 'Remove' : 'Save'} ${BY_SLUG.get(slug)?.title || slug}`);
      btn.title = on ? 'Saved' : 'Save';
    } else {
      const label = btn.querySelector('[data-save-label]');
      if (label) label.textContent = on ? 'Saved' : 'Save';
      btn.setAttribute('aria-label', on ? 'Remove from saved' : 'Save pattern');
    }
  });
}

function setStage(next) {
  state.stage = next;
  persistStage(next);
  document.body.classList.toggle('stage-light', next === 'light');
  stageButtons.forEach((b) => {
    const on = b.dataset.stage === next || (next === 'transparent' && b.dataset.stage === 'light');
    b.setAttribute('aria-pressed', String(on));
  });
  if (editor) {
    const stageEl = document.getElementById('stage');
    const mode = next === 'transparent' ? 'checker' : next;
    if (stageEl) stageEl.dataset.stage = mode;
    document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    paintEditor();
  } else if (state.view === 'saved' || state.view === 'catalogue') {
    renderGallery(state.view);
  }
}

/* ------------------------------------------------------------------- router */
function updateHeader() {
  document.querySelectorAll('[data-nav]').forEach((el) => {
    const target = el.dataset.nav;
    const on = state.view === 'editor' ? target === 'catalogue' : target === state.view;
    el.classList.toggle('is-active', on);
    if (el.classList.contains('tab')) {
      if (on) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    }
  });
  syncSaved();
}

function render() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/pattern/')) {
    state.view = 'editor';
    renderEditor(decodeURIComponent(hash.slice('#/pattern/'.length)));
  } else if (hash === '#/saved') {
    state.view = 'saved';
    renderGallery('saved');
  } else {
    state.view = 'catalogue';
    renderGallery('catalogue');
  }
  updateHeader();
  window.scrollTo(0, 0);
}

/* --------------------------------------------------------------------- events */
app.addEventListener('click', (e) => {
  const heart = e.target.closest('.heart[data-save]');
  if (heart) {
    e.preventDefault();
    toggleSave(heart.dataset.save, heart);
    return;
  }
  const chip = e.target.closest('.chip[data-cat]');
  if (chip) {
    state.category = chip.dataset.cat;
    applyFilter();
    return;
  }
  const clear = e.target.closest('[data-clear]');
  if (clear) {
    state.query = '';
    state.category = 'all';
    searchInput.value = '';
    applyFilter();
    return;
  }
  const goto = e.target.closest('[data-goto]');
  if (goto) {
    location.hash = '#/pattern/' + goto.dataset.goto;
    return;
  }
  const saveBtn = e.target.closest('.ed-actions [data-save]');
  if (saveBtn) {
    toggleSave(saveBtn.dataset.save, saveBtn);
    return;
  }
  const mode = e.target.closest('[data-mode]');
  if (mode) {
    setStage(mode.dataset.mode === 'checker' ? 'transparent' : mode.dataset.mode);
    return;
  }
  const randomize = e.target.closest('[data-randomize]');
  if (randomize && editor) {
    const seed = 1 + Math.floor(Math.random() * 999);
    setParam(editor.slug, 'seed', seed);
    const range = document.getElementById('r-seed');
    const num = document.getElementById('v-seed');
    if (range) range.value = seed;
    if (num) num.value = seed;
    schedulePaint();
    toast('New seed: ' + seed);
    return;
  }
  const reset = e.target.closest('[data-reset]');
  if (reset && editor) {
    state.params.delete(editor.slug);
    renderEditor(editor.slug);
    updateHeader();
    toast('Back to the defaults');
    return;
  }
  const copy = e.target.closest('[data-copy]');
  if (copy && editor) {
    const pattern = editor.pattern;
    const params = paramsFor(editor.slug);
    const background = state.stage === 'transparent' ? null : params.bg;
    const { markup } = buildSVG(pattern, params, { background });
    copyText(markup).then((ok) => {
      if (ok) {
        toast('SVG copied — paste it into Figma or your code');
        const original = copy.innerHTML;
        copy.classList.add('is-done');
        copy.innerHTML = ICON.check + '<span class="lbl">Copied!</span>';
        setTimeout(() => {
          copy.classList.remove('is-done');
          copy.innerHTML = original;
        }, 1600);
      } else {
        toast('Clipboard blocked — try Download instead');
      }
    });
    return;
  }
  const dl = e.target.closest('[data-download]');
  if (dl && editor) {
    const pattern = editor.pattern;
    const params = paramsFor(editor.slug);
    const background = state.stage === 'transparent' ? null : params.bg;
    const { markup } = buildSVG(pattern, params, { background });
    downloadSVG(`shape-forge-${pattern.slug}.svg`, markup);
    toast(`Saved shape-forge-${pattern.slug}.svg`);
    return;
  }
});

app.addEventListener('input', (e) => {
  const t = e.target;
  if (!t.dataset || !t.dataset.key || !editor) return;
  const key = t.dataset.key;
  const spec = editor.pattern.params.find((p) => p.key === key);
  if (!spec) return;

  if (t.type === 'color') {
    setParam(editor.slug, key, t.value);
    const hex = document.getElementById('hx-' + key);
    if (hex) hex.textContent = t.value.toUpperCase();
    schedulePaint();
    return;
  }

  const raw = Number(t.value);
  if (!Number.isFinite(raw)) return;
  const value = clamp(raw, spec.min, spec.max);
  setParam(editor.slug, key, value);
  const range = document.getElementById('r-' + key);
  const num = document.getElementById('v-' + key);
  if (range && t !== range) range.value = String(value);
  if (num && t !== num) num.value = trimNum(value);
  schedulePaint();
});

app.addEventListener('change', (e) => {
  const t = e.target;
  if (!t.dataset || !t.dataset.key || !editor) return;
  const spec = editor.pattern.params.find((p) => p.key === t.dataset.key);
  if (!spec || t.type === 'color') return;
  const raw = Number(t.value);
  if (!Number.isFinite(raw)) return;
  const value = clamp(raw, spec.min, spec.max);
  setParam(editor.slug, t.dataset.key, value);
  const range = document.getElementById('r-' + t.dataset.key);
  const num = document.getElementById('v-' + t.dataset.key);
  if (range) range.value = String(value);
  if (num) num.value = trimNum(value);
  schedulePaint();
});

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  if (state.view !== 'catalogue' && state.view !== 'saved') {
    location.hash = '#/';
  } else {
    applyFilter();
  }
});

stageButtons.forEach((btn) => {
  btn.addEventListener('click', () => setStage(btn.dataset.stage));
});

window.addEventListener('hashchange', render);

document.addEventListener('keydown', (e) => {
  const tag = document.activeElement ? document.activeElement.tagName : '';
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

  if (e.key === '/' && !typing) {
    e.preventDefault();
    if (state.view === 'editor') location.hash = '#/';
    searchInput.focus();
    searchInput.select();
    return;
  }
  if (e.key === 'Escape' && document.activeElement === searchInput) {
    searchInput.value = '';
    state.query = '';
    applyFilter();
    searchInput.blur();
    return;
  }
  if (!typing && editor && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    const i = PATTERNS.indexOf(editor.pattern);
    const target = e.key === 'ArrowLeft' ? (i - 1 + PATTERNS.length) % PATTERNS.length : (i + 1) % PATTERNS.length;
    location.hash = '#/pattern/' + PATTERNS[target].slug;
  }
});

/* --------------------------------------------------------------------- boot */
document.body.classList.toggle('stage-light', state.stage === 'light');
stageButtons.forEach((b) => {
  const on = b.dataset.stage === state.stage || (state.stage === 'transparent' && b.dataset.stage === 'light');
  b.setAttribute('aria-pressed', String(on));
});
render();
window.__shapeForge = { state, patterns: PATTERNS, render };
