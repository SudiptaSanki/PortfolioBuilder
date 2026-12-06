/* Taro Acoustics · acoustics page: split comparator, RT60 model, decay chart, contrast check. */
(function () {
  'use strict';

  var V = 420;                 /* room volume, m3 */
  var A0 = 32;                 /* existing absorption, m2 sabins */
  var ALPHA = 0.75;            /* panel absorption at 500 Hz */
  var SABINE = 0.161;

  var surfaceEl = document.querySelector('[data-surface]');
  var rtEl = document.querySelector('[data-metric="rt"]');
  var edtEl = document.querySelector('[data-metric="edt"]');
  var c50El = document.querySelector('[data-metric="c50"]');
  var range = document.getElementById('tuned');
  var rtBeforeEls = document.querySelectorAll('[data-rt-before]');
  var rtAfterEls = document.querySelectorAll('[data-rt-after]');
  var bigBeforeEls = document.querySelectorAll('[data-big-before]');
  var bigAfterEls = document.querySelectorAll('[data-big-after]');
  var hintRight = document.querySelector('.cmp-hint span:last-child');

  var frame = document.getElementById('cmp');
  var knob = document.getElementById('cmp-knob');
  var beforeCanvas = document.querySelector('[data-cmp="before"]');
  var afterCanvas = document.querySelector('[data-cmp="after"]');
  var decayCanvas = document.querySelector('[data-decay]');

  var RT_BEFORE = (SABINE * V) / A0;
  var currentSurface = 64;
  var currentRT = rtFor(currentSurface);

  function rtFor(s) { return (SABINE * V) / (A0 + ALPHA * s); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function round2(n) { return (Math.round(n * 100) / 100).toFixed(2); }

  /* ---------- room drawing ---------- */
  function setupCanvas(canvas) {
    var r = canvas.getBoundingClientRect();
    if (r.width < 12 || r.height < 12) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.round(r.width * dpr);
    var h = Math.round(r.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: r.width, h: r.height };
  }

  function drawRoom(canvas, treated, rt) {
    var s = setupCanvas(canvas);
    if (!s) return;
    var ctx = s.ctx, w = s.w, h = s.h;
    var L = w * 0.07, R = w * 0.93, F = h * 0.80;
    var cL = h * 0.25, cR = h * 0.18;
    var ceilY = function (x) {
      var u = (x - L) / (R - L);
      return cL + (cR - cL) * u;
    };
    var accent = treated ? '#149e75' : '#cc4e31';
    var accentSoft = treated ? 'rgba(20,158,117,.28)' : 'rgba(204,78,49,.26)';

    /* background */
    var bg = ctx.createLinearGradient(0, 0, w * 0.3, h);
    bg.addColorStop(0, treated ? '#143542' : '#173647');
    bg.addColorStop(1, '#0c1f2b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    /* blueprint grid */
    ctx.strokeStyle = 'rgba(233,238,242,.045)';
    ctx.lineWidth = 1;
    for (var gx = 0; gx < w; gx += 28) {
      ctx.beginPath(); ctx.moveTo(gx + 0.5, 0); ctx.lineTo(gx + 0.5, h); ctx.stroke();
    }
    for (var gy = 0; gy < h; gy += 28) {
      ctx.beginPath(); ctx.moveTo(0, gy + 0.5); ctx.lineTo(w, gy + 0.5); ctx.stroke();
    }

    /* room shell */
    ctx.beginPath();
    ctx.moveTo(L, F);
    ctx.lineTo(L, cL);
    ctx.lineTo(R, cR);
    ctx.lineTo(R, F);
    ctx.closePath();
    ctx.fillStyle = 'rgba(233,238,242,.035)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(233,238,242,.7)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    /* floor */
    ctx.beginPath();
    ctx.moveTo(L, F); ctx.lineTo(R, F);
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = 'rgba(233,238,242,.5)';
    ctx.stroke();

    /* wall hatch: bare concrete vs panelled */
    ctx.lineWidth = 1;
    if (!treated) {
      ctx.strokeStyle = 'rgba(233,238,242,.22)';
      for (var hx = L + 14; hx < R; hx += 22) {
        var top = ceilY(hx) + 12;
        ctx.beginPath();
        ctx.moveTo(hx, top);
        ctx.lineTo(hx - 7, top + 12);
        ctx.stroke();
      }
      for (var vy = cL + 34; vy < F; vy += 26) {
        ctx.beginPath(); ctx.moveTo(L, vy); ctx.lineTo(L + 12, vy + 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(R, vy); ctx.lineTo(R - 12, vy + 8); ctx.stroke();
      }
    } else {
      /* ceiling clouds */
      ctx.fillStyle = 'rgba(20,158,117,.16)';
      ctx.strokeStyle = 'rgba(127,227,196,.7)';
      [[0.34, 0.44], [0.5, 0.59], [0.66, 0.75]].forEach(function (pair) {
        var x1 = L + (R - L) * pair[0];
        var x2 = L + (R - L) * pair[1];
        var y1 = ceilY(x1) + 14;
        var y2 = ceilY(x2) + 14;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x2, y2 + 9);
        ctx.lineTo(x1, y1 + 9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
      /* rear wall panel */
      ctx.fillStyle = 'rgba(20,158,117,.16)';
      ctx.fillRect(R - 12, cR + 40, 9, F - cR - 84);
      ctx.strokeRect(R - 12, cR + 40, 9, F - cR - 84);
      /* felt rug */
      ctx.fillStyle = 'rgba(20,158,117,.1)';
      ctx.fillRect(L + (R - L) * 0.3, F - 8, (R - L) * 0.5, 6);
    }

    /* stage */
    ctx.fillStyle = 'rgba(233,238,242,.07)';
    ctx.strokeStyle = 'rgba(233,238,242,.34)';
    ctx.lineWidth = 1;
    ctx.fillRect(L + 6, F - h * 0.17, (R - L) * 0.14, h * 0.17);
    ctx.strokeRect(L + 6, F - h * 0.17, (R - L) * 0.14, h * 0.17);

    /* raked seating bank */
    var stepN = 5;
    var sx0 = L + (R - L) * 0.29;
    var sx1 = L + (R - L) * 0.88;
    var sw = (sx1 - sx0) / stepN;
    var rise = h * 0.036;
    ctx.beginPath();
    ctx.moveTo(sx0, F);
    for (var row = 0; row < stepN; row++) {
      var stx = sx0 + row * sw;
      var sty = F - (row + 1) * rise;
      ctx.lineTo(stx, sty);
      ctx.lineTo(stx + sw, sty);
    }
    ctx.lineTo(sx1, F);
    ctx.closePath();
    ctx.fillStyle = 'rgba(233,238,242,.055)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(233,238,242,.4)';
    ctx.lineWidth = 1;
    ctx.stroke();

    /* source */
    var sx = L + (R - L) * 0.16;
    var sy = F - h * 0.2;
    ctx.strokeStyle = accentSoft;
    ctx.lineWidth = 1;
    [13, 22, 31].forEach(function (r) {
      ctx.beginPath();
      ctx.arc(sx, sy, r, -0.9, 0.9);
      ctx.stroke();
    });
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    /* listener */
    var lx = L + (R - L) * 0.8;
    var ly = F - h * 0.16;
    ctx.fillStyle = 'rgba(233,238,242,.2)';
    ctx.strokeStyle = 'rgba(233,238,242,.5)';
    ctx.fillRect(lx - 5, ly - 5, 12, 10);
    ctx.strokeRect(lx - 5, ly - 5, 12, 10);

    /* rays */
    function poly(points, color, width, alpha, dash) {
      ctx.beginPath();
      points.forEach(function (p, i) {
        var x = L + (R - L) * (p[0] - 0.07) / 0.86;
        var y = ceilY(x) + (F - ceilY(x)) * p[1];
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.globalAlpha = alpha;
      if (dash) ctx.setLineDash(dash); else ctx.setLineDash([]);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.setLineDash([]);
    }

    var sNorm = [(sx - L) / (R - L) * 0.86 + 0.07, (sy - ceilY(sx)) / (F - ceilY(sx))];
    var lNorm = [(lx - L) / (R - L) * 0.86 + 0.07, (ly - ceilY(lx)) / (F - ceilY(lx))];

    if (treated) {
      poly([sNorm, [0.40, 0.06]], accent, 1.3, 0.9);
      poly([[0.45, 0.95], lNorm], accent, 1.3, 0.9);
      poly([sNorm, lNorm], accent, 1.6, 0.85);
      /* absorption marks */
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.6;
      [[0.40, 0.06], [0.45, 0.95]].forEach(function (p) {
        var x = L + (R - L) * (p[0] - 0.07) / 0.86;
        var y = ceilY(x) + (F - ceilY(x)) * p[1];
        ctx.beginPath();
        ctx.moveTo(x - 4, y - 4); ctx.lineTo(x + 4, y + 4);
        ctx.moveTo(x + 4, y - 4); ctx.lineTo(x - 4, y + 4);
        ctx.stroke();
      });
    } else {
      poly([sNorm, [0.38, 0.02], [0.52, 0.97], [0.93, 0.42], lNorm], accent, 1.4, 0.9);
      poly([sNorm, [0.64, 0.02], [0.76, 0.97], [0.93, 0.58], lNorm], accent, 1.1, 0.55);
      poly([sNorm, [0.24, 0.97], [0.46, 0.02], lNorm], accent, 1.1, 0.4);
      /* reflection dots */
      ctx.fillStyle = accent;
      [[0.38, 0.02], [0.52, 0.97], [0.93, 0.42], [0.64, 0.02], [0.76, 0.97]].forEach(function (p) {
        var x = L + (R - L) * (p[0] - 0.07) / 0.86;
        var y = ceilY(x) + (F - ceilY(x)) * p[1];
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    /* dimension ticks */
    ctx.strokeStyle = 'rgba(233,238,242,.22)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(L, F + 16); ctx.lineTo(R, F + 16);
    ctx.moveTo(L, F + 11); ctx.lineTo(L, F + 21);
    ctx.moveTo(R, F + 11); ctx.lineTo(R, F + 21);
    ctx.stroke();

  }

  function drawBoth() {
    if (beforeCanvas) drawRoom(beforeCanvas, false, RT_BEFORE);
    if (afterCanvas) drawRoom(afterCanvas, true, currentRT);
  }

  /* ---------- readouts ---------- */
  function updateNumbers() {
    currentRT = rtFor(currentSurface);
    var edt = currentRT * 0.93;
    var c50 = 12.4 - 6.2 * currentRT;

    if (surfaceEl) surfaceEl.textContent = String(currentSurface);
    if (rtEl) rtEl.textContent = round2(currentRT);
    if (edtEl) edtEl.textContent = round2(edt);
    if (c50El) c50El.textContent = c50.toFixed(1);
    rtBeforeEls.forEach(function (el) { el.textContent = round2(RT_BEFORE) + ' s RT60'; });
    rtAfterEls.forEach(function (el) { el.textContent = round2(currentRT) + ' s RT60'; });
    bigBeforeEls.forEach(function (el) { el.innerHTML = round2(RT_BEFORE) + '<i>s</i>'; });
    bigAfterEls.forEach(function (el) { el.innerHTML = round2(currentRT) + '<i>s</i>'; });
    if (hintRight) hintRight.textContent = 'Left of the line: no absorbers. Right: ' + currentSurface + ' m² of tuned surface.';
    document.querySelectorAll('[data-preset]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-preset')) === currentSurface));
    });
    drawRoom(afterCanvas, true, currentRT);
    drawDecay();
  }

  /* ---------- split comparator ---------- */
  var split = 52;
  var dragging = false;

  function setSplit(value) {
    split = clamp(value, 4, 96);
    if (frame) frame.style.setProperty('--split', split + '%');
    if (knob) {
      knob.setAttribute('aria-valuenow', String(Math.round(split)));
      knob.setAttribute('aria-valuetext', Math.round(split) + ' percent untreated');
    }
  }

  function splitFromEvent(e) {
    var r = frame.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  }

  if (frame && knob) {
    setSplit(52);

    frame.addEventListener('pointerdown', function (e) {
      if (window.innerWidth <= 480) return;
      dragging = true;
      frame.setAttribute('data-dragging', 'true');
      try { frame.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      setSplit(splitFromEvent(e));
      e.preventDefault();
    });

    frame.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      setSplit(splitFromEvent(e));
    });

    function endDrag() {
      dragging = false;
      frame.removeAttribute('data-dragging');
    }
    frame.addEventListener('pointerup', endDrag);
    frame.addEventListener('pointercancel', endDrag);
    window.addEventListener('pointerup', endDrag);

    knob.addEventListener('keydown', function (e) {
      var step = 2;
      var next = split;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = split - step;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = split + step;
      else if (e.key === 'Home') next = 4;
      else if (e.key === 'End') next = 96;
      else return;
      e.preventDefault();
      setSplit(next);
    });
  }

  /* ---------- decay chart ---------- */
  var BAND_LABELS = ['125', '250', '500', '1k', '2k'];
  var RATIO_BEFORE = [1.24, 1.1, 1, 0.9, 0.79];
  var RATIO_AFTER = [1.15, 1.06, 1, 0.93, 0.86];

  function drawDecay() {
    if (!decayCanvas) return;
    var s = setupCanvas(decayCanvas);
    if (!s) return;
    var ctx = s.ctx, w = s.w, h = s.h;
    var ml = 34, mr = 10, mt = 12, mb = 24;
    var pw = w - ml - mr;
    var ph = h - mt - mb;
    var tmax = 2.5;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#eef3f6';
    ctx.fillRect(0, 0, w, h);

    /* grid */
    ctx.strokeStyle = 'rgba(15,38,51,.1)';
    ctx.lineWidth = 1;
    ctx.font = '8px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#5b7784';
    ctx.textAlign = 'right';
    for (var db = 0; db >= -60; db -= 20) {
      var y = mt + (Math.abs(db) / 60) * ph;
      ctx.beginPath(); ctx.moveTo(ml, y + 0.5); ctx.lineTo(ml + pw, y + 0.5); ctx.stroke();
      ctx.fillText(db + '', ml - 6, y + 3);
    }
    ctx.textAlign = 'center';
    for (var tt = 0; tt <= tmax + 0.001; tt += 0.5) {
      var x = ml + (tt / tmax) * pw;
      ctx.beginPath(); ctx.moveTo(x + 0.5, mt); ctx.lineTo(x + 0.5, mt + ph); ctx.stroke();
      if (tt > 0.01) {
        ctx.textAlign = tt >= tmax - 0.01 ? 'right' : 'center';
        ctx.fillText(tt.toFixed(1), tt >= tmax - 0.01 ? x : x, h - 8);
      }
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#335466';
    ctx.save();
    ctx.translate(10, mt + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText('LEVEL dB', 0, 0);
    ctx.restore();
    ctx.textAlign = 'right';

    function curve(rt, color, alpha) {
      ctx.beginPath();
      for (var t = 0; t <= tmax; t += 0.02) {
        var frac = Math.min(1, t / rt);
        var y = mt + frac * ph;
        var x = ml + (t / tmax) * pw;
        if (t === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.3;
      ctx.globalAlpha = alpha;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    /* untreated family */
    RATIO_BEFORE.forEach(function (k) { curve(RT_BEFORE * k, '#b53e24', 0.68); });
    /* treated family */
    RATIO_AFTER.forEach(function (k) { curve(currentRT * k, '#0e7a5a', 0.9); });

    /* 60 dB line */
    ctx.strokeStyle = 'rgba(15,38,51,.35)';
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(ml, mt + ph); ctx.lineTo(ml + pw, mt + ph);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  /* ---------- controls ---------- */
  if (range) {
    range.addEventListener('input', function () {
      currentSurface = Number(range.value);
      updateNumbers();
    });
  }
  document.querySelectorAll('[data-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentSurface = Number(btn.getAttribute('data-preset'));
      if (range) range.value = String(currentSurface);
      updateNumbers();
    });
  });

  /* ---------- contrast checker ---------- */
  var PAIRS = [
    { fg: '#e9eef2', bg: '#0f2633', name: 'Chalk on petrol' },
    { fg: '#ffffff', bg: '#b53e24', name: 'White on clay' },
    { fg: '#ffffff', bg: '#0e7a5a', name: 'White on mint' },
    { fg: '#b53e24', bg: '#e9eef2', name: 'Clay on chalk' },
    { fg: '#335466', bg: '#e9eef2', name: 'Slate on chalk' }
  ];
  var pairBtns = Array.prototype.slice.call(document.querySelectorAll('[data-pair]'));
  var sample = document.querySelector('[data-sample]');
  var sampleEyebrow = document.querySelector('[data-sample-eyebrow]');
  var sampleTitle = document.querySelector('[data-sample-title]');
  var sampleBtn = document.querySelector('[data-sample-btn]');
  var sampleBody = document.querySelector('[data-sample-body]');
  var ratioEl = document.querySelector('[data-ratio]');
  var badge = document.querySelector('[data-badge]');
  var meter = document.querySelector('[data-meter]');
  var noteEl = document.querySelector('[data-contrast-note]');

  function lum(hex) {
    var c = hex.replace('#', '');
    var rgb = [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
    var lin = rgb.map(function (v) {
      v = v / 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }

  function ratioOf(a, b) {
    var la = lum(a), lb = lum(b);
    var hi = Math.max(la, lb), lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }

  function setPair(i) {
    var p = PAIRS[i];
    if (!p) return;
    pairBtns.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });

    if (sample) {
      sample.style.background = p.bg;
      sample.style.color = p.fg;
    }
    if (sampleEyebrow) sampleEyebrow.textContent = p.name.toUpperCase() + ' · ' + p.fg.toUpperCase() + ' / ' + p.bg.toUpperCase();
    if (sampleTitle) sampleTitle.style.color = p.fg;
    if (sampleBtn) {
      sampleBtn.style.background = p.fg;
      sampleBtn.style.color = p.bg;
      sampleBtn.style.border = '1px solid ' + p.fg;
    }
    if (sampleBody) sampleBody.style.color = p.fg;

    var ratio = ratioOf(p.fg, p.bg);
    if (ratioEl) ratioEl.textContent = ratio.toFixed(2);
    var level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large' : 'Fail';
    if (badge) {
      badge.textContent = level;
      badge.classList.toggle('badge--fail', level === 'Fail' || level === 'AA large');
    }
    if (meter) meter.style.setProperty('--p', Math.min(100, (ratio / 21) * 100).toFixed(1) + '%');
    if (noteEl) {
      noteEl.textContent = level === 'AAA'
        ? 'Passes AAA for normal text, with room for small labels and long reading.'
        : level === 'AA'
          ? 'Passes AA for normal text at 4.5:1. Small mono labels should stay at 11 px or larger.'
          : level === 'AA large'
            ? 'Passes only for large text and interface marks, not for body copy.'
            : 'Fails WCAG for text. Use this pair for marks, rules or fills only.';
    }
  }

  pairBtns.forEach(function (btn, i) {
    btn.addEventListener('click', function () { setPair(i); });
  });

  /* ---------- boot ---------- */
  setSplit(52);
  updateNumbers();
  if (range) range.value = String(currentSurface);

  var rz = 0;
  window.addEventListener('resize', function () {
    window.clearTimeout(rz);
    rz = window.setTimeout(function () {
      drawBoth();
      drawDecay();
    }, 160);
  });

  window.setTimeout(function () {
    drawBoth();
    drawDecay();
  }, 80);

  /* redraw once the web fonts are in place */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { drawBoth(); drawDecay(); });
})();
