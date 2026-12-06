/* Verve Lattice — wave laboratory: Gaussian wavefronts across an isometric tile field. */
(function () {
  'use strict';

  var frameEl = document.querySelector('[data-wave-frame]');
  var canvas = document.querySelector('[data-wave-canvas]');
  if (!frameEl || !canvas) return;

  var ctx = canvas.getContext('2d');
  var COLS = 16;
  var ROWS = 10;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  var ampInput = document.querySelector('[data-wave-amp]');
  var speedInput = document.querySelector('[data-wave-speed]');
  var waveInput = document.querySelector('[data-wave-length]');
  var ampOut = document.querySelector('[data-wave-amp-out]');
  var speedOut = document.querySelector('[data-wave-speed-out]');
  var waveOut = document.querySelector('[data-wave-length-out]');
  var resetBtn = document.querySelector('[data-wave-reset]');
  var dropBtn = document.querySelector('[data-wave-drop]');
  var modeBtns = Array.prototype.slice.call(document.querySelectorAll('[data-wave-mode]'));
  var modeName = document.querySelector('[data-wave-mode-name]');
  var rippleOut = document.querySelector('[data-wave-ripples]');

  var DEFAULTS = { amp: 0.78, speed: 1.2, length: 3.2 };
  var params = { amp: DEFAULTS.amp, speed: DEFAULTS.speed, length: DEFAULTS.length };
  var mode = 'iso';
  var ripples = [];
  var clock = 0;
  var last = 0;
  var raf = 0;
  var view = { w: 0, h: 0, dpr: 1, hw: 30, hh: 15, cx: 0, cy: 0, hScale: 26 };
  var hover = null;
  var lastEmit = { x: -99, y: -99 };
  var ambientTimer = 0;
  var visible = true;

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function lerp(a, b, k) { return a + (b - a) * k; }

  function mix(c1, c2, k) {
    return [
      Math.round(lerp(c1[0], c2[0], k)),
      Math.round(lerp(c1[1], c2[1], k)),
      Math.round(lerp(c1[2], c2[2], k))
    ];
  }

  var BASE = [12, 49, 37];
  var BASE_ALT = [17, 60, 46];
  var CREST = [196, 238, 216];
  var TROUGH = [255, 77, 46];

  function rippleHeight(gx, gy, t) {
    var h = 0;
    var n = ripples.length;
    for (var i = 0; i < n; i += 1) {
      var r = ripples[i];
      var age = t - r.born;
      if (age < 0) continue;
      var dx = gx - r.x;
      var dy = gy - r.y;
      var d = Math.sqrt(dx * dx + dy * dy);
      var decay = Math.exp(-age * 0.42);
      var front = age * (2.6 * params.speed);
      for (var k = 0; k < 3; k += 1) {
        var radius = front - k * params.length * 1.9;
        if (radius < -1.4) continue;
        var sigma = 0.3 + params.length * 0.1;
        var diff = d - radius;
        h += (r.amp * params.amp * decay / (1 + k * 1.15)) *
          Math.exp(-(diff * diff) / (2 * sigma * sigma));
      }
      if (age < 0.9) {
        h += r.amp * params.amp * decay * Math.exp(-(d * d) / 0.9) * (1 - age / 0.9);
      }
    }
    return clamp(h * 1.35, -1.6, 1.6);
  }

  /* ---------- layout ---------- */

  function resize() {
    var rect = frameEl.getBoundingClientRect();
    var cssW = Math.max(280, rect.width);
    var cssH = Math.max(260, canvas.clientHeight || 420);
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    view.w = cssW;
    view.h = cssH;
    view.dpr = dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var tight = cssW < 480;
    var padX = tight ? 10 : 30;
    var padTop = tight ? 42 : 54;
    var padBottom = tight ? 24 : 34;
    var usableW = cssW - padX * 2;
    var usableH = cssH - padTop - padBottom;
    var tw = Math.min((usableW * 2) / (COLS + ROWS), (usableH * 4) / (COLS + ROWS));
    tw = Math.max(14, tw);
    view.hw = tw / 2;
    view.hh = tw / 4;
    view.hScale = Math.min(11, tw * 0.18);

    view.cx = padX + ROWS * view.hw;
    view.cy = padTop + view.hh + (usableH - (COLS + ROWS) * view.hh) / 2;
    if (mode === 'flat') {
      var cell = Math.min((usableW - 8) / COLS, (usableH - 10) / ROWS);
      view.cell = cell;
      view.cx = (cssW - cell * COLS) / 2;
      view.cy = padTop;
    }
    draw();
  }

  function project(gx, gy, z) {
    if (mode === 'flat') {
      return [view.cx + gx * view.cell, view.cy + gy * view.cell - z * view.hScale];
    }
    return [
      view.cx + (gx - gy) * view.hw,
      view.cy + (gx + gy) * view.hh - z * view.hScale
    ];
  }

  function toGrid(clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    var mx = clientX - rect.left;
    var my = clientY - rect.top;
    if (mode === 'flat') {
      return { x: (mx - view.cx) / view.cell - 0.5, y: (my - view.cy) / view.cell - 0.5 };
    }
    var px = mx - view.cx;
    var py = my - view.cy;
    var a = px / view.hw;
    var b = py / view.hh;
    return { x: (a + b) / 2 - 0.0, y: (b - a) / 2 };
  }

  /* ---------- draw ---------- */

  function draw() {
    var w = view.w;
    var h = view.h;
    ctx.clearRect(0, 0, w, h);

    /* backdrop */
    var bg = ctx.createRadialGradient(w * 0.5, h * 0.15, 10, w * 0.5, h * 0.6, Math.max(w, h) * 0.8);
    bg.addColorStop(0, '#0A2A20');
    bg.addColorStop(1, '#051A13');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    var t = clock;

    if (mode === 'flat') {
      for (var gy = 0; gy < ROWS; gy += 1) {
        for (var gx = 0; gx < COLS; gx += 1) {
          var hh = rippleHeight(gx, gy, t);
          var col = colorFor(hh, (gx + gy) % 2);
          var p = project(gx, gy, 0);
          var c = view.cell;
          ctx.fillStyle = col.fill;
          ctx.fillRect(p[0] + 1, p[1] + 1, c - 2, c - 2);
          ctx.strokeStyle = col.stroke;
          ctx.lineWidth = 1;
          ctx.strokeRect(p[0] + 1.5, p[1] + 1.5, c - 3, c - 3);
          if (Math.abs(hh) > 0.42) {
            ctx.fillStyle = col.top;
            ctx.fillRect(p[0] + 1 + (c - 2) * 0.18, p[1] + 1 + (c - 2) * 0.18, (c - 2) * 0.64 * Math.min(1, Math.abs(hh)), (c - 2) * 0.64 * Math.min(1, Math.abs(hh)));
          }
        }
      }
      if (hover) {
        var hp = project(clamp(Math.round(hover.x), 0, COLS - 1), clamp(Math.round(hover.y), 0, ROWS - 1), 0);
        ctx.strokeStyle = 'rgba(232,255,59,0.75)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(hp[0] + 1, hp[1] + 1, view.cell - 2, view.cell - 2);
      }
      return;
    }

    /* isometric: back to front */
    for (var sum = 0; sum <= COLS + ROWS - 2; sum += 1) {
      for (var x = 0; x < COLS; x += 1) {
        var y = sum - x;
        if (y < 0 || y >= ROWS) continue;
        drawTile(x, y, t);
      }
    }

    if (hover) {
      var hx = clamp(Math.round(hover.x), 0, COLS - 1);
      var hy = clamp(Math.round(hover.y), 0, ROWS - 1);
      var ez = rippleHeight(hx, hy, t);
      var pc = project(hx, hy, ez);
      ctx.beginPath();
      ctx.moveTo(pc[0], pc[1] - view.hh);
      ctx.lineTo(pc[0] + view.hw, pc[1]);
      ctx.lineTo(pc[0], pc[1] + view.hh);
      ctx.lineTo(pc[0] - view.hw, pc[1]);
      ctx.closePath();
      ctx.strokeStyle = 'rgba(232,255,59,0.8)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }

  function colorFor(hv, alt) {
    var up = clamp(hv, 0, 1.4);
    var down = clamp(-hv, 0, 1.4);
    var base = mix(alt ? BASE_ALT : BASE, CREST, Math.min(0.46, up * 0.5));
    base = mix(base, TROUGH, Math.min(0.5, down * 0.55));
    var top = 'rgba(' + base.join(',') + ',1)';
    var sideL = 'rgba(' + mix(base, [3, 16, 12], 0.45).join(',') + ',1)';
    var sideR = 'rgba(' + mix(base, [3, 16, 12], 0.62).join(',') + ',1)';
    return {
      fill: top,
      sideL: sideL,
      sideR: sideR,
      stroke: hv > 0.35 ? 'rgba(232,255,59,' + (0.14 + Math.min(0.26, hv * 0.24)).toFixed(2) + ')' : 'rgba(170,214,192,0.14)',
      top: top
    };
  }

  function drawTile(gx, gy, t) {
    var hv = rippleHeight(gx, gy, t);
    var col = colorFor(hv, (gx + gy) % 2);
    var p = project(gx, gy, hv);
    var hw = view.hw;
    var hh2 = view.hh;
    var depth = Math.max(2, view.hScale * 0.55);

    /* side faces down to the datum plane */
    ctx.fillStyle = col.sideL;
    ctx.beginPath();
    ctx.moveTo(p[0] - hw + 0.6, p[1]);
    ctx.lineTo(p[0], p[1] + hh2);
    ctx.lineTo(p[0], p[1] + hh2 + depth);
    ctx.lineTo(p[0] - hw + 0.6, p[1] + depth);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = col.sideR;
    ctx.beginPath();
    ctx.moveTo(p[0] + hw - 0.6, p[1]);
    ctx.lineTo(p[0], p[1] + hh2);
    ctx.lineTo(p[0], p[1] + hh2 + depth);
    ctx.lineTo(p[0] + hw - 0.6, p[1] + depth);
    ctx.closePath();
    ctx.fill();

    /* top face */
    ctx.fillStyle = col.fill;
    ctx.beginPath();
    ctx.moveTo(p[0], p[1] - hh2 + 0.5);
    ctx.lineTo(p[0] + hw - 0.6, p[1]);
    ctx.lineTo(p[0], p[1] + hh2 - 0.5);
    ctx.lineTo(p[0] - hw + 0.6, p[1]);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = col.stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  /* ---------- loop ---------- */

  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (!visible) return;
    if (!last) last = now;
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduce.matches) clock += dt;

    /* cull old ripples */
    ripples = ripples.filter(function (r) { return clock - r.born < 7.5; });

    /* ambient drops keep the field alive */
    if (!reduce.matches) {
      ambientTimer += dt;
      if (ambientTimer > 2.4 && ripples.length < 3) {
        ambientTimer = 0;
        addRipple(1.5 + Math.random() * (COLS - 3), 1 + Math.random() * (ROWS - 2), 0.18);
      }
    }

    if (rippleOut) rippleOut.textContent = String(ripples.length);
    draw();
  }

  function addRipple(x, y, amp) {
    ripples.push({ x: x, y: y, born: clock, amp: amp });
    if (ripples.length > 12) ripples.shift();
    if (rippleOut) rippleOut.textContent = String(ripples.length);
  }

  /* ---------- interaction ---------- */

  canvas.addEventListener('pointermove', function (event) {
    var g = toGrid(event.clientX, event.clientY);
    hover = g;
    if (g.x < -1 || g.y < -1 || g.x > COLS || g.y > ROWS) { hover = null; return; }
    var dx = g.x - lastEmit.x;
    var dy = g.y - lastEmit.y;
    if (dx * dx + dy * dy > 4.2) {
      lastEmit = { x: g.x, y: g.y };
      addRipple(g.x, g.y, 0.16);
    }
    draw();
  });

  canvas.addEventListener('pointerleave', function () {
    hover = null;
    draw();
  });

  canvas.addEventListener('pointerdown', function (event) {
    var g = toGrid(event.clientX, event.clientY);
    addRipple(clamp(g.x, 0, COLS - 1), clamp(g.y, 0, ROWS - 1), 0.5);
    draw();
  });

  /* keyboard emitters */
  if (dropBtn) {
    dropBtn.addEventListener('click', function () {
      addRipple(2 + Math.random() * (COLS - 4), 1.5 + Math.random() * (ROWS - 3), 0.5);
      draw();
    });
  }

  function sync() {
    params.amp = parseFloat(ampInput.value);
    params.speed = parseFloat(speedInput.value);
    params.length = parseFloat(waveInput.value);
    if (ampOut) ampOut.textContent = params.amp.toFixed(2);
    if (speedOut) speedOut.textContent = params.speed.toFixed(1) + '\u00d7';
    if (waveOut) waveOut.textContent = params.length.toFixed(1) + ' cells';
  }

  [ampInput, speedInput, waveInput].forEach(function (input) {
    if (!input) return;
    input.addEventListener('input', function () {
      sync();
      draw();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      ampInput.value = String(DEFAULTS.amp);
      speedInput.value = String(DEFAULTS.speed);
      waveInput.value = String(DEFAULTS.length);
      sync();
      ripples = [];
      clock = 0;
      ambientTimer = 0;
      hover = null;
      lastEmit = { x: -99, y: -99 };
      draw();
      if (rippleOut) rippleOut.textContent = '0';
    });
  }

  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      mode = btn.getAttribute('data-wave-mode');
      if (modeName) modeName.textContent = mode === 'flat' ? 'Plan' : 'Iso';
      modeBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      resize();
    });
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible = entry.isIntersecting; });
    }, { threshold: 0.05 });
    io.observe(frameEl);
  }

  window.addEventListener('resize', function () { resize(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);

  sync();
  resize();
  window.__vlWave = { view: view, get ripples() { return ripples; }, get clock() { return clock; } };
  requestAnimationFrame(tick);
})();
