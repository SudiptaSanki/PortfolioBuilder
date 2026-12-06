/* Cairn Editions. Press lab: the jacket proof bench, the spine texture
   switcher, and the contrast inspector measured from rendered pixels. */
(function () {
  'use strict';

  /* ---------- wave ---------- */
  var canvas = document.querySelector('[data-wave-canvas]');
  var wave = null;
  if (canvas && window.CairnWave) {
    wave = new window.CairnWave({
      canvas: canvas,
      variant: 'jacket',
      frame: canvas.closest('.wave-frame'),
      fpsEl: document.querySelector('[data-wave-fps]')
    });
    window.cairnWave = wave;

    var sliders = document.querySelectorAll('[data-wave-param]');
    var syncFill = function (input) {
      var min = parseFloat(input.min || '0');
      var max = parseFloat(input.max || '100');
      var pct = ((parseFloat(input.value) - min) / (max - min)) * 100;
      input.style.setProperty('--fill', pct.toFixed(1) + '%');
    };
    var fmt = function (name, v) {
      if (name === 'speed') return v.toFixed(2) + '×';
      if (name === 'chrom') return v.toFixed(1) + ' px';
      return Math.round(v) + ' px';
    };
    var setAll = function () {
      Array.prototype.forEach.call(sliders, function (input) {
        var name = input.getAttribute('data-wave-param');
        input.value = String(wave.params[name]);
        var out = document.querySelector('[data-wave-value="' + name + '"]');
        if (out) out.textContent = fmt(name, wave.params[name]);
        syncFill(input);
      });
    };

    Array.prototype.forEach.call(sliders, function (input) {
      var name = input.getAttribute('data-wave-param');
      var out = document.querySelector('[data-wave-value="' + name + '"]');
      var sync = function () {
        var v = parseFloat(input.value);
        wave.setParam(name, v);
        if (out) out.textContent = fmt(name, v);
        syncFill(input);
        var pressed = document.querySelector('.preset[aria-pressed="true"]');
        if (pressed) pressed.setAttribute('aria-pressed', 'false');
      };
      input.addEventListener('input', sync);
      sync();
    });

    var presets = document.querySelectorAll('[data-preset]');
    Array.prototype.forEach.call(presets, function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-preset');
        var sets = {
          proof: { cell: 16, amp: 4, chrom: 1, speed: .8 },
          foil: { cell: 7, amp: 9, chrom: 2.2, speed: .45 },
          newsprint: { cell: 24, amp: 3, chrom: .5, speed: 1.1 },
          grain: { cell: 3, amp: 2.4, chrom: 1, speed: 1.9 }
        };
        var conf = sets[p] || sets.proof;
        Object.keys(conf).forEach(function (k) { wave.setParam(k, conf[k]); });
        setAll();
        Array.prototype.forEach.call(presets, function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
      });
    });

    var pause = document.querySelector('[data-wave-toggle]');
    if (pause) {
      pause.addEventListener('click', function () {
        var running = wave.toggle();
        pause.setAttribute('aria-pressed', running ? 'false' : 'true');
        var label = pause.querySelector('[data-label]');
        if (label) label.textContent = running ? 'Pause' : 'Play';
        var icon = pause.querySelector('use');
        if (icon) icon.setAttribute('href', running ? '#ico-pause' : '#ico-play');
      });
    }

    var reset = document.querySelector('[data-wave-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        wave.reset();
        setAll();
        Array.prototype.forEach.call(presets, function (b) { b.setAttribute('aria-pressed', 'false'); });
      });
    }

    var rippleBtn = document.querySelector('[data-wave-ripple]');
    if (rippleBtn) rippleBtn.addEventListener('click', function () { wave.pulse(); });
  }

  /* ---------- spine textures ---------- */
  var spineObj = document.querySelector('[data-spine-object]');
  var texTabs = document.querySelectorAll('[data-texture]');
  var texFields = {
    'data-tex-material': document.querySelector('[data-tex-material]'),
    'data-tex-weight': document.querySelector('[data-tex-weight]'),
    'data-tex-coat': document.querySelector('[data-tex-coat]'),
    'data-tex-press': document.querySelector('[data-tex-press]')
  };
  var textureData = {
    cloth: {
      cls: 'spine-object--cloth',
      material: 'Brillianta cloth, 2',
      weight: '120 gsm, 1.4 mm board',
      coat: 'Uncoated, blind deboss',
      press: 'Debossed at 90°C, 12 seconds'
    },
    foil: {
      cls: 'spine-object--foil',
      material: 'Kurz Luxor foil, 337',
      weight: 'Gold on Brillianta 2',
      coat: 'Hot foil, 118°C',
      press: 'Stamped two passes, 0.6 mm relief'
    },
    linen: {
      cls: 'spine-object--linen',
      material: 'Wibalin linen weave',
      weight: '115 gsm, 1.5 mm board',
      coat: 'Uncoated, screen glazed',
      press: 'Screen glaze drawn at 40 threads per cm'
    }
  };

  Array.prototype.forEach.call(texTabs, function (tab) {
    tab.addEventListener('click', function () {
      var key = tab.getAttribute('data-texture');
      var conf = textureData[key];
      if (!conf || !spineObj) return;
      spineObj.className = 'spine-object ' + conf.cls;
      Array.prototype.forEach.call(texTabs, function (t) {
        t.setAttribute('aria-pressed', t === tab ? 'true' : 'false');
      });
      texFields['data-tex-material'].textContent = conf.material;
      texFields['data-tex-weight'].textContent = conf.weight;
      texFields['data-tex-coat'].textContent = conf.coat;
      texFields['data-tex-press'].textContent = conf.press;
      var ann = document.querySelector('[data-tex-announce]');
      if (ann) ann.textContent = key.charAt(0).toUpperCase() + key.slice(1) + ' texture loaded: ' + conf.material + '.';
    });
  });

  /* ---------- contrast inspector ---------- */
  var sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = 24;
  sampleCanvas.height = 24;
  var sctx = sampleCanvas.getContext('2d', { willReadFrequently: true });

  function parseRGB(str) {
    var m = str.match(/rgba?\(([^)]+)\)/);
    if (!m) return [0, 0, 0];
    var parts = m[1].split(',').map(function (n) { return parseFloat(n); });
    return [parts[0], parts[1], parts[2]];
  }

  function channel(c) {
    var v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  }

  function luminance(rgb) {
    return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
  }

  function ratioFrom(fg, bg) {
    var l1 = luminance(fg);
    var l2 = luminance(bg);
    var hi = Math.max(l1, l2);
    var lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }

  /* Paint the two colours, then read the pixels back. This measures what
     the display is actually handed, not what the stylesheet intended. */
  function measure(fg, bg) {
    sctx.clearRect(0, 0, 24, 24);
    sctx.fillStyle = bg;
    sctx.fillRect(0, 0, 24, 24);
    sctx.fillStyle = fg;
    sctx.fillRect(8, 8, 8, 8);
    var b = sctx.getImageData(2, 2, 1, 1).data;
    var f = sctx.getImageData(12, 12, 1, 1).data;
    var bgRGB = [b[0], b[1], b[2]];
    var fgRGB = [f[0], f[1], f[2]];
    return { ratio: ratioFrom(fgRGB, bgRGB), fg: fgRGB, bg: bgRGB };
  }

  function badgeFor(r) {
    if (r >= 7) return { cls: 'badge--aaa', label: 'AAA' };
    if (r >= 4.5) return { cls: 'badge--aa', label: 'AA' };
    if (r >= 3) return { cls: 'badge--large', label: 'AA large' };
    return { cls: 'badge--fail', label: 'Fail' };
  }

  var pairRows = document.querySelectorAll('[data-pair]');
  var passCount = 0;
  Array.prototype.forEach.call(pairRows, function (row) {
    var chip = row.querySelector('.pair__chip');
    var ratioEl = row.querySelector('[data-pair-ratio]');
    var badgeEl = row.querySelector('[data-pair-badge]');
    if (!chip) return;
    var cs = getComputedStyle(chip);
    var m = measure(cs.color, cs.backgroundColor);
    if (ratioEl) ratioEl.textContent = m.ratio.toFixed(2) + ':1';
    var b = badgeFor(m.ratio);
    if (badgeEl) {
      badgeEl.className = 'badge ' + b.cls;
      badgeEl.textContent = b.label;
    }
    if (m.ratio >= 4.5) passCount += 1;
  });
  var passEl = document.querySelector('[data-pair-pass]');
  if (passEl) passEl.textContent = passCount + ' of ' + pairRows.length;

  /* custom pair */
  var fgSel = document.querySelector('[data-fg]');
  var bgSel = document.querySelector('[data-bg]');
  var sampleEl = document.querySelector('[data-sample]');
  var sampleRatio = document.querySelector('[data-sample-ratio]');
  var sampleBadge = document.querySelector('[data-sample-badge]');
  var sampleNote = document.querySelector('[data-sample-note]');

  function renderSample() {
    if (!fgSel || !bgSel || !sampleEl) return;
    var fg = fgSel.value;
    var bg = bgSel.value;
    sampleEl.style.color = fg;
    sampleEl.style.backgroundColor = bg;
    var m = measure(fg, bg);
    if (sampleRatio) sampleRatio.textContent = m.ratio.toFixed(2) + ':1';
    var b = badgeFor(m.ratio);
    if (sampleBadge) {
      sampleBadge.className = 'badge ' + b.cls;
      sampleBadge.textContent = b.label;
    }
    if (sampleNote) {
      sampleNote.textContent = m.ratio >= 4.5
        ? 'Body text clears AA at this pair.'
        : m.ratio >= 3
          ? 'Large text only. Do not set a caption in this pair.'
          : 'Below AA. Reserve this pair for rules and rules alone.';
    }
  }

  if (fgSel && bgSel) {
    fgSel.addEventListener('change', renderSample);
    bgSel.addEventListener('change', renderSample);
    renderSample();
  }
})();
