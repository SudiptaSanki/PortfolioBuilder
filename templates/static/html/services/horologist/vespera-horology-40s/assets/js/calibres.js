/* ==========================================================================
   VESPERA CHRONO — calibres.js
   Search, family filters, sorting and the 3D movement-spec backs.
   ========================================================================== */
(function () {
  'use strict';
  var grid = document.getElementById('grid');
  if (!grid) return;
  var cards = [].slice.call(grid.querySelectorAll('.cal'));
  var q = document.getElementById('q');
  var wrap = document.getElementById('searchWrap');
  var qClear = document.getElementById('qClear');
  var famBtns = [].slice.call(document.querySelectorAll('.fam button'));
  var sort = document.getElementById('sort');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var total = cards.length;
  var state = { fam: 'all', query: '', sort: 'year-desc' };

  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function haystack(c) {
    return norm(c.dataset.name + ' ' + c.dataset.family + ' ' + c.dataset.year + ' ' +
      c.dataset.beat + ' vph ' + c.dataset.jewels + ' jewels ' + c.dataset.lines + ' ligne');
  }

  function sortCards(mode) {
    var key, dir;
    switch (mode) {
      case 'year-asc': key = 'year'; dir = 1; break;
      case 'beat-desc': key = 'beat'; dir = -1; break;
      case 'jewels-desc': key = 'jewels'; dir = -1; break;
      case 'lines-asc': key = 'lines'; dir = 1; break;
      default: key = 'year'; dir = -1;
    }
    cards.slice().sort(function (a, b) {
      var av = parseFloat(a.dataset[key]) || 0;
      var bv = parseFloat(b.dataset[key]) || 0;
      if (av === bv) return (a.dataset.name > b.dataset.name ? 1 : -1);
      return (av - bv) * dir;
    }).forEach(function (c) { grid.appendChild(c); });
  }

  function apply() {
    var shown = 0;
    cards.forEach(function (c) {
      var famOk = state.fam === 'all' || c.dataset.family === state.fam;
      var qOk = !state.query || haystack(c).indexOf(state.query) !== -1;
      var on = famOk && qOk;
      c.hidden = !on;
      if (on) shown++;
      if (!on && c.dataset.flipped === '1') flip(c, false);
    });
    sortCards(state.sort);
    famBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.fam === state.fam)); });
    if (count) count.innerHTML = '<b>' + shown + '</b> of ' + total + ' plates';
    if (empty) empty.dataset.show = shown === 0 ? '1' : '0';
    if (wrap) wrap.dataset.fresh = state.query ? '0' : '1';
  }

  /* ------------------------------------------------------------ search */
  if (q) {
    q.addEventListener('input', function () {
      state.query = norm(q.value.trim());
      apply();
    });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && q.value) {
        e.stopPropagation();
        q.value = ''; state.query = ''; apply(); q.focus();
      }
    });
  }
  if (qClear) {
    qClear.addEventListener('click', function () {
      q.value = ''; state.query = ''; apply(); q.focus();
    });
  }

  /* ----------------------------------------------------------- families */
  famBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.fam = b.dataset.fam;
      apply();
    });
  });

  if (sort) {
    sort.addEventListener('change', function () {
      state.sort = sort.value;
      apply();
      window.VSP.toast('Catalogue sorted — ' + sort.options[sort.selectedIndex].text.toLowerCase());
    });
  }

  /* --------------------------------------------------------- flip backs */
  var lastFlipped = null;
  function flip(card, on) {
    var front = card.querySelector('[data-face="front"]');
    var back = card.querySelector('[data-face="back"]');
    var btn = card.querySelector('.cal__flip');
    card.dataset.flipped = on ? '1' : '0';
    btn.setAttribute('aria-expanded', String(on));
    btn.setAttribute('aria-label', (on ? 'Close' : 'Read') + ' the movement spec of ' + card.dataset.name.split(' ')[0]);
    if (on) {
      front.inert = true;
      if (back) back.inert = false;
      lastFlipped = card;
      var close = card.querySelector('.cal__close');
      setTimeout(function () { if (close && on) close.focus({ preventScroll: true }); }, 320);
    } else {
      front.inert = false;
      if (back) back.inert = true;
    }
  }

  cards.forEach(function (card) {
    var btn = card.querySelector('.cal__flip');
    var close = card.querySelector('.cal__close');
    var back = card.querySelector('[data-face="back"]');
    if (back) back.inert = true;
    btn.addEventListener('click', function () {
      flip(card, card.dataset.flipped !== '1');
    });
    if (close) close.addEventListener('click', function () {
      flip(card, false);
      btn.focus({ preventScroll: true });
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = cards.filter(function (c) { return c.dataset.flipped === '1'; });
    if (!open.length) return;
    open.forEach(function (c) { flip(c, false); });
    if (lastFlipped) {
      var b = lastFlipped.querySelector('.cal__flip');
      if (b && b.offsetParent !== null) b.focus({ preventScroll: true });
    }
  });

  /* -------------------------------------------------------------- reset */
  function reset() {
    state = { fam: 'all', query: '', sort: 'year-desc' };
    if (q) q.value = '';
    if (sort) sort.value = 'year-desc';
    apply();
  }
  var r1 = document.getElementById('resetEmpty');
  if (r1) r1.addEventListener('click', function () { reset(); window.VSP.toast('Catalogue reset to all twelve plates'); });

  apply();
})();
