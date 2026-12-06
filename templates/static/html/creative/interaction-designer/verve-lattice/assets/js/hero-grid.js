/* Verve Lattice — sliding-puzzle architectural plate grid. */
(function () {
  'use strict';

  var puzzle = document.querySelector('[data-puzzle]');
  if (!puzzle || !window.VL) return;

  var REC = window.matchMedia('(prefers-reduced-motion: reduce)');
  var tiles = [];
  var slot = null;
  var empty = { col: 0, row: 0 };
  var cols = 6;
  var rows = 4;

  var f = function (n) { return Math.round(n * 100) / 100; };

  /* ---------- procedural plates ---------- */

  function plateMarkup(seed, index) {
    var r = window.VL.rng(seed * 2654435761 + index * 40503);
    var motif = index % 7;
    var out = [];
    var faint = 'rgba(227,242,236,0.14)';
    var line = 'rgba(227,242,236,' + (0.34 + r() * 0.24).toFixed(2) + ')';
    var strong = 'rgba(227,242,236,0.62)';
    var acid = 'rgba(232,255,59,0.82)';

    function ln(x1, y1, x2, y2, c, w) {
      out.push('<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) +
        '" stroke="' + (c || line) + '" stroke-width="' + (w || 1) + '" vector-effect="non-scaling-stroke" stroke-linecap="square"/>');
    }
    function box(x, y, w, h, c) {
      out.push('<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) +
        '" fill="none" stroke="' + (c || line) + '" stroke-width="1" vector-effect="non-scaling-stroke"/>');
    }
    function dot(x, y, rad, c) {
      out.push('<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(rad) + '" fill="' + (c || acid) + '"/>');
    }

    /* frame ticks */
    ln(8, 8, 8, 18, faint);
    ln(8, 8, 18, 8, faint);
    ln(112, 112, 112, 102, faint);
    ln(112, 112, 102, 112, faint);

    if (motif === 0) {
      /* colonnade */
      var n = 3 + Math.floor(r() * 2);
      for (var i = 0; i < n; i += 1) {
        var x = 20 + i * (80 / Math.max(1, n - 1));
        ln(x, 26, x, 96, (i === 1 ? strong : line), 1.2);
        box(x - 6, 20, 12, 6, (i === 1 ? acid : line));
        box(x - 9, 96, 18, 4, faint);
      }
      ln(10, 104, 110, 104, faint);
      ln(10, 26, 110, 26, faint);
    } else if (motif === 1) {
      /* stair section */
      var steps = 6;
      var x0 = 16;
      var y0 = 96;
      var dx = 88 / steps;
      var dy = 66 / steps;
      var d = 'M' + f(x0) + ' ' + f(y0);
      for (var s = 0; s < steps; s += 1) {
        d += ' h' + f(dx) + ' v' + f(-dy);
      }
      out.push('<path d="' + d + '" fill="none" stroke="' + strong + '" stroke-width="1.3" vector-effect="non-scaling-stroke"/>');
      for (var t = 0; t < steps; t += 1) {
        ln(x0 + t * dx, y0 - t * dy, x0 + t * dx, 108, faint);
      }
      ln(x0, 108, x0 + 88, 108, faint);
      dot(x0 + 88, y0 - steps * dy, 2.6, acid);
    } else if (motif === 2) {
      /* aperture */
      var cx = 60 + (r() * 8 - 4);
      var cy = 58 + (r() * 8 - 4);
      out.push('<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="28" fill="none" stroke="' + strong + '" stroke-width="1.2" vector-effect="non-scaling-stroke"/>');
      out.push('<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="13" fill="none" stroke="' + line + '" stroke-width="1" vector-effect="non-scaling-stroke"/>');
      ln(cx - 40, cy, cx + 40, cy, faint);
      ln(cx, cy - 40, cx, cy + 40, faint);
      ln(cx - 4, cy - 4, cx - 10, cy - 10, acid, 1.4);
      ln(cx + 4, cy + 4, cx + 10, cy + 10, acid, 1.4);
      box(12, 12, 96, 96, faint);
    } else if (motif === 3) {
      /* section with hatch */
      ln(14, 30, 106, 30, line);
      ln(14, 76, 106, 76, strong, 1.2);
      ln(14, 92, 106, 92, faint);
      for (var hx = 18; hx < 104; hx += 9) {
        ln(hx, 76, Math.min(hx + 12, 106), 64, faint);
      }
      ln(14, 30, 14, 92, faint);
      ln(106, 30, 106, 92, faint);
      dot(30, 30, 2.4, acid);
    } else if (motif === 4) {
      /* portal */
      out.push('<path d="M28 104 L28 58 A32 32 0 0 1 92 58 L92 104" fill="none" stroke="' + strong + '" stroke-width="1.3" vector-effect="non-scaling-stroke"/>');
      out.push('<path d="M42 104 L42 60 A18 18 0 0 1 78 60 L78 104" fill="none" stroke="' + line + '" stroke-width="1" vector-effect="non-scaling-stroke"/>');
      ln(16, 104, 104, 104, line);
      for (var gx = 20; gx < 104; gx += 12) ln(gx, 104, gx, 110, faint);
      ln(60, 44, 60, 56, acid);
    } else if (motif === 5) {
      /* lattice cells */
      var cell = 20;
      var gap = 4;
      var ox = 18;
      var oy = 20;
      for (var row = 0; row < 4; row += 1) {
        for (var col = 0; col < 4; col += 1) {
          var fill = 'none';
          if ((row * 4 + col + index) % 7 === 0) fill = 'rgba(232,255,59,0.28)';
          else if ((row + col) % 5 === 0) fill = 'rgba(227,242,236,0.1)';
          out.push('<rect x="' + (ox + col * (cell + gap)) + '" y="' + (oy + row * (cell + gap)) +
            '" width="' + cell + '" height="' + cell + '" fill="' + fill + '" stroke="' + (row === 1 ? line : faint) +
            '" stroke-width="1" vector-effect="non-scaling-stroke"/>');
        }
      }
    } else {
      /* axon volume */
      var bx = 26;
      var by = 46;
      var bw = 58;
      var bh = 40;
      var off = 16;
      box(bx, by, bw, bh, strong);
      box(bx + off, by - off, bw, bh, line);
      ln(bx, by, bx + off, by - off, line);
      ln(bx + bw, by, bx + bw + off, by - off, line);
      ln(bx, by + bh, bx + off, by + bh - off, faint);
      ln(bx + bw, by + bh, bx + bw + off, by + bh - off, faint);
      for (var k = 1; k < 4; k += 1) {
        ln(bx + (bw / 4) * k, by, bx + (bw / 4) * k, by + bh, faint);
      }
      ln(bx + off, by + bh - off, bx + off + bw, by + bh - off, faint);
      dot(bx + bw + off, by - off, 2.4, acid);
    }

    return '<svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect width="120" height="120" fill="none"/>' + out.join('') + '</svg>';
  }

  /* ---------- grid ---------- */

  function readDims() {
    var cs = getComputedStyle(puzzle);
    cols = parseInt(cs.getPropertyValue('--cols'), 10) || 6;
    rows = parseInt(cs.getPropertyValue('--rows'), 10) || 4;
  }

  function place(el) {
    el.style.setProperty('--col', el._col);
    el.style.setProperty('--row', el._row);
  }

  function build() {
    readDims();
    puzzle.querySelectorAll('.puzzle__tile, .puzzle__slot').forEach(function (el) { el.remove(); });
    tiles = [];

    var tones = ['tone-a', 'tone-b', 'tone-c'];
    var count = cols * rows - 1;
    var order = [];
    for (var i = 0; i < count; i += 1) order.push(i);

    /* scatter a few plates so the field never looks like a straight run */
    for (var s = order.length - 1; s > 0; s -= 1) {
      var j = Math.floor(Math.random() * (s + 1));
      var tmp = order[s]; order[s] = order[j]; order[j] = tmp;
    }

    for (var k = 0; k < count; k += 1) {
      var tile = document.createElement('div');
      tile.className = 'puzzle__tile ' + tones[k % 3];
      tile.setAttribute('tabindex', '-1');
      tile.innerHTML = '<span class="tile-face">' + plateMarkup(1171 + k * 37 + order[k] * 13, order[k]) + '</span>';
      tile._col = k % cols;
      tile._row = Math.floor(k / cols);
      place(tile);
      puzzle.appendChild(tile);
      tiles.push(tile);
    }

    empty = { col: cols - 1, row: rows - 1 };
    slot = document.createElement('div');
    slot.className = 'puzzle__slot';
    slot.setAttribute('aria-hidden', 'true');
    slot._col = empty.col;
    slot._row = empty.row;
    place(slot);
    puzzle.appendChild(slot);

    tiles.forEach(function (tile) {
      tile.addEventListener('pointerdown', function (event) {
        event.preventDefault();
        moveTile(tile);
      });
      tile.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          moveTile(tile);
        }
      });
    });
  }

  function moveTile(tile) {
    if (tile._col !== empty.col && tile._row !== empty.row) return false;
    var fromCol = tile._col;
    var fromRow = tile._row;
    tile._col = empty.col;
    tile._row = empty.row;
    place(tile);
    empty.col = fromCol;
    empty.row = fromRow;
    slot._col = empty.col;
    slot._row = empty.row;
    place(slot);
    return true;
  }

  function legalMoves() {
    var list = [];
    tiles.forEach(function (tile) {
      if (tile._col === empty.col || tile._row === empty.row) list.push(tile);
    });
    return list;
  }

  /* ---------- pointer proximity & blueprint light ---------- */

  var bounds = null;
  var raf = 0;
  var pointer = { x: -9999, y: -9999 };

  function frame() {
    raf = 0;
    if (!bounds) return;
    var reach = Math.max(120, bounds.width / 6);
    tiles.forEach(function (tile) {
      var cx = bounds.left + (tile._col + 0.5) * (bounds.width / cols);
      var cy = bounds.top + (tile._row + 0.5) * (bounds.height / rows);
      var dist = Math.hypot(pointer.x - cx, pointer.y - cy);
      var near = Math.max(0, 1 - dist / reach);
      tile.style.setProperty('--near', (near * near).toFixed(3));
    });
  }

  function measure() {
    var rect = puzzle.getBoundingClientRect();
    bounds = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  }

  function queue() {
    if (!raf) raf = requestAnimationFrame(frame);
  }

  puzzle.addEventListener('pointermove', function (event) {
    if (!bounds) measure();
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    var rect = bounds;
    puzzle.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width * 100).toFixed(2) + '%');
    puzzle.style.setProperty('--my', ((event.clientY - rect.top) / rect.height * 100).toFixed(2) + '%');
    queue();
  });

  puzzle.addEventListener('pointerleave', function () {
    pointer.x = -9999;
    pointer.y = -9999;
    tiles.forEach(function (tile) { tile.style.setProperty('--near', '0'); });
  });

  window.addEventListener('resize', function () {
    measure();
  });
  window.addEventListener('scroll', function () {
    measure();
  }, { passive: true });

  /* ---------- shuffle control ---------- */

  var shuffle = document.querySelector('[data-shuffle]');
  if (shuffle) {
    shuffle.addEventListener('click', function () {
      if (shuffle.disabled) return;
      shuffle.disabled = true;
      var moves = 0;
      var total = REC.matches ? 6 : 13;
      var step = function () {
        var options = legalMoves();
        if (!options.length) return;
        moveTile(options[Math.floor(Math.random() * options.length)]);
        moves += 1;
        if (moves < total) {
          window.setTimeout(step, REC.matches ? 60 : 150);
        } else {
          window.setTimeout(function () { shuffle.disabled = false; }, 260);
        }
      };
      step();
    });
  }

  build();
  measure();

  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      var beforeCols = cols;
      var beforeRows = rows;
      readDims();
      measure();
      if (cols !== beforeCols || rows !== beforeRows) build();
      measure();
    }, 160);
  });

  /* keep dimensions honest after webfonts settle */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measure);
  }
})();
