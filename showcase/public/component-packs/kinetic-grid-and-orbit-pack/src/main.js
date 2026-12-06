/* ============================================================
   KINETIC GRID & ORBIT — preview shell
   Builds the six cards from the effect modules, filters them, and
   serves each module's own source back as a copyable snippet.
   ============================================================ */

import * as slidingPuzzle from './effects/sliding-puzzle-grid.js';
import * as gaussianWave from './effects/gaussian-wave-matrix.js';
import * as orbitDial from './effects/svg-orbit-dial.js';
import * as randomMask from './effects/random-cell-mask.js';
import * as blueprintGlow from './effects/blueprint-glow-grid.js';
import * as magneticCells from './effects/magnetic-cell-repulsion.js';

const MODULES = [slidingPuzzle, gaussianWave, orbitDial, randomMask, blueprintGlow, magneticCells];

const FILTERS = ['All', 'Grid', 'Pointer', 'SVG', 'Wave', 'Mask'];
const pad = (n) => String(n).padStart(2, '0');

const grid = document.getElementById('fxGrid');
const chipsEl = document.getElementById('fxChips');
const countEl = document.getElementById('fxCount');
const searchEl = document.getElementById('fxSearch');
const clearEl = document.getElementById('fxClear');

const drawer = document.getElementById('fxDrawer');
const scrim = document.getElementById('fxScrim');
const dIdx = document.getElementById('fxDidx');
const dTitle = document.getElementById('fxDtitle');
const dBlurb = document.getElementById('fxDblurb');
const codeEl = document.getElementById('fxCode');
const codeWrap = document.getElementById('fxCodeWrap');
const noteEl = document.getElementById('fxNote');
const copyBtn = document.getElementById('fxCopy');
const copyLabel = document.getElementById('fxCopyLabel');
const copyTab = document.getElementById('fxCopyTab');
const closeBtn = document.getElementById('fxClose');

const state = { q: '', filter: 'All', open: null, tab: 'full' };
const instances = new Map();

/* ------------------------------------------------------------
   snippet builder — text comes from the module itself, so what
   you copy is the code that just ran in the card.
   ------------------------------------------------------------ */
function indent(text, spaces) {
  const pad = ' '.repeat(spaces);
  return text
    .split('\n')
    .map((line) => (line.trim() ? pad + line : line))
    .join('\n');
}

function funSource(fn) {
  return fn.toString().replace(/^function\s+\w+/, `function ${fn.name || 'create'}`);
}

function snippetFor(mod) {
  const m = mod.meta;
  const markup = mod.html.trim();
  const css = mod.css.trim();
  const fn = funSource(mod.create);
  const js = `/* ${m.name} — Kinetic Grid & Orbit. Self-contained, no dependencies.
   create() returns { reset, pause, resume, destroy }. */
${fn}

const root = document.querySelector('[data-fx="${m.slug}"]');
const fx = create(root, {});
/* optional: document.querySelector('[data-reset="${m.slug}"]')
     ?.addEventListener('click', fx.reset); */`;

  const full = `<!-- ${m.name} — Kinetic Grid & Orbit · standalone snippet -->
${markup}

<style>
${indent(css, 2)}
</style>

<script>
(function () {
${indent(js, 2)}
})();
</${'script'}>`;

  return { full, html: markup, css, js };
}

/* ------------------------------------------------------------
   cards
   ------------------------------------------------------------ */
function buildChips() {
  const counts = {};
  for (const mod of MODULES) {
    for (const tag of mod.meta.tags) counts[tag] = (counts[tag] || 0) + 1;
  }
  chipsEl.innerHTML = '';
  for (const name of FILTERS) {
    const key = name.toLowerCase();
    const n = name === 'All' ? MODULES.length : counts[key] || 0;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.dataset.filter = name;
    b.setAttribute('aria-pressed', String(name === state.filter));
    b.innerHTML = `${name}<span class="chip-count">${n}</span>`;
    b.addEventListener('click', () => {
      state.filter = name;
      chipsEl.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === name)));
      applyFilter();
    });
    chipsEl.appendChild(b);
  }
}

function cardEl(mod, index) {
  const m = mod.meta;
  const card = document.createElement('article');
  card.className = 'card';
  card.id = `card-${m.slug}`;
  card.dataset.slug = m.slug;
  card.dataset.tags = m.tags.join(' ');
  card.dataset.index = pad(index + 1);

  const top = document.createElement('div');
  top.className = 'card-top';
  top.innerHTML = `<span><span class="idx">FX / ${pad(index + 1)}</span> &nbsp;·&nbsp; ${m.kind}</span><span class="live"><i></i>${m.render}</span>`;

  const stage = document.createElement('div');
  stage.className = `card-stage${m.tall ? ' is-tall' : ''}`;
  const host = document.createElement('div');
  host.className = 'fx-host';
  host.style.cssText = 'position:absolute;inset:0;';
  stage.appendChild(host);

  const meta = document.createElement('div');
  meta.className = 'card-meta';
  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = m.name;
  const blurb = document.createElement('p');
  blurb.className = 'card-blurb';
  blurb.textContent = m.blurb;
  const tags = document.createElement('div');
  tags.className = 'card-tags';
  tags.innerHTML = m.tags.map((t) => `<span class="tag">${t}</span>`).join('');

  const acts = document.createElement('div');
  acts.className = 'card-acts';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'act';
  reset.dataset.reset = m.slug;
  reset.innerHTML = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.6-3.7M13 2.6V6h-3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Reset`;
  reset.addEventListener('click', () => {
    const fx = instances.get(m.slug);
    if (fx && fx.reset) fx.reset();
    card.classList.add('is-touched');
    const icon = reset.querySelector('svg');
    icon.animate?.(
      [{ transform: 'rotate(0)' }, { transform: 'rotate(-220deg)' }],
      { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
  });
  const code = document.createElement('button');
  code.type = 'button';
  code.className = 'act primary';
  code.dataset.code = m.slug;
  code.innerHTML = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 4-4 4 4 4M10 4l4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Code`;
  code.addEventListener('click', () => openDrawer(m.slug));

  acts.append(reset, code);
  meta.append(title, blurb, tags, acts);

  card.append(top, stage, meta);
  return { card, host };
}

function mountAll() {
  MODULES.forEach((mod, i) => {
    const { card, host } = cardEl(mod, i);
    grid.appendChild(card);
    try {
      const fx = mod.mount(host, {});
      instances.set(mod.meta.slug, fx);
    } catch (err) {
      console.error(`[kinetic] ${mod.meta.slug} failed to mount`, err);
      host.innerHTML = `<div style="display:grid;place-items:center;height:100%;font:11px/1.5 monospace;color:#888">${mod.meta.name} could not start.</div>`;
    }
    const touch = () => card.classList.add('is-touched');
    card.addEventListener('pointerdown', touch, { once: true });
    card.addEventListener('focusin', touch, { once: true });
    card.addEventListener('wheel', touch, { once: true, passive: true });
  });
}

/* ------------------------------------------------------------
   filtering
   ------------------------------------------------------------ */
function applyFilter() {
  const q = state.q.trim().toLowerCase();
  let shown = 0;
  for (const mod of MODULES) {
    const card = grid.querySelector(`.card[data-slug="${mod.meta.slug}"]`);
    if (!card) continue;
    const hay = [mod.meta.name, mod.meta.blurb, mod.meta.kind, ...mod.meta.tags].join(' ').toLowerCase();
    const okQ = !q || hay.includes(q);
    const okF = state.filter === 'All' || mod.meta.tags.includes(state.filter.toLowerCase());
    const on = okQ && okF;
    card.classList.toggle('is-hidden', !on);
    if (on) shown += 1;
  }
  countEl.textContent = String(shown);
  let empty = grid.querySelector('.empty');
  if (!shown && !empty) {
    empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'No effect matches that. Try “grid”, “mask” or “wave”.';
    grid.appendChild(empty);
  } else if (shown && empty) {
    empty.remove();
  }
  if (state.open) {
    const card = grid.querySelector(`.card[data-slug="${state.open}"]`);
    if (card && card.classList.contains('is-hidden')) closeDrawer();
  }
}

searchEl.addEventListener('input', () => {
  state.q = searchEl.value;
  applyFilter();
});
clearEl.addEventListener('click', () => {
  state.q = '';
  searchEl.value = '';
  state.filter = 'All';
  chipsEl.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === 'All')));
  applyFilter();
  searchEl.focus();
});

/* the six-stop ruler jumps to a card */
document.querySelectorAll('.stop[data-goto]').forEach((stop) => {
  stop.addEventListener('click', () => {
    const slug = stop.dataset.goto;
    const card = grid.querySelector(`.card[data-slug="${slug}"]`);
    if (!card) return;
    if (card.classList.contains('is-hidden')) {
      state.filter = 'All';
      state.q = '';
      searchEl.value = '';
      chipsEl.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === 'All')));
      applyFilter();
    }
    card.scrollIntoView({ block: 'center', behavior: 'smooth' });
    card.classList.add('is-touched');
    card.animate?.(
      [{ boxShadow: '0 0 0 1px rgba(46,229,157,0)' }, { boxShadow: '0 0 0 1px rgba(46,229,157,.7)' }, { boxShadow: '0 0 0 1px rgba(46,229,157,0)' }],
      { duration: 1400, easing: 'ease-out' }
    );
  });
});

/* ------------------------------------------------------------
   drawer
   ------------------------------------------------------------ */
let lastFocus = null;

function setTab(tab) {
  state.tab = tab;
  document.querySelectorAll('.tab[data-tab]').forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === tab)));
  renderCode();
}

function renderCode() {
  if (!state.open) return;
  const mod = MODULES.find((m) => m.meta.slug === state.open);
  if (!mod) return;
  const code = snippetFor(mod);
  codeEl.textContent = code[state.tab] || code.full;
  codeWrap.scrollTop = 0;
  copyLabel.textContent = state.tab === 'full' ? 'Copy full snippet' : `Copy ${state.tab.toUpperCase()}`;
  noteEl.textContent =
    state.tab === 'full'
      ? 'Paste the full snippet anywhere inside <body>.'
      : state.tab === 'js'
        ? 'JS only — mark up the root yourself, then call create().'
        : `${state.tab.toUpperCase()} only — scope it to ${mod.meta.root}.`;
}

function openDrawer(slug) {
  const mod = MODULES.find((m) => m.meta.slug === slug);
  if (!mod) return;
  state.open = slug;
  lastFocus = document.activeElement;
  dIdx.textContent = `FX / ${grid.querySelector(`.card[data-slug="${slug}"]`)?.dataset.index || '01'}`;
  dTitle.textContent = mod.meta.name;
  dBlurb.textContent = mod.meta.blurb;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  scrim.hidden = false;
  requestAnimationFrame(() => scrim.classList.add('open'));
  document.body.style.overflow = 'hidden';
  instances.get(slug)?.pause?.();
  setTab('full');
  setTimeout(() => closeBtn.focus({ preventScroll: true }), 60);
}

function closeDrawer() {
  const slug = state.open;
  state.open = null;
  if (slug) instances.get(slug)?.resume?.();
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  scrim.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => {
    if (!state.open) scrim.hidden = true;
  }, 300);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

closeBtn.addEventListener('click', closeDrawer);
scrim.addEventListener('click', closeDrawer);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.open) closeDrawer();
  if (e.key === '/' && !state.open && document.activeElement !== searchEl) {
    e.preventDefault();
    searchEl.focus();
  }
});
document.querySelectorAll('.tab[data-tab]').forEach((t) => {
  t.addEventListener('click', () => setTab(t.dataset.tab));
  t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const tabs = [...document.querySelectorAll('.tab[data-tab]')];
    const i = tabs.indexOf(t);
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    next.focus();
    setTab(next.dataset.tab);
  });
});

/* ------------------------------------------------------------
   clipboard
   ------------------------------------------------------------ */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-100px;left:-100px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

let copyTimer = null;
function flashCopy(ok) {
  copyBtn.classList.toggle('ok', ok);
  copyLabel.textContent = ok ? 'Copied!' : 'Copy failed — select the code';
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copyBtn.classList.remove('ok');
    copyLabel.textContent = state.tab === 'full' ? 'Copy full snippet' : `Copy ${state.tab.toUpperCase()}`;
  }, 2600);
}

copyBtn.addEventListener('click', async () => {
  if (!state.open) return;
  const mod = MODULES.find((m) => m.meta.slug === state.open);
  const code = snippetFor(mod);
  flashCopy(await copyText(code[state.tab] || code.full));
});

copyTab.addEventListener('click', async () => {
  if (!state.open) return;
  const mod = MODULES.find((m) => m.meta.slug === state.open);
  const code = snippetFor(mod);
  const ok = await copyText(code[state.tab] || code.full);
  copyTab.textContent = ok ? 'Copied ✓' : 'Copy failed';
  setTimeout(() => {
    copyTab.textContent = 'Copy tab';
  }, 1500);
});

/* ------------------------------------------------------------
   boot
   ------------------------------------------------------------ */
buildChips();
mountAll();
applyFilter();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.animate(
          [
            { opacity: 0, transform: 'translateY(18px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 620, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }
        );
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
  grid.querySelectorAll('.card').forEach((c) => io.observe(c));
}

window.FX = { modules: MODULES, instances, state, openDrawer, closeDrawer, applyFilter };
