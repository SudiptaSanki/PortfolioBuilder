/* ============================================================
   Loader Bench — Component Pack 20 previewer
   Builds the 20 cards from the registry, mounts every visible
   loader, filters and searches (name, slug, family, use case,
   pairing, hint), drives the global Pause / Speed / Size
   controls, opens the code drawer with its integration recipe,
   copies snippets, and wires the static 20-row pairing guide to
   the same drawer.
   ============================================================ */

import { components, groups } from './src/registry.js';

const grid = document.getElementById('grid');
const countEl = document.getElementById('count');
const searchEl = document.getElementById('search');
const searchClear = document.getElementById('searchClear');
const filtersEl = document.getElementById('filters');
const pairingGrid = document.getElementById('pairingGrid');
const drawer = document.getElementById('drawer');
const scrim = document.getElementById('scrim');
const drawerTitle = document.getElementById('drawerTitle');
const drawerSlug = document.getElementById('drawerSlug');
const drawerUse = document.getElementById('drawerUse');
const drawerPair = document.getElementById('drawerPair');
const drawerAria = document.getElementById('drawerAria');
const drawerKeys = document.getElementById('drawerKeys');
const drawerRecipe = document.getElementById('drawerRecipe');
const drawerCode = document.getElementById('drawerCode');
const drawerCopy = document.getElementById('drawerCopy');
const drawerClose = document.getElementById('drawerClose');
const toastEl = document.getElementById('toast');
const progressEl = document.getElementById('progress');
const pauseBtn = document.getElementById('pauseBtn');
const pauseLabel = document.getElementById('pauseLabel');

const instances = new Map();
const cards = [];
const TOTAL = components.length;
const SCALES = { sm: 0.8, md: 1, lg: 1.18 };
const SPEEDS = [0.5, 1, 2];
const rootEl = document.documentElement;

const STACK_LABELS = {
  htmlCssJs: 'HTML + CSS + JS',
  tailwind: 'Tailwind',
  react: 'React / JSX'
};

const familyIdOf = (name) => {
  const found = groups.find((group) => group.name === name);
  return found ? found.id : 'a';
};
const pad = (n) => String(n).padStart(2, '0');

let filtering = { group: 'all', q: '' };
let speed = 1;
let size = 'md';
let paused = false;

/* ---------- clipboard ---------- */

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) { /* fall through to the textarea path */ }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch (error) {
    return false;
  }
}

/* ---------- scroll progress ---------- */

let progressTick = 0;
function paintProgress() {
  if (!progressEl) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  progressEl.style.width = (ratio * 100).toFixed(2) + '%';
}
window.addEventListener('scroll', () => {
  if (progressTick) return;
  progressTick = window.requestAnimationFrame(() => {
    progressTick = 0;
    paintProgress();
  });
}, { passive: true });
window.addEventListener('resize', paintProgress);

/* ---------- family sections ---------- */

const sectionMap = new Map();
/* The static skeleton in index.html reserves the exact family and card height
   before the module graph resolves, so nothing shifts on boot. */
grid.innerHTML = '';

groups.forEach((group) => {
  const section = document.createElement('section');
  section.className = 'group';
  section.id = group.id;
  section.dataset.group = group.id;
  section.setAttribute('aria-labelledby', group.id + '-title');

  const head = document.createElement('div');
  head.className = 'group__head';

  const index = document.createElement('span');
  index.className = 'group__index';
  index.textContent = group.index;

  const title = document.createElement('h2');
  title.className = 'group__name';
  title.id = group.id + '-title';
  title.textContent = group.name;

  const note = document.createElement('p');
  note.className = 'group__note';
  note.textContent = group.note;

  const count = document.createElement('span');
  count.className = 'group__count';
  count.textContent = '5 modules';

  head.append(index, title, note, count);

  const list = document.createElement('div');
  list.className = 'grid';

  section.append(head, list);
  grid.appendChild(section);
  sectionMap.set(group.id, { section, list, count });
});

/* ---------- cards ---------- */

function buildCard(mod, index) {
  const meta = mod.meta;
  const key = familyIdOf(meta.family);

  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.slug = meta.slug;
  card.dataset.group = key;

  const stage = document.createElement('div');
  stage.className = 'card__stage';

  const mountEl = document.createElement('div');
  mountEl.className = 'card__mount';
  stage.appendChild(mountEl);

  const foot = document.createElement('div');
  foot.className = 'card__foot';

  const id = document.createElement('div');
  id.className = 'card__id';
  const num = document.createElement('span');
  num.className = 'card__num';
  num.textContent = pad(index + 1);
  const grp = document.createElement('span');
  grp.className = 'card__groupname';
  grp.textContent = meta.family;
  id.append(num, grp);

  const name = document.createElement('h3');
  name.className = 'card__name';
  name.textContent = meta.name;

  const slug = document.createElement('span');
  slug.className = 'card__slug';
  slug.textContent = meta.slug + '.json';

  const summary = document.createElement('p');
  summary.className = 'card__summary';
  summary.textContent = meta.blurb;

  const use = document.createElement('p');
  use.className = 'card__use';
  const useLab = document.createElement('span');
  useLab.className = 'card__use-lab';
  useLab.textContent = 'Best for';
  const useVal = document.createElement('b');
  useVal.textContent = meta.use;
  use.append(useLab, useVal);

  const hint = document.createElement('p');
  hint.className = 'card__hint';
  hint.textContent = meta.hint ? 'Try: ' + meta.hint : '';

  const actions = document.createElement('div');
  actions.className = 'card__actions';

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'mini';
  reset.textContent = 'Reset';
  reset.setAttribute('aria-label', 'Reset demo for ' + meta.name);

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'mini';
  copyBtn.textContent = 'Copy code';
  copyBtn.setAttribute('aria-label', 'Copy HTML, CSS and JS for ' + meta.name);

  const codeBtn = document.createElement('button');
  codeBtn.type = 'button';
  codeBtn.className = 'mini mini--code';
  codeBtn.textContent = 'Code';
  codeBtn.setAttribute('aria-label', 'Open code for ' + meta.name);

  actions.append(reset, copyBtn, codeBtn);

  foot.append(id, name, use, slug, summary, hint, actions);
  card.append(stage, foot);
  sectionMap.get(key).list.appendChild(card);

  const entry = { card, slug: meta.slug, mountEl, stage, mod, key };

  reset.addEventListener('click', () => {
    destroyCard(meta.slug);
    mountCard(meta.slug);
    flash('Reset demo · ' + meta.name);
  });

  copyBtn.addEventListener('click', () => {
    copyText(mod.code.htmlCssJs).then((ok) => {
      copyBtn.textContent = ok ? 'Copied' : 'Select in Code';
      window.setTimeout(() => { copyBtn.textContent = 'Copy code'; }, 1500);
      flash(ok ? 'Copied HTML + CSS + JS · ' + meta.name : 'Copy blocked · open Code to select');
    });
  });

  codeBtn.addEventListener('click', () => openCode(meta.slug));

  cards.push(entry);
  return entry;
}

/* ---------- mount lifecycle (all visible loaders stay live) ---------- */

function mountOne(entry) {
  if (instances.has(entry.slug)) return instances.get(entry.slug);
  try {
    const instance = entry.mod.mount(entry.mountEl, {});
    instances.set(entry.slug, instance);
    return instance;
  } catch (error) {
    console.error('[preview] mount failed for ' + entry.slug, error);
    return null;
  }
}

function mountCard(slug) {
  const entry = cards.find((item) => item.slug === slug);
  if (!entry) return null;
  return mountOne(entry);
}

function destroyCard(slug) {
  const instance = instances.get(slug);
  if (!instance) return false;
  instance.destroy();
  instances.delete(slug);
  return true;
}

function unmountAll() {
  instances.forEach((instance) => instance.destroy());
  instances.clear();
}

function mountAll() {
  cards.forEach((entry) => {
    if (!entry.card.hidden) mountOne(entry);
  });
}

/* ---------- filtering ---------- */

function matches(entry) {
  const meta = entry.mod.meta;
  if (filtering.group !== 'all' && entry.key !== filtering.group) return false;
  if (!filtering.q) return true;
  const hay = [
    meta.name, meta.slug, meta.blurb, meta.family, meta.hint || '',
    meta.use || '', meta.pairing || '', meta.keyboard || '', meta.aria || ''
  ].join(' ').toLowerCase();
  return filtering.q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

function applyFilters() {
  let shown = 0;
  cards.forEach((entry) => {
    const show = matches(entry);
    entry.card.hidden = !show;
    if (!show) destroyCard(entry.slug);
    else {
      shown += 1;
      mountOne(entry);
    }
  });

  sectionMap.forEach((group) => {
    const visible = Array.from(group.list.children).filter((card) => !card.hidden).length;
    group.section.hidden = visible === 0;
    group.count.textContent = visible + (visible === 1 ? ' module' : ' modules');
  });

  const old = grid.querySelector('.noresult');
  if (old) old.remove();

  if (shown === 0) {
    const empty = document.createElement('div');
    empty.className = 'noresult';
    empty.innerHTML =
      '<h2>No loader with that name or use case.</h2><p>Try a shorter word, like "dots", "progress" or "skeleton".</p>' +
      '<button class="pill" type="button" id="resetFilters" aria-pressed="true">Reset filters</button>';
    grid.appendChild(empty);
    empty.querySelector('#resetFilters').addEventListener('click', () => {
      filtering = { group: 'all', q: '' };
      searchEl.value = '';
      syncPills();
      applyFilters();
    });
  }

  countEl.textContent = 'Showing ' + pad(shown) + ' / ' + TOTAL;
  if (searchClear) searchClear.hidden = !searchEl.value;
}

function syncPills() {
  filtersEl.querySelectorAll('.pill[data-filter]').forEach((pill) => {
    pill.setAttribute('aria-pressed', pill.dataset.filter === filtering.group ? 'true' : 'false');
  });
}

filtersEl.addEventListener('click', (event) => {
  const pill = event.target.closest('.pill[data-filter]');
  if (!pill) return;
  filtering.group = pill.dataset.filter;
  syncPills();
  applyFilters();
});

let searchTimer = 0;
searchEl.addEventListener('input', () => {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(() => {
    filtering.q = searchEl.value.trim();
    applyFilters();
  }, 90);
});
searchEl.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && searchEl.value) {
    event.preventDefault();
    searchEl.value = '';
    filtering.q = '';
    applyFilters();
  }
});
if (searchClear) {
  searchClear.addEventListener('click', () => {
    searchEl.value = '';
    filtering.q = '';
    applyFilters();
    searchEl.focus();
  });
}

function focusSearch() {
  searchEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
  searchEl.focus({ preventScroll: true });
}

document.addEventListener('keydown', (event) => {
  const tag = document.activeElement ? document.activeElement.tagName : '';
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || (document.activeElement && document.activeElement.isContentEditable);
  if (event.key === '/' && !typing && !drawer.classList.contains('is-open')) {
    event.preventDefault();
    focusSearch();
  }
});

/* ---------- global bench controls: pause · speed · size ---------- */

function setPaused(next) {
  paused = !!next;
  if (paused) rootEl.setAttribute('data-fx-paused', 'true');
  else rootEl.removeAttribute('data-fx-paused');
  if (pauseBtn) {
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.setAttribute('aria-label', paused ? 'Resume all animations' : 'Pause all animations');
  }
  if (pauseLabel) pauseLabel.textContent = paused ? 'Resume' : 'Pause';
  return paused;
}

function setSpeed(value) {
  const next = SPEEDS.includes(Number(value)) ? Number(value) : 1;
  speed = next;
  rootEl.style.setProperty('--fx-speed', String(next));
  rootEl.style.setProperty('--fx-dur', String(Number((1 / next).toFixed(4))));
  rootEl.setAttribute('data-fx-speed', String(next));
  filtersEl.querySelectorAll('[data-speed]').forEach((btn) => {
    btn.setAttribute('aria-pressed', Number(btn.dataset.speed) === next ? 'true' : 'false');
  });
  return speed;
}

function setSize(value) {
  const next = Object.prototype.hasOwnProperty.call(SCALES, value) ? value : 'md';
  size = next;
  rootEl.style.setProperty('--fx-scale', String(SCALES[next]));
  rootEl.setAttribute('data-fx-size', next);
  filtersEl.querySelectorAll('[data-size]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.size === next ? 'true' : 'false');
  });
  return size;
}

if (pauseBtn) pauseBtn.addEventListener('click', () => setPaused(!paused));

filtersEl.addEventListener('click', (event) => {
  const speedBtn = event.target.closest('[data-speed]');
  if (speedBtn) {
    setSpeed(speedBtn.dataset.speed);
    flash('Speed ' + speedBtn.textContent.trim());
    return;
  }
  const sizeBtn = event.target.closest('[data-size]');
  if (sizeBtn) {
    setSize(sizeBtn.dataset.size);
    flash('Preview size ' + sizeBtn.textContent.trim());
  }
});

/* ---------- pairing guide rows ---------- */

if (pairingGrid) {
  pairingGrid.addEventListener('click', (event) => {
    const row = event.target.closest('.pair');
    if (!row) return;
    openCode(row.dataset.slug);
  });
}

/* ---------- code drawer ---------- */

let activeSlug = null;
let activeStack = 'htmlCssJs';
let lastFocus = null;
let toastTimer = 0;

function paintCode() {
  const entry = cards.find((item) => item.slug === activeSlug);
  if (!entry) return;
  const text = entry.mod.code[activeStack] || '';
  drawerCode.textContent = text;
  drawer.querySelectorAll('.dtab').forEach((tab) => {
    tab.setAttribute('aria-selected', tab.dataset.stack === activeStack ? 'true' : 'false');
  });
  drawer.querySelector('.drawer__body').scrollTop = 0;
}

function openCode(slug) {
  const entry = cards.find((item) => item.slug === slug);
  if (!entry) return;
  const meta = entry.mod.meta;
  lastFocus = document.activeElement;
  activeSlug = slug;
  activeStack = 'htmlCssJs';
  drawerTitle.textContent = meta.name;
  drawerSlug.textContent = 'modules/' + meta.slug + '.json · ' + meta.family;
  if (drawerUse) drawerUse.textContent = meta.use;
  if (drawerPair) drawerPair.textContent = meta.pairing;
  if (drawerAria) drawerAria.textContent = meta.aria;
  if (drawerKeys) drawerKeys.textContent = meta.keyboard;
  if (drawerRecipe) drawerRecipe.textContent = meta.recipe;
  paintCode();
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  scrim.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  window.setTimeout(() => drawerClose.focus(), 60);
}

function closeCode() {
  if (!drawer.classList.contains('is-open')) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  scrim.classList.remove('is-open');
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

drawer.querySelectorAll('.dtab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeStack = tab.dataset.stack;
    paintCode();
  });
});

drawerClose.addEventListener('click', closeCode);
scrim.addEventListener('click', closeCode);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeCode();
  if (event.key === 'Tab' && drawer.classList.contains('is-open')) {
    const focusable = drawer.querySelectorAll('button, [href], pre[tabindex]');
    const list = Array.from(focusable).filter((el) => el.offsetParent !== null);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }
  }
});

function flash(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-on');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-on'), 1700);
}

drawerCopy.addEventListener('click', async () => {
  const text = drawerCode.textContent || '';
  const ok = await copyText(text);
  drawerCopy.textContent = ok ? 'Copied' : 'Select above';
  drawerCopy.classList.toggle('is-copied', ok);
  flash(ok ? 'Copied · ' + STACK_LABELS[activeStack] : 'Select the code and copy');
  window.setTimeout(() => {
    drawerCopy.textContent = 'Copy';
    drawerCopy.classList.remove('is-copied');
  }, 1600);
});

/* ---------- hosted preview: keep the drawer Copy button clear of the
   CodeSandbox badge that the preview host injects in the bottom-right corner ---------- */

(function watchHostBadge() {
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (document.querySelector('iframe[id^="sb__"]')) {
      rootEl.classList.add('is-hosted');
      window.clearInterval(timer);
    } else if (tries > 24) {
      window.clearInterval(timer);
    }
  }, 250);
})();

/* ---------- boot ---------- */

components.forEach((mod, index) => buildCard(mod, index));
setSpeed(1);
setSize('md');
setPaused(false);
applyFilters();
paintProgress();

window.__fxPack = {
  components: components.length,
  groups: groups.length,
  cards,
  instances,
  mountAll,
  mountCard,
  destroyCard,
  unmountAll,
  openCode,
  closeCode,
  pause() { return setPaused(true); },
  resume() { return setPaused(false); },
  togglePause() { return setPaused(!paused); },
  setSpeed,
  setSize,
  filterGroup(id) {
    filtering.group = id;
    syncPills();
    applyFilters();
  },
  search(text) {
    searchEl.value = text;
    filtering.q = text.trim();
    applyFilters();
  },
  get pairings() { return document.querySelectorAll('.pair').length; },
  get mounted() { return instances.size; },
  get drawerOpen() { return drawer.classList.contains('is-open'); },
  get activeSlug() { return activeSlug; },
  get activeStack() { return activeStack; },
  get paused() { return paused; },
  get speed() { return speed; },
  get size() { return size; }
};
