/* ==========================================================================
   KOMA & CLOUD — hardware.js
   Two-axis catalogue filter, 3D spec flip, live count, empty state.
   ========================================================================== */
(function () {
  'use strict';
  var units = Array.prototype.slice.call(document.querySelectorAll('.unit'));
  if (!units.length) return;

  var count = document.getElementById('catCount');
  var empty = document.getElementById('catEmpty');
  var reset = document.getElementById('catReset');
  var state = { family: 'all', form: 'all' };
  var FAMILY_LABEL = { all: 'every family', synth: 'synths', sampler: 'samplers', minidisc: 'mini-disc decks' };
  var FORM_LABEL = { all: 'any form', pocket: 'pocket', tabletop: 'tabletop', rack: 'rack' };

  function readChips(groupSel, key, labelMap) {
    var chips = Array.prototype.slice.call(document.querySelectorAll(groupSel + ' .chip--filter'));
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('is-on'); c.setAttribute('aria-pressed', 'false'); });
        chip.classList.add('is-on');
        chip.setAttribute('aria-pressed', 'true');
        state[key] = chip.getAttribute('data-' + key);
        apply();
      });
    });
    return chips;
  }
  var famChips = readChips('#familyChips', 'family');
  var formChips = readChips('#formChips', 'form');

  function apply() {
    var shown = 0;
    units.forEach(function (u) {
      var ok = (state.family === 'all' || u.getAttribute('data-family') === state.family) &&
               (state.form === 'all' || u.getAttribute('data-form') === state.form);
      u.hidden = !ok;
      if (ok) shown++;
      if (!ok) {
        u.classList.remove('is-flipped');
        var btn = u.querySelector('.unit__flip');
        if (btn) {
          btn.setAttribute('aria-pressed', 'false');
          var txt = btn.querySelector('.unit__flip-txt');
          if (txt) txt.textContent = 'Specs';
        }
      }
    });
    if (count) {
      var tail = (state.family === 'all' && state.form === 'all')
        ? ''
        : ' — ' + FAMILY_LABEL[state.family] + ', ' + FORM_LABEL[state.form];
      count.textContent = 'Showing ' + shown + ' of ' + units.length + ' instruments' + tail;
    }
    if (empty) empty.hidden = shown !== 0;
  }

  if (reset) {
    reset.addEventListener('click', function () {
      state.family = 'all'; state.form = 'all';
      famChips.concat(formChips).forEach(function (c) {
        var on = c.getAttribute('data-family') === 'all' || c.getAttribute('data-form') === 'all';
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
      var first = document.querySelector('#familyChips .chip--filter');
      if (first) first.focus();
    });
  }

  /* --- 3D spec flip */
  units.forEach(function (u) {
    var btn = u.querySelector('.unit__flip');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var flipped = u.classList.toggle('is-flipped');
      btn.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      var txt = btn.querySelector('.unit__flip-txt');
      if (txt) txt.textContent = flipped ? 'Close' : 'Specs';
      if (window.KomaSound) window.KomaSound.chime(flipped ? 1.5 : 1);
    });
    u.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && u.classList.contains('is-flipped')) {
        u.classList.remove('is-flipped');
        btn.setAttribute('aria-pressed', 'false');
        var txt = btn.querySelector('.unit__flip-txt');
        if (txt) txt.textContent = 'Specs';
        btn.focus();
      }
    });
  });

  apply();
})();
