/* ==========================================================================
   LYRA & LENS — folios.js
   Category filters on the contact-sheet grid and the 3D flip on each sheet.
   ========================================================================== */
(function () {
  'use strict';

  var grid = document.querySelector('[data-grid]');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.sheet'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var countEl = document.querySelector('[data-count]');
  var total = cards.length;

  function closeAll(except) {
    cards.forEach(function (card) {
      if (card === except) return;
      card.classList.remove('is-flipped');
      var btn = card.querySelector('.sheet__flip');
      if (btn) {
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', 'Flip contact sheet ' + (card.getAttribute('data-title') || ''));
      }
    });
  }

  function setFilter(cat) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = cat === 'all' || card.getAttribute('data-cat') === cat;
      card.hidden = !match;
      if (match) {
        shown++;
        card.style.animation = 'none';
        // restart the entry animation so filtering reads as a new sheet set
        void card.offsetWidth;
        card.style.animation = '';
      }
      card.classList.remove('is-flipped');
      var btn = card.querySelector('.sheet__flip');
      if (btn) {
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', 'Flip contact sheet ' + (card.getAttribute('data-title') || ''));
      }
    });
    if (countEl) countEl.textContent = String(shown);
    filters.forEach(function (f) {
      f.setAttribute('aria-pressed', f.getAttribute('data-filter') === cat ? 'true' : 'false');
    });
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setFilter(btn.getAttribute('data-filter'));
    });
  });

  cards.forEach(function (card) {
    var flipBtn = card.querySelector('.sheet__flip');
    var title = card.getAttribute('data-title') || '';
    if (!flipBtn) return;

    function toggle(force) {
      var next = typeof force === 'boolean' ? force : !card.classList.contains('is-flipped');
      if (next) closeAll(card);
      card.classList.toggle('is-flipped', next);
      flipBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
      flipBtn.setAttribute('aria-label', (next ? 'Close contact sheet ' : 'Flip contact sheet ') + title);
    }

    flipBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggle();
    });

    var front = card.querySelector('.sheet__face--front');
    if (front) {
      front.addEventListener('click', function () {
        if (!card.classList.contains('is-flipped')) toggle(true);
      });
    }

    card.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && card.classList.contains('is-flipped')) {
        toggle(false);
        flipBtn.focus();
      }
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = cards.filter(function (c) { return c.classList.contains('is-flipped'); });
    if (!open.length) return;
    open.forEach(function (card) {
      card.classList.remove('is-flipped');
      var btn = card.querySelector('.sheet__flip');
      if (btn) {
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', 'Flip contact sheet ' + (card.getAttribute('data-title') || ''));
        btn.focus();
      }
    });
  });

  // stamp the roll number onto each foil back, lifted from the front label
  cards.forEach(function (card) {
    var label = card.querySelector('.sheet__top span');
    var back = card.querySelector('.sheet__face--back');
    if (!label || !back || back.querySelector('.sheet__stamp')) return;
    var num = (label.textContent.match(/\d+/) || [''])[0];
    if (!num) return;
    var stamp = document.createElement('span');
    stamp.className = 'sheet__stamp';
    stamp.setAttribute('aria-hidden', 'true');
    stamp.textContent = num;
    back.appendChild(stamp);
  });

  setFilter('all');
})();
