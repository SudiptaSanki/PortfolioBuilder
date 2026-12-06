/* Meridian Optics — lab instruments */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     1. Pond — damped wave field on a canvas
     ========================================================= */
  (function pond() {
    var wrap = document.getElementById('pondWrap');
    var canvas = document.getElementById('pondCanvas');
    if (!wrap || !canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var COLS = 192, ROWS = 108, N = COLS * ROWS;
    var cur = new Float32Array(N);
    var prv = new Float32Array(N);
    var off = document.createElement('canvas');
    off.width = COLS; off.height = ROWS;
    var octx = off.getContext('2d');
    var img = octx.createImageData(COLS, ROWS);
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var running = true, last = 0, acc = 0, auto = 0;

    function resize() {
      var w = wrap.clientWidth, h = wrap.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.imageSmoothingEnabled = true;
    }
    resize();
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(wrap);
    else window.addEventListener('resize', resize);

    function drop(fx, fy, power) {
      var cx = Math.round(1 + fx * (COLS - 3));
      var cy = Math.round(1 + fy * (ROWS - 3));
      for (var y = -2; y <= 2; y++) {
        for (var x = -2; x <= 2; x++) {
          var d = Math.hypot(x, y);
          if (d > 2.4) continue;
          prv[(cy + y) * COLS + (cx + x)] += power * (1 - d / 2.4);
        }
      }
    }

    function step() {
      for (var y = 1; y < ROWS - 1; y++) {
        var row = y * COLS;
        for (var x = 1; x < COLS - 1; x++) {
          var i = row + x;
          var v = (cur[i - 1] + cur[i + 1] + cur[i - COLS] + cur[i + COLS]) * 0.5 - prv[i];
          prv[i] = v * 0.986;
        }
      }
      // absorb at the walls so the pool does not ring like a bathtub forever
      for (var e = 0; e < COLS; e++) {
        prv[e] *= 0.7; prv[(ROWS - 1) * COLS + e] *= 0.7;
      }
      for (var r = 0; r < ROWS; r++) {
        prv[r * COLS] *= 0.7; prv[r * COLS + COLS - 1] *= 0.7;
      }
      var t = cur; cur = prv; prv = t;
    }

    function paint() {
      var d = img.data;
      for (var y = 0; y < ROWS; y++) {
        var row = y * COLS;
        for (var x = 0; x < COLS; x++) {
          var i = row + x;
          var h = cur[i];
          var hx = (x > 0 && x < COLS - 1) ? (cur[i + 1] - cur[i - 1]) : 0;
          var hy = (y > 0 && y < ROWS - 1) ? (cur[i + COLS] - cur[i - COLS]) : 0;
          var slope = -(hx * 0.72 + hy * 0.62);
          var spec = slope * 4.2 + h * 0.32;
          if (spec < 0) spec = 0; else if (spec > 1) spec = 1;
          var crest = (spec - 0.72) * 2.6;
          if (crest < 0) crest = 0; else if (crest > 1) crest = 1;
          // pool depth: darker toward the far edge, a little lighter near the top
          var depth = 0.86 + 0.14 * (1 - y / ROWS);
          var o = i * 4;
          d[o] = (6 + spec * 44 + crest * 150) * depth;
          d[o + 1] = (15 + spec * 158 + crest * 132) * depth;
          d[o + 2] = (36 + spec * 204 - crest * 26) * depth;
          d[o + 3] = 255;
        }
      }
      octx.putImageData(img, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(off, 0, 0, canvas.width, canvas.height);
    }

    function frame(now) {
      if (!running) { last = now; requestAnimationFrame(frame); return; }
      if (!last) last = now;
      acc += Math.min(48, now - last);
      last = now;
      var steps = 0;
      while (acc >= 16.6 && steps < 3) { step(); acc -= 16.6; steps++; }
      paint();
      auto += 16.6;
      if (auto > 4600) { auto = 0; drop(Math.random(), Math.random(), 1.6); }
      requestAnimationFrame(frame);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { running = en[0].isIntersecting; }, { threshold: 0.05 }).observe(wrap);
    }
    // start with water in motion so the surface reads as live before anyone touches it
    drop(0.34, 0.46, 1.15);
    setTimeout(function () { drop(0.68, 0.58, 0.85); }, 220);
    setTimeout(function () { drop(0.52, 0.7, 0.6); }, 520);
    requestAnimationFrame(frame);

    var lastStir = 0;
    function pos(e) {
      var r = wrap.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    }
    wrap.addEventListener('pointermove', function (e) {
      var p = pos(e);
      var now = performance.now();
      if (now - lastStir < 34) return;
      lastStir = now;
      drop(p.x, p.y, e.buttons ? 0.75 : 0.4);
    }, { passive: true });
    wrap.addEventListener('pointerdown', function (e) {
      var p = pos(e);
      drop(p.x, p.y, 1.6);
    });

    var dropBtn = document.getElementById('pondDrop');
    var calmBtn = document.getElementById('pondCalm');
    if (dropBtn) dropBtn.addEventListener('click', function () {
      drop(0.28 + Math.random() * 0.44, 0.3 + Math.random() * 0.4, 1.8);
    });
    if (calmBtn) calmBtn.addEventListener('click', function () {
      cur.fill(0); prv.fill(0); paint();
    });
  })();

  /* =========================================================
     2. Liquid glass lens
     ========================================================= */
  (function glass() {
    var stage = document.getElementById('lensStage');
    var lens = document.getElementById('lens');
    if (!stage || !lens) return;
    var slider = document.getElementById('lensSize');
    var out = document.getElementById('lensOut');
    var read = document.getElementById('lensRead');
    var reset = document.getElementById('lensReset');

    var size = 190;
    var x = stage.clientWidth / 2, y = stage.clientHeight / 2;
    var dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;

    function clampPos() {
      var r = size / 2;
      var w = stage.clientWidth, h = stage.clientHeight;
      x = Math.max(r * 0.7, Math.min(w - r * 0.7, x));
      y = Math.max(r * 0.7, Math.min(h - r * 0.7, y));
    }
    function place() {
      clampPos();
      lens.style.left = x + 'px';
      lens.style.top = y + 'px';
    }
    function setSize(v, animate) {
      size = Math.max(90, Math.min(330, v));
      lens.style.width = size + 'px';
      lens.style.height = size + 'px';
      if (out) out.textContent = size;
      if (read) read.textContent = size;
      if (animate) {
        lens.style.transition = 'width .2s, height .2s, left .2s, top .2s';
        setTimeout(function () { lens.style.transition = ''; }, 240);
      }
      place();
    }

    setSize(size, false);
    window.addEventListener('resize', function () {
      if (x > stage.clientWidth) x = stage.clientWidth / 2;
      if (y > stage.clientHeight) y = stage.clientHeight / 2;
      place();
    });

    lens.addEventListener('pointerdown', function (e) {
      dragging = true;
      stage.classList.add('is-drag');
      sx = e.clientX; sy = e.clientY; ox = x; oy = y;
      lens.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    lens.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      x = ox + (e.clientX - sx);
      y = oy + (e.clientY - sy);
      place();
    });
    function stop(e) {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-drag');
      if (e && e.pointerId != null && lens.hasPointerCapture && lens.hasPointerCapture(e.pointerId)) {
        lens.releasePointerCapture(e.pointerId);
      }
    }
    lens.addEventListener('pointerup', stop);
    lens.addEventListener('pointercancel', stop);

    lens.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 28 : 12, moved = true;
      if (e.key === 'ArrowLeft') x -= step;
      else if (e.key === 'ArrowRight') x += step;
      else if (e.key === 'ArrowUp') y -= step;
      else if (e.key === 'ArrowDown') y += step;
      else moved = false;
      if (moved) { e.preventDefault(); place(); }
    });

    if (slider) slider.addEventListener('input', function () { setSize(parseInt(slider.value, 10), true); });
    if (reset) reset.addEventListener('click', function () {
      x = stage.clientWidth / 2; y = stage.clientHeight / 2;
      lens.style.transition = 'left .5s cubic-bezier(.3,.7,.2,1), top .5s cubic-bezier(.3,.7,.2,1)';
      place();
      setTimeout(function () { lens.style.transition = ''; }, 520);
    });
  })();

  /* =========================================================
     3. Shatter — radial fracture with falling shards
     ========================================================= */
  (function shatter() {
    var stage = document.getElementById('shatterStage');
    var plate = document.getElementById('shatterPlate');
    var shardsEl = document.getElementById('shards');
    var baseSvg = document.getElementById('specimenSvg');
    var stateEl = document.getElementById('shatterState');
    var countEl = document.getElementById('shardCount');
    var overlayCount = document.getElementById('overlayCount');
    var shatterBtn = document.getElementById('shatterBtn');
    var recastBtn = document.getElementById('recastBtn');
    var overlayRecast = document.getElementById('overlayRecast');
    if (!stage || !plate || !shardsEl || !baseSvg) return;

    var svg = baseSvg.outerHTML.replace(' id="specimenSvg"', '');
    var broken = false;
    var pieces = [];

    function fracture(clientX, clientY) {
      if (broken) return;
      var r = plate.getBoundingClientRect();
      var w = r.width, h = r.height;
      var fx = typeof clientX === 'number' ? Math.max(0.04, Math.min(0.96, (clientX - r.left) / w)) : 0.5;
      var fy = typeof clientY === 'number' ? Math.max(0.05, Math.min(0.95, (clientY - r.top) / h)) : 0.48;
      var px = fx * w, py = fy * h;
      var maxR = Math.hypot(w, h) * 2.15;
      var rings = [0, 0.19, 0.46, 1];
      var sectors = 9 + Math.floor(Math.random() * 5);
      var angles = [];
      var i, j, k;

      for (i = 0; i < sectors; i++) {
        angles.push((i / sectors) * Math.PI * 2 + (Math.random() - 0.5) * 0.26);
      }
      angles.sort(function (a, b) { return a - b; });
      angles.push(angles[0] + Math.PI * 2);

      function pt(radius, angle) {
        return {
          x: ((px + Math.cos(angle) * radius) / w) * 100,
          y: ((py + Math.sin(angle) * radius) / h) * 100
        };
      }

      shardsEl.innerHTML = '';
      pieces = [];
      var made = 0;

      for (j = 0; j < rings.length - 1; j++) {
        var r0 = rings[j] * maxR;
        var r1 = rings[j + 1] * maxR;
        for (k = 0; k < sectors; k++) {
          var a0 = angles[k], a1 = angles[k + 1];
          var poly = [];
          if (j === 0) {
            poly = [pt(0, a0), pt(r1, a0), pt(r1, a1)];
          } else {
            poly = [pt(r0, a0), pt(r1, a0), pt(r1, a1), pt(r0, a1)];
          }
          var clip = 'polygon(' + poly.map(function (p) {
            return p.x.toFixed(2) + '% ' + p.y.toFixed(2) + '%';
          }).join(',') + ')';
          var cx = poly.reduce(function (t, p) { return t + p.x; }, 0) / poly.length;
          var cy = poly.reduce(function (t, p) { return t + p.y; }, 0) / poly.length;

          var el = document.createElement('div');
          el.className = 'shard';
          el.style.clipPath = clip;
          el.style.webkitClipPath = clip;
          el.style.transformOrigin = cx.toFixed(1) + '% ' + cy.toFixed(1) + '%';
          el.innerHTML = svg;
          shardsEl.appendChild(el);
          pieces.push({ el: el, cx: (cx / 100) * w, cy: (cy / 100) * h });

          var dx = (cx / 100) * w - px;
          var dy = (cy / 100) * h - py;
          var len = Math.hypot(dx, dy) || 1;
          var push = 24 + Math.random() * 70;
          var tx = (dx / len) * push + (Math.random() * 46 - 23);
          var ty = 40 + Math.random() * 120 + (dy / len) * 30;
          var rot = (Math.random() * 34 - 17) + (dx / len) * 12;
          var delay = Math.min(220, (len / maxR) * 240);
          el.dataset.tx = tx.toFixed(1);
          el.dataset.ty = ty.toFixed(1);
          el.dataset.rot = rot.toFixed(1);
          el.dataset.delay = delay.toFixed(0);
          made++;
        }
      }

      broken = true;
      stage.classList.add('is-broken');
      baseSvg.style.opacity = '0';
      if (stateEl) stateEl.textContent = 'FRACTURED';
      if (countEl) countEl.textContent = made;
      if (overlayCount) overlayCount.textContent = made + ' FRAGMENTS';

      requestAnimationFrame(function () {
        pieces.forEach(function (p) {
          var el = p.el;
          el.style.transition = 'transform ' + (reduced ? '0.01s' : '1.05s') + ' cubic-bezier(.3,.05,.2,1), opacity ' + (reduced ? '0.01s' : '.95s') + ' linear';
          el.style.transitionDelay = (reduced ? 0 : +el.dataset.delay) + 'ms';
        });
        requestAnimationFrame(function () {
          pieces.forEach(function (p) {
            var el = p.el;
            el.style.transform = 'translate3d(' + el.dataset.tx + 'px,' + el.dataset.ty + 'px,0) rotate(' + el.dataset.rot + 'deg)';
            el.style.opacity = '0';
          });
        });
      });
    }

    function recast() {
      if (!broken) return;
      pieces.forEach(function (p) {
        var el = p.el;
        el.style.transition = 'transform .55s cubic-bezier(.3,.7,.2,1), opacity .4s ease';
        el.style.transitionDelay = '0ms';
        el.style.transform = 'none';
        el.style.opacity = '1';
      });
      setTimeout(function () {
        shardsEl.innerHTML = '';
        pieces = [];
        baseSvg.style.opacity = '';
        stage.classList.remove('is-broken');
        broken = false;
        if (stateEl) stateEl.textContent = 'INTACT';
        if (countEl) countEl.textContent = '0';
      }, 620);
    }

    plate.addEventListener('click', function (e) {
      if (e.target.closest('button')) return;
      var r = plate.getBoundingClientRect();
      fracture(e.clientX, e.clientY);
    });
    plate.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var r = plate.getBoundingClientRect();
        fracture(r.left + r.width * 0.54, r.top + r.height * 0.44);
      }
    });
    if (shatterBtn) shatterBtn.addEventListener('click', function () {
      var r = plate.getBoundingClientRect();
      fracture(r.left + r.width * 0.56, r.top + r.height * 0.42);
    });
    if (recastBtn) recastBtn.addEventListener('click', recast);
    if (overlayRecast) overlayRecast.addEventListener('click', function (e) {
      e.stopPropagation();
      recast();
    });
  })();
})();
