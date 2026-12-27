/* ============================================================================
   ATELIER KIRO · stocks.js
   Format filter, shelf sort and the 3D spec flip on the stock room cards.
   ========================================================================== */
(function () {
  'use strict';

  var grid = document.querySelector('[data-grid]');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.stock'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var countOut = document.querySelector('[data-count-shown]');
  var sort = document.querySelector('[data-sort]');
  var active = 'all';

  // remember the hand-arranged shelf order once
  cards.forEach(function (card, i) {
    card.dataset.index = String(i);
  });

  function sound(kind) {
    if (window.kiroSound) window.kiroSound.click(kind || 'relay');
  }

  /* ---------------------------------------------------------------- filter -- */
  function applyFilter() {
    var shown = 0;
    cards.forEach(function (card) {
      var match = active === 'all' || card.dataset.kind === active;
      card.hidden = !match;
      if (!match) closeCard(card, false);
      if (match) shown++;
    });
    if (countOut) countOut.textContent = String(shown);
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      active = chip.getAttribute('data-filter');
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      applyFilter();
      sound('relay');
    });
  });

  /* ------------------------------------------------------------------ sort -- */
  function applySort() {
    var mode = sort ? sort.value : 'shelf';
    var ordered = cards.slice().sort(function (a, b) {
      if (mode === 'speed') {
        return parseFloat(a.dataset.speed) - parseFloat(b.dataset.speed);
      }
      if (mode === 'price') {
        return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
      }
      return parseInt(a.dataset.index, 10) - parseInt(b.dataset.index, 10);
    });
    ordered.forEach(function (card) {
      grid.appendChild(card);
    });
  }
  if (sort) {
    sort.addEventListener('change', function () {
      applySort();
      sound('relay');
    });
  }

  /* ------------------------------------------------------------------ flip -- */
  function closeCard(card, focus) {
    card.classList.remove('is-open');
    var hit = card.querySelector('[data-flip]');
    if (hit) hit.setAttribute('aria-expanded', 'false');
    if (focus && hit) hit.focus({ preventScroll: true });
  }

  function openCard(card) {
    cards.forEach(function (other) {
      if (other !== card) closeCard(other, false);
    });
    card.classList.add('is-open');
    var hit = card.querySelector('[data-flip]');
    if (hit) hit.setAttribute('aria-expanded', 'true');
    var close = card.querySelector('[data-close]');
    if (close) {
      // let the flip start before the focus ring lands on the back face
      window.setTimeout(function () {
        close.focus({ preventScroll: true });
      }, 120);
    }
    sound('shutter');
  }

  cards.forEach(function (card) {
    var hit = card.querySelector('[data-flip]');
    var close = card.querySelector('[data-close]');
    if (hit) {
      hit.addEventListener('click', function () {
        if (card.classList.contains('is-open')) closeCard(card, true);
        else openCard(card);
      });
    }
    if (close) {
      close.addEventListener('click', function () {
        closeCard(card, true);
      });
    }
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && card.classList.contains('is-open')) {
        e.preventDefault();
        closeCard(card, true);
      }
    });
  });

  /* ------------------------------------------------------------- deep link -- */
  function openFromHash() {
    var id = (window.location.hash || '').replace('#', '');
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    var card = target.closest('.stock');
    if (!card) return;
    openCard(card);
    card.scrollIntoView({ block: 'center', behavior: 'auto' });
  }
  window.addEventListener('hashchange', openFromHash);

  applyFilter();
  openFromHash();
})();
