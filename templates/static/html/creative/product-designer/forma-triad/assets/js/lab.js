/* Forma Triad lab: button bench, generated CSS, contrast meter, token copy. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var toast = (window.FormaTriad && window.FormaTriad.toast) || function () {};

  var btn = document.querySelector('[data-lab-btn]');
  if (!btn) return;

  var labelSlot = btn.querySelector('[data-label-slot]');
  var stage = document.querySelector('[data-stage-lab]');
  var surfaceButtons = Array.prototype.slice.call(document.querySelectorAll('[data-surface-btn]'));
  var variantButtons = Array.prototype.slice.call(document.querySelectorAll('[data-variant-btn]'));
  var sizeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-size-btn]'));
  var labelInput = document.querySelector('[data-label-input]');
  var labelCount = document.querySelector('[data-label-count]');
  var radius = document.querySelector('[data-radius]');
  var lift = document.querySelector('[data-lift]');
  var dot = document.querySelector('[data-dot]');
  var gap = document.querySelector('[data-gap]');
  var radiusOut = document.querySelector('[data-radius-out]');
  var liftOut = document.querySelector('[data-lift-out]');
  var dotOut = document.querySelector('[data-dot-out]');
  var gapOut = document.querySelector('[data-gap-out]');
  var cssOut = document.querySelector('[data-css-out]');
  var copyCss = document.querySelector('[data-copy-css]');
  var copyStatus = document.querySelector('[data-copy-status]');
  var previewReadout = document.querySelector('[data-preview-readout]');
  var previewLabel = document.querySelector('[data-preview-label]');
  var pressToggle = document.querySelector('[data-press-toggle]');

  var surfaceNames = { peri: 'Periwinkle 60%', rose: 'Rose 30%', ink: 'Navy ink' };
  var variantNames = { lime: 'Lime offset', rose: 'Rose pill', dotted: 'Periwinkle dotted' };

  var sizes = {
    sm: { font: 13, padY: 9, padX: 14, min: 44 },
    md: { font: 15, padY: 12, padX: 20, min: 46 },
    lg: { font: 16, padY: 15, padX: 26, min: 54 }
  };

  var state = {
    variant: 'lime',
    surface: 'peri',
    size: 'md',
    radius: 11,
    lift: 4,
    dot: 2,
    gap: 4,
    label: 'Ship the next release',
    pressed: false
  };

  /* ------------------------------- rendering ------------------------------ */

  function px(n) { return (Math.round(n * 10) / 10) + 'px'; }

  function rgbOf(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function paint() {
    btn.setAttribute('data-variant', state.variant);
    btn.style.setProperty('--lb-radius', state.variant === 'rose' ? '999px' : px(state.radius));
    btn.style.setProperty('--lb-lift', px(state.lift));
    btn.style.setProperty('--lb-dot', px(state.dot));
    btn.style.setProperty('--lb-gap', px(state.gap));
    btn.style.fontSize = sizes[state.size].font + 'px';
    btn.style.setProperty('--lb-pad', sizes[state.size].padX + 'px');
    btn.style.padding = sizes[state.size].padY + 'px ' + sizes[state.size].padX + 'px';
    btn.style.minHeight = sizes[state.size].min + 'px';
    btn.classList.toggle('is-pressed', state.pressed);
    if (labelSlot) labelSlot.textContent = state.label;

    if (radiusOut) radiusOut.textContent = state.variant === 'rose' ? 'pill' : state.radius + ' px';
    if (liftOut) liftOut.textContent = state.lift + ' px';
    if (dotOut) dotOut.textContent = (Math.round(state.dot * 10) / 10) + ' px';
    if (gapOut) gapOut.textContent = state.gap + ' px';
    if (labelCount) labelCount.textContent = state.label.length + ' / 34';
    if (radius) radius.disabled = state.variant === 'rose';
    if (dot) dot.disabled = state.variant !== 'dotted';
    if (gap) gap.disabled = state.variant !== 'dotted';
    if (previewReadout) {
      previewReadout.textContent = variantNames[state.variant] + ' / ' +
        (state.variant === 'rose' ? 'full radius' : state.radius + ' px radius');
    }
    if (previewLabel) previewLabel.textContent = 'Surface / ' + surfaceNames[state.surface];

    if (stage) stage.setAttribute('data-surface', state.surface);

    Array.prototype.forEach.call(document.querySelectorAll('[data-variant-btn]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-variant-btn') === state.variant ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-size-btn]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-size-btn') === state.size ? 'true' : 'false');
    });
    surfaceButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-surface-btn') === state.surface ? 'true' : 'false');
    });

    paintCss();
  }

  function paintCss() {
    if (!cssOut) return;
    var s = sizes[state.size];
    var lines = [];
    var cls = 'btn-' + state.variant;
    lines.push('/* Forma Triad / ' + variantNames[state.variant].toLowerCase() + ' */');
    lines.push('.' + cls + ' {');
    lines.push('  min-height: ' + s.min + 'px;');
    lines.push('  padding: ' + s.padY + 'px ' + s.padX + 'px;');
    lines.push('  font: 600 ' + s.font + 'px/1.1 "Instrument Sans", sans-serif;');

    if (state.variant === 'lime') {
      lines.push('  border-radius: ' + state.radius + 'px;');
      lines.push('  background: #bbcb50;');
      lines.push('  color: #182033;');
      lines.push('  box-shadow:');
      lines.push('    0 ' + state.lift + 'px 0 0 #9aab38,');
      lines.push('    0 ' + (state.lift + 6) + 'px 16px -8px rgb(24 32 51 / 0.46);');
      lines.push('  transform: translateY(0);');
      lines.push('}');
      lines.push('.' + cls + ':hover { background: #cbd970; transform: translateY(-1px); }');
      lines.push('.' + cls + ':active {');
      lines.push('  transform: translateY(' + state.lift + 'px) scale(0.97);');
      lines.push('  box-shadow: 0 1px 0 0 #9aab38;');
      lines.push('}');
    } else if (state.variant === 'rose') {
      lines.push('  border-radius: 999px;');
      lines.push('  background: #d49bae;');
      lines.push('  color: #182033;');
      lines.push('  box-shadow: 0 ' + Math.min(state.lift, 4) + 'px 0 0 #b06b83;');
      lines.push('}');
      lines.push('.' + cls + ':hover { background: #dcb0bf; }');
      lines.push('.' + cls + ':active {');
      lines.push('  transform: translateY(' + Math.min(state.lift, 4) + 'px) scale(0.97);');
      lines.push('  box-shadow: 0 1px 0 0 #b06b83;');
      lines.push('}');
    } else {
      lines.push('  border-radius: ' + state.radius + 'px;');
      lines.push('  background: transparent;');
      lines.push('  color: #182033;');
      lines.push('  border: 0;');
      lines.push('  outline: ' + state.dot + 'px dotted rgb(24 32 51 / 0.6);');
      lines.push('  outline-offset: ' + state.gap + 'px;');
      lines.push('  box-shadow: none;');
      lines.push('}');
      lines.push('.' + cls + ':hover { background: rgb(24 32 51 / 0.08); outline-color: #182033; }');
      lines.push('.' + cls + ':active { transform: scale(0.97); }');
    }

    lines.push('');
    lines.push('/* touch target: ' + s.min + 'px minimum, focus ring 2.5px at 3px offset */');
    cssOut.textContent = lines.join('\n');
  }

  /* ------------------------------- controls ------------------------------- */

  variantButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      state.variant = b.getAttribute('data-variant-btn');
      if (state.variant === 'rose') state.lift = Math.min(state.lift, 4);
      if (state.variant === 'dotted') state.pressed = false;
      if (pressToggle) {
        pressToggle.classList.remove('is-done');
        pressToggle.setAttribute('aria-pressed', 'false');
        pressToggle.textContent = 'Hold the pressed state';
      }
      paint();
    });
  });

  surfaceButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      state.surface = b.getAttribute('data-surface-btn');
      paint();
    });
  });

  sizeButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      state.size = b.getAttribute('data-size-btn');
      paint();
    });
  });

  if (labelInput) {
    labelInput.addEventListener('input', function () {
      state.label = labelInput.value.trim() || 'Ship the next release';
      if (labelCount) {
        labelCount.textContent = labelInput.value.length + ' / 34';
        labelCount.style.color = labelInput.value.length > 30 ? 'var(--rose-ink)' : '';
      }
      paint();
    });
  }

  [radius, lift, dot, gap].forEach(function (input, index) {
    if (!input) return;
    input.addEventListener('input', function () {
      var value = Number(input.value);
      if (index === 0) state.radius = value;
      if (index === 1) state.lift = value;
      if (index === 2) state.dot = value;
      if (index === 3) state.gap = value;
      paint();
    });
  });

  if (pressToggle) {
    pressToggle.addEventListener('click', function () {
      state.pressed = !state.pressed;
      pressToggle.setAttribute('aria-pressed', state.pressed ? 'true' : 'false');
      pressToggle.textContent = state.pressed ? 'Release the pressed state' : 'Hold the pressed state';
      paint();
    });
  }

  if (copyCss) {
    copyCss.addEventListener('click', function () {
      var text = cssOut.textContent;
      var done = function () {
        copyCss.textContent = 'Copied';
        copyCss.classList.add('is-done');
        if (copyStatus) copyStatus.textContent = 'CSS on your clipboard';
        toast('CSS copied. ' + variantNames[state.variant] + ', ' + sizes[state.size].font + ' px.');
        window.setTimeout(function () {
          copyCss.textContent = 'Copy CSS';
          copyCss.classList.remove('is-done');
          if (copyStatus) copyStatus.textContent = 'The values you see above';
        }, 2200);
      };
      if (window.FormaTriad && window.FormaTriad.copy) window.FormaTriad.copy(text, done);
      else done();
    });
  }

  /* ---------------------------- contrast meter --------------------------- */

  var contrastSurfaces = {
    peri: { hex: '#678cec', name: 'periwinkle' },
    surface: { hex: '#eef2fd', name: 'periwinkle-white' },
    rosewash: { hex: '#f5e6eb', name: 'rose wash' },
    rose: { hex: '#d49bae', name: 'rose' },
    ink: { hex: '#182033', name: 'navy' }
  };

  var contrastInks = {
    ink: { hex: '#182033', name: 'navy' },
    ink2: { hex: '#232e47', name: 'navy 2' },
    roseink: { hex: '#5c2a3c', name: 'rose ink' },
    surface: { hex: '#eef2fd', name: 'paper' },
    lime: { hex: '#bbcb50', name: 'lime' }
  };

  var contrast = { surface: 'surface', ink: 'ink' };

  function channel(c) {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  function luminance(hex) {
    var rgb = rgbOf(hex);
    return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
  }
  function ratio(a, b) {
    var l1 = luminance(a), l2 = luminance(b);
    var hi = Math.max(l1, l2), lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }

  var sample = document.querySelector('[data-contrast-sample]');
  var sampleTitle = document.querySelector('[data-contrast-title]');
  var sampleBody = document.querySelector('[data-contrast-body]');
  var ratioEl = document.querySelector('[data-ratio]');
  var aaEl = document.querySelector('[data-grade-aa]');
  var aaaEl = document.querySelector('[data-grade-aaa]');
  var pairEl = document.querySelector('[data-contrast-pair]');
  var noteEl = document.querySelector('[data-contrast-note]');

  function paintContrast() {
    var surface = contrastSurfaces[contrast.surface];
    var ink = contrastInks[contrast.ink];
    var value = ratio(ink.hex, surface.hex);

    if (sample) {
      sample.style.background = surface.hex;
      sample.style.color = ink.hex;
      sample.style.borderColor = 'color-mix(in oklch, ' + ink.hex + ' 24%, transparent)';
    }
    if (sampleTitle) sampleTitle.style.color = ink.hex;
    if (sampleBody) sampleBody.style.color = ink.hex;
    if (ratioEl) ratioEl.textContent = value.toFixed(2) + ':1';
    if (aaEl) {
      aaEl.textContent = value >= 4.5 ? 'AA pass' : 'AA fail';
      aaEl.className = 'grade ' + (value >= 4.5 ? 'pass' : 'fail');
    }
    if (aaaEl) {
      aaaEl.textContent = value >= 7 ? 'AAA pass' : 'AAA fail';
      aaaEl.className = 'grade ' + (value >= 7 ? 'pass' : 'fail');
    }
    if (pairEl) pairEl.textContent = ink.name + ' on ' + surface.name;
    if (noteEl) {
      noteEl.textContent = value >= 7
        ? 'Clears AAA at every size above 12 px.'
        : value >= 4.5
          ? 'Clears AA. Large display type can go bigger, body copy stays at 4.5:1.'
          : 'Below 4.5:1. Use this pair for borders or fills only, never for body copy.';
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-csurface]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-csurface') === contrast.surface ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-cink]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-cink') === contrast.ink ? 'true' : 'false');
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-csurface]'), function (b) {
    b.addEventListener('click', function () {
      contrast.surface = b.getAttribute('data-csurface');
      paintContrast();
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-cink]'), function (b) {
    b.addEventListener('click', function () {
      contrast.ink = b.getAttribute('data-cink');
      paintContrast();
    });
  });

  /* ------------------------------- token copy ----------------------------- */

  Array.prototype.forEach.call(document.querySelectorAll('[data-hex]'), function (b) {
    b.addEventListener('click', function () {
      var hex = b.getAttribute('data-hex');
      var stateEl = b.querySelector('.state');
      var done = function () {
        if (stateEl) stateEl.textContent = 'Copied';
        toast('Token copied. ' + hex);
        window.setTimeout(function () { if (stateEl) stateEl.textContent = 'Copy'; }, 1800);
      };
      if (window.FormaTriad && window.FormaTriad.copy) window.FormaTriad.copy(hex, done);
      else done();
    });
  });

  paint();
  paintContrast();
})();
