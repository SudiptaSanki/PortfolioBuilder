/* Nordkapp Solstice — atmosphere lab: four live controls over the shared sky engine. */
(function () {
  'use strict';

  var NK = window.NK || {};
  var canvas = document.getElementById('labCanvas');
  if (!canvas || !NK.Sky || !NK.Fireworks) return;

  var DEFAULTS = { snow: 35, wind: 2, aurora: 78, burst: 2 };
  var PRESETS = {
    polar: { snow: 35, wind: 2, aurora: 78, burst: 2 },
    blizzard: { snow: 100, wind: 26, aurora: 12, burst: 0 },
    clear: { snow: 8, wind: -4, aurora: 92, burst: 1 },
    finale: { snow: 44, wind: 8, aurora: 52, burst: 11 }
  };

  var sky = new NK.Sky(canvas, {
    snow: DEFAULTS.snow,
    wind: DEFAULTS.wind,
    aurora: DEFAULTS.aurora,
    sea: true,
    parallax: true,
    seed: 5
  });
  var fireworks = new NK.Fireworks();

  var inputSnow = document.querySelector('[data-control="snow"]');
  var inputWind = document.querySelector('[data-control="wind"]');
  var inputAurora = document.querySelector('[data-control="aurora"]');
  var inputBurst = document.querySelector('[data-control="burst"]');
  var outSnow = document.querySelector('[data-out="snow"]');
  var outWind = document.querySelector('[data-out="wind"]');
  var outAurora = document.querySelector('[data-out="aurora"]');
  var outBurst = document.querySelector('[data-out="burst"]');
  var pauseBtn = document.querySelector('[data-pause]');
  var burstBtn = document.querySelector('[data-burst]');
  var resetBtn = document.querySelector('[data-reset]');
  var presetBtns = Array.prototype.slice.call(document.querySelectorAll('[data-preset]'));
  var readSnow = document.querySelector('[data-read-snow]');
  var readAurora = document.querySelector('[data-read-aurora]');
  var readCadence = document.querySelector('[data-read-cadence]');
  var readBursts = document.querySelector('[data-read-bursts]');
  var dims = document.querySelector('[data-dims]');

  var cadence = DEFAULTS.burst;
  var timer = 2;
  var bursts = 0;
  var paused = false;
  var reduced = NK.reducedMotion ? NK.reducedMotion() : false;

  function fillTrack(el) {
    var min = Number(el.min);
    var max = Number(el.max);
    var val = Number(el.value);
    var pct = ((val - min) / (max - min)) * 100;
    el.style.setProperty('--fill', pct.toFixed(1) + '%');
  }

  function readValues() {
    return {
      snow: Number(inputSnow.value),
      wind: Number(inputWind.value),
      aurora: Number(inputAurora.value),
      burst: Number(inputBurst.value)
    };
  }

  function paintOutputs(v) {
    if (outSnow) outSnow.textContent = v.snow + '%';
    if (outWind) outWind.textContent = (v.wind > 0 ? '+' : '') + v.wind + ' m/s';
    if (outAurora) outAurora.textContent = v.aurora + '%';
    if (outBurst) outBurst.textContent = v.burst === 0 ? 'off' : v.burst + ' / min';
    if (readSnow) readSnow.textContent = String(sky.flakes.length);
    if (readAurora) readAurora.textContent = v.aurora + '%';
    if (readCadence) readCadence.textContent = v.burst === 0 ? 'off' : v.burst + ' / min';
    if (readBursts) readBursts.textContent = String(bursts);
    if (dims) dims.textContent = sky.w + ' × ' + sky.h;
  }

  function apply(fromPreset) {
    var v = readValues();
    cadence = v.burst;
    sky.set({ snow: v.snow, wind: v.wind, aurora: v.aurora });
    paintOutputs(v);
    if (!fromPreset) {
      presetBtns.forEach(function (b) { b.classList.remove('is-active'); });
    }
  }

  [inputSnow, inputWind, inputAurora, inputBurst].forEach(function (el) {
    if (!el) return;
    fillTrack(el);
    el.addEventListener('input', function () {
      fillTrack(el);
      apply(false);
    });
  });

  presetBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var preset = PRESETS[btn.getAttribute('data-preset')];
      if (!preset) return;
      inputSnow.value = preset.snow;
      inputWind.value = preset.wind;
      inputAurora.value = preset.aurora;
      inputBurst.value = preset.burst;
      [inputSnow, inputWind, inputAurora, inputBurst].forEach(fillTrack);
      presetBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      apply(true);
    });
  });

  function launch() {
    fireworks.rocket(
      sky.w * (0.3 + Math.random() * 0.4),
      sky.w * (0.24 + Math.random() * 0.5),
      sky.h * (0.18 + Math.random() * 0.2),
      sky.w,
      sky.h
    );
    bursts += 1;
    if (readBursts) readBursts.textContent = String(bursts);
  }

  function setPaused(next) {
    paused = next;
    if (pauseBtn) {
      pauseBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
      pauseBtn.textContent = next ? 'Resume scene' : 'Pause scene';
    }
    if (next) sky.stop();
    else sky.start();
  }

  sky.onUpdate = function (dt) {
    fireworks.update(dt, sky.w, sky.h);
    if (cadence > 0) {
      timer -= dt;
      if (timer <= 0) {
        timer = 60 / cadence;
        launch();
      }
    } else {
      timer = 0;
    }
  };

  sky.onDraw = function (ctx) {
    fireworks.draw(ctx);
  };

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () { setPaused(!paused); });
  }

  if (burstBtn) {
    burstBtn.addEventListener('click', function () {
      launch();
      if (paused || reduced) {
        for (var i = 0; i < 14; i++) fireworks.update(1 / 60, sky.w, sky.h);
        sky.render();
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      inputSnow.value = DEFAULTS.snow;
      inputWind.value = DEFAULTS.wind;
      inputAurora.value = DEFAULTS.aurora;
      inputBurst.value = DEFAULTS.burst;
      [inputSnow, inputWind, inputAurora, inputBurst].forEach(fillTrack);
      presetBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-preset') === 'polar'); });
      fireworks.clear();
      bursts = 0;
      timer = 2;
      apply(true);
      if (paused) sky.render();
    });
  }

  window.addEventListener('resize', function () {
    paintOutputs(readValues());
    if (paused || reduced) sky.render();
  });

  paintOutputs(readValues());
  window.setInterval(function () {
    if (!paused) paintOutputs(readValues());
  }, 700);

  sky.start();
})();
