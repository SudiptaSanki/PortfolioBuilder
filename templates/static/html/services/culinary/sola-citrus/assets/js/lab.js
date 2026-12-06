/* Sola Citrus — fizz lab: sliders, carbonation canvas, contrast readout. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var brix = document.querySelector('[data-brix]');
  var co2 = document.querySelector('[data-co2]');
  var acc = document.querySelector('[data-accent]');
  if (!brix || !co2 || !acc) return;

  var outBrix = document.querySelector('[data-brix-out]');
  var outCo2 = document.querySelector('[data-co2-out]');
  var outAcc = document.querySelector('[data-accent-out]');
  var wordBrix = document.querySelector('[data-brix-word]');
  var wordCo2 = document.querySelector('[data-co2-word]');
  var wordAcc = document.querySelector('[data-accent-word]');
  var preview = document.querySelector('[data-label-preview]');
  var meta = document.querySelector('[data-preview-meta]');
  var hexOut = document.querySelector('[data-accent-hex]');
  var ratioText = document.querySelector('[data-ratio-text]');
  var ratioInk = document.querySelector('[data-ratio-ink]');
  var verdictText = document.querySelector('[data-verdict-text]');
  var verdictInk = document.querySelector('[data-verdict-ink]');
  var note = document.querySelector('[data-note]');
  var canvas = document.querySelector('[data-lab-canvas]');
  var toast = document.querySelector('[data-toast]');

  var CREAM = '#FFF0CC';
  var INK = '#2B1406';
  var LIME = '#C4F042';

  /* ---------- colour maths ---------- */
  function hexToRgb(h) {
    h = h.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function lum(hex) {
    var c = hexToRgb(hex).map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function ratio(a, b) {
    var la = lum(a), lb = lum(b);
    var hi = Math.max(la, lb), lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }
  function rgbToHex(r, g, b) {
    function p(v) { return ('0' + Math.round(Math.max(0, Math.min(255, v))).toString(16)).slice(-2); }
    return '#' + p(r) + p(g) + p(b);
  }
  function hsl(hex) {
    var c = hexToRgb(hex).map(function (v) { return v / 255; });
    var max = Math.max.apply(null, c), min = Math.min.apply(null, c);
    var l = (max + min) / 2, h = 0, s = 0, d = max - min;
    if (d !== 0) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (max === c[0]) h = 60 * (((c[1] - c[2]) / d) % 6);
      else if (max === c[1]) h = 60 * ((c[2] - c[0]) / d + 2);
      else h = 60 * ((c[0] - c[1]) / d + 4);
    }
    if (h < 0) h += 360;
    return [h, s, l];
  }
  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    var c = (1 - Math.abs(2 * l - 1)) * s;
    var x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    var m = l - c / 2;
    var r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }
  var ORANGE_HSL = hsl('#FF5E00');
  var ACC_HSL = hsl(LIME);
  function accentAt(t) {
    var h = ORANGE_HSL[0] + (ACC_HSL[0] - ORANGE_HSL[0]) * t;
    var s = ORANGE_HSL[1] + (ACC_HSL[1] - ORANGE_HSL[1]) * t;
    var l = ORANGE_HSL[2] + (ACC_HSL[2] - ORANGE_HSL[2]) * t;
    return hslToHex(h, s, l);
  }

  function verdict(r) {
    if (r >= 7) return ['AAA', 'pass'];
    if (r >= 4.5) return ['AA', 'pass'];
    if (r >= 3) return ['Large only', 'fail'];
    return ['Fail', 'fail'];
  }
  function fmt(r) { return r.toFixed(1) + ':1'; }

  /* ---------- words ---------- */
  function brixWords(v) {
    if (v < 9.4) return ['Barely sweet', 'Barely sweet. The rind does all the work.'];
    if (v < 11.2) return ['Medium sweet', 'Medium sweet. Bitter orange still leads.'];
    if (v < 13.4) return ['Sweet', 'Sweet. The lime reads as aroma rather than bite.'];
    return ['Syrupy', 'Syrupy. Fine over ice, wrong straight from the can.'];
  }
  function co2Words(v) {
    if (v < 3.2) return ['Soft', 'Soft. More like a still juice that caught a sparkle.'];
    if (v < 4.2) return ['Lively', 'Lively. Sharp on the first sip, settles by the third.'];
    if (v < 4.9) return ['Sharp', 'Sharp. Keep the can away from your face when you open it.'];
    return ['Aggressive', 'Aggressive. Good in a highball, hard work on its own.'];
  }
  function accWords(v) {
    if (v < 15) return 'Mostly orange. Lime sits in the label band and the buttons.';
    if (v < 45) return 'An orange can with a lime seam down the label.';
    if (v < 75) return 'Two-tone. Reads closer to a citrus mix than one fruit.';
    return 'Lime-led. Cold and loud, less like juice than the house can.';
  }

  /* ---------- canvas ---------- */
  var W = 0, H = 0, dpr = 1, bubbles = [], raf = 0, visible = true, speed = 1;
  var panel = { x: 12, y: 12, w: 100, h: 100, r: 10 };
  var accent = '#FF5E00';

  function ctxOf() { return canvas ? canvas.getContext('2d') : null; }

  function measure() {
    if (!canvas) return;
    var box = canvas.getBoundingClientRect();
    W = Math.max(10, box.width);
    H = Math.max(10, box.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    var c = ctxOf();
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    panel = { x: 14, y: 14, w: W - 28, h: H - 28, r: 10 };
    seed();
  }

  function makeBubble(spread) {
    return {
      x: panel.x + Math.random() * panel.w,
      y: spread ? panel.y + Math.random() * panel.h : panel.y + panel.h + Math.random() * 40,
      r: 0.9 + Math.random() * 3.4,
      v: 0.25 + Math.random() * 0.55 + speed * 0.35,
      ph: Math.random() * Math.PI * 2,
      wob: 0.008 + Math.random() * 0.02,
      a: 0.25 + Math.random() * 0.45
    };
  }

  function seed() {
    var n = Math.round(34 + (Number(co2.value) - 2.5) * 30);
    bubbles = [];
    for (var i = 0; i < n; i += 1) bubbles.push(makeBubble(true));
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function paint() {
    var c = ctxOf();
    if (!c) return;
    c.clearRect(0, 0, W, H);
    roundRect(c, panel.x, panel.y, panel.w, panel.h, panel.r);
    c.fillStyle = accent;
    c.fill();
    c.save();
    c.clip();
    for (var i = 0; i < bubbles.length; i += 1) {
      var b = bubbles[i];
      c.beginPath();
      c.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      c.fillStyle = 'rgba(255,247,226,' + b.a.toFixed(2) + ')';
      c.fill();
      c.beginPath();
      c.arc(b.x - b.r * 0.3, b.y - b.r * 0.32, Math.max(0.4, b.r * 0.32), 0, Math.PI * 2);
      c.fillStyle = 'rgba(255,255,255,.9)';
      c.fill();
    }
    c.restore();
    c.beginPath();
    roundRect(c, panel.x + 0.5, panel.y + 0.5, panel.w - 1, panel.h - 1, panel.r);
    c.strokeStyle = 'rgba(43,20,6,.18)';
    c.lineWidth = 1;
    c.stroke();
  }

  function step() {
    if (!visible) return;
    for (var i = 0; i < bubbles.length; i += 1) {
      var b = bubbles[i];
      b.ph += b.wob;
      b.y -= b.v;
      b.x += Math.sin(b.ph) * 0.3;
      if (b.y < panel.y - 6) bubbles[i] = makeBubble(false);
    }
    paint();
    raf = requestAnimationFrame(step);
  }

  function restart() {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (!reduced && visible) raf = requestAnimationFrame(step);
  }

  /* ---------- state ---------- */
  function readState() {
    return {
      brix: Number(brix.value),
      co2: Number(co2.value),
      acc: Number(acc.value)
    };
  }

  var current = {};

  function update() {
    var s = readState();
    current = s;
    var bw = brixWords(s.brix), cw = co2Words(s.co2);
    outBrix.textContent = s.brix.toFixed(1);
    outCo2.textContent = s.co2.toFixed(1);
    outAcc.textContent = String(Math.round(s.acc));
    wordBrix.textContent = bw[1];
    wordCo2.textContent = cw[1];
    wordAcc.textContent = accWords(s.acc);

    accent = accentAt(s.acc / 100);
    preview.style.setProperty('--accent', accent);
    hexOut.textContent = accent.toUpperCase();

    var rt = ratio(accent, CREAM);
    var ri = ratio(INK, accent);
    var vt = verdict(rt), vi = verdict(ri);
    ratioText.textContent = fmt(rt);
    ratioInk.textContent = fmt(ri);
    verdictText.textContent = vt[0];
    verdictText.className = 'readout__verdict verdict--' + vt[1];
    verdictInk.textContent = vi[0];
    verdictInk.className = 'readout__verdict verdict--' + vi[1];

    note.textContent = rt >= 4.5
      ? 'This accent can carry type on cream at ' + fmt(rt) + '. It still works as a fill with espresso ink at ' + fmt(ri) + '.'
      : 'At ' + fmt(rt) + ' the accent cannot carry type on cream, so keep headlines brown and use the accent as a fill. Espresso ink on the accent block reads ' + fmt(ri) + '.';

    meta.innerHTML = s.brix.toFixed(1) + ' Brix, ' + bw[0].toLowerCase() +
      '<br>' + s.co2.toFixed(1) + ' vols, ' + cw[0].toLowerCase();

    speed = (s.co2 - 2.5) / 3;

    paint();
  }

  /* ---------- events ---------- */
  function onInput() { update(); seed(); paint(); restart(); }
  [brix, co2, acc].forEach(function (el) {
    el.addEventListener('input', onInput);
  });

  var presets = {
    house: { brix: 10.8, co2: 4.1, acc: 18 },
    tonic: { brix: 9.0, co2: 5.2, acc: 55 },
    aperitivo: { brix: 13.6, co2: 3.2, acc: 8 }
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-preset]'), function (btn) {
    btn.addEventListener('click', function () {
      var p = presets[btn.getAttribute('data-preset')];
      if (!p) return;
      brix.value = String(p.brix);
      co2.value = String(p.co2);
      acc.value = String(p.acc);
      Array.prototype.forEach.call(document.querySelectorAll('[data-preset]'), function (b) {
        b.classList.toggle('is-on', b === btn);
      });
      onInput();
    });
  });

  var reset = document.querySelector('[data-reset]');
  if (reset) {
    reset.addEventListener('click', function () {
      brix.value = '10.8'; co2.value = '4.1'; acc.value = '18';
      Array.prototype.forEach.call(document.querySelectorAll('[data-preset]'), function (b) {
        b.classList.toggle('is-on', b.getAttribute('data-preset') === 'house');
      });
      onInput();
    });
  }

  if (canvas) {
    canvas.addEventListener('click', function (e) {
      var box = canvas.getBoundingClientRect();
      var x = e.clientX - box.left, y = e.clientY - box.top;
      for (var i = 0; i < 14; i += 1) {
        var b = makeBubble(false);
        b.x = x + (Math.random() - 0.5) * 46;
        b.y = y + (Math.random() - 0.5) * 26;
        b.v = 0.9 + Math.random() * 1.5;
        bubbles.push(b);
      }
      paint();
      restart();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible) restart();
        else if (raf) { cancelAnimationFrame(raf); raf = 0; }
      }, { threshold: 0 }).observe(canvas);
    }
  }

  /* ---------- copy ---------- */
  var copyBtn = document.querySelector('[data-copy]');
  function recipeText() {
    var s = current;
    var rt = ratio(accent, CREAM), ri = ratio(INK, accent);
    return 'Sola Citrus — fizz lab recipe\n' +
      'Sweetness: ' + s.brix.toFixed(1) + ' Brix (' + brixWords(s.brix)[0].toLowerCase() + ')\n' +
      'Pressure: ' + s.co2.toFixed(1) + ' vols CO2 (' + co2Words(s.co2)[0].toLowerCase() + ')\n' +
      'Accent: ' + Math.round(s.acc) + '% lime (' + accent.toUpperCase() + ')\n' +
      'Accent as text on cream: ' + fmt(rt) + ' (' + verdict(rt)[0].toLowerCase() + ')\n' +
      'Espresso ink on accent: ' + fmt(ri) + ' (' + verdict(ri)[0].toLowerCase() + ')';
  }
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove('is-on'); }, 1900);
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = recipeText();
      var done = function (ok) { showToast(ok ? 'Recipe copied' : 'Could not copy, try again'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else {
        done(fallbackCopy(text));
      }
    });
  }

  /* ---------- boot ---------- */
  measure();
  update();
  paint();
  restart();
  window.addEventListener('resize', function () {
    clearTimeout(measure._t);
    measure._t = setTimeout(function () { measure(); paint(); }, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); paint(); });
})();
