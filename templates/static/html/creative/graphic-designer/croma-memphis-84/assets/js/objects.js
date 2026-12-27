/* ==========================================================================
   STUDIO CROMA 84 — objects.js
   Type filter, ordering, and the accessible 3D flip on each catalogue card.
   ========================================================================== */
(function () {
  'use strict';

  var API = window.CRM || {};
  var grid = document.getElementById('grid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var chips = document.querySelectorAll('.chips [data-kind]');
  var count = document.getElementById('catCount');
  var empty = document.getElementById('catEmpty');
  var sort = document.getElementById('sort');

  var visible = cards.slice();

  /* ----------------------------------------------------------- filters */
  function applyKind(kind) {
    visible = [];
    cards.forEach(function (card) {
      var match = kind === 'all' || card.dataset.kind === kind;
      card.hidden = !match;
      if (match) visible.push(card);
    });
    if (count) count.textContent = visible.length + ' of ' + cards.length + ' objects';
    if (empty) empty.dataset.show = visible.length ? '0' : '1';
  }

  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      Array.prototype.forEach.call(chips, function (c) { c.setAttribute('aria-pressed', 'false'); });
      chip.setAttribute('aria-pressed', 'true');
      applyKind(chip.dataset.kind);
      if (API.pluck) API.pluck(392, { gain: 0.11, dur: 0.26 });
      if (API.toast) API.toast('Catalogue · ' + chip.textContent.replace(/\s+/g, ' ').trim());
    });
  });

  /* ------------------------------------------------------------- order */
  function sortBy(mode) {
    var sorted = cards.slice().sort(function (a, b) {
      if (mode === 'year') return Number(b.dataset.year) - Number(a.dataset.year) || Number(a.dataset.code) - Number(b.dataset.code);
      if (mode === 'type') return a.dataset.kind.localeCompare(b.dataset.kind) || Number(a.dataset.code) - Number(b.dataset.code);
      return Number(a.dataset.code) - Number(b.dataset.code);
    });
    sorted.forEach(function (card) { grid.appendChild(card); });
    cards = sorted;
    var pressed = document.querySelector('.chips [data-kind][aria-pressed="true"]');
    applyKind(pressed ? pressed.dataset.kind : 'all');
  }
  if (sort) {
    sort.addEventListener('change', function () {
      sortBy(sort.value);
      if (API.pluck) API.pluck(330, { gain: 0.1, dur: 0.24 });
    });
  }

  /* -------------------------------------------------------------- flip */
  function setFlipped(card, flipped) {
    var front = card.querySelector('.card__front');
    var back = card.querySelector('.card__back');
    var frontBtn = front.querySelector('.card__flip');
    var backBtn = back.querySelector('.card__flip');
    card.classList.toggle('is-flipped', flipped);
    front.setAttribute('aria-hidden', flipped ? 'true' : 'false');
    back.setAttribute('aria-hidden', flipped ? 'false' : 'true');
    if (frontBtn) {
      frontBtn.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      frontBtn.tabIndex = flipped ? -1 : 0;
    }
    if (backBtn) {
      backBtn.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      backBtn.tabIndex = flipped ? 0 : -1;
    }
  }

  cards.forEach(function (card) {
    var frontBtn = card.querySelector('.card__front .card__flip');
    var backBtn = card.querySelector('.card__back .card__flip');
    setFlipped(card, false);

    function toggle() {
      var willFlip = !card.classList.contains('is-flipped');
      cards.forEach(function (other) { if (other !== card) setFlipped(other, false); });
      setFlipped(card, willFlip);
      if (API.pluck) API.pluck(willFlip ? 587.33 : 440, { gain: 0.1, dur: 0.3, ratio: 1.5 });
      if (willFlip) {
        var name = card.querySelector('.card__name').textContent;
        if (API.toast) API.toast('Specifications · ' + name);
      }
      if (willFlip) {
        setTimeout(function () {
          var b = card.querySelector('.card__back .card__flip');
          if (b && document.activeElement === frontBtn) b.focus({ preventScroll: true });
        }, 30);
      } else if (document.activeElement === backBtn) {
        frontBtn.focus({ preventScroll: true });
      }
    }

    if (frontBtn) frontBtn.addEventListener('click', toggle);
    if (backBtn) backBtn.addEventListener('click', toggle);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var flipped = grid.querySelector('.card.is-flipped');
    if (!flipped) return;
    setFlipped(flipped, false);
    var btn = flipped.querySelector('.card__front .card__flip');
    if (btn) btn.focus({ preventScroll: true });
  });

  applyKind('all');
  if (sort) sort.value = 'code';
})();
