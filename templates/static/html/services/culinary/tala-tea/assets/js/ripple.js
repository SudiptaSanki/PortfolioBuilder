/* Tala Tea — pond surface: ripples, drifting leaf, one lamp reflection. */
(function () {
  'use strict';

  var canvas = document.getElementById('pond');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var wrap = document.getElementById('pondWrap');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, t = 0, last = 0, raf = 0, visible = true, running = false;
  var ripples = [];
  var motes = [];
  var leaves = [];
  var pointer = { x: -999, y: -999, on: false, px: -999, py: -999 };

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function resize() {
    var r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    if (reduce) { draw(); } else { draw(); }
  }

  function seed() {
    motes = [];
    var n = Math.min(46, Math.round(W / 9));
    for (var i = 0; i < n; i++) {
      motes.push({ x: rnd(0, W), y: rnd(0, H), r: rnd(0.5, 1.7), v: rnd(0.02, 0.14), a: rnd(0.08, 0.34), ph: rnd(0, 6.28) });
    }
    leaves = [];
    var count = W < 420 ? 3 : 4;
    for (var k = 0; k < count; k++) {
      leaves.push({
        x: rnd(W * 0.1, W * 0.9),
        y: rnd(H * 0.18, H * 0.82),
        s: rnd(0.7, 1.15),
        rot: rnd(0, 6.28),
        spin: rnd(-0.12, 0.12),
        drift: rnd(0.06, 0.16),
        ph: rnd(0, 6.28),
        hue: k % 2 ? '#7C8F5E' : '#8E9C63'
      });
    }
  }

  function spawnRipple(x, y, max, amp) {
    if (ripples.length > 26) ripples.shift();
    ripples.push({ x: x, y: y, t: 0, dur: 2.3 + max / 400, max: max, amp: amp });
  }

  function easeOut(p) { return 1 - Math.pow(1 - p, 3); }

  function drawLeaf(l, time) {
    var bob = reduce ? 0 : Math.sin(time * 0.6 + l.ph) * 3;
    var rot = l.rot + (reduce ? 0 : Math.sin(time * 0.22 + l.ph) * 0.18) + l.spin * time * 0.06;
    ctx.save();
    ctx.translate(l.x, l.y + bob);
    ctx.rotate(rot);
    ctx.scale(l.s, l.s * 0.92);
    var g = ctx.createLinearGradient(-18, -9, 18, 9);
    g.addColorStop(0, l.hue);
    g.addColorStop(1, '#4E5F3C');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.bezierCurveTo(-10, -11, 9, -11, 20, 0);
    ctx.bezierCurveTo(9, 11, -10, 11, -20, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(24,44,32,0.55)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-19, 0);
    ctx.lineTo(19, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(27, 2);
    ctx.strokeStyle = 'rgba(24,44,32,0.45)';
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    if (!W || !H) return;
    ctx.clearRect(0, 0, W, H);

    // dark liquor
    var bg = ctx.createLinearGradient(0, 0, W * 0.35, H);
    bg.addColorStop(0, '#17321F');
    bg.addColorStop(0.45, '#102419');
    bg.addColorStop(1, '#0A1710');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // lamp / window reflection
    var lampX = W * 0.68, lampY = H * 0.16;
    var glow = ctx.createRadialGradient(lampX, lampY, 0, lampX, lampY, Math.max(W, H) * 0.62);
    glow.addColorStop(0, 'rgba(206,232,198,0.30)');
    glow.addColorStop(0.28, 'rgba(146,190,140,0.13)');
    glow.addColorStop(1, 'rgba(10,23,16,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // faint surface bands
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var b = 0; b < 3; b++) {
      var by = H * (0.28 + b * 0.18) + (reduce ? 0 : Math.sin(t * 0.3 + b) * 4);
      var band = ctx.createLinearGradient(0, by - 14, 0, by + 14);
      band.addColorStop(0, 'rgba(210,236,204,0)');
      band.addColorStop(0.5, 'rgba(210,236,204,' + (0.016 + b * 0.006) + ')');
      band.addColorStop(1, 'rgba(210,236,204,0)');
      ctx.fillStyle = band;
      ctx.beginPath();
      ctx.ellipse(W * 0.5, by, W * 0.62, 15, 0, 0, 6.28);
      ctx.fill();
    }
    ctx.restore();

    // tea dust
    var i;
    for (i = 0; i < motes.length; i++) {
      var m = motes[i];
      if (!reduce) {
        m.x += m.v * 0.18;
        m.y += Math.sin(t * 0.4 + m.ph) * 0.02;
        if (m.x > W + 4) m.x = -4;
      }
      ctx.beginPath();
      ctx.fillStyle = 'rgba(215,236,206,' + m.a + ')';
      ctx.arc(m.x, m.y, m.r, 0, 6.28);
      ctx.fill();
    }

    // leaves
    for (i = 0; i < leaves.length; i++) {
      var l = leaves[i];
      if (!reduce) {
        l.x += Math.sin(t * 0.18 + l.ph) * 0.025 * l.drift * 4;
        l.y += Math.cos(t * 0.15 + l.ph) * 0.018 * l.drift * 4;
        if (l.x < W * 0.04) l.x = W * 0.04;
        if (l.x > W * 0.96) l.x = W * 0.96;
        if (l.y < H * 0.1) l.y = H * 0.1;
        if (l.y > H * 0.9) l.y = H * 0.9;
      }
      drawLeaf(l, t);
    }

    // ripples
    for (i = ripples.length - 1; i >= 0; i--) {
      var rp = ripples[i];
      rp.t += 1 / 60;
      var p = Math.min(1, rp.t / rp.dur);
      var e = easeOut(p);
      var base = e * rp.max;
      var alpha = Math.pow(1 - p, 1.7);
      if (alpha <= 0.006) { ripples.splice(i, 1); continue; }
      ctx.save();
      for (var ring = 0; ring < 4; ring++) {
        var rr = base * (1 - ring * 0.19);
        if (rr <= 0) continue;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rr, rr * 0.36, 0, 0, 6.28);
        ctx.strokeStyle = 'rgba(222,242,212,' + (alpha * rp.amp * (0.42 - ring * 0.08)) + ')';
        ctx.lineWidth = ring === 0 ? 1.5 : 1;
        ctx.stroke();
      }
      // bright cap where the light catches
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y - 0.36 * base * 0.55, base * 0.55, base * 0.12, 0, 0, 6.28);
      ctx.strokeStyle = 'rgba(236,248,226,' + (alpha * rp.amp * 0.18) + ')';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    // pointer glint
    if (pointer.on && !reduce) {
      var pg = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 90);
      pg.addColorStop(0, 'rgba(235,248,226,0.14)');
      pg.addColorStop(1, 'rgba(235,248,226,0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 90, 0, 6.28);
      ctx.fill();
    }

    // vignette
    var vg = ctx.createRadialGradient(W * 0.5, H * 0.45, Math.min(W, H) * 0.25, W * 0.5, H * 0.5, Math.max(W, H) * 0.85);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(3,10,6,0.55)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  function loop(now) {
    if (!running) return;
    var dt = Math.min(60, now - last || 16);
    last = now;
    t += dt / 1000;
    draw();
    if (reduce && ripples.length === 0) { running = false; return; }
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduce) { if (reduce) draw(); return; }
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  function pos(e) {
    var r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  canvas.addEventListener('pointermove', function (e) {
    var p = pos(e);
    pointer.on = true;
    pointer.x = p.x; pointer.y = p.y;
    if (reduce) return;
    if (pointer.px < 0) { pointer.px = p.x; pointer.py = p.y; }
    var d = Math.hypot(p.x - pointer.px, p.y - pointer.py);
    if (d > 26) {
      spawnRipple(p.x, p.y, 78 + Math.min(60, d * 1.6), 0.42);
      pointer.px = p.x; pointer.py = p.y;
    }
  }, { passive: true });

  canvas.addEventListener('pointerleave', function () {
    pointer.on = false;
    pointer.px = -999;
  });

  canvas.addEventListener('pointerdown', function (e) {
    var p = pos(e);
    spawnRipple(p.x, p.y, Math.min(230, W * 0.42), 0.85);
    spawnRipple(p.x + 4, p.y + 2, Math.min(160, W * 0.3), 0.5);
    if (reduce) { start2(); }
  });

  function start2() {
    // user-initiated motion under reduced-motion: run only while ripples live
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }

  window.addEventListener('resize', function () {
    clearTimeout(canvas._rt);
    canvas._rt = setTimeout(resize, 140);
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        visible = en.isIntersecting;
        if (visible && !reduce) start(); else if (!visible) stop();
      });
    }, { threshold: 0.05 }).observe(canvas);
  } else { visible = true; }

  resize();
  if (!reduce) start();
  if (wrap) {
    wrap.addEventListener('pointerdown', function () {
      // first touch also nudges the surface at the middle of the panel
      if (pointer.x < 0) spawnRipple(W * 0.5, H * 0.5, W * 0.4, 0.7);
    }, { passive: true });
  }
})();
