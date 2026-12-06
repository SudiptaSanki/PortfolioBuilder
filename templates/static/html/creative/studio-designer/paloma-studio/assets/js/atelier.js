/* Paloma Studio — atelier: button inspector, contrast audit, OKLCH harmony bench */
(function () {
  'use strict';

  var stage = document.getElementById('bench-stage');
  if (!stage) return;

  var preview = document.getElementById('preview-btn');
  var previewLabel = document.getElementById('preview-label');
  var groundName = document.getElementById('stage-ground-name');
  var buildLabel = document.getElementById('build-label');
  var groundLabel = document.getElementById('ground-label');
  var pairLabel = document.getElementById('pair-label');
  var sizeLabel = document.getElementById('size-label');
  var sizeOutput = document.getElementById('size-output');
  var sizeRange = document.getElementById('size');
  var ratioEl = document.getElementById('ratio');
  var verdictNormal = document.getElementById('verdict-normal');
  var verdictLarge = document.getElementById('verdict-large');
  var stageNote = document.getElementById('stage-note');

  var GROUNDS = {
    canvas: { label: 'Lavender mist', hex: '#ded4e8', ink: '#21142b', muted: '#5b4468' },
    card: { label: 'Lilac card', hex: '#f3eef8', ink: '#21142b', muted: '#5b4468' },
    plum: { label: 'Deep plum', hex: '#21142b', ink: '#f3eef8', muted: '#c9b7db' }
  };
  var PAIRS = {
    fuchsia: { label: 'White on berry', bg: '#c7395f', ink: '#ffffff' },
    saffron: { label: 'Plum on saffron', bg: '#e8ba40', ink: '#21142b' },
    plum: { label: 'Lilac on plum', bg: '#21142b', ink: '#f3eef8' },
    berryplum: { label: 'Plum on berry', bg: '#c7395f', ink: '#21142b' }
  };
  var BUILDS = { ticket: 'Perforated ticket', pill: 'Split pill', stamp: 'Saffron stamp' };
  var SIZES = [
    { label: 'S', font: 13.5, min: 44, icon: 34, name: '13.5 px' },
    { label: 'M', font: 15, min: 52, icon: 40, name: '15 px' },
    { label: 'L', font: 17, min: 60, icon: 46, name: '17 px' }
  ];

  var state = { build: 'pill', ground: 'card', pair: 'fuchsia', size: 1 };

  /* --- colour maths -------------------------------------------------------- */
  function hexToRgb(hex) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function luminance(hex) {
    var rgb = hexToRgb(hex).map(function (v) {
      var c = v / 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }
  function contrast(a, b) {
    var la = luminance(a), lb = luminance(b);
    var hi = Math.max(la, lb), lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }
  function verdict(value, threshold) {
    return value >= threshold - 0.005;
  }

  /* --- inspector ----------------------------------------------------------- */
  function paintButton() {
    var ground = GROUNDS[state.ground];
    var pair = PAIRS[state.pair];
    var size = SIZES[state.size];

    stage.style.setProperty('--stage-bg', ground.hex);
    stage.style.setProperty('--stage-ink', ground.ink);
    stage.style.setProperty('--stage-muted', ground.muted);
    stage.setAttribute('data-stage', state.ground);
    groundName.textContent = ground.label;
    groundLabel.textContent = ground.label;
    buildLabel.textContent = BUILDS[state.build];
    pairLabel.textContent = pair.label;
    sizeLabel.textContent = size.name;
    sizeOutput.textContent = size.label;

    preview.className = 'btn btn--' + state.build;
    preview.style.cssText = '';
    preview.style.fontSize = size.font + 'px';
    preview.style.minHeight = size.min + 'px';

    if (state.build === 'ticket') {
      preview.style.color = ground.ink;
      preview.style.borderColor = ground.ink;
      preview.style.setProperty('--ticket-accent', pair.bg);
      preview.style.setProperty('--stub', '48px');
      stageNote.textContent = 'A ticket has no fill. Its label takes the ground ink and the pair colours the arrow, so the ratio below measures ground ink against ground.';
    } else {
      preview.style.color = pair.ink;
      preview.style.backgroundColor = pair.bg;
      preview.style.backgroundImage = 'linear-gradient(in oklch, ' + pair.bg + ', color-mix(in oklch, ' + pair.bg + ' 86%, #21142b))';
      stageNote.textContent = 'The label is measured against the button fill, using the base colour the stylesheet declares. The gradient runs darker toward the right.';
      var icon = preview.querySelector('.btn__icon');
      if (icon) {
        icon.style.width = size.icon + 'px';
        icon.style.height = size.icon + 'px';
      }
    }

    var labelInk = state.build === 'ticket' ? ground.ink : pair.ink;
    var effective = state.build === 'ticket' ? ground.hex : pair.bg;
    var value = contrast(labelInk, effective);
    ratioEl.textContent = value.toFixed(2);
    var normal = verdict(value, 4.5);
    var large = verdict(value, 3);
    verdictNormal.textContent = normal ? 'Pass' : 'Fail';
    verdictNormal.className = normal ? 'pass' : 'fail';
    verdictLarge.textContent = large ? 'Pass' : 'Fail';
    verdictLarge.className = large ? 'pass' : 'fail';
  }

  function setPressed(groupSelector, attribute, value) {
    document.querySelectorAll(groupSelector).forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute(attribute) === value));
    });
  }

  document.querySelectorAll('[data-build]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.build = btn.getAttribute('data-build');
      setPressed('[data-build]', 'data-build', state.build);
      paintButton();
    });
  });
  document.querySelectorAll('[data-ground]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.ground = btn.getAttribute('data-ground');
      setPressed('.control-group [data-ground]', 'data-ground', state.ground);
      paintButton();
    });
  });
  document.querySelectorAll('[data-pair]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.pair = btn.getAttribute('data-pair');
      setPressed('[data-pair]', 'data-pair', state.pair);
      paintButton();
    });
  });
  if (sizeRange) {
    sizeRange.addEventListener('input', function () {
      state.size = Number(sizeRange.value);
      paintButton();
    });
  }

  paintButton();

  /* --- harmony bench ------------------------------------------------------- */
  var swatchWrap = document.getElementById('swatches');
  if (!swatchWrap) return;

  var hueInput = document.getElementById('hue');
  var hueValue = document.getElementById('hue-value');
  var hubHex = document.getElementById('hub-hex');
  var hubHue = document.getElementById('hub-hue');
  var tokenCode = document.getElementById('token-code');
  var copyBtn = document.getElementById('copy-tokens');
  var copyNote = document.getElementById('copy-note');
  var wheel = document.querySelector('.wheel');
  var markers = Array.prototype.slice.call(document.querySelectorAll('.wheel__marker'));

  var ROLES = [
    { key: 'ground', token: '--ground', name: 'Ground', L: 0.87, C: 0.034 },
    { key: 'card', token: '--card', name: 'Card', L: 0.95, C: 0.014 },
    { key: 'structure', token: '--structure', name: 'Structure', L: 0.21, C: 0.052 },
    { key: 'accent', token: '--accent', name: 'Accent', L: 0.52, C: 0.155 },
    { key: 'highlight', token: '--highlight', name: 'Highlight', L: 0.81, C: 0.095 }
  ];
  var RULES = {
    analogous: { label: 'Analogous', offsets: [0, 12, -24, 16, 32] },
    split: { label: 'Split-complementary', offsets: [0, 8, 210, 0, 150] },
    triadic: { label: 'Triadic', offsets: [0, 10, 120, 240, 60] }
  };
  var hState = { hue: Number(hueInput ? hueInput.value : 330), rule: 'analogous' };
  var copyTimer = null;

  function oklchToHex(L, C, hueDeg) {
    var hr = hueDeg * Math.PI / 180;
    var a = C * Math.cos(hr);
    var b = C * Math.sin(hr);
    var l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    var m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    var s_ = L - 0.0894841775 * a - 1.2914855480 * b;
    var l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
    var rgb = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    ];
    var out = rgb.map(function (v) {
      var x = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
      return Math.round(Math.max(0, Math.min(1, x)) * 255);
    });
    return '#' + out.map(function (v) { return v.toString(16).padStart(2, '0'); }).join('');
  }

  function normalise(hue) {
    return ((hue % 360) + 360) % 360;
  }

  function renderHarmony() {
    var offsets = RULES[hState.rule].offsets;
    var colors = ROLES.map(function (role, i) {
      return oklchToHex(role.L, role.C, normalise(hState.hue + offsets[i]));
    });
    var structure = colors[2];

    swatchWrap.textContent = '';
    ROLES.forEach(function (role, i) {
      var hex = colors[i];
      var card = document.createElement('div');
      card.className = 'swatch-card';
      var fill = document.createElement('div');
      fill.className = 'fill';
      fill.style.backgroundColor = hex;
      var meta = document.createElement('div');
      meta.className = 'meta';
      var roleEl = document.createElement('span');
      roleEl.className = 'role';
      roleEl.textContent = role.name;
      var hexEl = document.createElement('span');
      hexEl.className = 'hex';
      hexEl.textContent = hex.toUpperCase();
      var ratio = document.createElement('span');
      ratio.className = 'ratio';
      ratio.textContent = role.key === 'structure'
        ? 'ink base'
        : 'ink ' + contrast(structure, hex).toFixed(1) + ':1';
      meta.appendChild(roleEl);
      meta.appendChild(hexEl);
      meta.appendChild(ratio);
      card.appendChild(fill);
      card.appendChild(meta);
      card.setAttribute('aria-label', role.name + ' ' + hex + ', ' + ratio.textContent);
      swatchWrap.appendChild(card);
    });

    var tokens = ':root {\n' + ROLES.map(function (role, i) {
      return '  ' + role.token + ': ' + colors[i] + ';';
    }).join('\n') + '\n}';
    tokenCode.textContent = tokens;

    if (hueInput) hueInput.value = String(hState.hue);
    if (hueValue) hueValue.textContent = hState.hue + '\u00B0';
    if (hubHex) hubHex.textContent = colors[3].toUpperCase();
    if (hubHue) hubHue.textContent = hState.hue + '\u00B0';

    var radius = wheel ? wheel.offsetWidth / 2 - 8 : 0;
    markers.forEach(function (marker, i) {
      if (i >= colors.length) return;
      marker.style.backgroundColor = colors[i];
      marker.style.transform = 'rotate(' + normalise(hState.hue + offsets[i]) + 'deg) translateY(-' + radius + 'px)';
    });

    document.querySelectorAll('[data-rule]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-rule') === hState.rule));
    });
  }

  document.querySelectorAll('[data-rule]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      hState.rule = btn.getAttribute('data-rule');
      renderHarmony();
    });
  });
  if (hueInput) {
    hueInput.addEventListener('input', function () {
      hState.hue = Number(hueInput.value);
      renderHarmony();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = tokenCode.textContent;
      var done = function () {
        copyNote.textContent = 'Copied · ' + ROLES.length + ' custom properties';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          copyNote.textContent = 'Tokens update as you move';
        }, 2600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(area);
      if (ok) done(); else copyNote.textContent = 'Select the block below to copy';
    } catch (err) {
      copyNote.textContent = 'Select the block below to copy';
    }
  }

  renderHarmony();
  window.addEventListener('resize', function () {
    var radius = wheel ? wheel.offsetWidth / 2 - 8 : 0;
    var offsets = RULES[hState.rule].offsets;
    markers.forEach(function (marker, i) {
      marker.style.transform = 'rotate(' + normalise(hState.hue + offsets[i]) + 'deg) translateY(-' + radius + 'px)';
    });
  });
})();
