/* ============================================================
   TWO-TO-ONE STUDIO — iso-world
   1. Mobile layer-sheet navigation
   2. The isometric scene engine (hand-authored SVG artwork,
      drawn on a true 2:1 grid) + layer explorer
   3. Contact form validation
   4. Reveal-on-scroll (progressive enhancement only)
   No audio anywhere: this trade is silent, and the stub's
   hover synth failed the sound need-test. It was deleted.
   ============================================================ */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- mobile layer-sheet nav ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var layerNav = document.getElementById('layerNav');
  if (menuBtn && layerNav) {
    var lastFocus = null;
    function openMenu() {
      lastFocus = document.activeElement;
      layerNav.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      var first = layerNav.querySelector('a');
      if (first) first.focus();
    }
    function closeMenu() {
      layerNav.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      if (lastFocus) lastFocus.focus();
    }
    menuBtn.addEventListener('click', function () {
      if (layerNav.hidden) openMenu(); else closeMenu();
    });
    layerNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        layerNav.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !layerNav.hidden) closeMenu();
    });
    document.addEventListener('click', function (e) {
      if (!layerNav.hidden && !layerNav.contains(e.target) && e.target !== menuBtn && !menuBtn.contains(e.target)) {
        layerNav.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ============================================================
     ISO ENGINE — every shape below is authored for this scene.
     Grid: 8 x 8 cells, tile 64 x 32 (true 2:1 isometric).
     ============================================================ */
  var TW = 64, TH = 32, OX = 400, OY = 168;
  function pt(x, y) { return [OX + (x - y) * TW / 2, OY + (x + y) * TH / 2]; }
  function up(p, h) { return [p[0], p[1] - h]; }
  function pts(arr) { return arr.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function poly(arr, fill, extra) {
    return '<polygon points="' + pts(arr) + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>';
  }
  function diamond(x, y, w, d, fill, extra) {
    return poly([pt(x, y), pt(x + w, y), pt(x + w, y + d), pt(x, y + d)], fill, extra);
  }
  /* A box: footprint x,y size w,d, height h. Faces: top / SW(left) / SE(right). */
  function box(x, y, w, d, h, c) {
    var T = [up(pt(x, y), h), up(pt(x + w, y), h), up(pt(x + w, y + d), h), up(pt(x, y + d), h)];
    var L = [T[3], T[2], pt(x + w, y + d), pt(x, y + d)];
    var R = [T[2], T[1], pt(x + w, y), pt(x + w, y + d)];
    return poly(L, c.left) + poly(R, c.right) + poly(T, c.top);
  }
  function pyramid(x, y, w, d, h, c) {
    var base = pt(x, y + d), apex = up([(pt(x, y)[0] + pt(x + w, y + d)[0]) / 2, (pt(x, y)[1] + pt(x + w, y + d)[1]) / 2], h);
    var baseTop = up(base, 0);
    return poly([pt(x, y + d), pt(x + w, y + d), apex], c.left) +
           poly([pt(x + w, y + d), pt(x + w, y), apex], c.right) +
           (baseTop ? '' : '');
  }
  function gableRoof(x, y, w, d, hWall, hRoof, c) {
    var hT = hWall + hRoof, mid = y + d / 2;
    var north = [up(pt(x, y), hWall), up(pt(x + w, y), hWall), up(pt(x + w, mid), hT), up(pt(x, mid), hT)];
    var south = [up(pt(x, y + d), hWall), up(pt(x, mid), hT), up(pt(x + w, mid), hT), up(pt(x + w, y + d), hWall)];
    var gableW = [up(pt(x, y), hWall), up(pt(x, y + d), hWall), up(pt(x, mid), hT)];
    var gableE = [up(pt(x + w, y), hWall), up(pt(x + w, mid), hT), up(pt(x + w, y + d), hWall)];
    return poly(north, c.north) + poly(gableE, c.gableE) + poly(gableW, c.gableW) + poly(south, c.south);
  }
  /* Parametric quad on the SW face (u: 0..span in cells, v: 0 top .. 1 bottom) */
  function quadSW(x, y, w, d, h, u0, u1, v0, v1, fill) {
    var A = up(pt(x, y + d), h), B = up(pt(x + w, y + d), h), C = pt(x + w, y + d), D = pt(x, y + d);
    function P(u, v) {
      var tx = A[0] + (B[0] - A[0]) * (u / w), ty = A[1] + (B[1] - A[1]) * (u / w);
      var bx = D[0] + (C[0] - D[0]) * (u / w), by = D[1] + (C[1] - D[1]) * (u / w);
      return [tx + (bx - tx) * v, ty + (by - ty) * v];
    }
    return poly([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], fill);
  }
  /* Parametric quad on the SE face (u measured along the d span) */
  function quadSE(x, y, w, d, h, u0, u1, v0, v1, fill) {
    var A = up(pt(x + w, y + d), h), B = up(pt(x + w, y), h), C = pt(x + w, y), D = pt(x + w, y + d);
    function P(u, v) {
      var tx = A[0] + (B[0] - A[0]) * (u / d), ty = A[1] + (B[1] - A[1]) * (u / d);
      var bx = D[0] + (C[0] - D[0]) * (u / d), by = D[1] + (C[1] - D[1]) * (u / d);
      return [tx + (bx - tx) * v, ty + (by - ty) * v];
    }
    return poly([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], fill);
  }
  /* Foliage gem: a little iso blob centred in cell (cx,cy), radius r, base height h */
  function gem(cx, cy, r, h, c) {
    var C = [(pt(cx, cy)[0] + pt(cx + 1, cy + 1)[0]) / 2, (pt(cx, cy)[1] + pt(cx + 1, cy + 1)[1]) / 2 - h];
    var T = [C[0], C[1] - r / 2], R = [C[0] + r, C[1]], B = [C[0], C[1] + r / 2], L = [C[0] - r, C[1]];
    var depth = r * 0.55;
    var Ld = [L, B, [B[0], B[1] + depth], [L[0], L[1] + depth]];
    var Rd = [B, R, [R[0], R[1] + depth], [B[0], B[1] + depth]];
    return poly(Ld, c.left) + poly(Rd, c.right) + poly([T, R, B, L], c.top);
  }
  function tree(x, y, s, dark) {
    var trunk = { top: '#9c7852', left: '#8a6849', right: '#77572f' };
    var fol = dark ? { top: '#6f9a52', left: '#5c8743', right: '#4c7436' }
                   : { top: '#7ba05b', left: '#67914a', right: '#57803e' };
    return box(x + 0.44, y + 0.44, 0.12, 0.12, Math.round(11 * s), trunk) +
           gem(x, y, Math.round(21 * s), Math.round(9 * s), fol) +
           gem(x, y, Math.round(14 * s), Math.round(21 * s), fol);
  }
  function lampPost(x, y) {
    var iron = { top: '#454b54', left: '#3a3f47', right: '#2f333a' };
    return box(x + 0.46, y + 0.46, 0.08, 0.08, 27, iron) +
           box(x + 0.4, y + 0.4, 0.2, 0.2, 31, { top: '#ffd98a', left: '#e9c06a', right: '#d9a94f' });
  }
  function shadow(x, y, w, d, ox, oy, op) {
    var T = pt(x, y), R = pt(x + w, y), B = pt(x + w, y + d), L = pt(x, y + d);
    function sh(p) { return [p[0] + ox, p[1] + oy]; }
    var f = 'fill="#2a2416" fill-opacity="' + op + '"';
    return poly([L, B, sh(B), sh(L)], '#2a2416', 'fill-opacity="' + op + '"') +
           poly([B, R, sh(R), sh(B)], '#2a2416', 'fill-opacity="' + op + '"') +
           poly([sh(L), sh(B), sh(R), sh(T)], '#2a2416', 'fill-opacity="' + op + '"') +
           (f ? '' : '');
  }

  /* ----- the scene: "Millbrook Quarter" ----- */
  var POND = { '6,0': 1, '7,0': 1, '6,1': 1, '7,1': 1 };
  var PLAZA = { '1,5': 1, '2,5': 1 };
  function buildScene() {
    var g = { grid: '', base: '', structures: '', props: '', light: '' };

    /* L0 — the board */
    var lines = '';
    for (var k = 0; k <= 8; k++) {
      lines += '<line x1="' + pt(k, 0)[0] + '" y1="' + pt(k, 0)[1] + '" x2="' + pt(k, 8)[0] + '" y2="' + pt(k, 8)[1] + '" stroke="#22252b" stroke-opacity="0.28"/>';
      lines += '<line x1="' + pt(0, k)[0] + '" y1="' + pt(0, k)[1] + '" x2="' + pt(8, k)[0] + '" y2="' + pt(8, k)[1] + '" stroke="#22252b" stroke-opacity="0.28"/>';
    }
    g.grid = lines + diamond(0, 0, 8, 8, 'none', 'fill="none" stroke="#22252b" stroke-width="2"') +
      '<text x="' + (pt(0, 8)[0] - 6) + '" y="' + (pt(0, 8)[1] + 22) + '" font-family="IBM Plex Mono, monospace" font-size="11" fill="#4d5158" text-anchor="end">GRID X →</text>' +
      '<text x="' + (pt(8, 8)[0] + 6) + '" y="' + (pt(8, 8)[1] + 22) + '" font-family="IBM Plex Mono, monospace" font-size="11" fill="#4d5158">← GRID Y</text>' +
      '<text x="' + pt(4, -1.4)[0] + '" y="' + pt(4, -1.4)[1] + '" font-family="IBM Plex Mono, monospace" font-size="11" fill="#4d5158" text-anchor="middle">8 × 8 CELLS · TILE 128 × 64 PX</text>';

    /* L1 — base tiles */
    var base = '';
    for (var j = 0; j < 8; j++) {
      for (var i = 0; i < 8; i++) {
        var key = i + ',' + j, fill;
        if (POND[key]) fill = '#7fb3c8';
        else if (i === 3 || (j === 6 && i < 3)) fill = '#ddd0a8';
        else if (PLAZA[key]) fill = '#c9c2ae';
        else fill = ((i + j) % 2 === 0) ? '#a8c284' : '#9dbb7a';
        base += diamond(i, j, 1, 1, fill, 'stroke="#22252b" stroke-opacity="0.06"');
      }
    }
    base += diamond(6.25, 0.25, 0.5, 0.5, '#a8cdd9') + diamond(6.6, 1.3, 0.35, 0.35, '#a8cdd9');
    g.base = base;

    /* L2 — structures (painter order: far to near) */
    var s = '';
    /* cottage 2x2 at (1,3) */
    s += box(1, 3, 2, 2, 38, { top: '#f2e9d2', left: '#e7dbc0', right: '#d9c8a2' });
    s += quadSW(1, 3, 2, 2, 38, 0.85, 1.15, 0.22, 1, '#77572f');           /* door */
    s += quadSW(1, 3, 2, 2, 38, 0.3, 0.62, 0.3, 0.62, '#5b4632');          /* window frames */
    s += quadSW(1, 3, 2, 2, 38, 1.38, 1.7, 0.3, 0.62, '#5b4632');
    s += quadSE(1, 3, 2, 2, 38, 0.7, 1.05, 0.3, 0.62, '#5b4632');
    s += gableRoof(1, 3, 2, 2, 38, 24, { north: '#a8512f', south: '#cd7350', gableW: '#e7dbc0', gableE: '#d9c8a2' });
    s += box(2.35, 3.5, 0.3, 0.3, 74, { top: '#cfc8b4', left: '#b7ae97', right: '#a29a83' }); /* chimney */
    /* tower 1x1 at (5,1) */
    s += box(5, 1, 1, 1, 96, { top: '#cfc8b4', left: '#b7ae97', right: '#a29a83' });
    s += quadSE(5, 1, 1, 1, 96, 0.32, 0.68, 0.12, 0.3, '#5b4632');
    s += quadSE(5, 1, 1, 1, 96, 0.32, 0.68, 0.48, 0.66, '#5b4632');
    s += quadSW(5, 1, 1, 1, 96, 0.32, 0.68, 0.3, 0.48, '#5b4632');
    s += '<g transform="translate(0,-96)">' + pyramid(5, 1, 1, 1, 30, { left: '#66707c', right: '#525b66' }) + '</g>';
    /* market hall 2x1 at (4,4) */
    s += box(4, 4, 2, 1, 30, { top: '#c39a68', left: '#a37a4e', right: '#8f6a42' });
    s += quadSW(4, 4, 2, 1, 30, 0.2, 0.55, 0.28, 0.82, '#5b4632');
    s += quadSW(4, 4, 2, 1, 30, 0.75, 1.1, 0.28, 0.82, '#5b4632');
    s += quadSW(4, 4, 2, 1, 30, 1.3, 1.65, 0.28, 0.82, '#5b4632');
    s += diamond(4.06, 4.06, 1.88, 0.88, 'none', 'fill="none" stroke="#77572f" stroke-width="2"'); /* parapet line */
    /* well 0.8 at (3,6) */
    s += box(3.1, 6.1, 0.8, 0.8, 14, { top: '#c4bda9', left: '#aaa28c', right: '#948c74' });
    s += '<g transform="translate(0,-14)">' + pyramid(3.1, 6.1, 0.8, 0.8, 13, { left: '#8a6849', right: '#77572f' }) + '</g>';
    g.structures = s;

    /* L3 — props & planting (painter order) */
    var p = '';
    p += tree(0, 1, 1.0, false);
    p += tree(2, 1, 0.85, true);
    p += gem(0, 3, 13, 0, { top: '#7ba05b', left: '#67914a', right: '#57803e' });   /* bush */
    p += tree(0, 5, 0.8, true);
    p += lampPost(3, 2);
    p += gem(4, 2, 12, 0, { top: '#6f9a52', left: '#5c8743', right: '#4c7436' });   /* bush */
    p += box(3.44, 3.44, 0.1, 0.1, 22, { top: '#9c7852', left: '#8a6849', right: '#77572f' }); /* signpost post */
    p += '<g transform="translate(0,-21)">' + diamond(3.28, 3.3, 0.5, 0.22, '#e9a13b') + diamond(3.3, 3.62, 0.44, 0.2, '#7fb3c8') + '</g>'; /* signpost boards */
    p += lampPost(3, 5);
    /* market stall at (6,3) */
    p += box(6.08, 3.08, 0.84, 0.84, 12, { top: '#b98d5f', left: '#a37a4e', right: '#8f6a42' });
    p += '<line x1="' + pt(6.12, 3.12)[0] + '" y1="' + pt(6.12, 3.12)[1] + '" x2="' + pt(6.12, 3.12)[0] + '" y2="' + (pt(6.12, 3.12)[1] - 34) + '" stroke="#5b4632" stroke-width="3"/>' +
         '<line x1="' + pt(6.88, 3.88)[0] + '" y1="' + pt(6.88, 3.88)[1] + '" x2="' + pt(6.88, 3.88)[0] + '" y2="' + (pt(6.88, 3.88)[1] - 34) + '" stroke="#5b4632" stroke-width="3"/>';
    p += '<g transform="translate(0,-34)">' + diamond(5.9, 2.9, 1.2, 1.2, '#bc3f16') + diamond(6.35, 3.35, 0.3, 0.3, '#f4f0e5') + '</g>';
    p += tree(7, 3, 1.1, false);
    p += lampPost(4, 6);
    p += box(6.15, 5.15, 0.45, 0.45, 13, { top: '#cfa96f', left: '#bd9257', right: '#a87f47' }); /* crates */
    p += box(6.62, 5.2, 0.4, 0.4, 11, { top: '#cfa96f', left: '#bd9257', right: '#a87f47' });
    p += box(6.2, 5.2, 0.38, 0.38, 24, { top: '#d9ba7d', left: '#c49e5e', right: '#b08b4e' });
    p += tree(5, 6, 0.9, false);
    p += gem(7, 5, 13, 0, { top: '#7ba05b', left: '#67914a', right: '#57803e' });   /* bush */
    g.props = p;

    /* L4 — light & shadow (sun from the north-west, as always) */
    var l = '';
    l += shadow(1, 3, 2, 2, 50, 25, 0.16);   /* cottage */
    l += shadow(5, 1, 1, 1, 74, 37, 0.17);   /* tower */
    l += shadow(4, 4, 2, 1, 42, 21, 0.15);   /* hall */
    l += shadow(3.1, 6.1, 0.8, 0.8, 22, 11, 0.14);
    l += shadow(0, 1, 1, 1, 17, 9, 0.13) + shadow(2, 1, 1, 1, 15, 8, 0.13) +
         shadow(0, 5, 1, 1, 14, 7, 0.13) + shadow(7, 3, 1, 1, 18, 9, 0.13) + shadow(5, 6, 1, 1, 15, 8, 0.13);
    l += quadSW(1, 3, 2, 2, 38, 0.3, 0.62, 0.3, 0.62, '#ffd98a');   /* cottage windows lit */
    l += quadSW(1, 3, 2, 2, 38, 1.38, 1.7, 0.3, 0.62, '#ffd98a');
    l += quadSE(1, 3, 2, 2, 38, 0.7, 1.05, 0.3, 0.62, '#ffd98a');
    l += quadSE(5, 1, 1, 1, 96, 0.32, 0.68, 0.12, 0.3, '#ffd98a');  /* tower windows lit */
    l += quadSE(5, 1, 1, 1, 96, 0.32, 0.68, 0.48, 0.66, '#ffd98a');
    l += quadSW(5, 1, 1, 1, 96, 0.32, 0.68, 0.3, 0.48, '#ffd98a');
    l += quadSW(4, 4, 2, 1, 30, 0.2, 0.55, 0.28, 0.82, '#ffd98a');  /* hall shopfronts lit */
    l += quadSW(4, 4, 2, 1, 30, 0.75, 1.1, 0.28, 0.82, '#ffd98a');
    l += quadSW(4, 4, 2, 1, 30, 1.3, 1.65, 0.28, 0.82, '#ffd98a');
    [[3, 2], [3, 5], [4, 6]].forEach(function (cell) {
      var c = [(pt(cell[0], cell[1])[0] + pt(cell[0] + 1, cell[1] + 1)[0]) / 2, (pt(cell[0], cell[1])[1] + pt(cell[0] + 1, cell[1] + 1)[1]) / 2 - 29];
      l += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="17" fill="#ffd98a" fill-opacity="0.20"/>' +
           '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="6.5" fill="#ffd98a" fill-opacity="0.85"/>';
    });
    g.light = l;
    return g;
  }

  function renderScene(svg) {
    if (!svg) return;
    var g = buildScene();
    svg.innerHTML =
      '<g class="iso-layer" data-layer="grid">' + g.grid + '</g>' +
      '<g class="iso-layer" data-layer="base">' + g.base + '</g>' +
      '<g class="iso-layer" data-layer="structures">' + g.structures + '</g>' +
      '<g class="iso-layer" data-layer="props">' + g.props + '</g>' +
      '<g class="iso-layer" data-layer="light">' + g.light + '</g>';
  }
  renderScene(document.getElementById('heroScene'));
  renderScene(document.getElementById('isoBoard'));

  /* ---------- layer explorer controls ---------- */
  var board = document.getElementById('isoBoard');
  var readout = document.getElementById('readout');
  if (board && readout) {
    var LAYER_DATA = {
      grid:       { tiles: 0,  structs: 0, props: 0,  hours: 2,  cost: 90 },
      base:       { tiles: 64, structs: 0, props: 0,  hours: 6,  cost: 416 },
      structures: { tiles: 0,  structs: 4, props: 0,  hours: 22, cost: 1650 },
      props:      { tiles: 0,  structs: 0, props: 15, hours: 8,  cost: 600 },
      light:      { tiles: 0,  structs: 0, props: 0,  hours: 5,  cost: 375 }
    };
    var state = { grid: true, base: true, structures: true, props: true, light: true };
    var MULT = { grid: 0, base: 1, structures: 2, props: 3, light: 4 };
    function fmt(n) { return '£' + n.toLocaleString('en-GB'); }
    function updateReadout() {
      var t = { tiles: 0, structs: 0, props: 0, hours: 0, cost: 0 }, on = 0;
      Object.keys(LAYER_DATA).forEach(function (k) {
        if (state[k]) { on++; var d = LAYER_DATA[k]; t.tiles += d.tiles; t.structs += d.structs; t.props += d.props; t.hours += d.hours; t.cost += d.cost; }
      });
      readout.querySelector('[data-ro="tiles"]').textContent = t.tiles;
      readout.querySelector('[data-ro="structs"]').textContent = t.structs;
      readout.querySelector('[data-ro="props"]').textContent = t.props;
      readout.querySelector('[data-ro="hours"]').textContent = t.hours + ' hrs';
      readout.querySelector('[data-ro="cost"]').textContent = fmt(t.cost);
      readout.querySelector('[data-ro="layers"]').textContent = on + ' / 5';
    }
    document.querySelectorAll('.layer-row[data-layer]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-layer');
        if (btn.disabled) return;
        state[key] = !state[key];
        btn.setAttribute('aria-pressed', String(state[key]));
        btn.querySelector('.state').textContent = state[key] ? 'LAYER ON — TAP TO PEEL OFF' : 'LAYER OFF — TAP TO PUT BACK';
        var grp = board.querySelector('[data-layer="' + key + '"]');
        if (grp) {
          grp.style.opacity = state[key] ? '1' : '0';
          grp.setAttribute('aria-hidden', String(!state[key]));
        }
        updateReadout();
      });
    });
    var range = document.getElementById('explodeRange');
    var rangeVal = document.getElementById('explodeVal');
    if (range) {
      range.addEventListener('input', function () {
        var v = parseInt(range.value, 10);
        if (rangeVal) rangeVal.textContent = v + ' px';
        Object.keys(MULT).forEach(function (k) {
          var grp = board.querySelector('[data-layer="' + k + '"]');
          if (grp) grp.style.transform = 'translateY(' + (-MULT[k] * v) + 'px)';
        });
      });
    }
    updateReadout();
  }

  /* ---------- contact form ---------- */
  var form = document.getElementById('enquiryForm');
  if (form) {
    var okBox = document.getElementById('formOk');
    function setErr(id, msg) {
      var field = document.getElementById(id);
      var err = document.querySelector('[data-err-for="' + id + '"]');
      if (msg) {
        field.setAttribute('aria-invalid', 'true');
        if (err) { err.textContent = msg; err.classList.add('show'); }
        return false;
      }
      field.removeAttribute('aria-invalid');
      if (err) { err.textContent = ''; err.classList.remove('show'); }
      return true;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('f-name');
      var email = document.getElementById('f-email');
      var type = document.getElementById('f-type');
      var msg = document.getElementById('f-msg');
      var ok = true;
      ok = setErr('f-name', name.value.trim().length >= 2 ? '' : 'Please give your name — I reply to people, not companies.') && ok;
      ok = setErr('f-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'That email doesn’t look complete — check it and try again.') && ok;
      ok = setErr('f-type', type.value ? '' : 'Pick the closest kind of work — it decides what I quote first.') && ok;
      ok = setErr('f-msg', msg.value.trim().length >= 20 ? '' : 'A little more, please: what is the world, and what is it for? (20 characters or more.)') && ok;
      if (!ok) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }
      var ref = 'TT-2026-' + (100 + ((name.value.trim().length * 7 + msg.value.trim().length) % 900));
      document.getElementById('okRef').textContent = ref;
      document.getElementById('okSummary').textContent =
        type.options[type.selectedIndex].text + ' · for ' + name.value.trim() + ' · reply to ' + email.value.trim();
      form.style.display = 'none';
      okBox.classList.add('show');
      okBox.setAttribute('tabindex', '-1');
      okBox.focus();
    });
    var again = document.getElementById('sendAnother');
    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        form.style.display = '';
        okBox.classList.remove('show');
      });
    }
  }

  /* ---------- reveal on scroll (enhancement only) ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('inview'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('inview'); });
  }
})();
