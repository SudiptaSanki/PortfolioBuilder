/* Verve Lattice — hover-reveal architectural ledger with sticky procedural plates. */
(function () {
  'use strict';

  var stage = document.querySelector('[data-ledger-plates]');
  var rows = Array.prototype.slice.call(document.querySelectorAll('[data-ledger-row]'));
  if (!stage || !rows.length) return;

  var live = document.querySelector('[data-ledger-live]');
  var figures = [];
  var current = 0;
  var NS = 'http://www.w3.org/2000/svg';
  var INK = '#08241B';

  function el(name, attrs) {
    var node = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  function line(svg, x1, y1, x2, y2, o) {
    var opts = o || {};
    svg.appendChild(el('line', {
      x1: x1, y1: y1, x2: x2, y2: y2,
      stroke: opts.color || INK,
      'stroke-width': opts.w || 1,
      'stroke-opacity': opts.op == null ? 0.55 : opts.op,
      'stroke-dasharray': opts.dash || null,
      'vector-effect': 'non-scaling-stroke',
      'stroke-linecap': opts.cap || 'square'
    }));
  }

  function rect(svg, x, y, w, h, o) {
    var opts = o || {};
    svg.appendChild(el('rect', {
      x: x, y: y, width: w, height: h,
      fill: opts.fill || 'none',
      stroke: opts.stroke || INK,
      'stroke-width': opts.w || 1,
      'stroke-opacity': opts.op == null ? 0.55 : opts.op,
      'stroke-dasharray': opts.dash || null,
      'vector-effect': 'non-scaling-stroke'
    }));
  }

  function circle(svg, cx, cy, r, o) {
    var opts = o || {};
    svg.appendChild(el('circle', {
      cx: cx, cy: cy, r: r,
      fill: opts.fill || 'none',
      stroke: opts.stroke || INK,
      'stroke-width': opts.w || 1,
      'stroke-opacity': opts.op == null ? 0.55 : opts.op,
      'vector-effect': 'non-scaling-stroke'
    }));
  }

  function text(svg, x, y, str, o) {
    var opts = o || {};
    var node = el('text', {
      x: x, y: y,
      fill: opts.color || INK,
      'fill-opacity': opts.op == null ? 0.5 : opts.op,
      'font-family': 'Commit Mono, monospace',
      'font-size': opts.size || 9,
      'letter-spacing': 0.6
    });
    node.textContent = str;
    svg.appendChild(node);
  }

  function titleBlock(svg, label, ref) {
    line(svg, 56, 404, 584, 404, { op: 0.28 });
    line(svg, 56, 404, 56, 432, { op: 0.28 });
    line(svg, 584, 404, 584, 432, { op: 0.28 });
    text(svg, 62, 421, label, { size: 9, op: 0.62 });
    text(svg, 492, 421, ref, { size: 8, op: 0.4 });
    text(svg, 62, 386, 'Verve Lattice \u00b7 scale 1:200', { size: 8, op: 0.34 });
    /* north arrow */
    circle(svg, 560, 344, 16, { op: 0.3 });
    line(svg, 560, 356, 560, 332, { op: 0.5, w: 1.2 });
    svg.appendChild(el('path', {
      d: 'M560 332 l-4 9 h8 z', fill: INK, 'fill-opacity': 0.5
    }));
    text(svg, 556, 372, 'N', { size: 8, op: 0.4 });
  }

  function hatch(svg, x, y, w, h, step, op) {
    var id = 'h' + Math.random().toString(36).slice(2, 7);
    var defs = svg.querySelector('defs') || svg.appendChild(el('defs'));
    var pat = el('pattern', { id: id, width: step, height: step, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
    pat.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: step, stroke: INK, 'stroke-opacity': op || 0.22, 'stroke-width': 1 }));
    defs.appendChild(pat);
    svg.appendChild(el('rect', { x: x, y: y, width: w, height: h, fill: 'url(#' + id + ')' }));
  }

  /* ---------- plates ---------- */

  function platePlan(svg) {
    rect(svg, 72, 78, 496, 286, { w: 1.6, op: 0.7 });
    rect(svg, 78, 84, 484, 274, { op: 0.35 });
    line(svg, 240, 84, 240, 186, { op: 0.5 });
    line(svg, 240, 208, 240, 240, { op: 0.5 });
    line(svg, 240, 240, 562, 240, { op: 0.5 });
    line(svg, 418, 240, 418, 358, { op: 0.5 });
    line(svg, 430, 240, 430, 358, { op: 0.5 });
    line(svg, 78, 186, 240, 186, { op: 0.5 });
    line(svg, 78, 198, 240, 198, { op: 0.16 });
    /* doors */
    line(svg, 240, 186, 240, 208, { op: 0.16 });
    svg.appendChild(el('path', { d: 'M240 208 a22 22 0 0 1 22 -22', fill: 'none', stroke: INK, 'stroke-opacity': 0.3, 'stroke-width': 1 }));
    /* columns */
    for (var cx = 110; cx <= 540; cx += 86) {
      for (var cy = 110; cy <= 340; cy += 76) {
        rect(svg, cx - 3, cy - 3, 6, 6, { op: 0.45, fill: INK, 'stroke-opacity': 0 });
      }
    }
    /* gallery furniture */
    for (var g = 0; g < 4; g += 1) {
      rect(svg, 268 + g * 34, 116, 22, 44, { op: 0.3 });
    }
    /* stair */
    for (var s = 0; s < 7; s += 1) {
      line(svg, 452, 268 + s * 12, 512, 268 + s * 12, { op: 0.3 });
    }
    rect(svg, 452, 264, 60, 96, { op: 0.4 });
    /* dimension line */
    line(svg, 72, 386, 568, 386, { op: 0.3 });
    [72, 240, 418, 568].forEach(function (x) {
      line(svg, x, 380, x, 392, { op: 0.35 });
    });
    text(svg, 120, 400 - 0, '15.8 m', { size: 8, op: 0.32 });
    hint(svg, 'ground floor plan');
  }

  function plateAxon(svg) {
    var ox = 300, oy = 150, s = 46;
    function iso(x, y, z) {
      return [ox + (x - y) * 0.866 * s, oy + (x + y) * 0.5 * s - z * s];
    }
    function face(pts, op, fill) {
      svg.appendChild(el('polygon', {
        points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '),
        fill: fill || 'none', stroke: INK, 'stroke-opacity': op, 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke'
      }));
    }
    /* platform slab */
    face([iso(0, 0, 0), iso(3, 0, 0), iso(3, 3, 0), iso(0, 3, 0)], 0.6, 'rgba(8,36,27,0.05)');
    /* canopy roof */
    face([iso(0.2, 0.2, 2.6), iso(2.8, 0.2, 2.6), iso(2.8, 2.8, 2.6), iso(0.2, 2.8, 2.6)], 0.55);
    /* columns */
    [[0.2, 0.2], [2.8, 0.2], [0.2, 2.8], [2.8, 2.8], [1.5, 1.5]].forEach(function (c) {
      var a = iso(c[0], c[1], 0);
      var b = iso(c[0], c[1], 2.6);
      line(svg, a[0], a[1], b[0], b[1], { op: 0.5, w: 1.2 });
      circle(svg, b[0], b[1], 2, { op: 0.4, fill: INK, 'stroke-opacity': 0 });
    });
    /* stair */
    for (var k = 0; k < 6; k += 1) {
      var p1 = iso(2.4 - k * 0.22, 0.5, 0);
      var p2 = iso(2.4 - k * 0.22, 1.7, 0);
      line(svg, p1[0], p1[1], p2[0], p2[1], { op: 0.32 });
    }
    /* track */
    line(svg, iso(0, 0.9, 0.02)[0], iso(0, 0.9, 0.02)[1], iso(3, 0.9, 0.02)[0], iso(3, 0.9, 0.02)[1], { op: 0.5, w: 1.4 });
    line(svg, iso(0, 1.5, 0.02)[0], iso(0, 1.5, 0.02)[1], iso(3, 1.5, 0.02)[0], iso(3, 1.5, 0.02)[1], { op: 0.5, w: 1.4 });
    /* scale bar */
    line(svg, 56, 386, 156, 386, { op: 0.4 });
    [56, 86, 116, 156].forEach(function (x) { line(svg, x, 381, x, 391, { op: 0.4 }); });
    text(svg, 60, 400, '0', { size: 8, op: 0.32 });
    text(svg, 146, 400, '3 m', { size: 8, op: 0.32 });
    hint(svg, 'canopy and platform, axon');
  }

  function plateSection(svg) {
    line(svg, 60, 372, 580, 372, { op: 0.65, w: 1.6 });
    hatch(svg, 60, 372, 520, 12, 8, 0.18);
    [150, 232, 312].forEach(function (y, i) {
      rect(svg, 84, y, 472, 9, { op: 0.55, fill: 'rgba(8,36,27,' + (i === 1 ? 0.07 : 0.03) + ')' });
    });
    for (var x = 96; x <= 540; x += 74) {
      line(svg, x, 154, x, 372, { op: 0.24 });
    }
    /* roof truss */
    for (var t = 0; t < 8; t += 1) {
      var x0 = 84 + t * 59;
      line(svg, x0, 150, x0 + 29.5, 118, { op: 0.4 });
      line(svg, x0 + 29.5, 118, x0 + 59, 150, { op: 0.4 });
    }
    line(svg, 84, 118, 556, 118, { op: 0.55 });
    /* shelving on middle floor */
    for (var s = 0; s < 12; s += 1) {
      var sx = 108 + s * 16;
      line(svg, sx, 242, sx, 306, { op: 0.3 });
    }
    rect(svg, 96, 242, 200, 64, { op: 0.35 });
    /* figures for scale */
    line(svg, 470, 312, 470, 300, { op: 0.5, w: 1.2 });
    circle(svg, 470, 296, 3.2, { op: 0.5 });
    line(svg, 500, 312, 500, 300, { op: 0.5, w: 1.2 });
    circle(svg, 500, 296, 3.2, { op: 0.5 });
    /* level markers */
    [150, 232, 312].forEach(function (y, i) {
      text(svg, 566, y + 4, '+' + (14 - i * 4.2).toFixed(1), { size: 7, op: 0.35 });
    });
    hint(svg, 'long section, east bay');
  }

  function plateElevation(svg) {
    rect(svg, 70, 96, 500, 264, { w: 1.4, op: 0.6 });
    /* bays */
    for (var b = 1; b < 7; b += 1) {
      line(svg, 70 + b * (500 / 7), 96, 70 + b * (500 / 7), 360, { op: 0.4 });
    }
    line(svg, 70, 150, 570, 150, { op: 0.45 });
    line(svg, 70, 322, 570, 322, { op: 0.45 });
    /* fascia louvres */
    for (var l = 0; l < 5; l += 1) {
      line(svg, 74, 108 + l * 8, 566, 108 + l * 8, { op: 0.2 });
    }
    /* glazing mullions */
    for (var m = 0; m < 26; m += 1) {
      line(svg, 78 + m * 18.6, 156, 78 + m * 18.6, 318, { op: 0.14 });
    }
    /* entry */
    rect(svg, 300, 250, 84, 110, { op: 0.6 });
    line(svg, 342, 250, 342, 360, { op: 0.45 });
    /* signage band */
    rect(svg, 84, 162, 118, 22, { fill: 'rgba(255,77,46,0.16)', stroke: '#FF4D2E', op: 0.8 });
    text(svg, 94, 177, 'HALDER', { size: 9, op: 0.75, color: '#B62C12' });
    /* plinth hatch */
    hatch(svg, 70, 348, 500, 12, 7, 0.2);
    hint(svg, 'west elevation, modules 1\u20137');
  }

  function plateCourtyard(svg) {
    rect(svg, 80, 92, 470, 100, { w: 1.4, op: 0.62 });
    rect(svg, 80, 192, 132, 168, { w: 1.4, op: 0.62 });
    rect(svg, 418, 192, 132, 168, { w: 1.4, op: 0.62 });
    rect(svg, 80, 330, 470, 40, { w: 1.4, op: 0.5 });
    /* courtyard trees */
    [[220, 262], [292, 302], [364, 250]].forEach(function (p) {
      circle(svg, p[0], p[1], 24, { op: 0.35 });
      circle(svg, p[0], p[1], 5, { op: 0.4, fill: INK, 'stroke-opacity': 0 });
      for (var a = 0; a < 8; a += 1) {
        var ang = (a / 8) * Math.PI * 2;
        line(svg, p[0] + Math.cos(ang) * 10, p[1] + Math.sin(ang) * 10,
          p[0] + Math.cos(ang) * 23, p[1] + Math.sin(ang) * 23, { op: 0.2 });
      }
    });
    /* path */
    line(svg, 212, 192, 212, 220, { op: 0.25, dash: '4 6' });
    line(svg, 212, 340, 212, 330, { op: 0.25, dash: '4 6' });
    /* pool */
    rect(svg, 292, 200, 96, 34, { op: 0.4, dash: '3 5' });
    /* dimension */
    line(svg, 80, 384, 550, 384, { op: 0.28 });
    text(svg, 290, 398, '22.4 m', { size: 8, op: 0.32 });
    hint(svg, 'courtyard plan');
  }

  function plateVault(svg) {
    line(svg, 54, 356, 586, 356, { op: 0.6, w: 1.4 });
    for (var v = 0; v < 3; v += 1) {
      var x0 = 84 + v * 170;
      svg.appendChild(el('path', {
        d: 'M' + x0 + ' 356 L' + x0 + ' 236 Q' + (x0 + 85) + ' 118 ' + (x0 + 170) + ' 236 L' + (x0 + 170) + ' 356',
        fill: 'none', stroke: INK, 'stroke-opacity': 0.55, 'stroke-width': 1.2, 'vector-effect': 'non-scaling-stroke'
      }));
      for (var r = 0; r < 5; r += 1) {
        var t = (r + 1) / 6;
        var xa = x0 + 170 * t;
        var ya = 236 - Math.sin(Math.PI * t) * 106;
        line(svg, xa, ya, xa, 356, { op: 0.14 });
      }
    }
    /* platforms */
    rect(svg, 84, 312, 500, 10, { op: 0.55, fill: 'rgba(8,36,27,0.05)' });
    rect(svg, 84, 338, 500, 8, { op: 0.4 });
    /* track pit */
    line(svg, 84, 330, 584, 330, { op: 0.3, dash: '6 4' });
    /* canopy lights */
    [150, 322, 494].forEach(function (x) {
      line(svg, x, 200, x, 176, { op: 0.4 });
      circle(svg, x, 173, 3, { fill: '#FF4D2E', 'fill-opacity': 0.7, stroke: 'none' });
    });
    /* passengers */
    for (var p = 0; p < 5; p += 1) {
      var px = 150 + p * 88;
      line(svg, px, 312, px, 299, { op: 0.45 });
      circle(svg, px, 296, 2.8, { op: 0.45 });
    }
    hint(svg, 'concourse section, vault');
  }

  function hint(svg, str) {
    text(svg, 56, 62, str, { size: 8, op: 0.35 });
    line(svg, 56, 68, 56 + str.length * 5.4, 68, { op: 0.14 });
  }

  var PLATES = [
    { label: 'Halder Wing \u00b7 ground plan', ref: 'VL\u2013026 \u00b7 1:200', draw: platePlan },
    { label: 'Rijnhaven \u00b7 axon', ref: 'VL\u2013025 \u00b7 1:200', draw: plateAxon },
    { label: 'Noord Library \u00b7 section', ref: 'VL\u2013024 \u00b7 1:200', draw: plateSection },
    { label: 'Vlot & Co. \u00b7 elevation', ref: 'VL\u2013023 \u00b7 1:100', draw: plateElevation },
    { label: 'Casa Bruck \u00b7 courtyard', ref: 'VL\u2013023 \u00b7 1:200', draw: plateCourtyard },
    { label: 'Lijn 7 Depot \u00b7 concourse', ref: 'VL\u2013022 \u00b7 1:200', draw: plateVault }
  ];

  PLATES.forEach(function (plate, i) {
    var fig = document.createElement('figure');
    if (i === 0) fig.classList.add('is-on');
    var svg = el('svg', { viewBox: '0 0 640 440', role: 'img', 'aria-label': plate.label + ', architectural drawing' });
    svg.appendChild(el('rect', { width: 640, height: 440, fill: '#E3F2EC' }));
    plate.draw(svg);
    fig.appendChild(svg);
    var cap = document.createElement('figcaption');
    cap.textContent = plate.ref;
    fig.appendChild(cap);
    stage.appendChild(fig);
    figures.push(fig);
  });

  function activate(i) {
    if (i === current) return;
    current = i;
    figures.forEach(function (fig, k) { fig.classList.toggle('is-on', k === i); });
    rows.forEach(function (row, k) {
      row.classList.toggle('is-on', k === i);
      row.setAttribute('aria-current', k === i ? 'true' : 'false');
    });
    if (live) {
      live.textContent = rows[i].getAttribute('data-room') + '. ' + rows[i].getAttribute('data-scope') + '.';
    }
  }

  rows.forEach(function (row, i) {
    row.addEventListener('pointerenter', function () { activate(i); });
    row.addEventListener('focus', function () { activate(i); });
    row.addEventListener('click', function () { activate(i); });
  });

  rows[0].classList.add('is-on');
  rows[0].setAttribute('aria-current', 'true');
})();
