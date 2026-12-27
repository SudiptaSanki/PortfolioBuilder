/* ==========================================================================
   KOMA & CLOUD — home.js
   Keeps the batch meter, the hero HUD and the batch callout in step with any
   reservation made on order.html (stored locally, no server, no tracking).
   ========================================================================== */
(function () {
  'use strict';
  var CAP = 40;
  var BASE_TAKEN = 33;

  var extra = 0;
  try { extra = parseInt(window.localStorage.getItem('koma.batch04.extra') || '0', 10) || 0; } catch (e) { extra = 0; }
  var taken = Math.min(CAP, BASE_TAKEN + extra);
  var open = CAP - taken;

  var WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

  var hud = document.querySelector('[data-batch-left]');
  if (hud) hud.textContent = (open < 10 ? '0' + open : String(open)) + '/' + CAP;

  var head = document.getElementById('batch-h');
  if (head) {
    var n = open === 0 ? 'The batch is closed.' : (open <= 10 ? WORDS[open] : String(open)) + (open === 1 ? ' unit left' : ' units left') + ' in the run.';
    head.textContent = n.charAt(0).toUpperCase() + n.slice(1);
  }

  var fill = document.querySelector('[data-batch-fill]');
  if (fill) fill.style.setProperty('--fill', (taken / CAP * 100).toFixed(1) + '%');

  var reserved = document.querySelector('[data-batch-reserved]');
  if (reserved) reserved.textContent = taken + ' reserved';
  var openEl = document.querySelector('[data-batch-open]');
  if (openEl) openEl.textContent = (open < 10 ? '0' + open : open) + ' open';

  var meter = document.querySelector('.meter');
  if (meter) meter.setAttribute('aria-label', taken + ' of ' + CAP + ' units reserved');
})();
