/* ============================================================
   machines.js — catalogue filtering, sorting, 3D spec flips.
   ============================================================ */
(() => {
  'use strict';
  const grid = document.getElementById('machines');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.machine')];
  const chips = [...document.querySelectorAll('[data-filter]')];
  const search = document.getElementById('cat-search');
  const sortSel = document.getElementById('cat-sort');
  const countEl = document.getElementById('cat-count');
  const empty = document.getElementById('cat-empty');
  const reset = document.getElementById('cat-reset');

  let filter = 'all';
  let query = '';

  const apply = () => {
    let shown = 0;
    cards.forEach((card) => {
      const okCat = filter === 'all' || card.dataset.cat === filter;
      const hay = (card.dataset.keywords + ' ' + card.textContent).toLowerCase();
      const okQuery = !query || hay.includes(query);
      const show = okCat && okQuery;
      card.classList.toggle('hidden-card', !show);
      if (show) shown++;
      if (!show) closeCard(card, false);
    });
    if (countEl) countEl.innerHTML = `<b>${shown}</b> di ${cards.length}`;
    if (empty) empty.classList.toggle('is-on', shown === 0);
  };

  chips.forEach((chip) => chip.addEventListener('click', () => {
    filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
    apply();
  }));

  if (search) {
    search.addEventListener('input', () => {
      query = search.value.trim().toLowerCase();
      apply();
    });
  }

  if (sortSel) {
    sortSel.addEventListener('change', () => {
      const [key, dir] = sortSel.value.split('-');
      const sign = dir === 'desc' ? -1 : 1;
      const ordered = [...cards].sort((a, b) => sign * (Number(a.dataset[key]) - Number(b.dataset[key])));
      ordered.forEach((card) => grid.appendChild(card));
    });
  }

  if (reset) reset.addEventListener('click', () => {
    filter = 'all';
    query = '';
    if (search) search.value = '';
    chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.filter === 'all' ? 'true' : 'false'));
    apply();
    if (search) search.focus();
  });

  /* ---------- flip ---------- */
  const closeCard = (card, restoreFocus = true) => {
    if (!card.classList.contains('is-flipped')) return;
    card.classList.remove('is-flipped');
    const front = card.querySelector('.machine__face--front');
    const back = card.querySelector('.machine__face--back');
    if (front) front.removeAttribute('inert');
    if (back) back.setAttribute('inert', '');
    card.querySelectorAll('[data-flip]').forEach((btn) => {
      const inFront = !!btn.closest('.machine__face--front');
      btn.setAttribute('aria-expanded', 'false');
      if (restoreFocus && inFront) btn.focus({ preventScroll: true });
    });
  };
  const openCard = (card) => {
    cards.forEach((other) => { if (other !== card) closeCard(other, false); });
    card.classList.add('is-flipped');
    const front = card.querySelector('.machine__face--front');
    const back = card.querySelector('.machine__face--back');
    if (front) front.setAttribute('inert', '');
    if (back) back.removeAttribute('inert');
    card.querySelectorAll('[data-flip]').forEach((btn) => btn.setAttribute('aria-expanded', 'true'));
    const closer = back.querySelector('.machine__close');
    if (closer) setTimeout(() => closer.focus({ preventScroll: true }), 260);
    if (window.Bellini && window.Bellini.knock) window.Bellini.knock();
  };

  cards.forEach((card) => {
    card.querySelectorAll('[data-flip]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (card.classList.contains('is-flipped')) closeCard(card); else openCard(card);
      });
    });
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cards.forEach((card) => closeCard(card));
  });

  /* ---------- deep links from the footer / other pages ---------- */
  const jump = () => {
    const id = location.hash.replace('#', '');
    if (!id) return;
    const target = document.getElementById(id);
    if (!target || !target.classList.contains('machine')) return;
    if (target.classList.contains('hidden-card')) {
      filter = 'all'; query = '';
      if (search) search.value = '';
      chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.filter === 'all' ? 'true' : 'false'));
      apply();
    }
    target.classList.add('is-hit');
    setTimeout(() => target.classList.remove('is-hit'), 1400);
    target.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  addEventListener('hashchange', jump);
  setTimeout(jump, 120);

  apply();
})();
