/* ============================================================
   Previewer — Production Integration Bench (Pack 19 · v2)
   Builds the 24 cards from the registry, mounts each live stage
   as it approaches the viewport, filters and searches (name,
   slug, family, use case, pairing, hint), opens the code drawer
   with its integration recipe, copies snippets, and wires the
   static Real-World Pairing Guide rows to the same drawer.
   ============================================================ */

import { components, groups } from './src/registry.js';

const grid = document.getElementById('grid');
const countEl = document.getElementById('count');
const searchEl = document.getElementById('search');
const searchClear = document.getElementById('searchClear');
const filtersEl = document.getElementById('filters');
const filtersFind = document.getElementById('filtersFind');
const pairingGrid = document.getElementById('pairingGrid');
const drawer = document.getElementById('drawer');
const scrim = document.getElementById('scrim');
const drawerTitle = document.getElementById('drawerTitle');
const drawerSlug = document.getElementById('drawerSlug');
const drawerUse = document.getElementById('drawerUse');
const drawerKeys = document.getElementById('drawerKeys');
const drawerRecipe = document.getElementById('drawerRecipe');
const drawerCode = document.getElementById('drawerCode');
const drawerCopy = document.getElementById('drawerCopy');
const drawerClose = document.getElementById('drawerClose');
const toastEl = document.getElementById('toast');
const progressEl = document.getElementById('progress');

const instances = new Map();
const cards = [];
const TOTAL = components.length;

const STACK_LABELS = {
  htmlCssJs: 'HTML + CSS + JS',
  tailwind: 'Tailwind',
  react: 'React / JSX'
};

const groupIdOf = (name) => {
  const found = groups.find((group) => group.name === name);
  return found ? found.id : 'a';
};
const pad = (n) => String(n).padStart(2, '0');

let filtering = { group: 'all', q: '' };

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

/* ---------- group sections ---------- */

const sectionMap = new Map();
/* The static skeleton in index.html reserves the exact group and card height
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
  count.textContent = '6 modules';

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
  const key = groupIdOf(meta.group);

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
  grp.textContent = meta.group;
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

  const entry = { card, slug: meta.slug, mountEl, stage, mod, key, pinned: false };

  reset.addEventListener('click', () => {
    entry.pinned = true;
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

/* ---------- mount lifecycle ---------- */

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
  entry.pinned = true;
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

let observer = null;

const inViewport = (card) => {
  const rect = card.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
};
const isNear = (card) => {
  const rect = card.getBoundingClientRect();
  return rect.bottom > -160 && rect.top < window.innerHeight + 160;
};
/* Five live cards on desktop, three on a phone: enough to keep a row of
   previews running either side of the fold, never enough to stack a dozen
   rAF loops on a small device. */
const MAX_LIVE = () => (window.innerWidth < 760 ? 3 : 5);

function evictFarthest() {
  const live = cards.filter((entry) => instances.has(entry.slug) && !entry.pinned);
  const offscreen = live.filter((entry) => !inViewport(entry.card));
  const candidates = offscreen.length ? offscreen : live;
  if (!candidates.length) return false;
  const mid = window.innerHeight / 2;
  let worst = candidates[0];
  let best = -1;
  candidates.forEach((entry) => {
    const rect = entry.card.getBoundingClientRect();
    const distance = Math.abs(rect.top + rect.height / 2 - mid);
    if (distance > best) { best = distance; worst = entry; }
  });
  destroyCard(worst.slug);
  return true;
}

let sweepQueued = false;
function sweep() {
  sweepQueued = false;
  const mid = window.innerHeight / 2;
  const waiting = cards
    .filter((entry) => !entry.card.hidden && !instances.has(entry.slug) && isNear(entry.card))
    .map((entry) => {
      const rect = entry.card.getBoundingClientRect();
      return { entry, distance: Math.abs(rect.top + rect.height / 2 - mid) };
    })
    .sort((a, b) => a.distance - b.distance);

  waiting.forEach(({ entry }) => {
    while (instances.size >= MAX_LIVE()) {
      if (!evictFarthest()) return;
    }
    mountOne(entry);
  });
}
function scheduleSweep() {
  if (sweepQueued) return;
  sweepQueued = true;
  window.requestAnimationFrame(sweep);
}
window.addEventListener('scroll', scheduleSweep, { passive: true });
window.addEventListener('resize', scheduleSweep);

function watchCards() {
  if (!('IntersectionObserver' in window)) {
    mountAll();
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((item) => {
        const entry = cards.find((card) => card.card === item.target);
        if (!entry) return;
        if (item.isIntersecting) {
          if (entry.card.hidden || instances.has(entry.slug)) return;
          if (instances.size >= MAX_LIVE() && !evictFarthest()) return;
          mountOne(entry);
        } else if (!entry.pinned && instances.has(entry.slug) && !isNear(entry.card)) {
          destroyCard(entry.slug);
        }
      });
    },
    { rootMargin: '320px 0px' }
  );
  cards.forEach((entry) => observer.observe(entry.card));
}

/* ---------- filtering ---------- */

function matches(entry) {
  const meta = entry.mod.meta;
  if (filtering.group !== 'all' && entry.key !== filtering.group) return false;
  if (!filtering.q) return true;
  const hay = [
    meta.name, meta.slug, meta.blurb, meta.group, meta.hint || '',
    meta.use || '', meta.pairing || '', meta.keyboard || ''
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
    else shown += 1;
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
      '<h2>No module with that name or use case.</h2><p>Try a shorter word, or clear the family filter.</p>' +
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
  if (observer) cards.forEach((entry) => observer.observe(entry.card));
  window.setTimeout(() => {
    cards.forEach((entry) => {
      if (entry.card.hidden) return;
      const rect = entry.card.getBoundingClientRect();
      if (rect.top < window.innerHeight + 320 && rect.bottom > -320) mountOne(entry);
    });
    scheduleSweep();
  }, 60);
}

function syncPills() {
  filtersEl.querySelectorAll('.pill').forEach((pill) => {
    pill.setAttribute('aria-pressed', pill.dataset.filter === filtering.group ? 'true' : 'false');
  });
}

filtersEl.addEventListener('click', (event) => {
  const pill = event.target.closest('.pill');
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
if (filtersFind) filtersFind.addEventListener('click', focusSearch);

document.addEventListener('keydown', (event) => {
  const tag = document.activeElement ? document.activeElement.tagName : '';
  const typing = tag === 'INPUT' || tag === 'TEXTAREA';
  if (event.key === '/' && !typing && !drawer.classList.contains('is-open')) {
    event.preventDefault();
    focusSearch();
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
  drawerSlug.textContent = 'modules/' + meta.slug + '.json';
  if (drawerUse) drawerUse.textContent = meta.use + ' — ' + meta.pairing;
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

/* ---------- boot ---------- */

components.forEach((mod, index) => buildCard(mod, index));
watchCards();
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
  get activeStack() { return activeStack; }
};
