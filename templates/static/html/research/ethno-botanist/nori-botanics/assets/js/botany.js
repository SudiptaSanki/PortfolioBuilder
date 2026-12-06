/* Nori Botanics — Canvas 2D drawing.
   No external images. Three systems: the hero growth field, the raw/distilled
   specimen comparator, and the bench vial. */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function hexRgb(h) {
    h = h.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function mix(a, b, t) {
    var A = hexRgb(a), B = hexRgb(b);
    return 'rgb(' + Math.round(lerp(A[0], B[0], t)) + ',' + Math.round(lerp(A[1], B[1], t)) + ',' + Math.round(lerp(A[2], B[2], t)) + ')';
  }
  function fit(canvas, ctx) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = canvas.getBoundingClientRect();
    var w = Math.max(1, Math.round(r.width));
    var h = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w: w, h: h };
  }

  /* ================= hero growth field ================= */

  function field(canvas) {
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, dpr = 1;
    var cells = [];
    var vines = [];
    var trail = [];
    var pointer = { x: -999, y: -999, on: false };
    var season = 0, start = performance.now();
    var raf = 0, visible = true, running = true;

    var TONES = ['#1E392B', '#22402F', '#274736', '#2C4C39', '#203C2D'];
    var LEAF = ['#8FAE91', '#A7C0A4', '#7C9E80', '#B7CCB2'];

    function build() {
      var d = fit(canvas, ctx);
      w = d.w; h = d.h;
      var rnd = mulberry32(77213);
      cells = [];
      var n = Math.max(12, Math.min(22, Math.round(w * h / 30000)));
      for (var i = 0; i < n; i++) {
        var r = (0.10 + rnd() * 0.20) * Math.min(w, h);
        cells.push({
          x: 0.1 * w + rnd() * 0.8 * w,
          y: 0.12 * h + rnd() * 0.76 * h,
          r: r,
          seed: rnd() * 6.28,
          tone: TONES[Math.floor(rnd() * TONES.length)],
          drift: 0.25 + rnd() * 0.5
        });
      }
      vines = [];
      var count = 3;
      for (var v = 0; v < count; v++) {
        var bx = w * (0.32 + 0.36 * rnd());
        var by = h * 1.03;
        var ang = -Math.PI / 2 + (rnd() - 0.5) * 0.55;
        var len = h * (0.30 + 0.16 * rnd());
        branch(bx, by, ang, len, Math.min(w, h) * 0.011, 0, vines);
      }
      var total = 0;
      vines.forEach(function (s) { total += s.len; });
      var acc = 0;
      vines.forEach(function (s) { s.t0 = acc / total; acc += s.len; s.t1 = acc / total; });
    }

    function branch(x, y, ang, len, width, depth, out) {
      var steps = 6, cx = x, cy = y, a = ang;
      for (var s = 0; s < steps; s++) {
        var nx = cx + Math.cos(a) * len / steps;
        var ny = cy + Math.sin(a) * len / steps;
        out.push({ x1: cx, y1: cy, x2: nx, y2: ny, w: width, depth: depth, len: Math.hypot(nx - cx, ny - cy) });
        cx = nx; cy = ny;
        a += (Math.random() - 0.5) * 0.15;
      }
      if (depth < 3) {
        var kids = depth === 0 ? 2 : (Math.random() < 0.62 ? 2 : 1);
        for (var k = 0; k < kids; k++) {
          branch(cx, cy, a + (k === 0 ? -1 : 1) * (0.34 + Math.random() * 0.42),
            len * (0.56 + Math.random() * 0.18), width * 0.6, depth + 1, out);
        }
      }
    }

    function blob(cx, cy, r, seed, t) {
      ctx.beginPath();
      for (var i = 0; i <= 26; i++) {
        var a = i / 26 * TAU;
        var rr = r * (1 + 0.11 * Math.sin(a * 3 + seed) + 0.065 * Math.sin(a * 5 - seed * 1.7) + 0.025 * Math.sin(t * 0.00055 + seed * 3));
        var x = cx + Math.cos(a) * rr;
        var y = cy + Math.sin(a) * rr * 0.93;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
    }

    function draw(now) {
      var t = now - start;
      var g = REDUCED ? 1 : clamp(t / 4600, 0, 1) * 0.88 + 0.12 * season;
      ctx.clearRect(0, 0, w, h);

      /* tissue field */
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];
        var dx = c.x - pointer.x, dy = c.y - pointer.y;
        var dist = Math.hypot(dx, dy);
        var push = pointer.on && dist < 190 ? (190 - dist) / 190 : 0;
        var ox = pointer.on && dist > 1 ? dx / dist * push * 22 : 0;
        var oy = pointer.on && dist > 1 ? dy / dist * push * 22 : 0;
        var breathe = REDUCED ? 1 : 1 + 0.018 * Math.sin(t * 0.0007 + c.seed * 2);
        ctx.fillStyle = c.tone;
        blob(c.x + ox + Math.sin(t * 0.0002 + c.seed) * c.drift * 3, c.y + oy + Math.cos(t * 0.00018 + c.seed) * c.drift * 2,
          c.r * breathe * (1 + push * 0.16), c.seed, t);
        ctx.fill();
        ctx.strokeStyle = '#35563F';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(c.x + ox, c.y + oy, Math.max(2, c.r * 0.07), 0, TAU);
        ctx.fillStyle = '#4A6B52';
        ctx.fill();
      }

      /* tide line: rises a little as the page scrolls */
      var ty = h * (0.88 - season * 0.10);
      ctx.beginPath();
      for (var tx = 0; tx <= w; tx += 8) {
        var yy = ty + Math.sin(tx * 0.014 + t * 0.0004) * 5;
        if (tx === 0) ctx.moveTo(tx, yy); else ctx.lineTo(tx, yy);
      }
      ctx.strokeStyle = '#3E6049';
      ctx.lineWidth = 1;
      ctx.stroke();

      /* vine system */
      for (var s = 0; s < vines.length; s++) {
        var seg = vines[s];
        if (g <= seg.t0) continue;
        var f = clamp((g - seg.t0) / (seg.t1 - seg.t0), 0, 1);
        var ex = lerp(seg.x1, seg.x2, f);
        var ey = lerp(seg.y1, seg.y2, f);
        var sway = REDUCED ? 0 : Math.sin(t * 0.0009 + seg.y1 * 0.02) * (1.6 + season * 2.2);
        ctx.beginPath();
        ctx.moveTo(seg.x1 + sway, seg.y1);
        ctx.quadraticCurveTo((seg.x1 + ex) / 2 + sway, (seg.y1 + ey) / 2, ex + sway, ey);
        ctx.strokeStyle = seg.depth === 0 ? '#D6E3CF' : (seg.depth === 1 ? '#AFC7AC' : '#87A88C');
        ctx.lineWidth = Math.max(1, seg.w * (1 - seg.depth * 0.12));
        ctx.lineCap = 'round';
        ctx.stroke();

        if (f > 0.75 && seg.depth >= 1) {
          var lr = clamp(8 - seg.depth * 1.2, 3, 8);
          ctx.beginPath();
          ctx.ellipse(ex + sway + (seg.depth % 2 ? 8 : -8), ey, lr, lr * 0.55, seg.depth % 2 ? -0.6 : 0.6, 0, TAU);
          ctx.fillStyle = LEAF[(s + seg.depth) % LEAF.length];
          ctx.fill();
        }
      }

      /* seed dots, kept few */
      var dots = [[0.22, 0.3], [0.74, 0.2], [0.61, 0.72], [0.34, 0.66], [0.82, 0.61]];
      for (var d = 0; d < dots.length; d++) {
        if (g < 0.55 + d * 0.06) continue;
        ctx.beginPath();
        ctx.arc(w * dots[d][0], h * dots[d][1], 2.4, 0, TAU);
        ctx.fillStyle = '#E84A27';
        ctx.fill();
      }

      /* pointer bloom trail */
      for (var p = trail.length - 1; p >= 0; p--) {
        var pt = trail[p];
        pt.life -= 0.016;
        if (pt.life <= 0) { trail.splice(p, 1); continue; }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (1 - pt.life) * 34 + 4, 0, TAU);
        ctx.strokeStyle = 'rgba(232,74,39,' + (pt.life * 0.4).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      if (running && !REDUCED) raf = requestAnimationFrame(draw);
    }

    function loop() {
      running = true;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    }

    canvas.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.on = true;
      trail.push({ x: pointer.x, y: pointer.y, life: 1 });
      if (trail.length > 42) trail.shift();
      if (REDUCED) draw(performance.now());
    }, { passive: true });
    canvas.addEventListener('pointerleave', function () { pointer.on = false; pointer.x = -999; pointer.y = -999; });
    canvas.addEventListener('pointerdown', function (e) {
      var r = canvas.getBoundingClientRect();
      for (var i = 0; i < 5; i++) {
        trail.push({ x: e.clientX - r.left + (Math.random() - 0.5) * 40, y: e.clientY - r.top + (Math.random() - 0.5) * 40, life: 1 });
      }
    });

    function onScroll() {
      var r = canvas.getBoundingClientRect();
      season = clamp(1 - (r.top + r.height) / (window.innerHeight + r.height), 0, 1);
      if (REDUCED) draw(performance.now());
    }

    var ro = new ResizeObserver(function () {
      running = false;
      cancelAnimationFrame(raf);
      build();
      draw(performance.now());
      if (visible && !REDUCED) loop();
    });
    ro.observe(canvas);
    window.addEventListener('scroll', onScroll, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !REDUCED) loop();
        else { running = false; cancelAnimationFrame(raf); }
      }, { threshold: 0.02 }).observe(canvas);
    }

    build();
    draw(performance.now());
  }

  /* ================= specimen geometry ================= */

  function geometry(key, seed) {
    var rnd = mulberry32(seed);
    var g = { strokes: [], leaves: [], veins: [], dots: [], hairs: [] };
    var i, t;

    if (key === 'kelp') {
      var st = [];
      for (i = 0; i <= 16; i++) {
        t = i / 16;
        st.push([0.5 + 0.018 * Math.sin(t * 7 + 0.8), 0.93 - 0.66 * t]);
      }
      g.strokes.push({ pts: st, w: 0.010 });
      for (var b = 0; b < 4; b++) {
        var bt = 0.30 + b * 0.10;
        var bx = 0.5 + 0.018 * Math.sin(bt * 7 + 0.8);
        var by = 0.93 - 0.66 * bt;
        var dir = b % 2 ? 1 : -1;
        var len = 0.30 - b * 0.035;
        var blade = [];
        for (i = 0; i <= 14; i++) {
          t = i / 14;
          blade.push([bx + dir * (0.15 * Math.sin(t * Math.PI * 0.85) + 0.038 * t) + 0.02 * Math.sin(t * 8 + b),
            by - len * t + 0.022 * Math.sin(t * 6 + b * 2)]);
        }
        g.strokes.push({ pts: blade, w: 0.034 - b * 0.004 });
        g.veins.push({ pts: blade.map(function (p) { return [p[0] - dir * 0.012, p[1]]; }), w: 0.004 });
      }
      for (var r = 0; r < 5; r++) {
        var a0 = Math.PI * (0.15 + r * 0.17);
        var root = [];
        for (i = 0; i <= 6; i++) {
          t = i / 6;
          root.push([0.5 + Math.cos(a0) * 0.16 * t, 0.93 + Math.sin(a0) * 0.06 * t]);
        }
        g.strokes.push({ pts: root, w: 0.006 });
      }
    }

    if (key === 'burdock') {
      var tap = [];
      for (i = 0; i <= 14; i++) {
        t = i / 14;
        tap.push([0.5 + 0.022 * Math.sin(t * 9 + 1.2), 0.32 + 0.61 * t]);
      }
      g.strokes.push({ pts: tap, w: 0.040 });
      g.veins.push({ pts: tap, w: 0.008 });
      for (var lr = 0; lr < 7; lr++) {
        var ly = 0.42 + lr * 0.07;
        var side = lr % 2 ? 1 : -1;
        var lat = [];
        for (i = 0; i <= 5; i++) {
          t = i / 5;
          lat.push([0.5 + side * (0.02 + 0.13 * t), ly + 0.03 * t + 0.018 * Math.sin(t * 5)]);
        }
        g.strokes.push({ pts: lat, w: 0.007 });
      }
      for (i = 0; i < 26; i++) {
        var hx = 0.5 + (rnd() - 0.5) * 0.09;
        var hy = 0.40 + rnd() * 0.50;
        g.hairs.push({ x: hx, y: hy, a: (rnd() - 0.5) * 2.4, l: 0.014 + rnd() * 0.022 });
      }
      var leaf = [[0.5, 0.35], [0.40, 0.33], [0.32, 0.27], [0.29, 0.18], [0.34, 0.09], [0.43, 0.05], [0.5, 0.015],
        [0.57, 0.05], [0.66, 0.09], [0.71, 0.18], [0.68, 0.27], [0.60, 0.33]];
      g.leaves.push({ pts: leaf, fill: true });
      g.veins.push({ pts: [[0.5, 0.34], [0.5, 0.03]], w: 0.005 });
      g.veins.push({ pts: [[0.5, 0.30], [0.36, 0.12]], w: 0.004 });
      g.veins.push({ pts: [[0.5, 0.30], [0.64, 0.12]], w: 0.004 });
      g.veins.push({ pts: [[0.5, 0.24], [0.34, 0.22]], w: 0.003 });
      g.veins.push({ pts: [[0.5, 0.24], [0.66, 0.22]], w: 0.003 });
    }

    if (key === 'meadowsweet') {
      var stem = [];
      for (i = 0; i <= 12; i++) {
        t = i / 12;
        stem.push([0.5 + 0.012 * Math.sin(t * 5), 0.90 - 0.68 * t]);
      }
      g.strokes.push({ pts: stem, w: 0.009 });
      for (var lf = 0; lf < 6; lf++) {
        var y0 = 0.76 - lf * 0.085;
        for (var sd = 0; sd < 2; sd++) {
          var side2 = sd ? 1 : -1;
          var ang = side2 > 0 ? -0.35 : Math.PI + 0.35;
          var cx = 0.5 + side2 * 0.10, cy = y0 - 0.015;
          var lp = [];
          for (i = 0; i <= 12; i++) {
            var th = i / 12 * TAU;
            lp.push([cx + Math.cos(th) * 0.085 * Math.cos(ang) - Math.sin(th) * 0.035 * Math.sin(ang),
              cy + Math.cos(th) * 0.085 * Math.sin(ang) + Math.sin(th) * 0.035 * Math.cos(ang)]);
          }
          g.leaves.push({ pts: lp, fill: true });
          g.veins.push({ pts: [[0.5, y0], [cx + side2 * 0.035, cy - 0.01]], w: 0.004 });
        }
      }
      var clusters = [[0.5, 0.13], [0.42, 0.17], [0.58, 0.16]];
      clusters.forEach(function (cl) {
        g.veins.push({ pts: [[0.5, 0.22], [cl[0], cl[1]]], w: 0.004 });
        for (var k = 0; k < 11; k++) {
          var a = rnd() * TAU, rr = rnd() * 0.045;
          g.dots.push({ x: cl[0] + Math.cos(a) * rr, y: cl[1] + Math.sin(a) * rr, r: 0.006 + rnd() * 0.005 });
        }
      });
    }

    return g;
  }

  var GEOM = {};
  function getGeometry(key) {
    if (!GEOM[key]) GEOM[key] = geometry(key, key === 'kelp' ? 991 : key === 'burdock' ? 552 : 313);
    return GEOM[key];
  }

  function drawGeometry(ctx, g, W, H, mode, cx, cy, size) {
    var S = size;
    var mapX = function (x) { return cx + (x - 0.5) * S; };
    var mapY = function (y) { return cy + (y - 0.5) * S; };
    var lw = function (v) { return Math.max(mode === 'raw' ? 1 : 0.7, v * S * 0.9); };

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    g.strokes.forEach(function (s) {
      ctx.beginPath();
      s.pts.forEach(function (p, i) { var x = mapX(p[0]), y = mapY(p[1]); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.strokeStyle = mode === 'raw' ? '#244034' : '#7E9A83';
      ctx.lineWidth = mode === 'raw' ? lw(s.w) : lw(s.w) * 0.55;
      ctx.stroke();
    });

    g.leaves.forEach(function (leaf, idx) {
      ctx.beginPath();
      leaf.pts.forEach(function (p, i) { var x = mapX(p[0]), y = mapY(p[1]); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.closePath();
      if (mode === 'raw') {
        ctx.fillStyle = idx % 2 ? '#2C4A37' : '#244034';
        ctx.fill();
        ctx.strokeStyle = '#162B22';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        ctx.fillStyle = 'rgba(164,186,165,0.35)';
        ctx.fill();
        ctx.strokeStyle = '#7E9A83';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    });

    g.veins.forEach(function (v) {
      ctx.beginPath();
      v.pts.forEach(function (p, i) { var x = mapX(p[0]), y = mapY(p[1]); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.strokeStyle = mode === 'raw' ? '#9FB39F' : '#AFC3B0';
      ctx.lineWidth = Math.max(0.7, lw(v.w) * 0.6);
      ctx.stroke();
    });

    g.hairs.forEach(function (h) {
      var x = mapX(h.x), y = mapY(h.y);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(h.a) * h.l * S, y + Math.sin(h.a) * h.l * S);
      ctx.strokeStyle = mode === 'raw' ? '#3A5A45' : '#AFC3B0';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    });

    g.dots.forEach(function (d) {
      ctx.beginPath();
      ctx.arc(mapX(d.x), mapY(d.y), Math.max(1.5, d.r * S), 0, TAU);
      if (mode === 'raw') { ctx.fillStyle = '#E84A27'; ctx.fill(); }
      else { ctx.fillStyle = 'rgba(247,250,245,0.9)'; ctx.fill(); ctx.strokeStyle = '#7E9A83'; ctx.lineWidth = 0.8; ctx.stroke(); }
    });
  }

  /* ================= comparator ================= */

  function compare(rawCanvas, distCanvas, key) {
    if (!rawCanvas || !distCanvas) return;
    var g = getGeometry(key);

    var rctx = rawCanvas.getContext('2d');
    var dctx = distCanvas.getContext('2d');
    var dr = fit(rawCanvas, rctx);
    var dd = fit(distCanvas, dctx);
    var W = dr.w, H = dr.h, half = W / 2;

    /* raw side: clay ground, dense plant, a few fibres from the cut */
    rctx.clearRect(0, 0, W, H);
    rctx.fillStyle = '#DDD4E8';
    rctx.fillRect(0, 0, W, H);
    var rnd = mulberry32(4407);
    rctx.strokeStyle = '#C7BBD6';
    rctx.lineWidth = 1;
    for (var i = 0; i < 90; i++) {
      var x = rnd() * W, y = H * 0.58 + rnd() * H * 0.38, a = (rnd() - 0.5) * 1.2, l = 8 + rnd() * 44;
      rctx.beginPath();
      rctx.moveTo(x, y);
      rctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      rctx.stroke();
    }
    /* bench line */
    rctx.beginPath();
    rctx.moveTo(W * 0.05, H * 0.90);
    rctx.lineTo(half * 0.94, H * 0.90);
    rctx.strokeStyle = '#B3A6C6';
    rctx.lineWidth = 1;
    rctx.stroke();
    drawGeometry(rctx, g, W, H, 'raw', W * 0.27, H * 0.49, Math.min(H * 0.84, half * 1.6));
    rctx.fillStyle = '#C73818';
    rctx.beginPath();
    rctx.arc(W * 0.27, H * 0.925, 3, 0, TAU);
    rctx.fill();

    /* distilled side: mist ground, a glass tank, pale ghost of the same plant */
    dctx.clearRect(0, 0, W, H);
    dctx.fillStyle = '#E4ECE0';
    dctx.fillRect(0, 0, W, H);

    var cx = W * 0.73, cy = H * 0.50;
    var tankW = Math.min(half * 0.80, H * 0.88);
    var tankH = H * 0.74;
    var tx = cx - tankW / 2, ty = H * 0.13;
    var surf = ty + tankH * 0.34;

    /* liquid */
    dctx.save();
    dctx.beginPath();
    dctx.moveTo(tx + 3, ty + 3);
    dctx.lineTo(tx + 3, ty + tankH - 14);
    dctx.quadraticCurveTo(tx + 3, ty + tankH - 3, tx + 16, ty + tankH - 3);
    dctx.lineTo(tx + tankW - 16, ty + tankH - 3);
    dctx.quadraticCurveTo(tx + tankW - 3, ty + tankH - 3, tx + tankW - 3, ty + tankH - 14);
    dctx.lineTo(tx + tankW - 3, ty + 3);
    dctx.closePath();
    dctx.clip();
    dctx.fillStyle = '#CFDCC8';
    dctx.fillRect(tx, surf, tankW, tankH);
    dctx.beginPath();
    dctx.moveTo(tx, surf);
    for (var sx = 0; sx <= tankW; sx += 6) {
      dctx.lineTo(tx + sx, surf + Math.sin(sx * 0.05) * 2.5);
    }
    dctx.lineTo(tx + tankW, ty + tankH);
    dctx.lineTo(tx, ty + tankH);
    dctx.closePath();
    dctx.fillStyle = '#BCCFB2';
    dctx.fill();
    dctx.restore();

    drawGeometry(dctx, g, W, H, 'distilled', cx, cy, Math.min(tankH * 0.90, tankW * 1.5));

    /* suspended particles */
    var pr = mulberry32(881);
    for (var p = 0; p < 52; p++) {
      var px = tx + 8 + pr() * (tankW - 16);
      var py = surf + 6 + pr() * (tankH - (surf - ty) - 14);
      dctx.beginPath();
      dctx.arc(px, py, 1 + pr() * 2.6, 0, TAU);
      dctx.fillStyle = pr() > 0.86 ? '#E84A27' : '#F7FAF5';
      dctx.fill();
    }

    /* tank rim, meniscus, highlight */
    dctx.beginPath();
    dctx.moveTo(tx, ty);
    dctx.lineTo(tx, ty + tankH - 14);
    dctx.quadraticCurveTo(tx, ty + tankH, tx + 16, ty + tankH);
    dctx.lineTo(tx + tankW - 16, ty + tankH);
    dctx.quadraticCurveTo(tx + tankW, ty + tankH, tx + tankW, ty + tankH - 14);
    dctx.lineTo(tx + tankW, ty);
    dctx.closePath();
    dctx.strokeStyle = '#244034';
    dctx.lineWidth = 1.6;
    dctx.stroke();
    dctx.beginPath();
    dctx.moveTo(tx, surf);
    for (var mx = 0; mx <= tankW; mx += 6) {
      dctx.lineTo(tx + mx, surf + Math.sin(mx * 0.05) * 2.5);
    }
    dctx.strokeStyle = '#5C7A67';
    dctx.lineWidth = 1;
    dctx.stroke();
    dctx.beginPath();
    dctx.moveTo(tx + tankW * 0.12, ty + 14);
    dctx.lineTo(tx + tankW * 0.12, ty + tankH - 22);
    dctx.strokeStyle = 'rgba(247,250,245,0.55)';
    dctx.lineWidth = 3;
    dctx.stroke();
    /* measure marks */
    dctx.strokeStyle = '#55705F';
    dctx.lineWidth = 1;
    for (var mk = 0; mk < 3; mk++) {
      dctx.beginPath();
      dctx.moveTo(tx + tankW - 26, ty + 18 + mk * 14);
      dctx.lineTo(tx + tankW - 12, ty + 18 + mk * 14);
      dctx.stroke();
    }
  }

  /* ================= bench vial ================= */

  var PH_STOPS = [
    [3.5, '#C73818'], [4.4, '#B06024'], [5.2, '#6F7B36'], [6.2, '#3E6E52'], [7.1, '#7C82A4'], [7.5, '#8B7FAE']
  ];
  function phColor(ph) {
    for (var i = 0; i < PH_STOPS.length - 1; i++) {
      if (ph <= PH_STOPS[i + 1][0]) {
        var a = PH_STOPS[i], b = PH_STOPS[i + 1];
        var t = (ph - a[0]) / (b[0] - a[0]);
        return mix(a[1], b[1], clamp(t, 0, 1));
      }
    }
    return PH_STOPS[PH_STOPS.length - 1][1];
  }

  function vial(canvas, state, t) {
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var r = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = r.width, H = r.height;
    if (!W || !H) return;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    var u = W / 300;
    var bodyX = 74 * u, bodyW = 152 * u, top = 88 * u, bottom = 344 * u;
    var neckX = 118 * u, neckW = 64 * u, neckTop = 46 * u;
    var radius = 26 * u;
    var fillTop = 150 * u + (state.viscosity / 12000) * 10 * u;

    /* glass */
    ctx.beginPath();
    ctx.moveTo(bodyX, top);
    ctx.lineTo(bodyX, bottom - radius);
    ctx.quadraticCurveTo(bodyX, bottom, bodyX + radius, bottom);
    ctx.lineTo(bodyX + bodyW - radius, bottom);
    ctx.quadraticCurveTo(bodyX + bodyW, bottom, bodyX + bodyW, bottom - radius);
    ctx.lineTo(bodyX + bodyW, top);
    ctx.closePath();
    ctx.fillStyle = '#F7FAF5';
    ctx.fill();
    ctx.strokeStyle = '#244034';
    ctx.lineWidth = 2 * u;
    ctx.stroke();

    /* neck and lip */
    ctx.beginPath();
    ctx.rect(neckX, neckTop, neckW, top - neckTop + 2);
    ctx.fillStyle = '#F7FAF5';
    ctx.fill();
    ctx.strokeStyle = '#244034';
    ctx.lineWidth = 2 * u;
    ctx.stroke();
    ctx.beginPath();
    ctx.rect(neckX - 8 * u, neckTop - 4 * u, neckW + 16 * u, 8 * u);
    ctx.fillStyle = '#244034';
    ctx.fill();

    /* liquid clipped to the body */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(bodyX + 2, top + 2);
    ctx.lineTo(bodyX + 2, bottom - radius);
    ctx.quadraticCurveTo(bodyX + 2, bottom - 2, bodyX + radius, bottom - 2);
    ctx.lineTo(bodyX + bodyW - radius, bottom - 2);
    ctx.quadraticCurveTo(bodyX + bodyW - 2, bottom - 2, bodyX + bodyW - 2, bottom - radius);
    ctx.lineTo(bodyX + bodyW - 2, top + 2);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = phColor(state.ph);
    ctx.fillRect(bodyX, fillTop, bodyW, bottom - fillTop);

    /* meniscus: thicker formulas curve more */
    var curve = 2 + (state.viscosity / 12000) * 7;
    ctx.beginPath();
    ctx.moveTo(bodyX, fillTop);
    ctx.quadraticCurveTo(bodyX + bodyW / 2, fillTop - curve, bodyX + bodyW, fillTop);
    ctx.lineTo(bodyX + bodyW, fillTop + 4);
    ctx.quadraticCurveTo(bodyX + bodyW / 2, fillTop - curve + 4, bodyX, fillTop + 4);
    ctx.closePath();
    ctx.fillStyle = 'rgba(247,250,245,0.35)';
    ctx.fill();

    /* botanical flecks */
    var fr = mulberry32(401 + Math.round(state.load * 10));
    var flecks = Math.round(state.load * 3.2);
    for (var f = 0; f < flecks; f++) {
      var fx = bodyX + 12 + fr() * (bodyW - 24);
      var fy = fillTop + 12 + fr() * (bottom - fillTop - 28);
      ctx.beginPath();
      ctx.arc(fx, fy, 1 + fr() * 2.4, 0, TAU);
      ctx.fillStyle = 'rgba(22,43,34,0.42)';
      ctx.fill();
    }

    /* bubbles: thin formulas move faster and smaller */
    var speed = 0.02 + (1 - state.viscosity / 12000) * 0.05;
    var count = Math.round(10 - (state.viscosity / 12000) * 6);
    for (var b = 0; b < count; b++) {
      var br = mulberry32(77 + b * 13);
      var bx = bodyX + 14 + br() * (bodyW - 28);
      var span = bottom - fillTop - 26;
      var by = bottom - 18 - ((t * speed * (0.6 + br() * 0.8) + br() * span) % span);
      var rad = 1.5 + br() * 2.5 + (state.viscosity / 12000) * 1.5;
      ctx.beginPath();
      ctx.arc(bx, by, rad, 0, TAU);
      ctx.strokeStyle = 'rgba(247,250,245,0.75)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    /* humectant sheen */
    var gloss = 4 + (state.humectant / 20) * 12;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(bodyX + 14 * u, fillTop + 18 * u, gloss * 0.5 * u, (bottom - fillTop) * 0.45, 10)
      : ctx.rect(bodyX + 14 * u, fillTop + 18 * u, gloss * 0.5 * u, (bottom - fillTop) * 0.45);
    ctx.fillStyle = 'rgba(247,250,245,0.35)';
    ctx.fill();
    ctx.restore();

    /* glass highlight */
    ctx.beginPath();
    ctx.moveTo(bodyX + 16 * u, top + 26 * u);
    ctx.lineTo(bodyX + 16 * u, bottom - 60 * u);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 3 * u;
    ctx.stroke();

    /* label */
    var lx = bodyX + 18 * u, ly = 252 * u, lw2 = bodyW - 36 * u, lh = 62 * u;
    ctx.fillStyle = '#F7FAF5';
    ctx.fillRect(lx, ly, lw2, lh);
    ctx.strokeStyle = '#244034';
    ctx.lineWidth = 1 * u;
    ctx.strokeRect(lx, ly, lw2, lh);
    ctx.fillStyle = '#162B22';
    ctx.font = Math.round(9 * u) + 'px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('NORI BOTANICS', lx + 9 * u, ly + 18 * u);
    ctx.fillStyle = '#55705F';
    ctx.font = Math.round(8 * u) + 'px "IBM Plex Mono", monospace';
    ctx.fillText('pH ' + state.ph.toFixed(1) + '  ·  ' + Math.round(state.viscosity).toLocaleString('en-US') + ' cP', lx + 9 * u, ly + 34 * u);
    ctx.fillStyle = '#C73818';
    ctx.fillRect(lx + 9 * u, ly + 44 * u, 12 * u, 3 * u);
  }

  window.Botany = { field: field, compare: compare, vial: vial };
})();
