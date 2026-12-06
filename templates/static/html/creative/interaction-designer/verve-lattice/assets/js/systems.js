/* Verve Lattice — systems page: random-grid SVG mask reveals and a sticky plate deck. */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var MINT = 'rgba(227,242,236,1)';

  function el(name, attrs) {
    var node = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  function makeSvg(viewBox) {
    var svg = el('svg', { viewBox: viewBox || '0 0 800 550', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' });
    svg.appendChild(el('rect', { width: 800, height: 550, fill: '#08241B' }));
    return svg;
  }

  function ln(svg, x1, y1, x2, y2, o) {
    var opts = o || {};
    svg.appendChild(el('line', {
      x1: x1, y1: y1, x2: x2, y2: y2,
      stroke: opts.color || MINT,
      'stroke-opacity': opts.op == null ? 0.45 : opts.op,
      'stroke-width': opts.w || 1,
      'stroke-dasharray': opts.dash || null,
      'vector-effect': 'non-scaling-stroke',
      'stroke-linecap': 'square'
    }));
  }

  function box(svg, x, y, w, h, o) {
    var opts = o || {};
    svg.appendChild(el('rect', {
      x: x, y: y, width: w, height: h,
      fill: opts.fill || 'none',
      stroke: opts.stroke || MINT,
      'stroke-opacity': opts.op == null ? 0.45 : opts.op,
      'stroke-width': opts.w || 1,
      'stroke-dasharray': opts.dash || null,
      'vector-effect': 'non-scaling-stroke'
    }));
  }

  function circ(svg, cx, cy, r, o) {
    var opts = o || {};
    svg.appendChild(el('circle', {
      cx: cx, cy: cy, r: r,
      fill: opts.fill || 'none',
      stroke: opts.stroke || MINT,
      'stroke-opacity': opts.op == null ? 0.45 : opts.op,
      'stroke-width': opts.w || 1,
      'vector-effect': 'non-scaling-stroke'
    }));
  }

  function label(svg, x, y, str, o) {
    var opts = o || {};
    var node = el('text', {
      x: x, y: y,
      fill: opts.color || MINT,
      'fill-opacity': opts.op == null ? 0.4 : opts.op,
      'font-family': 'Commit Mono, monospace',
      'font-size': opts.size || 9,
      'letter-spacing': 0.8
    });
    node.textContent = str;
    svg.appendChild(node);
  }

  /* ---------- system plates ---------- */

  function plateInterchange(svg) {
    ln(svg, 40, 430, 760, 430, { op: 0.55, w: 1.4 });
    /* rail bed */
    box(svg, 40, 430, 720, 44, { op: 0.25 });
    ln(svg, 40, 452, 760, 452, { op: 0.3, dash: '18 10', w: 1.6 });
    ln(svg, 40, 466, 760, 466, { op: 0.2, dash: '6 8' });
    /* platform slab */
    box(svg, 60, 396, 680, 34, { op: 0.5, fill: 'rgba(227,242,236,0.04)' });
    /* canopy pylons */
    for (var i = 0; i < 5; i += 1) {
      var x = 110 + i * 145;
      ln(svg, x, 396, x, 250, { op: 0.55, w: 1.6 });
      /* canopy */
      svg.appendChild(el('path', {
        d: 'M' + (x - 58) + ' 250 L' + x + ' 226 L' + (x + 58) + ' 250',
        fill: 'none', stroke: MINT, 'stroke-opacity': 0.45, 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke'
      }));
      /* sign panel */
      box(svg, x - 26, 286, 52, 40, { op: 0.5 });
      ln(svg, x - 18, 300, x + 18, 300, { op: 0.35 });
      ln(svg, x - 18, 308, x + 8, 308, { op: 0.35 });
      circ(svg, x + 12, 316, 3, { op: 0.6, fill: MINT, stroke: 'none' });
    }
    /* direction arrow */
    ln(svg, 300, 366, 460, 366, { op: 0.35, w: 1.4 });
    svg.appendChild(el('path', { d: 'M460 366 l-14 -7 v14 z', fill: '#E8FF3B', 'fill-opacity': 0.85 }));
    label(svg, 300, 356, 'PLATFORM 2', { size: 8, op: 0.4 });
    /* sight lines */
    ln(svg, 200, 244, 340, 200, { op: 0.12, dash: '3 6' });
    ln(svg, 540, 244, 400, 200, { op: 0.12, dash: '3 6' });
    /* traveller */
    ln(svg, 660, 396, 660, 354, { op: 0.5, w: 1.6 });
    circ(svg, 660, 348, 6, { op: 0.5 });
    label(svg, 44, 500, 'interchange \u00b7 18 signs \u00b7 9 languages', { size: 8, op: 0.3 });
  }

  function plateGallery(svg) {
    var rooms = [
      [60, 90, 240, 160], [300, 90, 200, 160], [500, 90, 240, 160],
      [60, 250, 240, 200], [300, 250, 200, 200], [500, 250, 240, 200]
    ];
    rooms.forEach(function (r, i) {
      box(svg, r[0], r[1], r[2], r[3], { op: i === 1 ? 0.6 : 0.4, fill: i === 1 ? 'rgba(232,255,59,0.04)' : 'none' });
    });
    /* doors */
    function door(x, y, len, vertical) {
      if (vertical) ln(svg, x, y, x, y + len, { op: 0.1, w: 3 });
      else ln(svg, x, y, x + len, y, { op: 0.1, w: 3 });
    }
    door(300, 150, 44, true);
    door(500, 150, 44, true);
    door(300, 330, 44, true);
    door(500, 330, 44, true);
    door(160, 250, 46, false);
    door(560, 250, 46, false);
    /* light cones */
    [[180, 170], [400, 170], [620, 170], [180, 350], [400, 350], [620, 350]].forEach(function (p, i) {
      var len = i % 2 ? 66 : 82;
      svg.appendChild(el('polygon', {
        points: (p[0] - 26) + ',' + (p[1] + len) + ' ' + (p[0] + 26) + ',' + (p[1] + len) + ' ' + p[0] + ',' + p[1],
        fill: '#E8FF3B', 'fill-opacity': 0.06, stroke: MINT, 'stroke-opacity': 0.18, 'stroke-width': 1
      }));
      circ(svg, p[0], p[1], 3.4, { op: 0.6, fill: MINT, stroke: 'none' });
    });
    /* visitor path */
    svg.appendChild(el('path', {
      d: 'M112 214 C 112 300 250 300 250 214 L 420 214 L 420 300 L 610 300',
      fill: 'none', stroke: '#FF4D2E', 'stroke-opacity': 0.7, 'stroke-width': 1.4, 'stroke-dasharray': '8 7', 'vector-effect': 'non-scaling-stroke'
    }));
    label(svg, 44, 500, 'gallery circuit \u00b7 6 rooms \u00b7 22 luminaires', { size: 8, op: 0.3 });
  }

  function plateLibrary(svg) {
    ln(svg, 40, 470, 760, 470, { op: 0.55, w: 1.6 });
    /* slabs */
    box(svg, 60, 380, 680, 12, { op: 0.55, fill: 'rgba(227,242,236,0.04)' });
    box(svg, 60, 250, 680, 12, { op: 0.45 });
    box(svg, 60, 118, 680, 14, { op: 0.5 });
    /* columns */
    [70, 250, 430, 610, 730].forEach(function (x) {
      ln(svg, x, 118, x, 470, { op: 0.3 });
    });
    /* shelving bays lower */
    for (var s = 0; s < 9; s += 1) {
      var x = 88 + s * 70;
      ln(svg, x, 262, x, 380, { op: 0.4 });
      for (var row = 1; row < 4; row += 1) {
        ln(svg, x, 262 + row * 30, x + 56, 262 + row * 30, { op: 0.22 });
      }
    }
    /* mezzanine rail */
    ln(svg, 60, 304, 740, 304, { op: 0.2, dash: '4 6' });
    /* roof trusses */
    for (var t = 0; t < 10; t += 1) {
      var x0 = 60 + t * 68;
      ln(svg, x0, 118, x0 + 34, 78, { op: 0.35 });
      ln(svg, x0 + 34, 78, x0 + 68, 118, { op: 0.35 });
      ln(svg, x0 + 17, 98, x0 + 51, 98, { op: 0.18 });
    }
    ln(svg, 60, 78, 740, 78, { op: 0.45 });
    /* raking light */
    for (var r = 0; r < 5; r += 1) {
      ln(svg, 150 + r * 120, 132, 110 + r * 120, 246, { op: 0.1 });
    }
    /* readers */
    [[210, 440], [470, 440], [640, 440]].forEach(function (p) {
      ln(svg, p[0], 470, p[0], 452, { op: 0.45 });
      circ(svg, p[0], 447, 4.4, { op: 0.45 });
    });
    label(svg, 44, 520, 'section through reading room \u00b7 9 bays', { size: 8, op: 0.3 });
  }

  function plateRetail(svg) {
    box(svg, 60, 70, 680, 400, { op: 0.5, w: 1.4 });
    /* module grid */
    for (var c = 1; c < 5; c += 1) {
      ln(svg, 60 + c * 136, 70, 60 + c * 136, 470, { op: 0.35 });
    }
    ln(svg, 60, 132, 740, 132, { op: 0.4 });
    ln(svg, 60, 404, 740, 404, { op: 0.4 });
    /* hanging rails */
    [196, 300].forEach(function (y) {
      ln(svg, 60, y, 740, y, { op: 0.3, w: 1.4 });
      for (var h = 0; h < 30; h += 1) {
        ln(svg, 80 + h * 22, y, 80 + h * 22, y + 26, { op: 0.16 });
      }
    });
    /* plinth */
    box(svg, 60, 404, 680, 44, { op: 0.3, fill: 'rgba(227,242,236,0.03)' });
    /* fascia sign */
    box(svg, 88, 88, 200, 30, { stroke: '#FF4D2E', op: 0.85, fill: 'rgba(255,77,46,0.08)' });
    label(svg, 100, 108, 'VLOT & CO.', { size: 10, op: 0.75, color: '#FF4D2E' });
    /* dimension */
    ln(svg, 60, 500, 740, 500, { op: 0.3 });
    [60, 196, 332, 468, 604, 740].forEach(function (x) {
      ln(svg, x, 493, x, 507, { op: 0.3 });
    });
    label(svg, 330, 520, '4 800', { size: 8, op: 0.32 });
    /* detail circle */
    circ(svg, 660, 330, 42, { op: 0.25, dash: '3 5' });
    ln(svg, 640, 330, 680, 330, { op: 0.2 });
    ln(svg, 660, 310, 660, 350, { op: 0.2 });
  }

  /* ---------- deck plates ---------- */

  function platePrototype(svg) {
    /* bench */
    ln(svg, 40, 452, 760, 452, { op: 0.5, w: 1.4 });
    for (var hx = 52; hx < 748; hx += 18) ln(svg, hx, 452, hx - 10, 440, { op: 0.12 });
    /* exploded stack: three plates of one bay */
    var x0 = 230, x1 = 570;
    [[140, 34], [254, 34], [368, 34]].forEach(function (band, i) {
      box(svg, x0, band[0], x1 - x0, band[1], { op: 0.5 + i * 0.06, fill: 'rgba(227,242,236,' + (0.02 + i * 0.012) + ')' });
      /* end brackets */
      box(svg, x0 - 14, band[0] - 8, 14, band[1] + 16, { op: 0.35 });
      box(svg, x1, band[0] - 8, 14, band[1] + 16, { op: 0.35 });
      /* bolts */
      [x0 + 26, x1 - 26].forEach(function (bx) {
        circ(svg, bx, band[0] + band[1] / 2, 3.4, { op: 0.5 });
      });
      /* guide line down the middle */
      ln(svg, 400, band[0] + band[1], 400, band[0] + 62, { op: 0.14, dash: '2 6' });
    });
    /* dashed alignment through the stack */
    ln(svg, 250, 120, 250, 410, { op: 0.16, dash: '3 7' });
    ln(svg, 550, 120, 550, 410, { op: 0.16, dash: '3 7' });
    /* leader callouts */
    ln(svg, x0 - 6, 163, 118, 112, { op: 0.3 });
    circ(svg, 118, 112, 3, { fill: '#E8FF3B', stroke: 'none' });
    label(svg, 52, 104, 'plate 1.5 mm', { size: 8, op: 0.4 });
    ln(svg, x1 + 8, 273, 678, 232, { op: 0.3 });
    circ(svg, 678, 232, 3, { fill: '#E8FF3B', stroke: 'none' });
    label(svg, 628, 224, 'brace', { size: 8, op: 0.4 });
    /* vertical dimension */
    ln(svg, 700, 150, 700, 396, { op: 0.25 });
    ln(svg, 694, 150, 706, 150, { op: 0.3 });
    ln(svg, 694, 396, 706, 396, { op: 0.3 });
    label(svg, 710, 278, '2 100', { size: 8, op: 0.32 });
    label(svg, 46, 500, 'prototype 07 \u00b7 exploded bay \u00b7 full size', { size: 8, op: 0.28 });
  }

  function plateAssemble(svg) {
    /* two bays meeting at a keyed joint */
    box(svg, 80, 150, 640, 280, { op: 0.22, dash: '3 6' });
    [220, 580].forEach(function (cx) {
      box(svg, cx - 70, 190, 140, 200, { op: 0.45, fill: 'rgba(227,242,236,0.02)' });
      [cx - 44, cx + 44].forEach(function (bx) {
        [222, 358].forEach(function (by) {
          circ(svg, bx, by, 6, { op: 0.55 });
          circ(svg, bx, by, 2, { op: 0.4, fill: MINT, stroke: 'none' });
        });
      });
      /* joint plate */
      box(svg, cx - 26, 268, 52, 44, { op: 0.5, fill: 'rgba(232,255,59,0.06)', stroke: '#E8FF3B' });
      ln(svg, cx, 276, cx, 304, { op: 0.35, stroke: '#E8FF3B' });
    });
    /* connector bar */
    box(svg, 290, 280, 220, 20, { op: 0.4 });
    ln(svg, 300, 280, 300, 300, { op: 0.25 });
    ln(svg, 500, 280, 500, 300, { op: 0.25 });
    /* dimension line */
    ln(svg, 220, 430, 580, 430, { op: 0.3 });
    [220, 400, 580].forEach(function (x) { ln(svg, x, 424, x, 436, { op: 0.3 }); });
    label(svg, 360, 446, '1 200', { size: 8, op: 0.32 });
    /* callout */
    ln(svg, 594, 290, 690, 232, { op: 0.3 });
    circ(svg, 690, 232, 3, { fill: '#E8FF3B', stroke: 'none' });
    label(svg, 646, 224, 'keyed', { size: 8, op: 0.4 });
    label(svg, 46, 500, 'bay joint \u00b7 four bolts \u00b7 one hex key', { size: 8, op: 0.28 });
  }

  function plateHandover(svg) {
    /* table */
    ln(svg, 40, 470, 760, 470, { op: 0.45, w: 1.4 });
    /* fanned sheets */
    [-9, 4, 17].forEach(function (rot, i) {
      var g = el('g', { transform: 'translate(' + (170 + i * 120) + ' 92) rotate(' + rot + ' 90 180)' });
      g.appendChild(el('rect', { x: 0, y: 0, width: 200, height: 300, fill: 'rgba(227,242,236,0.03)', stroke: MINT, 'stroke-opacity': 0.4, 'stroke-width': 1 }));
      for (var l = 0; l < 8; l += 1) {
        g.appendChild(el('line', { x1: 16, y1: 34 + l * 24, x2: 184 - (l % 4) * 34, y2: 34 + l * 24, stroke: MINT, 'stroke-opacity': 0.15, 'stroke-width': 1 }));
      }
      g.appendChild(el('rect', { x: 16, y: 210, width: 90, height: 62, fill: 'none', stroke: MINT, 'stroke-opacity': 0.3, 'stroke-width': 1 }));
      g.appendChild(el('line', { x1: 16, y1: 280, x2: 120, y2: 280, stroke: MINT, 'stroke-opacity': 0.25, 'stroke-width': 1 }));
      svg.appendChild(g);
    });
    /* stamp */
    circ(svg, 640, 392, 52, { op: 0.45, stroke: '#E8FF3B' });
    circ(svg, 640, 392, 42, { op: 0.25, stroke: '#E8FF3B', dash: '2 5' });
    label(svg, 596, 386, 'HANDED', { size: 9, op: 0.7, color: '#E8FF3B' });
    label(svg, 606, 400, 'OVER', { size: 9, op: 0.7, color: '#E8FF3B' });
    /* signature line */
    ln(svg, 486, 448, 686, 448, { op: 0.2 });
    label(svg, 46, 500, 'handover set \u00b7 34 documents \u00b7 one afternoon', { size: 8, op: 0.28 });
  }

  var PLATES = {
    interchange: plateInterchange,
    gallery: plateGallery,
    library: plateLibrary,
    retail: plateRetail,
    prototype: platePrototype,
    assemble: plateAssemble,
    handover: plateHandover
  };

  /* ---------- masked system plates ---------- */

  var masked = Array.prototype.slice.call(document.querySelectorAll('[data-mask]'));

  masked.forEach(function (host) {
    var key = host.getAttribute('data-mask');
    var draw = PLATES[key];
    if (!draw) return;
    var svg = makeSvg('0 0 800 550');
    var id = 'mask-' + key + '-' + Math.random().toString(36).slice(2, 6);
    var defs = el('defs');
    var mask = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 800, height: 550 });
    var cols = 14;
    var rows = 10;
    var cw = 800 / cols;
    var ch = 550 / rows;
    var cells = [];
    for (var r = 0; r < rows; r += 1) {
      for (var c = 0; c < cols; c += 1) {
        var cell = el('rect', {
          x: (c * cw).toFixed(2), y: (r * ch).toFixed(2),
          width: (cw + 0.5).toFixed(2), height: (ch + 0.5).toFixed(2),
          fill: '#fff', opacity: 0,
          'shape-rendering': 'crispEdges'
        });
        cell.style.transition = 'opacity .5s ease 0ms';
        mask.appendChild(cell);
        cells.push(cell);
      }
    }
    defs.appendChild(mask);
    svg.appendChild(defs);
    var group = el('g', { mask: 'url(#' + id + ')' });
    svg.appendChild(group);
    /* draw into the group by temporarily pointing helpers at it */
    var proxy = {
      appendChild: function (node) { group.appendChild(node); },
      querySelector: function (sel) { return svg.querySelector(sel); }
    };
    draw(proxy);
    host.appendChild(svg);

    var revealed = false;
    function reveal() {
      if (revealed) return;
      revealed = true;
      /* random order, staggered */
      var order = cells.map(function (cell, i) { return i; });
      for (var i = order.length - 1; i > 0; i -= 1) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
      }
      var n = order.length;
      order.forEach(function (idx, k) {
        var delay = Math.round((k / n) * 620 + Math.random() * 220);
        cells[idx].style.transitionDelay = delay + 'ms';
        cells[idx].style.opacity = '1';
      });
      host.classList.add('is-revealed');
      var wrapEl = host.closest('.system-plate');
      if (wrapEl) wrapEl.classList.add('is-revealed');
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            reveal();
            io.disconnect();
          }
        });
      }, { threshold: 0.3 });
      io.observe(host);
      /* the first plate usually starts in view */
      var rect = host.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
        window.setTimeout(reveal, 320);
      }
    } else {
      reveal();
    }
  });

  /* ---------- plain deck plates ---------- */

  Array.prototype.forEach.call(document.querySelectorAll('[data-plate]'), function (host) {
    var key = host.getAttribute('data-plate');
    var draw = PLATES[key];
    if (!draw) return;
    var svg = makeSvg('0 0 800 550');
    draw(svg);
    host.appendChild(svg);
  });

  /* ---------- deck stacking ---------- */

  var cards = Array.prototype.slice.call(document.querySelectorAll('.deck-card'));
  if (cards.length) {
    var viewH = function () { return window.innerHeight; };
    var onScroll = function () {
      var vh = viewH();
      cards.forEach(function (card, i) {
        var next = cards[i + 1];
        var covered = 0;
        if (next) {
          var nrect = next.getBoundingClientRect();
          covered = Math.min(1, Math.max(0, (vh * 0.62 - nrect.top) / (vh * 0.62)));
        }
        card.style.transform = 'scale(' + (1 - covered * 0.03).toFixed(3) + ')';
        card.style.opacity = String(1 - covered * 0.18);
      });
    };
    var raf = 0;
    var queue = function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; onScroll(); });
    };
    window.addEventListener('scroll', queue, { passive: true });
    onScroll();
  }

  /* re-run size-dependent work after fonts settle */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {});
  }
})();
