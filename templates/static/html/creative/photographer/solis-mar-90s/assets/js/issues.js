/* ==========================================================================
   issues.js — archive filters, 3D flip cards, copy-order toast
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var cards = Array.prototype.slice.call(d.querySelectorAll('[data-cards] .card'));
  var chips = Array.prototype.slice.call(d.querySelectorAll('[data-filter]'));
  var countEl = d.querySelector('[data-count]');
  var nameEl = d.querySelector('[data-filter-name]');
  var toast = d.querySelector('[data-toast]');
  var toastTimer = null;
  var lastFlipped = null;

  var NAMES = {
    all: 'everything', zine: 'zines only', print: 'prints only',
    surf: 'surf plates', skate: 'skate plates', press: 'press work'
  };

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.setAttribute('data-show', 'true');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.removeAttribute('data-show'); }, 2600);
  }

  /* ---------------- filters ---------------- */
  function apply(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var type = card.getAttribute('data-type');
      var tag = card.getAttribute('data-tag');
      var on = filter === 'all' || filter === type || filter === tag;
      card.hidden = !on;
      if (on) shown++;
      if (!on && card.classList.contains('is-flipped')) unflip(card, false);
    });
    chips.forEach(function (c) {
      c.setAttribute('aria-pressed', c.getAttribute('data-filter') === filter ? 'true' : 'false');
    });
    if (countEl) countEl.textContent = String(shown);
    if (nameEl) nameEl.textContent = NAMES[filter] || filter;
    if (window.SMsfx) window.SMsfx();
    if (shown === 0) showToast('Nothing in that drawer yet');
  }
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () { apply(chip.getAttribute('data-filter')); });
  });

  /* ---------------- flip ---------------- */
  function unflip(card, focusBack) {
    card.classList.remove('is-flipped');
    var open = card.querySelector('.card-open');
    if (open) {
      open.setAttribute('aria-expanded', 'false');
      if (focusBack) open.focus();
    }
    if (lastFlipped === card) lastFlipped = null;
  }

  cards.forEach(function (card) {
    var open = card.querySelector('.card-open');
    var back = card.querySelector('.card-back');
    var close = card.querySelector('[data-flip-back]');
    if (!open) return;

    open.addEventListener('click', function () {
      var willFlip = !card.classList.contains('is-flipped');
      if (willFlip) {
        card.classList.add('is-flipped');
        open.setAttribute('aria-expanded', 'true');
        lastFlipped = card;
        if (window.SMsfx) window.SMsfx();
        window.setTimeout(function () {
          var target = back && back.querySelector('[data-flip-back]');
          if (target) target.focus();
        }, 460);
      } else {
        unflip(card, true);
      }
    });

    if (close) {
      close.addEventListener('click', function () { unflip(card, true); });
    }
  });

  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (lastFlipped && lastFlipped.classList.contains('is-flipped')) {
      unflip(lastFlipped, true);
    }
  });

  /* ---------------- copy order lines ---------------- */
  d.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      window.SMcopy(text).then(function (ok) {
        showToast(ok ? 'Order line copied' : 'Copy failed — select and copy');
      });
    });
  });
})();
