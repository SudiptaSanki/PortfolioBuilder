/* seminars.html — field filters, free-text search, 3D flip reading-list cards */

(() => {
  'use strict';
  const doc = document;

  const cards = Array.from(doc.querySelectorAll('[data-card]'));
  const filterBtns = Array.from(doc.querySelectorAll('[data-filter]'));
  const searchInput = doc.querySelector('[data-search]');
  const countEl = doc.querySelector('[data-count]');
  const emptyEl = doc.querySelector('[data-empty]');
  const resetBtns = Array.from(doc.querySelectorAll('[data-reset]'));

  const state = { filter: 'all', query: '' };

  const haystack = new Map(
    cards.map((c) => [c, ((c.dataset.search || '') + ' ' + c.textContent).toLowerCase().replace(/\s+/g, ' ')])
  );

  function setFlipped(card, flipped, focusTarget) {
    const back = card.querySelector('[data-back]');
    card.classList.toggle('is-flipped', flipped);
    if (back) back.inert = !flipped;
    card.querySelectorAll('[data-flip]').forEach((b) => b.setAttribute('aria-expanded', flipped ? 'true' : 'false'));
    if (focusTarget) {
      const btns = card.querySelectorAll('[data-flip]');
      const target = flipped ? btns[btns.length - 1] : btns[0];
      if (target) setTimeout(() => target.focus({ preventScroll: true }), 420);
    }
  }

  function unflipAll(except) {
    cards.forEach((c) => {
      if (c !== except && c.classList.contains('is-flipped')) setFlipped(c, false, null);
    });
  }

  function applyFilters() {
    const terms = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    cards.forEach((card) => {
      const hay = haystack.get(card) || '';
      const fieldOk = state.filter === 'all' || card.dataset.cat === state.filter;
      const searchOk = terms.every((t) => hay.includes(t));
      const show = fieldOk && searchOk;
      card.hidden = !show;
      if (show) visible += 1;
      else if (card.classList.contains('is-flipped')) setFlipped(card, false, null);
    });
    if (countEl) countEl.textContent = `${visible} seminar${visible === 1 ? '' : 's'}`;
    if (emptyEl) emptyEl.classList.toggle('is-on', visible === 0);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value;
      applyFilters();
    });
  }

  function resetAll() {
    state.filter = 'all';
    state.query = '';
    if (searchInput) searchInput.value = '';
    filterBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === 'all' ? 'true' : 'false'));
    applyFilters();
  }
  resetBtns.forEach((b) => b.addEventListener('click', resetAll));

  // flip interaction
  cards.forEach((card) => {
    card.querySelectorAll('[data-flip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const flipped = card.classList.contains('is-flipped');
        if (!flipped) unflipAll(card);
        setFlipped(card, !flipped, true);
      });
    });
  });

  doc.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const flipped = cards.find((c) => c.classList.contains('is-flipped'));
    if (flipped) {
      setFlipped(flipped, false, false);
      const first = flipped.querySelector('[data-flip]');
      if (first) first.focus({ preventScroll: true });
    }
  });

  applyFilters();
})();
