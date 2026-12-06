/* Halide Press pressroom: four pass stepper, tone table check, shadow demo. */
(function () {
  'use strict';

  /* ------------------------------- stepper -------------------------------- */

  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-step]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.step-panel'));
  var readout = document.querySelector('[data-step-readout]');
  var drum = document.querySelector('[data-drum]');
  var drumReadout = document.querySelector('[data-drum-readout]');
  var prev = document.querySelector('[data-step-prev]');
  var next = document.querySelector('[data-step-next]');
  var STEP_NAMES = ['separation', 'master burn', 'drum inking', 'sheet pass'];
  var current = 1;

  function showStep(step, moveFocus) {
    if (step < 1 || step > panels.length) return;
    current = step;
    tabs.forEach(function (tab) {
      var on = Number(tab.getAttribute('data-step')) === step;
      tab.setAttribute('aria-selected', String(on));
      tab.setAttribute('tabindex', on ? '0' : '-1');
      if (on && moveFocus) tab.focus();
    });
    panels.forEach(function (panel, index) {
      panel.hidden = index !== step - 1;
    });
    if (readout) readout.textContent = 'Pass ' + step + ' of ' + panels.length;
    if (drum) drum.setAttribute('data-step', String(step));
    if (drumReadout) drumReadout.textContent = 'Pass ' + step + ', ' + STEP_NAMES[step - 1];
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { showStep(Number(tab.getAttribute('data-step'))); });
    tab.addEventListener('keydown', function (event) {
      var key = event.key;
      if (key !== 'ArrowRight' && key !== 'ArrowLeft' && key !== 'Home' && key !== 'End') return;
      event.preventDefault();
      var target = current;
      if (key === 'ArrowRight') target = Math.min(panels.length, current + 1);
      if (key === 'ArrowLeft') target = Math.max(1, current - 1);
      if (key === 'Home') target = 1;
      if (key === 'End') target = panels.length;
      showStep(target, true);
    });
  });

  if (prev) prev.addEventListener('click', function () { showStep(Math.max(1, current - 1)); });
  if (next) next.addEventListener('click', function () { showStep(Math.min(panels.length, current + 1)); });

  /* ----------------------------- tone table ------------------------------ */

  var table = document.querySelector('[data-tonal]');
  var status = document.querySelector('[data-tonal-status]');
  var grounds = Array.prototype.slice.call(document.querySelectorAll('[data-ground]'));
  var GROUND_LABEL = { clay: 'clay', card: 'card', prus: 'Prussian' };
  var GROUND_HEX = { clay: '#f0d9d0', card: '#f7ebe6', prus: '#14233c' };

  function setGround(ground) {
    if (!table) return;
    table.setAttribute('data-ground', ground);
    grounds.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-ground') === ground));
    });
    var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
    var passing = 0;
    rows.forEach(function (row) {
      var value = parseFloat(row.getAttribute('data-' + ground));
      var pass = value >= 4.5;
      row.classList.toggle('is-pass', pass);
      row.style.setProperty('--ground-hex', GROUND_HEX[ground]);
      if (pass) passing += 1;
    });
    if (status) {
      status.textContent = 'Against ' + GROUND_LABEL[ground] + ', ' + passing + ' of ' + rows.length
        + ' tones clear AA at 4.5:1 and are marked.';
    }
  }

  grounds.forEach(function (btn) {
    btn.addEventListener('click', function () { setGround(btn.getAttribute('data-ground')); });
  });
  setGround('clay');

  /* ----------------------------- shadow demo ----------------------------- */

  var demo = document.querySelector('[data-shadow-demo]');
  var shadowButtons = Array.prototype.slice.call(document.querySelectorAll('[data-shadow-mode]'));
  var shadowReadout = document.querySelector('[data-shadow-readout]');

  shadowButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-shadow-mode');
      if (demo) demo.setAttribute('data-mode', mode);
      shadowButtons.forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === btn));
      });
      if (shadowReadout) {
        shadowReadout.textContent = mode === 'muddy'
          ? '0 12px 28px -8px #6f625a, a neutral grey'
          : 'color-mix(in oklch, #14233c 22%, transparent)';
      }
    });
  });
})();
