/* Solstice Prism — the optical bench.
   Four sliders drive a biconvex lens on Canvas 2D: bevel, dispersion,
   fresnel rim and the page's solar phase. The readout computes real
   contrast ratios from the current theme tokens. */
(function () {
  'use strict';

  var canvas = document.getElementById('benchCanvas');
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var TAU = Math.PI * 2;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var bevelEl = document.getElementById('bevel');
  var dispEl = document.getElementById('dispersion');
  var rimEl = document.getElementById('rim');
  var phaseEl = document.getElementById('phase');
  var bevelOut = document.getElementById('bevelOut');
  var dispOut = document.getElementById('dispersionOut');
  var rimOut = document.getElementById('rimOut');
  var phaseOut = document.getElementById('phaseOut');
  var readBevel = document.getElementById('readBevel');
  var readDisp = document.getElementById('readDisp');
  var readRim = document.getElementById('readRim');
  var readPhase = document.getElementById('readPhase');
  var readContrast = document.getElementById('readContrast');
  var readCta = document.getElementById('readCta');
  var caption = document.getElementById('benchCaption');
  var resetBtn = document.getElementById('benchReset');

  var DEFAULTS = { bevel: 58, dispersion: 34, rim: 72, phase: 8 };
  var PHASE_NAMES = { day: 'Daylight Glacier', dusk: 'Dusk Cobalt', deep: 'Deep Slate-Teal' };
  var PHASE_SHORT = { day: 'daylight', dusk: 'dusk', deep: 'deep slate' };
  var PHASE_SLIDER = { day: 8, dusk: 50, deep: 84 };

  var w = 1;
  var h = 1;
  var dpr = 1;
  var raf = null;
  var visible = true;
  var last = 0;
  var palette = readPalette();
  var phaseSync = false;

  function readPalette() {
    var cs = getComputedStyle(document.documentElement);
    var get = function (name) { return (cs.getPropertyValue(name) || '').trim(); };
    return {
      surface: get('--surface'),
      surface2: get('--surface-2'),
      ink: get('--ink'),
      ink3: get('--ink-3'),
      rule: get('--rule'),
      accent: get('--accent'),
      accentInk: get('--accent-ink'),
      link: get('--link')
    };
  }

  var probe = document.createElement('canvas');
  probe.width = 1;
  probe.height = 1;
  var probeCtx = probe.getContext('2d');
  var colorCache = {};

  /* Normalise any computed CSS colour (hex, rgb(), color(display-p3 ...))
     to sRGB bytes through a 1x1 canvas. */
  function hexToRgb(color) {
    var key = String(color).trim();
    if (colorCache[key]) return colorCache[key];
    probeCtx.clearRect(0, 0, 1, 1);
    probeCtx.fillStyle = '#000000';
    probeCtx.fillStyle = key;
    probeCtx.fillRect(0, 0, 1, 1);
    var data = probeCtx.getImageData(0, 0, 1, 1).data;
    var out = [data[0], data[1], data[2]];
    colorCache[key] = out;
    return out;
  }

  function rgba(hex, alpha) {
    var c = hexToRgb(hex);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + alpha + ')';
  }

  function channel(value) {
    var c = value / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }

  function lum(hex) {
    var c = hexToRgb(hex);
    return 0.2126 * channel(c[0]) + 0.7152 * channel(c[1]) + 0.0722 * channel(c[2]);
  }

  function contrast(a, b) {
    var l1 = lum(a);
    var l2 = lum(b);
    var hi = Math.max(l1, l2);
    var lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, w > 900 ? 1.6 : 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(0);
  }

  function values() {
    return {
      bevel: Number(bevelEl.value),
      dispersion: Number(dispEl.value),
      rim: Number(rimEl.value),
      phase: Number(phaseEl.value)
    };
  }

  function draw(time) {
    var v = values();
    var cx = w * 0.5;
    var cy = h * 0.54;
    var lensX = w * 0.44;
    var halfH = h * 0.3;
    var bulge = 26 + v.bevel * 0.62;
    var dispersion = v.dispersion / 100;
    var rim = v.rim / 100;
    var focalX = lensX + Math.max(70, halfH * 1.55 + v.bevel * 0.55 - v.dispersion * 0.35);
    var drift = reduced ? 0 : Math.sin(time * 0.6) * 1.6;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = palette.surface2;
    ctx.fillRect(0, 0, w, h);

    /* optical ruler */
    ctx.strokeStyle = rgba(palette.ink, 0.14);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.06, h * 0.9);
    ctx.lineTo(w * 0.94, h * 0.9);
    ctx.stroke();
    for (var i = 0; i <= 8; i += 1) {
      var rx = w * 0.06 + (w * 0.88) * (i / 8);
      ctx.beginPath();
      ctx.moveTo(rx, h * 0.9);
      ctx.lineTo(rx, h * 0.9 + (i % 2 === 0 ? 7 : 4));
      ctx.stroke();
    }
    ctx.fillStyle = rgba(palette.ink3 || palette.ink, 0.85);
    ctx.font = '10px "Commit Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('0', w * 0.06, h * 0.9 + 20);
    ctx.textAlign = 'right';
    ctx.fillText('300 mm', w * 0.94, h * 0.9 + 20);

    /* the beam box */
    ctx.strokeStyle = rgba(palette.ink, 0.12);
    ctx.setLineDash([1, 6]);
    ctx.beginPath();
    ctx.moveTo(w * 0.06, h * 0.18);
    ctx.lineTo(w * 0.94, h * 0.18);
    ctx.moveTo(w * 0.06, h * 0.78);
    ctx.lineTo(w * 0.94, h * 0.78);
    ctx.stroke();
    ctx.setLineDash([]);

    /* light source */
    var sourceX = w * 0.07;
    var sourceGlow = ctx.createRadialGradient(sourceX, cy, 0, sourceX, cy, h * 0.24);
    sourceGlow.addColorStop(0, rgba(palette.accent, 0.16));
    sourceGlow.addColorStop(1, rgba(palette.accent, 0));
    ctx.fillStyle = sourceGlow;
    ctx.fillRect(0, 0, w * 0.3, h);
    ctx.beginPath();
    ctx.moveTo(sourceX, cy - halfH * 0.86);
    ctx.lineTo(sourceX, cy + halfH * 0.86);
    ctx.strokeStyle = rgba(palette.accent, 0.9);
    ctx.lineWidth = 2.4;
    ctx.stroke();

    /* rays: five cool wavelengths */
    var rayColors = [palette.ink, '#1E4B57', palette.link, '#4E7BE8', palette.accent];
    var count = 5;
    for (var r = 0; r < count; r += 1) {
      var offset = (r - (count - 1) / 2) * (halfH * 0.42);
      var enterY = cy + offset + drift;
      var spread = (r - (count - 1) / 2) * dispersion * h * 0.12;
      var focalY = cy + spread;
      var slope = (focalY - enterY) / (focalX - lensX);
      var endY = focalY + slope * (w * 0.98 - focalX);

      ctx.beginPath();
      ctx.moveTo(sourceX, enterY);
      ctx.lineTo(lensX - bulge * 0.55, enterY);
      ctx.quadraticCurveTo(lensX + 2, enterY + (focalY - enterY) * 0.28, focalX, focalY);
      ctx.lineTo(w * 0.98, endY);
      ctx.strokeStyle = rgba(rayColors[r], r === 4 ? 0.95 : 0.72);
      ctx.lineWidth = r === 4 ? 1.8 : 1.1;
      ctx.stroke();

      /* entry dot */
      ctx.beginPath();
      ctx.arc(lensX - bulge * 0.55, enterY, 1.6, 0, TAU);
      ctx.fillStyle = rgba(rayColors[r], 0.9);
      ctx.fill();
    }

    /* focal plane */
    ctx.setLineDash([2, 5]);
    ctx.beginPath();
    ctx.moveTo(focalX, h * 0.22);
    ctx.lineTo(focalX, h * 0.84);
    ctx.strokeStyle = rgba(palette.ink, 0.3);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);

    /* focus caustic */
    var focusR = 8 + rim * 26;
    var focusGlow = ctx.createRadialGradient(focalX, cy, 0, focalX, cy, focusR * 2.2);
    focusGlow.addColorStop(0, rgba(palette.accent, 0.5 + rim * 0.35));
    focusGlow.addColorStop(0.35, rgba(palette.accent, 0.16));
    focusGlow.addColorStop(1, rgba(palette.accent, 0));
    ctx.fillStyle = focusGlow;
    ctx.beginPath();
    ctx.arc(focalX, cy, focusR * 2.2, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(focalX, cy, 2.4, 0, TAU);
    ctx.fillStyle = rgba(palette.accent, 0.95);
    ctx.fill();

    /* the glass */
    var lensTop = cy - halfH;
    var lensBot = cy + halfH;
    ctx.beginPath();
    ctx.moveTo(lensX - bulge * 0.18, lensTop);
    ctx.bezierCurveTo(lensX + bulge, lensTop + halfH * 0.42, lensX + bulge, lensBot - halfH * 0.42, lensX - bulge * 0.18, lensBot);
    ctx.bezierCurveTo(lensX - bulge * 0.92, lensBot - halfH * 0.42, lensX - bulge * 0.92, lensTop + halfH * 0.42, lensX - bulge * 0.18, lensTop);
    ctx.closePath();

    var glass = ctx.createLinearGradient(lensX - bulge, lensTop, lensX + bulge, lensBot);
    glass.addColorStop(0, rgba(palette.surface2, 0.92));
    glass.addColorStop(0.45, rgba(palette.surface, 0.42));
    glass.addColorStop(1, rgba(palette.surface2, 0.68));
    ctx.fillStyle = glass;
    ctx.fill();

    ctx.strokeStyle = rgba(palette.ink, 0.38);
    ctx.lineWidth = 1.3;
    ctx.stroke();

    if (rim > 0.01) {
      ctx.save();
      ctx.shadowColor = rgba(palette.accent, rim * 0.7);
      ctx.shadowBlur = 10 + rim * 26;
      ctx.strokeStyle = rgba(palette.accent, rim * 0.85);
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }

    /* internal reflection */
    ctx.beginPath();
    ctx.moveTo(lensX + bulge * 0.55, lensTop + halfH * 0.42);
    ctx.quadraticCurveTo(lensX + bulge * 0.72, cy, lensX + bulge * 0.55, lensBot - halfH * 0.42);
    ctx.strokeStyle = rgba(palette.surface, 0.55);
    ctx.lineWidth = 1.6;
    ctx.stroke();

    /* lens mount */
    ctx.strokeStyle = rgba(palette.ink, 0.45);
    ctx.lineWidth = 2;
    [[lensTop - 12, lensTop - 2], [lensBot + 2, lensBot + 12]].forEach(function (pair) {
      ctx.beginPath();
      ctx.moveTo(lensX - 7, pair[0]);
      ctx.lineTo(lensX + 7, pair[0]);
      ctx.stroke();
    });

    /* focal annotation */
    ctx.fillStyle = rgba(palette.ink3 || palette.ink, 0.9);
    ctx.font = '10px "Commit Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('focus', focalX + 8, h * 0.22 - 6);

    /* dispersion fringe on the focal plane */
    if (dispersion > 0.05) {
      ['#2D4FE8', '#8FB6E8', '#D2F800'].forEach(function (color, index) {
        ctx.beginPath();
        ctx.moveTo(focalX, cy);
        ctx.lineTo(w * 0.97, cy + (index - 1) * dispersion * h * 0.3);
        ctx.strokeStyle = rgba(color, 0.18 + dispersion * 0.18);
        ctx.lineWidth = 4;
        ctx.stroke();
      });
    }
  }

  function frame(now) {
    if (!visible) { raf = null; return; }
    var time = now / 1000;
    draw(time);
    if (reduced) { raf = null; return; }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf) return;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
  }

  function fmt(n, digits) {
    return Number(n).toFixed(digits);
  }

  function phaseFor(value) {
    if (value < 34) return 'day';
    if (value < 67) return 'dusk';
    return 'deep';
  }

  function updateReadout() {
    var v = values();
    var phase = phaseFor(v.phase);
    var ratio = contrast(palette.surface, palette.ink);
    var ctaRatio = contrast(palette.accent, palette.accentInk);

    bevelOut.textContent = v.bevel;
    dispOut.textContent = v.dispersion;
    rimOut.textContent = v.rim;
    phaseOut.textContent = PHASE_NAMES[phase].split(' ')[0];

    readBevel.textContent = fmt(12 + v.bevel * 0.55, 1) + '°';
    readDisp.textContent = fmt(v.dispersion * 0.18, 1) + ' px';
    readRim.textContent = fmt(v.rim / 100 * 0.9, 2);
    readPhase.textContent = PHASE_NAMES[phase];
    readContrast.textContent = fmt(ratio, 1) + ':1';
    readCta.textContent = fmt(ctaRatio, 1) + ':1 · AA';
    if (caption) caption.textContent = 'focal ' + Math.round(160 + v.bevel * 0.55) + ' mm · ' + PHASE_SHORT[phase];
  }

  function onSlider() {
    var phase = phaseFor(Number(phaseEl.value));
    updateReadout();
    if (!phaseSync && window.SP && window.SP.getPhase() !== phase) {
      window.SP.setPhase(phase);
    }
    if (reduced) draw(0);
    else start();
  }

  [bevelEl, dispEl, rimEl, phaseEl].forEach(function (el) {
    if (el) el.addEventListener('input', onSlider);
  });

  document.addEventListener('sp:phase', function (event) {
    palette = readPalette();
    var phase = event.detail.phase;
    phaseSync = true;
    if (phaseEl) phaseEl.value = PHASE_SLIDER[phase];
    phaseSync = false;
    updateReadout();
    draw(0);
    if (!reduced) start();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      bevelEl.value = DEFAULTS.bevel;
      dispEl.value = DEFAULTS.dispersion;
      rimEl.value = DEFAULTS.rim;
      phaseEl.value = DEFAULTS.phase;
      if (window.SP) window.SP.setPhase('day');
      onSlider();
      bevelEl.focus();
    });
  }

  if ('ResizeObserver' in window) {
    new ResizeObserver(function () { resize(); }).observe(canvas);
  } else {
    window.addEventListener('resize', resize);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start();
      else stop();
    }, { threshold: 0 }).observe(canvas);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { draw(0); });
  }

  phaseSync = true;
  var currentPhase = window.SP ? window.SP.getPhase() : 'day';
  phaseEl.value = PHASE_SLIDER[currentPhase] === undefined ? 8 : PHASE_SLIDER[currentPhase];
  phaseSync = false;

  palette = readPalette();
  resize();
  updateReadout();
  start();
})();
