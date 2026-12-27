/* ==========================================================================
   STUDIO CROMA 84 — lab.js
   A seeded pattern generator: four systems, four harmonies, four lighting
   presets. One shape list feeds both the canvas and the SVG export, so what
   you see is what you download.
   ========================================================================== */
(function () {
  'use strict';

  var API = window.CRM || {};

  /* --------------------------------------------------------------- tables */
  var HARMONY = {
    croma: { bg: '#0D102B', chips: ['#FB7185', '#FACC15', '#2DD4BF', '#F8FAFC'], name: 'Croma' },
    chalk: { bg: '#F8FAFC', chips: ['#0D102B', '#FB7185', '#FACC15', '#2DD4BF'], name: 'Chalk' },
    vulcano: { bg: '#FB7185', chips: ['#0D102B', '#F8FAFC', '#FACC15', '#212A55'], name: 'Vulcano' },
    menta: { bg: '#2DD4BF', chips: ['#0D102B', '#F8FAFC', '#FB7185', '#FACC15'], name: 'Menta' }
  };

  var LIGHT = {
    studio: { color: '#F8FAFC', alpha: 0.15, from: [0, 0], to: [1, 1], name: 'Studio light' },
    rim: { color: '#2DD4BF', alpha: 0.26, from: [1, 0], to: [0.1, 1], name: 'Rim light' },
    dusk: { color: '#090B1E', alpha: 0.5, from: [0, 1], to: [1, 0], name: 'Dusk' },
    raw: null
  };

  var PATTERNS = { terrazzo: 'Terrazzo', squiggle: 'Squiggle', grid: 'Grid', dots: 'Dots' };

  var state = {
    pattern: 'terrazzo',
    harmony: 'croma',
    light: 'studio',
    density: 58,
    scale: 44,
    seed: 8412
  };

  /* ------------------------------------------------------------- helpers */
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length) % arr.length]; }
  function round(n) { return Math.round(n * 100) / 100; }

  /* ------------------------------------------------------- shape building */
  function build(cur, W, H) {
    var r = rng(cur.seed * 7919 + cur.density * 31 + cur.scale * 17 + cur.pattern.length * 101);
    var pal = HARMONY[cur.harmony];
    var chips = pal.chips;
    var unit = W / 900;
    var shapes = [];

    if (cur.pattern === 'terrazzo') {
      var count = Math.max(14, Math.round(cur.density * 2.4));
      for (var i = 0; i < count; i++) {
        var cx = r() * W;
        var cy = r() * H;
        var rad = cur.scale * unit * (0.22 + r() * 0.62);
        var sides = 5 + Math.floor(r() * 3);
        var rot = r() * Math.PI * 2;
        var pts = [];
        for (var s = 0; s < sides; s++) {
          var ang = rot + (s / sides) * Math.PI * 2;
          var len = rad * (0.62 + r() * 0.5);
          pts.push([round(cx + Math.cos(ang) * len), round(cy + Math.sin(ang) * len)]);
        }
        var d = 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join('L') + 'Z';
        shapes.push({ t: 'path', d: d, fill: pick(r, chips), op: 0.82 + r() * 0.18 });
      }
      /* a few fine chips so the field is not only large stones */
      var fine = Math.round(count * 1.4);
      for (var f = 0; f < fine; f++) {
        shapes.push({
          t: 'circle',
          cx: round(r() * W), cy: round(r() * H),
          r: round(cur.scale * unit * (0.03 + r() * 0.08)),
          fill: pick(r, chips), op: 0.5 + r() * 0.4
        });
      }
    }

    if (cur.pattern === 'squiggle') {
      var rows = Math.max(3, Math.round(cur.density / 11));
      var gap = H / rows;
      var amp = cur.scale * unit * 0.34;
      for (var row = 0; row < rows; row++) {
        var y0 = gap * (row + 0.5);
        var steps = 48;
        var pts = [];
        for (var st = 0; st <= steps; st++) {
          var x = (W / steps) * st;
          var y = y0 + Math.sin(st * 1.15 + row * 1.7) * amp;
          pts.push([round(x), round(y)]);
        }
        /* quadratic smoothing through the sample points */
        var d2 = 'M' + pts[0][0] + ' ' + pts[0][1];
        for (var k = 1; k < pts.length - 1; k++) {
          var xc = round((pts[k][0] + pts[k + 1][0]) / 2);
          var yc = round((pts[k][1] + pts[k + 1][1]) / 2);
          d2 += ' Q' + pts[k][0] + ' ' + pts[k][1] + ' ' + xc + ' ' + yc;
        }
        d2 += ' T' + pts[pts.length - 1][0] + ' ' + pts[pts.length - 1][1];
        shapes.push({
          t: 'path', d: d2, fill: 'none',
          stroke: pick(r, chips), sw: round(cur.scale * unit * 0.09 + 1.4), op: 0.92
        });
      }
    }

    if (cur.pattern === 'grid') {
      var cell = Math.max(18, cur.scale * unit * 1.25);
      var cols = Math.ceil(W / cell) + 1;
      var rws = Math.ceil(H / cell) + 1;
      for (var c = 0; c < cols; c++) {
        for (var w = 0; w < rws; w++) {
          var chance = r();
          var x0 = c * cell, y0b = w * cell;
          if (chance < 0.16) {
            shapes.push({ t: 'rect', x: round(x0), y: round(y0b), w: round(cell), h: round(cell), fill: pick(r, chips), op: 1 });
          } else if (chance < 0.24) {
            shapes.push({ t: 'circle', cx: round(x0 + cell / 2), cy: round(y0b + cell / 2), r: round(cell * 0.3), fill: pick(r, chips), op: 1 });
          } else if (chance < 0.29) {
            var h = cell * 0.42;
            shapes.push({
              t: 'path',
              d: 'M' + round(x0 + 2) + ' ' + round(y0b + cell - 2) + 'L' + round(x0 + cell / 2) + ' ' + round(y0b + cell - 2 - h * 2) + 'L' + round(x0 + cell - 2) + ' ' + round(y0b + cell - 2) + 'Z',
              fill: pick(r, chips), op: 0.9
            });
          }
        }
      }
      shapes.push({ t: 'grid', cell: round(cell), stroke: chips[3], op: 0.12 });
    }

    if (cur.pattern === 'dots') {
      var step = Math.max(9, cur.scale * unit * 0.72);
      var cols2 = Math.ceil(W / step) + 1;
      var rows2 = Math.ceil(H / step) + 1;
      for (var cx2 = 0; cx2 < cols2; cx2++) {
        for (var cy2 = 0; cy2 < rows2; cy2++) {
          var wave = Math.sin(cx2 * 0.42 + cur.seed * 0.01) * 0.5 + Math.cos(cy2 * 0.3) * 0.5;
          var rr = step * 0.34 * (0.45 + Math.abs(wave) * 0.95);
          if (rr < step * 0.08) continue;
          shapes.push({
            t: 'circle',
            cx: round(cx2 * step + step / 2),
            cy: round(cy2 * step + step / 2),
            r: round(rr),
            fill: wave > 0 ? chips[0] : (wave < -0.4 ? chips[2] : chips[3]),
            op: 0.55 + Math.abs(wave) * 0.45
          });
        }
      }
    }

    return { shapes: shapes, bg: pal.bg, light: LIGHT[cur.light] };
  }

  /* ------------------------------------------------------------ renderers */
  var ctxCache = new WeakMap();

  function drawCanvas(canvas, built, W, H) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = built.bg;
    ctx.fillRect(0, 0, W, H);

    built.shapes.forEach(function (s) {
      ctx.globalAlpha = s.op == null ? 1 : s.op;
      if (s.t === 'path') {
        var p = new Path2D(s.d);
        if (s.fill && s.fill !== 'none') { ctx.fillStyle = s.fill; ctx.fill(p); }
        if (s.stroke) { ctx.strokeStyle = s.stroke; ctx.lineWidth = s.sw || 1.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(p); }
      } else if (s.t === 'circle') {
        ctx.fillStyle = s.fill;
        ctx.beginPath();
        ctx.arc(s.cx, s.cy, s.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (s.t === 'rect') {
        ctx.fillStyle = s.fill;
        ctx.fillRect(s.x, s.y, s.w, s.h);
      } else if (s.t === 'grid') {
        ctx.strokeStyle = s.stroke;
        ctx.lineWidth = 1;
        ctx.globalAlpha = s.op;
        for (var gx = 0; gx <= W; gx += s.cell) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
        for (var gy = 0; gy <= H; gy += s.cell) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
      }
    });
    ctx.globalAlpha = 1;

    if (built.light) {
      var l = built.light;
      var g = ctx.createLinearGradient(l.from[0] * W, l.from[1] * H, l.to[0] * W, l.to[1] * H);
      g.addColorStop(0, hexA(l.color, l.alpha));
      g.addColorStop(0.72, hexA(l.color, 0));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
  }

  function hexA(hex, a) {
    var h = hex.replace('#', '');
    var n = parseInt(h, 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  function toSVG(built, W, H) {
    var out = [];
    var l = built.light;
    out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + Math.round(W) + '" height="' + Math.round(H) + '" viewBox="0 0 ' + Math.round(W) + ' ' + Math.round(H) + '">');
    if (l) {
      out.push('<defs><linearGradient id="light" x1="' + l.from[0] + '" y1="' + l.from[1] + '" x2="' + l.to[0] + '" y2="' + l.to[1] + '">' +
        '<stop offset="0" stop-color="' + l.color + '" stop-opacity="' + l.alpha + '"/>' +
        '<stop offset="0.72" stop-color="' + l.color + '" stop-opacity="0"/></linearGradient></defs>');
    }
    out.push('<rect width="' + Math.round(W) + '" height="' + Math.round(H) + '" fill="' + built.bg + '"/>');
    built.shapes.forEach(function (s) {
      var op = s.op == null ? 1 : s.op;
      var oa = op < 1 ? ' opacity="' + round(op) + '"' : '';
      if (s.t === 'path') {
        if (s.fill && s.fill !== 'none') out.push('<path d="' + s.d + '" fill="' + s.fill + '"' + oa + '/>');
        if (s.stroke) out.push('<path d="' + s.d + '" fill="none" stroke="' + s.stroke + '" stroke-width="' + round(s.sw || 1.5) + '" stroke-linejoin="round" stroke-linecap="round"' + oa + '/>');
      } else if (s.t === 'circle') {
        out.push('<circle cx="' + s.cx + '" cy="' + s.cy + '" r="' + s.r + '" fill="' + s.fill + '"' + oa + '/>');
      } else if (s.t === 'rect') {
        out.push('<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" fill="' + s.fill + '"' + oa + '/>');
      } else if (s.t === 'grid') {
        out.push('<g stroke="' + s.stroke + '" stroke-width="1" opacity="' + s.op + '">');
        for (var gx = 0; gx <= W; gx += s.cell) out.push('<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="' + Math.round(H) + '"/>');
        for (var gy = 0; gy <= H; gy += s.cell) out.push('<line x1="0" y1="' + gy + '" x2="' + Math.round(W) + '" y2="' + gy + '"/>');
        out.push('</g>');
      }
    });
    if (l) out.push('<rect width="' + Math.round(W) + '" height="' + Math.round(H) + '" fill="url(#light)"/>');
    out.push('</svg>');
    return out.join('');
  }

  /* ----------------------------------------------------------------- page */
  var canvas = document.getElementById('labCanvas');
  if (!canvas) return;
  var stage = document.getElementById('stage');
  var stamp = document.getElementById('labStamp');
  var recipeEl = document.getElementById('recipe');
  var sizeEl = document.getElementById('readSize');
  var densityIn = document.getElementById('density');
  var scaleIn = document.getElementById('scale');
  var densityOut = document.getElementById('densityOut');
  var scaleOut = document.getElementById('scaleOut');

  var last = null;

  function stageSize() {
    var r = stage.getBoundingClientRect();
    return { W: Math.max(320, Math.round(r.width)), H: Math.max(220, Math.round(r.height)) };
  }

  function apply() {
    var sz = stageSize();
    last = build(state, sz.W, sz.H);
    drawCanvas(canvas, last, sz.W, sz.H);
    canvas.setAttribute('aria-label', 'Generated ' + PATTERNS[state.pattern].toLowerCase() + ' pattern in the ' + HARMONY[state.harmony].name + ' harmony under ' + (LIGHT[state.light] ? LIGHT[state.light].name.toLowerCase() : 'raw light'));
    if (stamp) stamp.textContent = PATTERNS[state.pattern].toUpperCase() + ' · ' + HARMONY[state.harmony].name.toUpperCase() + ' · ' + (LIGHT[state.light] ? LIGHT[state.light].name.toUpperCase() : 'RAW LIGHT');
    if (recipeEl) recipeEl.textContent = state.pattern + ' · ' + state.harmony + ' · density ' + state.density + ' · scale ' + state.scale + ' · seed ' + state.seed;
    if (sizeEl) sizeEl.textContent = sz.W + ' × ' + sz.H + ' px';
  }

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; apply(); });
  }

  /* ------------------------------------------------------------- controls */
  function group(selector, attr, key, onPick) {
    var buttons = document.querySelectorAll(selector);
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        Array.prototype.forEach.call(buttons, function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        state[key] = btn.dataset[attr];
        schedule();
        if (onPick) onPick(btn);
      });
    });
  }

  group('[data-pattern]', 'pattern', 'pattern', function (btn) {
    if (API.pluck) API.pluck(311.13, { gain: 0.12, dur: 0.32, ratio: 2.4 });
    if (API.toast) API.toast('System · ' + btn.textContent.trim());
  });
  group('[data-harmony]', 'harmony', 'harmony', function (btn) {
    if (API.pluck) API.pluck(392, { gain: 0.12, dur: 0.3, ratio: 1.5 });
    if (API.toast) API.toast('Harmony · ' + btn.textContent.replace(/\s+/g, ' ').trim());
  });
  group('[data-light]', 'light', 'light', function (btn) {
    if (API.pluck) API.pluck(466.16, { gain: 0.1, dur: 0.28 });
    stage.dataset.light = btn.dataset.light;
    if (API.toast) API.toast('Lighting · ' + btn.textContent.trim());
  });

  function bindRange(input, out, key) {
    if (!input) return;
    input.addEventListener('input', function () {
      state[key] = Number(input.value);
      if (out) out.textContent = input.value;
      schedule();
    });
  }
  bindRange(densityIn, densityOut, 'density');
  bindRange(scaleIn, scaleOut, 'scale');

  var reroll = document.getElementById('reroll');
  if (reroll) {
    reroll.addEventListener('click', function () {
      state.seed = 1000 + Math.floor(Math.random() * 8999);
      apply();
      if (API.pluck) API.pluck(523.25 + Math.random() * 120, { gain: 0.14, dur: 0.4, ratio: 2.01 });
      if (API.toast) API.toast('Seed ' + state.seed + ' · ' + PATTERNS[state.pattern].toLowerCase());
    });
  }

  /* --------------------------------------------------------------- export */
  function fileName(ext) {
    return 'croma-84-' + state.pattern + '-' + state.harmony + '-' + state.seed + '.' + ext;
  }

  var dl = document.getElementById('dlSvg');
  if (dl) {
    dl.addEventListener('click', function () {
      var sz = stageSize();
      var svg = toSVG(last, sz.W, sz.H);
      var blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = fileName('svg');
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      if (API.pluck) API.pluck(659.25, { gain: 0.12, dur: 0.34 });
      if (API.toast) API.toast('SVG written · ' + fileName('svg'));
    });
  }

  var copyCss = document.getElementById('copyCss');
  if (copyCss) {
    copyCss.addEventListener('click', function () {
      var sz = stageSize();
      var svg = toSVG(last, sz.W, sz.H);
      var uri = 'data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27').replace(/"/g, '%22');
      var css = '/* Studio Croma 84 — ' + state.pattern + ' · ' + state.harmony + ' · density ' + state.density +
        ' · scale ' + state.scale + ' · seed ' + state.seed + ' */\n' +
        '.croma-pattern {\n' +
        '  background-color: ' + HARMONY[state.harmony].bg + ';\n' +
        '  background-image: url("' + uri + '");\n' +
        '  background-repeat: no-repeat;\n' +
        '  background-size: cover;\n' +
        '  background-position: center;\n' +
        '}\n';
      if (API.copy) API.copy(css, 'CSS copied · one block, no dependencies');
      if (API.pluck) API.pluck(587.33, { gain: 0.12, dur: 0.32 });
    });
  }

  var copyHex = document.getElementById('copyHex');
  if (copyHex) {
    copyHex.addEventListener('click', function () {
      var pal = HARMONY[state.harmony];
      var line = state.harmony + ' — ground ' + pal.bg + ' · chips ' + pal.chips.join(' ');
      if (API.copy) API.copy(line, 'Palette copied');
      if (API.pluck) API.pluck(493.88, { gain: 0.11, dur: 0.3 });
    });
  }

  /* -------------------------------------------------------------- recipes */
  var RECIPES = {
    floor: { pattern: 'terrazzo', harmony: 'croma', density: 62, scale: 38, seed: 1984, light: 'studio' },
    wall: { pattern: 'squiggle', harmony: 'chalk', density: 44, scale: 52, seed: 2509, light: 'rim' },
    table: { pattern: 'grid', harmony: 'vulcano', density: 30, scale: 62, seed: 8412, light: 'dusk' }
  };

  function drawPreview(canvasEl, rec) {
    var W = canvasEl.width, H = canvasEl.height;
    var built = build(rec, W, H);
    drawCanvas(canvasEl, built, W, H);
  }

  var recipeButtons = document.querySelectorAll('[data-recipe]');
  Array.prototype.forEach.call(recipeButtons, function (btn) {
    var rec = RECIPES[btn.dataset.recipe];
    var fig = btn.querySelector('canvas');
    if (fig && rec) drawPreview(fig, rec);
    btn.addEventListener('click', function () {
      if (!rec) return;
      Object.keys(rec).forEach(function (k) { state[k] = rec[k]; });
      /* reflect the recipe in every control */
      Array.prototype.forEach.call(document.querySelectorAll('[data-pattern]'), function (b) {
        b.setAttribute('aria-pressed', b.dataset.pattern === state.pattern ? 'true' : 'false');
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-harmony]'), function (b) {
        b.setAttribute('aria-pressed', b.dataset.harmony === state.harmony ? 'true' : 'false');
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-light]'), function (b) {
        b.setAttribute('aria-pressed', b.dataset.light === state.light ? 'true' : 'false');
      });
      if (densityIn) { densityIn.value = state.density; densityOut.textContent = state.density; }
      if (scaleIn) { scaleIn.value = state.scale; scaleOut.textContent = state.scale; }
      stage.dataset.light = state.light;
      apply();
      if (API.pluck) API.chord([392, 493.88, 587.33]);
      if (API.toast) API.toast('Recipe loaded · ' + btn.querySelector('.recipe__name').textContent);
      var top = document.getElementById('lab');
      if (top) top.scrollIntoView({ behavior: API.reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* --------------------------------------------------------------- resize */
  var rt = null;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { apply(); }, 160);
  });

  apply();
})();
