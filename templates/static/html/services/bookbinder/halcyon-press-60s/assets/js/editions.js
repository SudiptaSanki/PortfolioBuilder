/* Halcyon Press — editions: filtering, ordering and the flip colophons */

(function () {
  'use strict';

  var list = document.getElementById('plates');
  if (!list) return;

  var items = Array.prototype.slice.call(list.querySelectorAll('.plate-item'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-series]'));
  var inPrintBtn = document.getElementById('in-print-only');
  var search = document.getElementById('deck-search');
  var sortSel = document.getElementById('deck-sort');
  var countEl = document.getElementById('deck-count');
  var empty = document.getElementById('deck-empty');
  var reset = document.getElementById('deck-reset');

  var state = { series: 'all', inPrint: false, q: '', sort: 'new' };
  var total = items.length;

  function matches(el) {
    if (state.series !== 'all' && el.dataset.series !== state.series) return false;
    if (state.inPrint && el.dataset.state === 'out') return false;
    if (state.q) {
      var hay = (el.dataset.title + ' ' + el.dataset.series).toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function sorter(a, b) {
    if (state.sort === 'old') return Number(a.dataset.year) - Number(b.dataset.year);
    if (state.sort === 'price') return Number(a.dataset.price) - Number(b.dataset.price);
    if (state.sort === 'title') return a.dataset.title.localeCompare(b.dataset.title);
    return Number(b.dataset.year) - Number(a.dataset.year) || a.dataset.title.localeCompare(b.dataset.title);
  }

  function order() {
    items.slice().sort(sorter).forEach(function (el) { list.appendChild(el); });
  }

  function closeAllFlips() {
    items.forEach(function (el) {
      if (!el.classList.contains('is-flipped')) return;
      el.classList.remove('is-flipped');
      var btn = el.querySelector('[data-flip]');
      var back = el.querySelector('.face--back');
      var front = el.querySelector('.face--front');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (back) back.setAttribute('inert', '');
      if (front) front.removeAttribute('inert');
    });
  }

  function apply() {
    var shown = 0;
    items.forEach(function (el) {
      var ok = matches(el);
      el.hidden = !ok;
      if (ok) shown++;
    });
    if (shown !== total) closeAllFlips();
    if (countEl) countEl.textContent = shown + ' of ' + total + ' plates';
    if (empty) empty.classList.toggle('is-on', shown === 0);
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.series = chip.dataset.series;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      apply();
    });
  });

  if (inPrintBtn) {
    inPrintBtn.addEventListener('click', function () {
      state.inPrint = !state.inPrint;
      inPrintBtn.setAttribute('aria-pressed', state.inPrint ? 'true' : 'false');
      apply();
    });
  }

  if (search) {
    search.addEventListener('input', function () {
      state.q = search.value.trim().toLowerCase();
      apply();
    });
  }

  if (sortSel) {
    sortSel.addEventListener('change', function () {
      state.sort = sortSel.value;
      order();
      apply();
    });
  }

  if (reset) {
    reset.addEventListener('click', function () {
      state.series = 'all';
      state.inPrint = false;
      state.q = '';
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.series === 'all' ? 'true' : 'false'); });
      if (inPrintBtn) inPrintBtn.setAttribute('aria-pressed', 'false');
      if (search) search.value = '';
      apply();
    });
  }

  /* ---- flip colophons ---- */
  items.forEach(function (item) {
    var flip = item.querySelector('[data-flip]');
    var backBtn = item.querySelector('[data-unflip]');
    var front = item.querySelector('.face--front');
    var back = item.querySelector('.face--back');

    if (flip) {
      flip.addEventListener('click', function () {
        closeAllFlips();
        item.classList.add('is-flipped');
        flip.setAttribute('aria-expanded', 'true');
        if (front) front.setAttribute('inert', '');
        if (back) back.removeAttribute('inert');
        window.setTimeout(function () { if (backBtn) backBtn.focus(); }, 260);
      });
    }

    if (backBtn) {
      backBtn.addEventListener('click', function () {
        item.classList.remove('is-flipped');
        if (flip) flip.setAttribute('aria-expanded', 'false');
        if (front) front.removeAttribute('inert');
        if (back) back.setAttribute('inert', '');
        window.setTimeout(function () { if (flip) flip.focus(); }, 40);
      });
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = items.filter(function (el) { return el.classList.contains('is-flipped'); });
    if (!open.length) return;
    var first = open[0];
    closeAllFlips();
    var flip = first.querySelector('[data-flip]');
    if (flip) flip.focus();
  });

  order();
  apply();
})();
