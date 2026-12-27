/* ==========================================================================
   lab.js — recipe switcher, live sliders, plate picker, CSS recipe copy
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var root = d.querySelector('[data-print]');
  if (!root) return;

  var img = root.querySelector('[data-print-img]');
  var stamp = d.querySelector('[data-print-stamp]');
  var summary = d.querySelector('[data-summary]');
  var plateName = d.querySelector('[data-plate-name]');
  var recipeEl = d.querySelector('[data-recipe]');
  var toast = d.querySelector('[data-toast]');
  var toastTimer = null;

  var PLATES = {
    surfer: {
      name: 'OB-014',
      url: 'https://images.pexels.com/photos/4906654/pexels-photo-4906654.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
      alt: 'Surfer on a wave at Ocean Beach, screened for halftone printing'
    },
    skate: {
      name: 'TS-031',
      url: 'https://images.pexels.com/photos/2020157/pexels-photo-2020157.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
      alt: 'Skateboarder airborne above a concrete park, screened for halftone printing'
    },
    film: {
      name: 'LB-002',
      url: 'https://images.pexels.com/photos/8113887/pexels-photo-8113887.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
      alt: 'Film strips on a light table, screened for halftone printing'
    }
  };

  var GHOSTS = {
    surfer: {
      cy: 'assets/img/ghost-surfer-cy.webp',
      lime: 'assets/img/ghost-surfer-lime.webp'
    },
    skate: {
      cy: 'assets/img/ghost-skate-cy.webp',
      lime: 'assets/img/ghost-skate-lime.webp'
    },
    film: {
      cy: 'assets/img/ghost-film-cy.webp',
      lime: 'assets/img/ghost-film-lime.webp'
    }
  };

  var PRESETS = {
    p0: { label: 'Raw scan', contrast: 1.0, dot: 0, grain: 0, mis: 0, tint: 0 },
    p1: { label: 'Xerox 1200', contrast: 1.55, dot: 3, grain: 0.5, mis: 5, tint: 0 },
    p2: { label: 'Newsprint', contrast: 1.3, dot: 7, grain: 0.35, mis: 9, tint: 0 },
    p3: { label: 'Push +2', contrast: 1.8, dot: 4, grain: 0.75, mis: 2, tint: 0.12 },
    p4: { label: 'Acid duotone', contrast: 1.25, dot: 5, grain: 0.3, mis: 7, tint: 0.8 }
  };

  var state = {
    preset: 'p1',
    contrast: 1.55,
    dot: 3,
    grain: 0.5,
    mis: 5,
    tint: 0,
    original: false,
    plate: 'surfer'
  };
  var lastDot = 3;

  function settingsOf(key) {
    var p = PRESETS[key];
    return { contrast: p.contrast, dot: p.dot, grain: p.grain, mis: p.mis, tint: p.tint };
  }

  function fmtGrain(g) {
    return String(Math.round(g * 100));
  }

  function paint() {
    root.style.setProperty('--contrast', state.contrast.toFixed(2));
    root.style.setProperty('--dot', state.dot + 'px');
    root.style.setProperty('--grain', String(state.grain));
    root.style.setProperty('--mis', String(state.mis));
    root.style.setProperty('--tint', String(state.tint));

    var outC = d.querySelector('[data-out="contrast"]');
    var outD = d.querySelector('[data-out="dot"]');
    var outG = d.querySelector('[data-out="grain"]');
    var outM = d.querySelector('[data-out="mis"]');
    if (outC) outC.textContent = state.contrast.toFixed(2);
    if (outD) outD.textContent = state.dot + ' px';
    if (outG) outG.textContent = fmtGrain(state.grain) + ' %';
    if (outM) outM.textContent = state.mis + ' px';

    var sC = d.querySelector('[data-slider="contrast"]');
    var sD = d.querySelector('[data-slider="dot"]');
    var sG = d.querySelector('[data-slider="grain"]');
    var sM = d.querySelector('[data-slider="mis"]');
    if (sC && +sC.value !== Math.round(state.contrast * 100)) sC.value = String(Math.round(state.contrast * 100));
    if (sD && +sD.value !== state.dot) sD.value = String(state.dot);
    if (sG && +sG.value !== Math.round(state.grain * 100)) sG.value = String(Math.round(state.grain * 100));
    if (sM && +sM.value !== state.mis) sM.value = String(state.mis);

    var screenT = d.querySelector('[data-toggle="screen"]');
    var tintT = d.querySelector('[data-toggle="tint"]');
    var origT = d.querySelector('[data-toggle="original"]');
    if (screenT) screenT.setAttribute('aria-pressed', state.dot > 0 ? 'true' : 'false');
    if (tintT) tintT.setAttribute('aria-pressed', state.tint > 0 ? 'true' : 'false');
    if (origT) origT.setAttribute('aria-pressed', state.original ? 'true' : 'false');
    root.classList.toggle('is-original', state.original);

    var name = PRESETS[state.preset] ? PRESETS[state.preset].label : 'Custom';
    if (stamp) stamp.textContent = state.original ? 'Raw scan' : name;
    root.style.setProperty('--misop', String(Math.min(0.5, state.mis / 16)));
    if (summary) {
      summary.textContent = state.original
        ? 'original scan · no screen'
        : 'contrast ' + state.contrast.toFixed(2) + ' · ' + state.dot + 'px screen · ' +
          fmtGrain(state.grain) + '% grain · ' + state.mis + 'px off-register';
    }
    if (plateName) plateName.textContent = PLATES[state.plate].name;

    d.querySelectorAll('[data-preset]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-preset') === state.preset ? 'true' : 'false');
    });

    if (recipeEl) {
      var g = (Math.round(state.grain * 100) / 100).toFixed(2).replace(/^0/, '');
      recipeEl.textContent =
        '.sm-print{\n' +
        '  --contrast: ' + state.contrast.toFixed(2) + ';\n' +
        '  --dot: ' + state.dot + 'px;\n' +
        '  --grain: ' + g + ';\n' +
        '  --mis: ' + state.mis + 'px;\n' +
        '  --tint: ' + (Math.round(state.tint * 100) / 100).toFixed(2).replace(/^0/, '') + ';\n' +
        '}';
    }
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.setAttribute('data-show', 'true');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.removeAttribute('data-show'); }, 2400);
  }

  function applyPreset(key) {
    var v = settingsOf(key);
    state.preset = key;
    state.contrast = v.contrast;
    state.dot = v.dot;
    state.grain = v.grain;
    state.mis = v.mis;
    state.tint = v.tint;
    state.original = false;
    if (v.dot > 0) lastDot = v.dot;
    paint();
    if (window.SMsfx) window.SMsfx();
  }

  d.querySelectorAll('[data-preset]').forEach(function (b) {
    b.addEventListener('click', function () { applyPreset(b.getAttribute('data-preset')); });
  });

  function custom() { state.preset = 'custom'; }

  d.querySelectorAll('[data-slider]').forEach(function (input) {
    input.addEventListener('input', function () {
      var k = input.getAttribute('data-slider');
      var val = +input.value;
      state.original = false;
      custom();
      if (k === 'contrast') state.contrast = val / 100;
      else if (k === 'dot') { state.dot = val; if (val > 0) lastDot = val; }
      else if (k === 'grain') state.grain = val / 100;
      else if (k === 'mis') state.mis = val;
      paint();
    });
  });

  d.querySelectorAll('[data-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-toggle');
      if (k === 'screen') {
        custom();
        state.dot = state.dot > 0 ? 0 : (lastDot || 4);
      } else if (k === 'tint') {
        custom();
        state.tint = state.tint > 0 ? 0 : 0.8;
      } else if (k === 'original') {
        state.original = !state.original;
      }
      paint();
      if (window.SMsfx) window.SMsfx();
    });
  });

  d.querySelectorAll('[data-plate-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-plate-pick');
      var plate = PLATES[key];
      if (!plate) return;
      state.plate = key;
      if (img) { img.src = plate.url; img.alt = plate.alt; }
      d.querySelectorAll('[data-ghost]').forEach(function (g) {
        var which = g.getAttribute('data-ghost');
        if (GHOSTS[key] && GHOSTS[key][which]) g.src = GHOSTS[key][which];
      });
      root.style.setProperty('--plate', 'url("' + plate.url + '")');
      d.querySelectorAll('[data-plate-pick]').forEach(function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
      paint();
      if (window.SMsfx) window.SMsfx();
    });
  });

  var copyBtn = d.querySelector('[data-copy-recipe]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = recipeEl ? recipeEl.textContent : '';
      window.SMcopy(text).then(function (ok) {
        showToast(ok ? 'Recipe copied to clipboard' : 'Copy failed — select the recipe');
      });
    });
  }

  var resetBtn = d.querySelector('[data-reset]');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      applyPreset('p0');
      showToast('Back to the raw scan');
    });
  }

  /* first paint: set the plate variable the CSS layering depends on */
  root.style.setProperty('--plate', 'url("' + PLATES[state.plate].url + '")');
  paint();
})();
