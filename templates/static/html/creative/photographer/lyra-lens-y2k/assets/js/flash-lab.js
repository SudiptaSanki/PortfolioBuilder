/* ==========================================================================
   LYRA & LENS — flash-lab.js
   Strobe power / gel tint / ISO grain simulator with four presets and a
   live exposure readout. Pure CSS filters + blend layers, no shaders.
   ========================================================================== */
(function () {
  'use strict';

  var power = document.querySelector('[data-power]');
  if (!power) return;

  var iso = document.querySelector('[data-iso]');
  var photo = document.querySelector('[data-photo]');
  var gelLayer = document.querySelector('[data-gel-layer]');
  var grainLayer = document.querySelector('[data-grain-layer]');
  var falloff = document.querySelector('[data-falloff]');
  var strobe = document.querySelector('[data-strobe]');
  var presetName = document.querySelector('[data-preset-name]');
  var gelButtons = Array.prototype.slice.call(document.querySelectorAll('[data-gel]'));
  var presetButtons = Array.prototype.slice.call(document.querySelectorAll('[data-preset]'));
  var resetBtn = document.querySelector('[data-reset]');

  var q = function (sel) { return document.querySelector(sel); };

  var POWER_LABEL = ['1/64', '1/32', '1/16', '1/8', '1/4', '1/2', '1/1'];
  var APERTURE = [16, 14, 11, 8, 5.6, 4, 2.8];
  var BURN = [12000, 8000, 5000, 3000, 1800, 900, 300];
  var RECYCLE = [0.6, 0.8, 1.1, 1.6, 2.4, 3.5, 5.2];
  var SHUTTER = ['1/125', '1/125', '1/160', '1/125', '1/200', '1/200', '1/250'];

  var GELS = {
    clear:  { name: 'Clear',  color: 'transparent', opacity: 0,    kelvin: 5600, loss: 0 },
    cto:    { name: 'CTO',    color: '#FF9E3D',      opacity: 0.6,  kelvin: 3200, loss: 0.3 },
    steel:  { name: 'Steel',  color: '#6FA8D6',      opacity: 0.55, kelvin: 4800, loss: 0.3 },
    violet: { name: 'Violet', color: '#A855F7',      opacity: 0.62, kelvin: 4200, loss: 0.5 },
    lime:   { name: 'Lime',   color: '#A3E635',      opacity: 0.5,  kelvin: 5000, loss: 0.4 }
  };

  var PRESETS = {
    bulb:    { power: 6, iso: 400,  gel: 'clear',  name: 'Bulb 1998' },
    softbox: { power: 3, iso: 200,  gel: 'steel',  name: 'Mall softbox' },
    rave:    { power: 5, iso: 1600, gel: 'violet', name: 'Cyan rave' },
    paper:   { power: 2, iso: 100,  gel: 'clear',  name: 'Paper daylight' }
  };

  var state = { power: 3, iso: 400, gel: 'clear', preset: null };

  function fillTrack(input) {
    var min = Number(input.min), max = Number(input.max), val = Number(input.value);
    var pct = ((val - min) / (max - min)) * 100;
    input.style.setProperty('--fill', pct.toFixed(2) + '%');
  }

  function tooDark(isoVal) {
    // grain and shadow lift for high speed film
    return Math.log2(isoVal / 400);
  }

  function render(flash) {
    var pi = state.power;
    var gel = GELS[state.gel];

    var brightness = 0.66 + (pi / 6) * 0.56;
    var contrast = 0.94 + (pi / 6) * 0.34;
    var saturate = 0.9 + (state.gel === 'clear' ? 0 : 0.12) + Math.min(tooDark(state.iso) * 0.04, 0.2);

    photo.style.filter = 'brightness(' + brightness.toFixed(2) + ') contrast(' + contrast.toFixed(2) +
      ') saturate(' + saturate.toFixed(2) + ')';

    if (gelLayer) {
      gelLayer.style.background = gel.color;
      gelLayer.style.opacity = gel.opacity ? String(gel.opacity) : '0';
    }
    if (grainLayer) {
      var grain = 0.06 + (state.iso / 3200) * 0.5;
      grainLayer.style.opacity = grain.toFixed(2);
      grainLayer.style.backgroundSize = (100 + (state.iso / 3200) * 110).toFixed(0) + 'px';
    }
    if (falloff) {
      falloff.style.opacity = (0.12 + (pi / 6) * 0.72).toFixed(2);
    }

    // exposure meter: power stops vs film speed stops vs gel loss
    var score = (pi - 3) - Math.log2(state.iso / 400) + gel.loss;
    var needle = Math.max(4, Math.min(96, 50 + score * 12));
    var needleEl = q('[data-needle]');
    if (needleEl) needleEl.style.left = needle.toFixed(1) + '%';
    var expLabel = score < -1.6 ? 'Under by ' + Math.abs(score).toFixed(1) + ' EV'
      : score < -0.4 ? 'Low — ' + Math.abs(score).toFixed(1) + ' EV'
      : score <= 0.4 ? 'Balanced'
      : score <= 1.6 ? 'Hot +' + score.toFixed(1) + ' EV'
      : 'Blown +' + score.toFixed(1) + ' EV';
    var expEl = q('[data-out-exp]');
    if (expEl) expEl.textContent = expLabel;

    var ap = APERTURE[pi];
    var apText = 'f/' + (ap % 1 === 0 ? ap : ap.toFixed(1));
    var shutter = SHUTTER[pi];
    var burn = '1/' + BURN[pi] + ' s';
    var reach = (32 / ap).toFixed(1) + ' m';
    var kelvin = gel.kelvin + (state.iso > 800 ? -120 : 0) + ' K';
    var recycle = RECYCLE[pi].toFixed(1) + ' s';

    q('[data-out-power]').textContent = POWER_LABEL[pi];
    q('[data-out-iso]').textContent = String(state.iso);
    q('[data-out-gel]').textContent = gel.name;
    q('[data-out-preset]').textContent = state.preset ? PRESETS[state.preset].name : 'None';
    q('[data-preset-name]').textContent = state.preset ? PRESETS[state.preset].name : 'Manual';

    q('[data-r-ap]').textContent = apText;
    q('[data-r-sh]').textContent = shutter;
    q('[data-r-burn]').textContent = burn;
    q('[data-r-reach]').textContent = reach;
    q('[data-r-k]').textContent = kelvin;
    q('[data-r-recycle]').textContent = recycle;

    q('[data-v-iso]').textContent = String(state.iso);
    q('[data-v-f]').textContent = ap % 1 === 0 ? ap : ap.toFixed(1);
    q('[data-v-shutter]').textContent = String(BURN[pi]);
    q('[data-v-kelvin]').textContent = kelvin;

    fillTrack(power);
    if (iso) fillTrack(iso);

    if (flash && strobe && !window.LL.reduced) {
      strobe.classList.remove('on');
      void strobe.offsetWidth;
      strobe.classList.add('on');
    }

    if (window.LL.sound && window.LL.sound.isOn()) window.LL.sound.click(0.5);
  }

  function clearPresetSelection() {
    state.preset = null;
    presetButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
  }

  power.addEventListener('input', function () {
    state.power = Number(power.value);
    clearPresetSelection();
    render(false);
  });

  if (iso) {
    iso.addEventListener('input', function () {
      state.iso = Number(iso.value);
      clearPresetSelection();
      render(false);
    });
  }

  gelButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.gel = btn.getAttribute('data-gel');
      gelButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      clearPresetSelection();
      render(true);
    });
  });

  presetButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-preset');
      var p = PRESETS[key];
      if (!p) return;
      state.power = p.power;
      state.iso = p.iso;
      state.gel = p.gel;
      state.preset = key;
      power.value = String(p.power);
      if (iso) iso.value = String(p.iso);
      gelButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-gel') === p.gel ? 'true' : 'false');
      });
      presetButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      render(true);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.power = 3;
      state.iso = 400;
      state.gel = 'clear';
      state.preset = null;
      power.value = '3';
      if (iso) iso.value = '400';
      gelButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-gel') === 'clear' ? 'true' : 'false');
      });
      presetButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      render(true);
    });
  }

  render(false);

  // expose a tiny read API for verification
  window.__lab = { state: state, render: render };
})();
