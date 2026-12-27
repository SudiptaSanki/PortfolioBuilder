/* Bar Kissa 77 — pressings: search, genre chips, sort, 3D flip sleeve notes */
(function () {
  'use strict';

  var grid = document.querySelector('[data-lp-grid]');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.lp'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-genre-filter]'));
  var searchInput = document.querySelector('[data-search-input]');
  var sortSelect = document.querySelector('[data-sort-select]');
  var countEl = document.querySelector('[data-count]');
  var emptyEl = document.querySelector('[data-empty]');
  var resetBtn = document.querySelector('[data-reset]');
  var state = { genre: 'all', q: '', sort: 'cat' };

  function apply() {
    var q = state.q.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var genreOk = state.genre === 'all' || card.getAttribute('data-genre') === state.genre;
      var qOk = !q || (card.getAttribute('data-search') || '').indexOf(q) !== -1;
      var show = genreOk && qOk;
      card.hidden = !show;
      if (show) visible++;
    });

    // sort visible/all cards in DOM
    var sorted = cards.slice().sort(function (a, b) {
      if (state.sort === 'cat') return a.getAttribute('data-cat').localeCompare(b.getAttribute('data-cat'));
      if (state.sort === 'year-asc') return (+a.getAttribute('data-year') - +b.getAttribute('data-year')) || a.getAttribute('data-cat').localeCompare(b.getAttribute('data-cat'));
      if (state.sort === 'year-desc') return (+b.getAttribute('data-year') - +a.getAttribute('data-year')) || a.getAttribute('data-cat').localeCompare(b.getAttribute('data-cat'));
      if (state.sort === 'spins') return (+b.getAttribute('data-spins') - +a.getAttribute('data-spins')) || a.getAttribute('data-cat').localeCompare(b.getAttribute('data-cat'));
      return 0;
    });
    sorted.forEach(function (c) { grid.appendChild(c); });

    if (countEl) countEl.innerHTML = 'Showing <b>' + visible + '</b> of ' + cards.length + ' pressings';
    if (emptyEl) emptyEl.hidden = visible !== 0;
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-genre-filter') === state.genre ? 'true' : 'false'); });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.genre = chip.getAttribute('data-genre-filter');
      apply();
    });
  });
  if (searchInput) {
    searchInput.addEventListener('input', function () { state.q = searchInput.value; apply(); });
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', function () { state.sort = sortSelect.value; apply(); });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.genre = 'all'; state.q = ''; state.sort = 'cat';
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'cat';
      apply();
      if (searchInput) searchInput.focus();
    });
  }

  /* flip sleeve notes */
  function flip(card, on) {
    var front = card.querySelector('.lp__face--front');
    var back = card.querySelector('.lp__face--back');
    var flipBtn = card.querySelector('[data-flip]');
    card.classList.toggle('is-flipped', on);
    if (front) front.inert = on;
    if (back) back.inert = !on;
    if (flipBtn) flipBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  grid.addEventListener('click', function (e) {
    var flipBtn = e.target.closest('[data-flip]');
    if (flipBtn) {
      var card = flipBtn.closest('.lp');
      flip(card, true);
      var closeBtn = card.querySelector('[data-unflip]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
      return;
    }
    var unflip = e.target.closest('[data-unflip]');
    if (unflip) {
      var c2 = unflip.closest('.lp');
      flip(c2, false);
      var fb = c2.querySelector('[data-flip]');
      if (fb) fb.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var flipped = grid.querySelector('.lp.is-flipped');
    if (!flipped) return;
    flip(flipped, false);
    var fb = flipped.querySelector('[data-flip]');
    if (fb) fb.focus({ preventScroll: true });
  });

  apply();
})();
