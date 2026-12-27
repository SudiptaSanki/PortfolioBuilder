/* ============================================================
   Sora & Tape — releases.js
   Two-axis filter, live count, empty state, holographic sleeve
   flip with keyboard support and Escape.
   ============================================================ */
(function () {
  'use strict';

  var cards = Array.prototype.slice.call(document.querySelectorAll('#catalogue .rel'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var countEl = document.getElementById('filterCount');
  var resetEl = document.getElementById('filterReset');
  var emptyEl = document.getElementById('empty');
  var state = { format: 'all', genre: 'all' };

  /* ---------- chip counts ---------- */
  var totals = { format: {}, genre: {} };
  cards.forEach(function (card) {
    var f = card.getAttribute('data-format');
    var g = card.getAttribute('data-genre');
    totals.format[f] = (totals.format[f] || 0) + 1;
    totals.genre[g] = (totals.genre[g] || 0) + 1;
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-count]'), function (el) {
    var key = el.getAttribute('data-count');
    if (totals.format[key]) el.textContent = '(' + totals.format[key] + ')';
  });

  /* ---------- filtering ---------- */
  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var okF = state.format === 'all' || card.getAttribute('data-format') === state.format;
      var okG = state.genre === 'all' || card.getAttribute('data-genre') === state.genre;
      var on = okF && okG;
      card.classList.toggle('is-hidden', !on);
      if (on) shown++;
    });
    if (countEl) countEl.innerHTML = '<b>' + shown + '</b> of ' + cards.length + ' titles';
    if (emptyEl) emptyEl.classList.toggle('is-on', shown === 0);
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var axis = chip.getAttribute('data-filter');
      var value = chip.getAttribute('data-value');
      state[axis] = value;
      chips.forEach(function (c) {
        if (c.getAttribute('data-filter') === axis) {
          c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
        }
      });
      apply();
    });
  });

  if (resetEl) {
    resetEl.addEventListener('click', function () {
      state.format = 'all';
      state.genre = 'all';
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', c.getAttribute('data-value') === 'all' ? 'true' : 'false');
      });
      apply();
    });
  }
  apply();

  /* ---------- sleeve flip ---------- */
  function setFlipped(card, on) {
    card.classList.toggle('is-flipped', on);
    var front = card.querySelector('.rel__flip');
    if (front) front.setAttribute('aria-expanded', on ? 'true' : 'false');
  }

  cards.forEach(function (card) {
    var frontBtn = card.querySelector('.rel__flip');
    var backBtn = card.querySelector('.rel__close');
    var face = card.querySelector('.rel__face--front');

    function open() { setFlipped(card, true); if (backBtn) backBtn.focus({ preventScroll: true }); }
    function close() { setFlipped(card, false); if (frontBtn) frontBtn.focus({ preventScroll: true }); }

    if (frontBtn) {
      frontBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (card.classList.contains('is-flipped')) close(); else open();
      });
    }
    if (backBtn) {
      backBtn.addEventListener('click', function (e) { e.stopPropagation(); close(); });
    }
    if (face) {
      face.addEventListener('click', function (e) {
        if (e.target.closest('button')) return;
        open();
      });
    }
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && card.classList.contains('is-flipped')) {
        e.preventDefault();
        close();
      }
    });
  });

  /* ---------- holographic sheen follows the pointer ---------- */
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) {
    cards.forEach(function (card) {
      var face = card.querySelector('.rel__face--front');
      if (!face) return;
      face.addEventListener('mousemove', function (e) {
        var r = face.getBoundingClientRect();
        face.style.setProperty('--fx', ((e.clientX - r.left) / r.width * 100).toFixed(1));
        face.style.setProperty('--fy', ((e.clientY - r.top) / r.height * 100).toFixed(1));
      });
    });
  }

  /* ---------- deep link from the home ledger ---------- */
  function focusHash() {
    var hash = window.location.hash.replace('#', '');
    if (!hash) return;
    var card = document.getElementById(hash);
    if (!card) return;
    window.setTimeout(function () {
      var y = card.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: y, behavior: 'auto' });
      setFlipped(card, true);
      var back = card.querySelector('.rel__close');
      if (back) back.focus({ preventScroll: true });
    }, 120);
  }
  window.addEventListener('hashchange', focusHash);
  focusHash();
})();
