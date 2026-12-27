/* ==========================================================================
   STUDIO CROMA 84 — home.js
   Ledger filtering and accordion, four-plane scroll parallax, pointer tilt on
   the cut-out object. Everything stops under prefers-reduced-motion.
   ========================================================================== */
(function () {
  'use strict';

  var API = window.CRM || {};
  var reduce = API.reduceMotion || false;

  /* ============================================================ ledger */
  var table = document.getElementById('ledgerTable');
  if (table) {
    var chips = document.querySelectorAll('.chips [data-filter]');
    var items = table.querySelectorAll('.ledger__item');
    var count = document.getElementById('ledgerCount');
    var buttons = table.querySelectorAll('.ledger__btn');

    function applyFilter(key) {
      var shown = 0;
      Array.prototype.forEach.call(items, function (item) {
        var match = key === 'all' || item.dataset.status === key;
        item.hidden = !match;
        if (match) shown++;
      });
      table.dataset.empty = shown === 0 ? '1' : '0';
      if (count) {
        count.textContent = shown + ' of ' + items.length + ' room' + (items.length === 1 ? '' : 's');
      }
    }

    Array.prototype.forEach.call(chips, function (chip) {
      chip.addEventListener('click', function () {
        Array.prototype.forEach.call(chips, function (c) { c.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', 'true');
        applyFilter(chip.dataset.filter);
        var n = chip.querySelector('b');
        if (API.toast) API.toast('Ledger · ' + chip.textContent.replace(/\s+/g, ' ').trim());
        if (API.pluck) API.pluck(n ? 440 : 330, { gain: 0.12, dur: 0.26 });
      });
    });

    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.ledger__item');
        var open = item.classList.contains('is-open');
        Array.prototype.forEach.call(items, function (other) {
          other.classList.remove('is-open');
          var b = other.querySelector('.ledger__btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!open) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          if (API.pluck) API.pluck(523.25, { gain: 0.1, dur: 0.3 });
        }
      });
    });

    applyFilter('all');
  }

  /* ======================================================= four planes */
  var hero = document.getElementById('hero');
  var world = document.getElementById('heroWorld');
  var stage = document.getElementById('heroStage');
  var planes = {
    photo: document.querySelector('.pl--photo'),
    grid: document.querySelector('.pl--grid'),
    word: document.querySelector('.pl--word'),
    object: document.querySelector('.pl--object')
  };
  var rates = { photo: 0.10, grid: 0.05, word: -0.03, object: 0.16 };

  var mobile = window.matchMedia('(max-width: 900px)');

  function setShifts(scroll) {
    if (reduce) return;
    Object.keys(planes).forEach(function (k) {
      var el = planes[k];
      if (!el) return;
      el.style.setProperty('--shift', (scroll * rates[k]).toFixed(1) + 'px');
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      if (!hero) return;
      if (mobile.matches) {
        Object.keys(planes).forEach(function (k) {
          if (planes[k]) planes[k].style.removeProperty('--shift');
        });
        return;
      }
      var rect = hero.getBoundingClientRect();
      var progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      setShifts(progress * 120);
      if (world) world.style.transform = 'translate3d(0,' + (progress * 14).toFixed(1) + 'px,0)';
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* pointer tilt on the cut-out only, fine pointers only */
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (stage && !reduce && fine.matches) {
    var raf = null;
    var targetX = 0, targetY = 0, curX = 0, curY = 0;

    function frame() {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      if (planes.object) {
        planes.object.style.setProperty('--tx', (curX * 14).toFixed(1) + 'px');
        planes.object.style.setProperty('--rot', (curX * 1.6).toFixed(2) + 'deg');
      }
      if (planes.word) {
        planes.word.style.setProperty('--wx', (curX * -8).toFixed(1) + 'px');
      }
      if (Math.abs(curX - targetX) > 0.001 || Math.abs(curY - targetY) > 0.001) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = null;
      }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }

    stage.addEventListener('pointermove', function (e) {
      if (mobile.matches) return;
      var r = stage.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width) * 2 - 1;
      targetY = ((e.clientY - r.top) / r.height) * 2 - 1;
      kick();
    });
    stage.addEventListener('pointerleave', function () {
      targetX = 0; targetY = 0; kick();
    });
  }
})();
