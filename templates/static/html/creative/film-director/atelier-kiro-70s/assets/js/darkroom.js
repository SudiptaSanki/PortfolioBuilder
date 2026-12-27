/* ============================================================================
   ATELIER KIRO · darkroom.js
   The bench simulator: exposure, grade, developer and room light drive the
   print, the characteristic curve, a seven-step bracket and the recipe.
   ========================================================================== */
(function () {
  'use strict';

  var easel = document.querySelector('[data-easel]');
  var print = document.querySelector('[data-print]');
  if (!easel || !print) return;

  var SUBJECTS = {
    portrait: {
      label: 'Frame 11 · K-125 / 120',
      code: 'PRINT 11',
      base: 10,
      gray: 1,
      src: 'https://images.pexels.com/photos/16307230/pexels-photo-16307230.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=jpg',
      alt: 'A black and white film photograph of a woman resting in a chair by a window, shown as the print on the easel.'
    },
    window: {
      label: 'Window 08 · P-160 / 120',
      code: 'PRINT 08',
      base: 8.5,
      gray: 0.12,
      src: 'https://images.pexels.com/photos/2713434/pexels-photo-2713434.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=jpg',
      alt: 'A colour print of a woman in a white top standing by a window in warm light.'
    },
    kit: {
      label: 'Kit 05 · 35 mm',
      code: 'PRINT 05',
      base: 12,
      gray: 0.2,
      src: 'https://images.pexels.com/photos/11622761/pexels-photo-11622761.jpeg?auto=compress&cs=tinysrgb&w=1000&fm=jpg',
      alt: 'A still-life print of two rangefinders and film canisters on a pale surface.'
    }
  };

  var DEV = {
    d76: { label: 'Kodak D-76 1+1', time: '8:30', contrast: 0, tint: 'rgba(234,88,12,.10)' },
    rodinal: { label: 'Agfa Rodinal 1+50', time: '11:00', contrast: 0.09, tint: 'rgba(37,99,235,.07)' },
    hc110: { label: 'Kodak HC-110 B', time: '6:30', contrast: -0.04, tint: 'rgba(234,88,12,.05)' },
    ddx: { label: 'Ilford DD-X 1+4', time: '9:30', contrast: 0.03, tint: 'rgba(37,99,235,.04)' }
  };

  var LIGHT = {
    safelight: { label: 'Safelight · 590 nm', tint: 'rgba(234,88,12,.26)', sat: 0.55, bright: 1.0 },
    tungsten: { label: 'Tungsten · 3200 K', tint: 'rgba(240,163,90,.2)', sat: 0.95, bright: 1.04 },
    daylight: { label: 'Daylight · 5500 K', tint: 'rgba(157,185,216,.22)', sat: 1.04, bright: 1.06 },
    mercury: { label: 'Mercury · 435 nm', tint: 'rgba(95,157,106,.26)', sat: 0.82, bright: 1 }
  };

  var state = { subject: 'portrait', ev: 0, grade: 2.5, dev: 'd76', light: 'safelight', burn: false };

  var els = {
    exp: document.querySelector('[data-exp]'),
    grade: document.querySelector('[data-grade]'),
    dev: document.querySelector('[data-dev]'),
    burn: document.querySelector('[data-burn]'),
    subjectLabel: document.querySelector('[data-subject-label]'),
    printCode: document.querySelector('[data-print-code]'),
    paperLabel: document.querySelector('[data-paper-label]'),
    expValue: document.querySelector('[data-exp-value]'),
    timeValue: document.querySelector('[data-time-value]'),
    gradeValue: document.querySelector('[data-grade-value]'),
    contrastValue: document.querySelector('[data-contrast-value]'),
    devTime: document.querySelector('[data-dev-time]'),
    lightLabel: document.querySelector('[data-light-label]'),
    rTime: document.querySelector('[data-r-time]'),
    rDensity: document.querySelector('[data-r-density]'),
    rContrast: document.querySelector('[data-r-contrast]'),
    rGrade: document.querySelector('[data-r-grade]'),
    rPaper: document.querySelector('[data-r-paper]'),
    recipe: document.querySelector('[data-recipe]'),
    curve: document.querySelector('[data-curve]'),
    curveRef: document.querySelector('[data-curve-ref]'),
    curveDot: document.querySelector('[data-curve-dot]'),
    curveGuide: document.querySelector('[data-curve-guide]'),
    curveNote: document.querySelector('[data-curve-note]'),
    bracket: document.querySelector('[data-bracket]'),
    bracketRead: document.querySelector('[data-bracket-read]'),
    copy: document.querySelector('[data-copy]'),
    reset: document.querySelector('[data-reset]'),
    copyStatus: document.querySelector('[data-copy-status]')
  };

  var subjectChips = Array.prototype.slice.call(document.querySelectorAll('[data-subject]'));
  var lightBtns = Array.prototype.slice.call(document.querySelectorAll('[data-light]'));

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function densityAt(stops, grade, ev) {
    // paper curve: slope rises with grade, exposure slides it along log H
    var k = 1.1 + grade * 0.2;
    var x0 = -(0.22 / k) - ev * 0.5;
    var s = 1 / (1 + Math.exp(-k * (stops - x0)));
    return 0.05 + s * 2.25;
  }

  function toY(d) {
    return 166 - (clamp(d, 0, 2.45) / 2.4) * 146;
  }
  function toX(stops) {
    return 34 + ((clamp(stops, -3, 3) + 3) / 6) * 286;
  }

  function curvePath(grade, ev) {
    var d = '';
    for (var i = 0; i <= 60; i++) {
      var stops = -3 + (i / 60) * 6;
      var y = toY(densityAt(stops, grade, ev));
      var x = toX(stops);
      d += (i === 0 ? 'M ' : 'L ') + x.toFixed(1) + ' ' + y.toFixed(1) + ' ';
    }
    return d.trim();
  }

  function timeFor(ev) {
    var s = SUBJECTS[state.subject].base * Math.pow(2, ev);
    return s >= 100 ? s.toFixed(0) : s.toFixed(1);
  }

  function contrastR() {
    return 'R' + Math.round(110 - state.grade * 12 - DEV[state.dev].contrast * 40);
  }

  function densityNow() {
    var d = densityAt(0, state.grade, state.ev) + DEV[state.dev].contrast * 0.35;
    return clamp(d, 0.06, 2.45).toFixed(2);
  }

  function photoFilter(ev) {
    var subj = SUBJECTS[state.subject];
    var dev = DEV[state.dev];
    var light = LIGHT[state.light];
    var exp = Math.pow(2, ev);
    var bright = clamp(1.08 * Math.pow(exp, 0.55) * light.bright, 0.2, 1.9);
    var contrast = clamp(0.74 + state.grade * 0.135 + dev.contrast, 0.5, 1.85);
    var sat = clamp(light.sat, 0, 1.4);
    return 'brightness(' + bright.toFixed(3) + ') contrast(' + contrast.toFixed(3) +
      ') saturate(' + (sat * (1 - subj.gray * 0.9)).toFixed(3) + ') grayscale(' + subj.gray + ')';
  }

  function renderBracket() {
    if (!els.bracket) return;
    var steps = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5];
    els.bracket.innerHTML = '';
    steps.forEach(function (ev) {
      var label = (ev > 0 ? '+' : '') + ev.toFixed(1);
      var cell = document.createElement('button');
      cell.className = 'bracket__cell';
      cell.type = 'button';
      cell.setAttribute('data-ev', String(ev));
      cell.setAttribute('data-label', label);
      cell.setAttribute('aria-pressed', Math.abs(ev - state.ev) < 0.02 ? 'true' : 'false');
      cell.setAttribute('aria-label', 'Set exposure to ' + label + ' stops');
      var img = document.createElement('img');
      img.src = SUBJECTS[state.subject].src;
      img.alt = '';
      img.width = 400;
      img.height = 400;
      img.loading = 'lazy';
      img.style.filter = photoFilter(ev);
      cell.appendChild(img);
      cell.addEventListener('click', function () {
        setEv(ev);
      });
      els.bracket.appendChild(cell);
    });
  }

  function paintBracketSelection() {
    if (!els.bracket) return;
    Array.prototype.forEach.call(els.bracket.querySelectorAll('.bracket__cell'), function (cell) {
      var ev = parseFloat(cell.getAttribute('data-ev'));
      cell.setAttribute('aria-pressed', Math.abs(ev - state.ev) < 0.02 ? 'true' : 'false');
    });
    if (els.bracketRead) {
      els.bracketRead.innerHTML = 'Selected <b>' + (state.ev > 0 ? '+' : '') + state.ev.toFixed(1) + ' EV</b>';
    }
  }

  function recipeText() {
    var subj = SUBJECTS[state.subject];
    var dev = DEV[state.dev];
    var light = LIGHT[state.light];
    var lines = [
      'ATELIER KIRO · BENCH CARD ' + subj.code.replace('PRINT ', ''),
      '--------------------------------',
      'NEGATIVE   ' + subj.label,
      'PAPER      Ilford MG IV fibre · 8×10',
      'EXPOSURE   ' + timeFor(state.ev) + ' s at f/8 · ' + (state.ev > 0 ? '+' : '') + state.ev.toFixed(1) + ' EV',
      'GRADE      ' + state.grade.toFixed(1) + '  (' + contrastR() + ')',
      'BURN       ' + (state.burn ? 'edges +15 %' : 'none'),
      'DEVELOPER  ' + dev.label + ' · ' + dev.time + ' at 20 °C',
      'LIGHT      ' + light.label,
      'DRY-DOWN   +8 % included',
      '--------------------------------',
      'Density ' + densityNow() + ' · bench 20.4 °C · RH 46 %'
    ];
    return lines.join('\n');
  }

  function render() {
    var subj = SUBJECTS[state.subject];
    var dev = DEV[state.dev];
    var light = LIGHT[state.light];

    print.style.filter = photoFilter(state.ev);
    print.alt = subj.alt;
    if (print.getAttribute('src') !== subj.src) print.src = subj.src;

    easel.style.setProperty('--tint', light.tint);
    easel.style.setProperty('--burn', state.burn ? '1' : '0');

    if (els.subjectLabel) els.subjectLabel.textContent = subj.label;
    if (els.printCode) els.printCode.textContent = subj.code;
    if (els.paperLabel) els.paperLabel.textContent = 'Ilford MG IV · fibre · 8×10';
    if (els.expValue) els.expValue.textContent = (state.ev > 0 ? '+' : '') + state.ev.toFixed(1) + ' EV';
    if (els.timeValue) els.timeValue.textContent = timeFor(state.ev) + ' s';
    if (els.gradeValue) els.gradeValue.textContent = state.grade.toFixed(1);
    if (els.contrastValue) els.contrastValue.textContent = contrastR();
    if (els.devTime) els.devTime.textContent = dev.time + ' · 20 °C';
    if (els.lightLabel) els.lightLabel.textContent = light.label;

    if (els.rTime) els.rTime.textContent = timeFor(state.ev) + ' s';
    if (els.rDensity) els.rDensity.textContent = densityNow();
    if (els.rContrast) els.rContrast.textContent = contrastR();
    if (els.rGrade) els.rGrade.textContent = 'grade ' + state.grade.toFixed(1);
    if (els.rPaper) els.rPaper.textContent = 'MG IV FB';

    if (els.recipe) els.recipe.textContent = recipeText();

    var active = curvePath(state.grade, state.ev);
    if (els.curve) els.curve.setAttribute('d', active);
    if (els.curveRef) els.curveRef.setAttribute('d', curvePath(2, 0));

    var x = toX(0);
    var y = toY(densityAt(0, state.grade, state.ev));
    if (els.curveDot) {
      els.curveDot.setAttribute('cx', x.toFixed(1));
      els.curveDot.setAttribute('cy', y.toFixed(1));
    }
    if (els.curveGuide) {
      els.curveGuide.setAttribute('x1', x.toFixed(1));
      els.curveGuide.setAttribute('x2', x.toFixed(1));
    }
    if (els.curveNote) {
      els.curveNote.textContent = 'Metered D ' + densityNow() + ' · shoulder 2.25';
    }

    paintBracketSelection();
    updateSubjectButtons();
  }

  function updateSubjectButtons() {
    subjectChips.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-subject') === state.subject ? 'true' : 'false');
    });
    lightBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-light') === state.light ? 'true' : 'false');
    });
  }

  function setEv(v) {
    state.ev = Math.round(v * 100) / 100;
    if (els.exp) els.exp.value = String(state.ev);
    render();
    if (window.kiroSound) window.kiroSound.click('relay');
  }

  /* --------------------------------------------------------------- events -- */
  if (els.exp) {
    els.exp.addEventListener('input', function () {
      state.ev = parseFloat(els.exp.value);
      render();
    });
    els.exp.addEventListener('change', function () {
      if (window.kiroSound) window.kiroSound.click('relay');
    });
  }
  if (els.grade) {
    els.grade.addEventListener('input', function () {
      state.grade = parseFloat(els.grade.value);
      render();
    });
    els.grade.addEventListener('change', function () {
      if (window.kiroSound) window.kiroSound.click('relay');
    });
  }
  if (els.dev) {
    els.dev.addEventListener('change', function () {
      state.dev = els.dev.value;
      render();
      if (window.kiroSound) window.kiroSound.click('relay');
    });
  }
  if (els.burn) {
    els.burn.addEventListener('change', function () {
      state.burn = els.burn.checked;
      render();
      if (window.kiroSound) window.kiroSound.click('relay');
    });
  }
  subjectChips.forEach(function (b) {
    b.addEventListener('click', function () {
      state.subject = b.getAttribute('data-subject');
      render();
      renderBracket();
      if (window.kiroSound) window.kiroSound.click('shutter');
    });
  });
  lightBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.light = b.getAttribute('data-light');
      render();
      renderBracket();
      if (window.kiroSound) window.kiroSound.click('relay');
    });
  });

  function copyRecipe() {
    var text = recipeText();
    function done() {
      if (els.copy) {
        var old = els.copy.textContent;
        els.copy.textContent = 'Copied ✓';
        window.setTimeout(function () {
          els.copy.textContent = old;
        }, 1600);
      }
      if (els.copyStatus) els.copyStatus.textContent = 'Recipe copied to the clipboard.';
      if (window.kiroSound) window.kiroSound.click('relay');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        done();
      } catch (e) {
        if (els.copyStatus) els.copyStatus.textContent = 'Copy failed — select the recipe text instead.';
      }
      document.body.removeChild(ta);
    }
  }
  if (els.copy) els.copy.addEventListener('click', copyRecipe);

  if (els.reset) {
    els.reset.addEventListener('click', function () {
      state = { subject: 'portrait', ev: 0, grade: 2.5, dev: 'd76', light: 'safelight', burn: false };
      if (els.exp) els.exp.value = '0';
      if (els.grade) els.grade.value = '2.5';
      if (els.dev) els.dev.value = 'd76';
      if (els.burn) els.burn.checked = false;
      render();
      renderBracket();
      if (window.kiroSound) window.kiroSound.click('relay');
    });
  }

  /* ---------------------------------------------------------------- timer -- */
  (function () {
    var digits = {
      min: document.querySelector('[data-timer-min]'),
      sec: document.querySelector('[data-timer-sec]'),
      ds: document.querySelector('[data-timer-ds]')
    };
    var stateEl = document.querySelector('[data-timer-state]');
    var startBtn = document.querySelector('[data-timer-start]');
    var stopBtn = document.querySelector('[data-timer-stop]');
    var resetBtn = document.querySelector('[data-timer-reset]');
    if (!digits.min || !startBtn) return;

    var started = 0;
    var elapsed = 0;
    var raf = null;
    var running = false;

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function draw() {
      var total = elapsed;
      var min = Math.floor(total / 60000);
      var sec = Math.floor((total % 60000) / 1000);
      var ds = Math.floor((total % 1000) / 100);
      digits.min.textContent = pad(min);
      digits.sec.textContent = pad(sec);
      digits.ds.textContent = String(ds);
      if (stateEl) {
        stateEl.setAttribute('data-run', running ? 'true' : 'false');
        stateEl.textContent = running ? 'Running · stand 1+100' : (elapsed > 0 ? 'Held at ' + pad(min) + ':' + pad(sec) : 'Idle · 1+100 · 60 minutes');
      }
    }

    function tick(now) {
      if (!running) return;
      elapsed = now - started;
      draw();
      raf = requestAnimationFrame(tick);
    }

    startBtn.addEventListener('click', function () {
      if (running) return;
      running = true;
      started = performance.now() - elapsed;
      raf = requestAnimationFrame(tick);
      if (window.kiroSound) window.kiroSound.click('shutter');
    });
    if (stopBtn) {
      stopBtn.addEventListener('click', function () {
        if (!running) return;
        running = false;
        if (raf) cancelAnimationFrame(raf);
        draw();
        if (window.kiroSound) window.kiroSound.click('relay');
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        running = false;
        if (raf) cancelAnimationFrame(raf);
        elapsed = 0;
        draw();
        if (window.kiroSound) window.kiroSound.click('relay');
      });
    }
    draw();
  })();

  renderBracket();
  render();
})();
