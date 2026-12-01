/* Kairo & Vale — work index */
(() => {
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const grid = $('.work-grid');
const cards = $$('.work-card', grid || document);
const filters = $$('.filter');
const countEl = $('.filter-count [data-visible]');
const emptyEl = $('.empty-state');

function applyFilter(key, opts = {}) {
  if (!grid) return;
  let shown = 0;
  cards.forEach((card) => {
    const cats = (card.dataset.cat || '').split(' ');
    const on = key === 'all' || cats.includes(key);
    card.classList.toggle('is-hidden', !on);
    if (on) shown += 1;
  });
  filters.forEach((f) => {
    const on = f.dataset.filter === key;
    f.setAttribute('aria-pressed', String(on));
  });
  const all = filters.find((f) => f.dataset.filter === 'all');
  if (countEl) countEl.textContent = String(shown).padStart(2, '0');
  if (all && !all.dataset.total) {
    all.dataset.total = String(cards.length);
    const c = $('.c', all);
    if (c) c.textContent = String(cards.length).padStart(2, '0');
  }
  if (emptyEl) emptyEl.classList.toggle('is-on', shown === 0);
  if (!opts.silent && window.history && window.history.replaceState) {
    try {
      const url = new URL(window.location.href);
      if (key === 'all') url.searchParams.delete('filter');
      else url.searchParams.set('filter', key);
      window.history.replaceState({}, '', url);
    } catch (e) {
      /* file:// or a locked history: filtering still works */
    }
  }
  grid.dataset.active = key;
}

filters.forEach((f) => {
  f.addEventListener('click', () => applyFilter(f.dataset.filter || 'all'));
});

const params = new URLSearchParams(window.location.search);
const initial = params.get('filter');
if (initial) {
  const known = filters.some((f) => f.dataset.filter === initial);
  applyFilter(known ? initial : 'all', { silent: true });
} else {
  applyFilter('all', { silent: true });
}

/* project sheet */

cards.forEach((card) => {
  const open = () => {
    if (!window.KAIRO || !window.KAIRO.openProject) return;
    const art = card.querySelector('svg');
    window.KAIRO.openProject({
      title: card.dataset.title,
      client: card.dataset.client || card.dataset.title,
      year: card.dataset.year || '',
      scope: card.dataset.scope || '',
      team: card.dataset.team || '',
      tags: card.dataset.tags || '',
      body: card.dataset.body || '',
      body2: card.dataset.body2 || '',
      art: art ? art.outerHTML : '',
    });
  };
  card.addEventListener('click', (e) => {
    if (e.target.closest('a[href]')) return;
    open();
  });
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });
});

const openSlug = params.get('open');
if (openSlug) {
  const target = cards.find((c) => c.dataset.slug === openSlug);
  if (target) setTimeout(() => target.click(), 350);
}
})();
