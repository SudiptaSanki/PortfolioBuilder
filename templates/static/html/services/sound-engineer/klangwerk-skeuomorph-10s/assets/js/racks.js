/* ==========================================================================
   racks.js — filter chips + search + count + empty state, 3D flip with
   schematic backs, Escape handling, deep-link hash flip
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var grid = d.querySelector('[data-cards]');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.rack-card'));
  var chips = Array.prototype.slice.call(d.querySelectorAll('[data-filter]'));
  var search = d.querySelector('[data-search]');
  var clearBtn = d.querySelector('[data-search-clear]');
  var countEl = d.querySelector('[data-count]');
  var emptyEl = d.querySelector('[data-empty]');
  var emptyText = d.querySelector('[data-empty-text]');
  var resetBtn = d.querySelector('[data-reset]');

  var state = { filter: 'all', query: '' };
  var lastFlipped = null;

  function norm(s) {
    s = (s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    return s.replace(/ß/g, 'ss');
  }

  function setFlip(card, on, focusTarget) {
    var inner = card.querySelector('.rack-card__inner');
    var front = card.querySelector('[data-face="front"]');
    var back = card.querySelector('[data-face="back"]');
    var flipBtn = card.querySelector('[data-flip]');
    var closeBtn = card.querySelector('[data-unflip]');
    card.classList.toggle('is-flipped', on);
    if (flipBtn) flipBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (front && 'inert' in front) front.inert = on;
    if (back && 'inert' in back) back.inert = !on;
    if (on) lastFlipped = card;
    if (focusTarget === 'back' && closeBtn) closeBtn.focus();
    if (focusTarget === 'front' && flipBtn) flipBtn.focus();
    if (!inner) return;
  }

  function closeAllExcept(card) {
    cards.forEach(function (c) {
      if (c !== card && c.classList.contains('is-flipped')) setFlip(c, false);
    });
  }

  cards.forEach(function (card) {
    var flipBtn = card.querySelector('[data-flip]');
    var closeBtn = card.querySelector('[data-unflip]');
    var back = card.querySelector('[data-face="back"]');
    var front = card.querySelector('[data-face="front"]');
    if (front && 'inert' in front) front.inert = false;
    if (back && 'inert' in back) back.inert = true;
    if (flipBtn) {
      flipBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = card.classList.contains('is-flipped');
        if (isOpen) { setFlip(card, false, 'front'); }
        else { closeAllExcept(card); setFlip(card, true, 'back'); }
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setFlip(card, false, 'front');
      });
    }
  });

  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = cards.filter(function (c) { return c.classList.contains('is-flipped'); });
    if (!open.length) return;
    open.forEach(function (c) { setFlip(c, false); });
    if (lastFlipped && !lastFlipped.hidden) {
      var b = lastFlipped.querySelector('[data-flip]');
      if (b) b.focus();
    }
  });

  function apply() {
    var q = norm(state.query.trim());
    var visible = 0;
    cards.forEach(function (card) {
      var catOk = state.filter === 'all' || card.getAttribute('data-cat') === state.filter;
      var hay = norm(card.getAttribute('data-name') || '');
      var queryOk = !q || hay.indexOf(q) !== -1;
      var match = catOk && queryOk;
      card.hidden = !match;
      if (!match && card.classList.contains('is-flipped')) setFlip(card, false);
      if (match) visible++;
    });
    if (countEl) {
      if (q || state.filter !== 'all') countEl.textContent = 'Zeige ' + visible + ' von ' + cards.length + ' Modulen';
      else countEl.textContent = cards.length + ' von ' + cards.length + ' Modulen';
    }
    if (clearBtn) clearBtn.hidden = !state.query;
    if (emptyEl) {
      emptyEl.hidden = visible !== 0;
      if (emptyText && visible === 0) {
        emptyText.textContent = 'Für „' + state.query.trim() + '“ hat das Register nichts gefunden. Setz den Filter zurück oder such nach einem anderen Begriff.';
      }
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.filter = chip.getAttribute('data-filter') || 'all';
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  });

  if (search) {
    search.addEventListener('input', function () {
      state.query = search.value;
      apply();
    });
  }
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      if (search) { search.value = ''; search.focus(); }
      state.query = '';
      apply();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.filter = 'all';
      state.query = '';
      if (search) search.value = '';
      chips.forEach(function (c) {
        var on = c.getAttribute('data-filter') === 'all';
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  }

  apply();

  /* deep link: racks.html#m-11 scrolls to the card and flips it */
  function openHash() {
    var id = (location.hash || '').replace('#', '');
    if (!id) return;
    var el = d.getElementById(id);
    if (!el || !el.classList.contains('rack-card') || el.hidden) return;
    el.scrollIntoView({ block: 'center', behavior: 'auto' });
    closeAllExcept(el);
    setFlip(el, true);
  }
  window.addEventListener('hashchange', openHash);
  if (location.hash) {
    window.setTimeout(openHash, 260);
  }
})();
