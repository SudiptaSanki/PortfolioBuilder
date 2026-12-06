/* Vesper Hair Lab — drape renderer.
   Draws macro hair on canvas from a colour recipe. The same seed and
   geometry produce the bleach and vivid versions, so the before/after
   slider lines up strand for strand. */

(function (global) {
  'use strict';

  function hexToRgb(hex) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function mix(a, b, t) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t)
    ];
  }

  function sample(stops, t) {
    t = Math.max(0, Math.min(1, t));
    for (var i = 1; i < stops.length; i++) {
      if (t <= stops[i][0]) {
        var p0 = stops[i - 1], p1 = stops[i];
        var k = (t - p0[0]) / Math.max(1e-6, p1[0] - p0[0]);
        return mix(p0[1], p1[1], k);
      }
    }
    return stops[stops.length - 1][1];
  }

  function rgba(c, a) {
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  }

  function shade(c, f) {
    return [Math.min(255, Math.round(c[0] * f)), Math.min(255, Math.round(c[1] * f)), Math.min(255, Math.round(c[2] * f))];
  }

  // mulberry32
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a += 0x6D2B79F5;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var GEOMETRY = { flow: 0.16, bend: 0.9 };

  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{stops: Array, seed?: number, density?: number, ground?: string,
   *          minHeight?: number, flow?: number, light?: number}} opts
   */
  function draw(canvas, opts) {
    if (!canvas) return;
    var cssW = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
    var cssH = canvas.clientHeight || canvas.parentElement.clientHeight || 750;
    if (opts.forceHeight) cssH = opts.forceHeight;
    var dpr = Math.min(2, global.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    var stops = opts.stops.map(function (s) { return [s[0], hexToRgb(s[1])]; });
    var seed = opts.seed || 11;
    var rand = rng(seed);
    var W = cssW, H = cssH;
    var flow = (opts.flow == null ? GEOMETRY.flow : opts.flow) * W;
    var light = opts.light == null ? 0.55 : opts.light;

    // ground
    var g = ctx.createLinearGradient(0, 0, W * 0.25, H);
    g.addColorStop(0, opts.ground || '#0b2e27');
    g.addColorStop(1, '#041713');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // soft studio pool behind the hair
    var pool = ctx.createRadialGradient(W * 0.32, H * 0.16, 0, W * 0.32, H * 0.16, Math.max(W, H) * 0.78);
    pool.addColorStop(0, 'rgba(18,104,88,' + (0.5 * light + 0.12) + ')');
    pool.addColorStop(1, 'rgba(4,23,19,0)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, 0, W, H);

    var count = Math.round((opts.density || 1) * (W * 0.95));
    var clumps = Math.max(26, Math.round(count / 34));
    var i, c, s;

    // far layer lands on an offscreen canvas, then gets one blur pass
    var farCanvas = document.createElement('canvas');
    farCanvas.width = canvas.width;
    farCanvas.height = canvas.height;
    var farCtx = farCanvas.getContext('2d');
    farCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // back sheet: loose dark masses behind the strand work
    for (c = 0; c < clumps; c++) {
      var cx = (-0.15 + rand() * 1.35) * W;
      var wob = W * (0.004 + rand() * 0.026);
      var freq = 0.4 + rand() * 1.1;
      var phase = rand() * Math.PI * 2;
      var sway = W * (0.01 + rand() * 0.06);
      var tx = cx + flow * (0.7 + rand() * 0.7);
      var tone = sample(stops, 0.2 + rand() * 0.7);
      var base = shade(tone, 0.22 + rand() * 0.2);
      farCtx.beginPath();
      farCtx.moveTo(cx, -H * 0.08);
      var segs = 8;
      for (s = 1; s <= segs; s++) {
        var t = s / segs;
        var yy = -H * 0.08 + t * H * 1.2;
        var xx = cx + (tx - cx) * t + Math.sin(phase + t * freq * 6.28) * wob * t * 3 + sway * t * t;
        farCtx.lineTo(xx, yy);
      }
      farCtx.lineWidth = Math.max(2, W * (0.008 + rand() * 0.028));
      farCtx.strokeStyle = rgba(base, 0.55);
      farCtx.stroke();
    }

    var depthPasses = [{ blur: 1.2, from: 0, to: 0.44, alpha: 0.6, target: farCtx },
                       { blur: 0, from: 0.44, to: 1, alpha: 1, target: ctx }];
    depthPasses.forEach(function (pass) {
      var g2 = pass.target;
      g2.save();
      for (c = 0; c < clumps; c++) {
        var cx0 = (-0.18 + rand() * 1.36) * W;
        var clumpDepth = Math.pow(rand(), 1.2);
        var spread = W * (0.012 + rand() * 0.05);
        var toneA = sample(stops, Math.max(0, Math.min(1, (cx0 / W - 0.05) * 0.28 + rand() * 0.06)));
        var toneB = sample(stops, Math.max(0, Math.min(1, 0.55 + (cx0 / W) * 0.42 + rand() * 0.08)));
        var perClump = Math.max(8, Math.round(count / clumps));
        for (s = 0; s < perClump; s++) {
          var depth = Math.max(0, Math.min(1, clumpDepth + (rand() - 0.5) * 0.34));
          if (depth < pass.from || depth >= pass.to) continue;
          var x0 = cx0 + (rand() + rand() + rand() - 1.5) * spread;
          var y0 = -H * (0.04 + rand() * 0.22);
          var len = H * (0.92 + rand() * 0.42);
          var x1 = x0 + flow * (0.65 + rand() * 1.05) + W * (rand() - 0.5) * 0.05;
          var amp = W * (0.002 + rand() * 0.02) * (0.45 + depth);
          var freq2 = 0.3 + rand() * 1.4;
          var ph = rand() * Math.PI * 2;
          var drift = W * (rand() - 0.5) * 0.03;

          var lit = 0.3 + 1.32 * (0.5 + 0.5 * Math.cos(ph + rand() * 1.7));
          var f = 0.24 + 0.92 * depth + (lit - 0.95) * 0.4;
          if (f < 0.1) f = 0.1;

          var steps = 9;
          g2.beginPath();
          g2.moveTo(x0, y0);
          for (var k = 1; k <= steps; k++) {
            var tt = k / steps;
            var yy2 = y0 + len * tt;
            var xx2 = x0 + (x1 - x0) * tt + Math.sin(ph + tt * freq2 * 6.28) * amp * tt + drift * tt * tt;
            g2.lineTo(xx2, yy2);
          }
          var grad = g2.createLinearGradient(x0, y0, x1, y0 + len);
          grad.addColorStop(0, rgba(shade(toneA, f), (0.2 + depth * 0.45) * pass.alpha));
          grad.addColorStop(0.55, rgba(shade(toneA, f * 1.1), (0.24 + depth * 0.5) * pass.alpha));
          grad.addColorStop(1, rgba(shade(toneB, f), (0.26 + depth * 0.55) * pass.alpha));
          // soft body first, then the lit core
          g2.strokeStyle = grad;
          g2.lineWidth = (1.4 + depth * 4.4);
          g2.stroke();
          g2.lineWidth = Math.max(0.5, 0.45 + depth * 1.5);
          g2.strokeStyle = rgba(shade(toneB, Math.min(1.9, f * 1.45 + 0.15)), 0.06 + depth * 0.16);
          g2.stroke();
        }
      }
      g2.restore();
    });

    ctx.save();
    ctx.filter = 'blur(1.2px)';
    ctx.drawImage(farCanvas, 0, 0, W, H);
    ctx.restore();

    // root shadow at the top of the canvas
    var rg = ctx.createLinearGradient(0, 0, 0, H * 0.2);
    rg.addColorStop(0, 'rgba(4,20,17,0.42)');
    rg.addColorStop(1, 'rgba(4,20,17,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H * 0.2);
    // sheen band
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var sg = ctx.createLinearGradient(W * 0.05, 0, W * 0.55, H);
    sg.addColorStop(0, 'rgba(255,240,225,' + (0.10 * light) + ')');
    sg.addColorStop(0.45, 'rgba(255,240,225,' + (0.05 * light) + ')');
    sg.addColorStop(1, 'rgba(255,240,225,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    // vignette
    var vg = ctx.createRadialGradient(W * 0.5, H * 0.45, Math.min(W, H) * 0.2, W * 0.5, H * 0.45, Math.max(W, H) * 0.82);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(2,16,13,0.55)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  var PALETTES = {
    vivid: [
      [0.00, '#c2185b'], [0.18, '#e91e63'], [0.36, '#b01f6e'],
      [0.52, '#5c2a74'], [0.66, '#0d6b68'], [0.84, '#009e8e'], [1.00, '#00796b']
    ],
    bleach: [
      [0.00, '#bda98a'], [0.10, '#dfceb1'], [0.26, '#f0e4cd'],
      [0.50, '#f7eedb'], [0.74, '#fcf6e9'], [1.00, '#ecdfc8']
    ],
    fuchsia: [
      [0.00, '#8e1148'], [0.24, '#c2185b'], [0.55, '#e91e63'], [0.82, '#f06292'], [1.00, '#ad1457']
    ],
    teal: [
      [0.00, '#00332c'], [0.28, '#00574a'], [0.58, '#00897b'], [0.82, '#26a69a'], [1.00, '#00574a']
    ],
    copper: [
      [0.00, '#5d2a17'], [0.26, '#a3542c'], [0.54, '#d1783c'], [0.78, '#e39148'], [1.00, '#a3542c']
    ],
    smoke: [
      [0.00, '#25282a'], [0.34, '#4c5254'], [0.66, '#7d8486'], [0.86, '#a7adae'], [1.00, '#5c6264']
    ],
    mint: [
      [0.00, '#0b3a33'], [0.3, '#1f6f63'], [0.6, '#79b9aa'], [0.82, '#cfe6de'], [1.00, '#8ec4b6']
    ]
  };

  global.VesperDrape = { draw: draw, PALETTES: PALETTES, hexToRgb: hexToRgb, mix: mix, sample: sample, rgba: rgba, shade: shade };
})(window);
