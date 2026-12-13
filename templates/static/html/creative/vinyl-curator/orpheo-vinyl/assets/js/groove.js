/* ORPHEO VINYL — groove lab: heat map, ASCII goniometer, loupe eyes, popover, carousel */
(function () {
  'use strict';

  var reduce = window.Orpheo && window.Orpheo.reduce;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ============================================================= heat map */
  var BANDS = [
    { hz: 16000, label: '16k' }, { hz: 12000, label: '12k' }, { hz: 8000, label: '8k' },
    { hz: 6000, label: '6k' }, { hz: 4000, label: '4k' }, { hz: 2000, label: '2k' },
    { hz: 1000, label: '1k' }, { hz: 500, label: '500' }, { hz: 250, label: '250' },
    { hz: 125, label: '125' }, { hz: 63, label: '63' }, { hz: 32, label: '32' }
  ];
  var COLS = 56;
  var grid = document.getElementById('heatGrid');
  var axisY = document.getElementById('heatY');
  var timeOut = document.getElementById('heatTime');
  var freqOut = document.getElementById('heatFreq');
  var levelOut = document.getElementById('heatLevel');
  var pitchOut = document.getElementById('heatPitch');
  var sweepBtn = document.getElementById('heatSweep');
  var soloBtn = document.getElementById('heatBand');

  function hash(a, b) {
    var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  /* level in dB (-30 … 0), musically shaped */
  function level(row, col) {
    var band = BANDS[row];
    var t = col / (COLS - 1);
    var low = Math.log2(16000 / band.hz) / Math.log2(16000 / 32); /* 0 at 16k, 1 at 32 */
    var base = -27 + low * 17;
    var section =
      0.55 * Math.sin(t * Math.PI * 3.2 - 0.7) +
      0.35 * Math.sin(t * Math.PI * 7.4 + row * 0.35);
    var bridge = t > 0.68 && t < 0.8 ? -7 : 0;
    var hit = (col % 14 === 3 && band.hz <= 250) ? 4 : 0;
    var noise = (hash(row + 1, col + 7) - 0.5) * 3.4;
    var v = base + section * 5 + bridge + hit + noise;
    return clamp(v, -30, 0);
  }

  function colorFor(v) {
    var t = clamp((v + 30) / 30, 0, 1);
    var stops = [
      [0, [24, 30, 45]],
      [0.36, [37, 99, 235]],
      [0.72, [225, 29, 72]],
      [1, [253, 164, 175]]
    ];
    for (var i = 1; i < stops.length; i++) {
      if (t <= stops[i][0] || i === stops.length - 1) {
        var a = stops[i - 1], b = stops[i];
        var k = (t - a[0]) / (b[0] - a[0]);
        var c = a[1].map(function (x, j) { return Math.round(x + (b[1][j] - x) * k); });
        return 'rgb(' + c.join(',') + ')';
      }
    }
    return '#1B2130';
  }

  function fmtTime(col) {
    var total = 192; /* 3:12 */
    var s = Math.round((col / (COLS - 1)) * total);
    return Math.floor(s / 60) + ':' + pad(s % 60);
  }

  if (grid) {
    if (axisY) axisY.innerHTML = BANDS.map(function (b) { return '<span>' + b.label + '</span>'; }).join('');
    var html = '';
    for (var r = 0; r < BANDS.length; r++) {
      for (var c = 0; c < COLS; c++) {
        var v = level(r, c);
        html += '<span class="heat__cell" data-r="' + r + '" data-c="' + c + '" style="background:' + colorFor(v) + '"></span>';
      }
    }
    grid.innerHTML = html;

    var cells = Array.prototype.slice.call(grid.children);
    var lastCol = -1;
    var lastRow = -1;

    function readCell(r, c) {
      var v = level(r, c);
      if (timeOut) timeOut.textContent = fmtTime(c);
      if (freqOut) freqOut.textContent = BANDS[r].hz >= 1000 ? (BANDS[r].hz / 1000) + ' kHz' : BANDS[r].hz + ' Hz';
      if (levelOut) levelOut.textContent = v.toFixed(1) + ' dB';
      if (pitchOut) pitchOut.textContent = (1.7 + (v + 30) / 30 * 1.5).toFixed(1) + ' µm';
    }

    function markCol(c) {
      if (c === lastCol) return;
      cells.forEach(function (el) {
        el.classList.toggle('is-hover', Number(el.dataset.c) === c);
      });
      lastCol = c;
    }

    grid.addEventListener('pointermove', function (e) {
      var el = e.target.closest('.heat__cell');
      if (!el) return;
      markCol(Number(el.dataset.c));
      lastRow = Number(el.dataset.r);
      readCell(lastRow, lastCol);
    });
    grid.addEventListener('pointerleave', function () {
      cells.forEach(function (el) { el.classList.remove('is-hover'); });
      lastCol = -1;
    });
    grid.addEventListener('click', function (e) {
      var el = e.target.closest('.heat__cell');
      if (!el) return;
      lastRow = Number(el.dataset.r);
      readCell(lastRow, Number(el.dataset.c));
    });

    readCell(7, 12);

    /* sweep */
    var sweeping = false, sweepId = 0;
    function sweep() {
      var start = performance.now();
      var dur = reduce ? 0 : 5600;
      if (sweepBtn) sweepBtn.setAttribute('aria-pressed', 'true');
      function step(now) {
        if (!sweeping) return;
        var p = dur ? clamp((now - start) / dur, 0, 1) : 1;
        var c = Math.round(p * (COLS - 1));
        markCol(c);
        readCell(lastRow >= 0 ? lastRow : 7, c);
        if (p < 1) sweepId = requestAnimationFrame(step);
        else {
          sweeping = false;
          if (sweepBtn) sweepBtn.setAttribute('aria-pressed', 'false');
        }
      }
      sweeping = true;
      sweepId = requestAnimationFrame(step);
    }
    if (sweepBtn) sweepBtn.addEventListener('click', function () {
      if (sweeping) { sweeping = false; cancelAnimationFrame(sweepId); sweepBtn.setAttribute('aria-pressed', 'false'); return; }
      sweep();
    });

    /* band solo */
    var solo = false;
    if (soloBtn) soloBtn.addEventListener('click', function () {
      solo = !solo;
      soloBtn.setAttribute('aria-pressed', String(solo));
      var row = lastRow >= 0 ? lastRow : 6;
      cells.forEach(function (el) {
        var on = !solo || Number(el.dataset.r) === row;
        el.style.opacity = on ? '1' : '0.22';
      });
      if (solo) {
        if (freqOut) freqOut.textContent = BANDS[row].hz >= 1000 ? (BANDS[row].hz / 1000) + ' kHz' : BANDS[row].hz + ' Hz';
      }
    });
  }

  /* ================================================================ ASCII */
  var asciiEl = document.getElementById('ascii');
  var corrEl = document.getElementById('asciiCorr');
  var noteEl = document.getElementById('asciiNote');
  var modeEl = document.getElementById('asciiMode');
  var headCorr = document.getElementById('headCorr');
  var COLS_A = 57, ROWS_A = 17;
  var POS = ' ·:-=+*#%@';
  var MODES2 = {
    sum: { phi: 20, corr: '+0.94', note: 'Channels agree — safe to cut wide' },
    difference: { phi: 90, corr: '0.00', note: 'Ninety degrees apart — check the sides before cutting' },
    mono: { phi: 0, corr: '+1.00', note: 'Mono sum — the vertical only' },
    out: { phi: 168, corr: '−0.98', note: 'Out of phase — the head would lift out of the lacquer' }
  };
  var currentMode = 'sum';
  var asciiCells = [];

  function buildAscii(phi) {
    var w = COLS_A, h = ROWS_A;
    var buf = [];
    for (var y0 = 0; y0 < h; y0++) { buf.push(new Float32Array(w)); }
    var N = 520;
    for (var i = 0; i < N; i++) {
      var t = (i / N) * Math.PI * 2 * 2.6;
      var L = Math.sin(t);
      var R = Math.sin(t + (phi * Math.PI) / 180);
      var x = (L - R) / 2;
      var yy = (L + R) / 2;
      var cx = ((x + 1) / 2) * (w - 1);
      var cy = (1 - (yy + 1) / 2) * (h - 1);
      var x0 = Math.floor(cx), y0 = Math.floor(cy);
      var fx = cx - x0, fy = cy - y0;
      var splats = [
        [x0, y0, (1 - fx) * (1 - fy)], [x0 + 1, y0, fx * (1 - fy)],
        [x0, y0 + 1, (1 - fx) * fy], [x0 + 1, y0 + 1, fx * fy]
      ];
      for (var k = 0; k < 4; k++) {
        var px = splats[k][0], py = splats[k][1], wgt = splats[k][2];
        if (px < 0 || px >= w || py < 0 || py >= h) continue;
        buf[py][px] += wgt;
      }
    }
    var max = 0;
    for (var r2 = 0; r2 < h; r2++) for (var c2 = 0; c2 < w; c2++) if (buf[r2][c2] > max) max = buf[r2][c2];
    var chars = ' .:-=+*#%@';
    var out = [];
    for (var r3 = 0; r3 < h; r3++) {
      var row = [];
      for (var c3 = 0; c3 < w; c3++) {
        var v = max ? buf[r3][c3] / max : 0;
        var idx = v < 0.045 ? 0 : Math.min(chars.length - 1, 1 + Math.round(Math.pow(v, 0.62) * (chars.length - 2)));
        row.push({ ch: chars[idx], v: v });
      }
      out.push(row);
    }
    return out;
  }

  function renderAscii(final, reveal) {
    if (!asciiEl) return;
    var rows = [];
    for (var y = 0; y < final.length; y++) {
      var html = '';
      for (var x = 0; x < final[y].length; x++) {
        var cell = final[y][x];
        var ch = cell.ch;
        if (reveal && x > reveal.cols) {
          ch = POS[1 + Math.floor(Math.random() * (POS.length - 2))];
        }
        if (ch === ' ') { html += ' '; continue; }
        var cls = cell.v > 0.82 ? 'hot' : cell.v > 0.3 ? '' : cell.v > 0.08 ? 'cool' : 'dim';
        html += cls ? '<span class="' + cls + '">' + ch + '</span>' : ch;
      }
      rows.push(html);
    }
    asciiEl.innerHTML = rows.join('\n');
  }

  var asciiFinal = buildAscii(MODES2.sum.phi);
  renderAscii(asciiFinal, null);

  function runReveal(mode) {
    currentMode = mode;
    var cfg = MODES2[mode];
    asciiFinal = buildAscii(cfg.phi);
    if (modeEl) modeEl.textContent = mode === 'sum' ? 'SUM' : mode === 'difference' ? 'DIFFERENCE' : mode === 'mono' ? 'MONO' : 'OUT OF PHASE';
    if (corrEl) corrEl.textContent = cfg.corr;
    if (headCorr) headCorr.textContent = cfg.corr;
    if (noteEl) noteEl.textContent = cfg.note;

    if (reduce) { renderAscii(asciiFinal, null); return; }
    var start = performance.now();
    var dur = 820;
    function step(now) {
      var p = clamp((now - start) / dur, 0, 1);
      renderAscii(asciiFinal, { cols: Math.floor(p * (COLS_A + 6)) - 4 });
      if (p < 1) requestAnimationFrame(step);
      else renderAscii(asciiFinal, null);
    }
    requestAnimationFrame(step);
  }

  document.querySelectorAll('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[data-mode]').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      runReveal(b.getAttribute('data-mode'));
    });
  });

  if (asciiEl && 'IntersectionObserver' in window) {
    var asciiSeen = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !asciiSeen) {
          asciiSeen = true;
          window.setTimeout(function () { if (currentMode === 'sum') runReveal('sum'); }, 180);
        }
      });
    }, { threshold: 0.45 });
    io.observe(asciiEl);
  }

  /* ================================================================ loupe */
  var loupe = document.getElementById('loupe');
  if (loupe) {
    var pupils = loupe.querySelectorAll('.eye-pupil');
    var eyes = loupe.querySelectorAll('#eyes ellipse');
    var section = loupe.closest('section');
    var lt = { x: 0, y: 0 };

    function move(e) {
      var r = loupe.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + r.height * 0.48;
      var dx = e.clientX - cx;
      var dy = e.clientY - cy;
      var d = Math.max(1, Math.sqrt(dx * dx + dy * dy));
      var k = Math.min(1, d / 220) * 7;
      lt = { x: (dx / d) * k, y: (dy / d) * k };
      pupils.forEach(function (p) { p.style.transform = 'translate(' + lt.x.toFixed(2) + 'px,' + lt.y.toFixed(2) + 'px)'; });
    }
    (section || document).addEventListener('pointermove', move, { passive: true });
    (section || document).addEventListener('pointerleave', function () {
      pupils.forEach(function (p) { p.style.transform = 'translate(0,0)'; });
    });

    loupe.addEventListener('click', function () {
      if (reduce) return;
      eyes.forEach(function (el, i) {
        var rx = el.getAttribute('rx'), ry = el.getAttribute('ry');
        el.style.transition = 'ry .1s ease';
        el.setAttribute('ry', String(Number(ry) * 0.12));
        window.setTimeout(function () { el.setAttribute('ry', ry); }, 130);
      });
      loupe.querySelectorAll('#eyes path').forEach(function (p) {
        p.style.transform = 'translateY(4px)';
        window.setTimeout(function () { p.style.transform = ''; }, 150);
      });
    });
    loupe.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); loupe.click(); }
    });
    loupe.setAttribute('tabindex', '0');
  }

  /* ============================================================== popover */
  var popBtn = document.getElementById('popBtn');
  var pop = document.getElementById('pop');
  if (popBtn && pop) {
    function closePop() {
      pop.classList.remove('is-open');
      popBtn.setAttribute('aria-expanded', 'false');
    }
    popBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = pop.classList.toggle('is-open');
      popBtn.setAttribute('aria-expanded', String(open));
      if (open) {
        var first = pop.querySelector('dl');
        if (first) first.setAttribute('tabindex', '-1');
      }
    });
    document.addEventListener('click', function (e) {
      if (!pop.classList.contains('is-open')) return;
      if (pop.contains(e.target) || popBtn.contains(e.target)) return;
      closePop();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && pop.classList.contains('is-open')) { closePop(); popBtn.focus(); }
    });
  }

  /* ---- keep tooltips inside the viewport ---- */
  document.querySelectorAll('.tip').forEach(function (tip) {
    function place() {
      var body = tip.querySelector('.tip__body');
      if (!body) return;
      tip.style.setProperty('--tip-shift', '0px');
      var r = body.getBoundingClientRect();
      var pad = 12;
      var shift = 0;
      if (r.right > window.innerWidth - pad) shift = window.innerWidth - pad - r.right;
      if (r.left + shift < pad) shift = pad - r.left;
      tip.style.setProperty('--tip-shift', shift.toFixed(1) + 'px');
    }
    tip.addEventListener('pointerenter', place);
    tip.addEventListener('focus', place);
    window.addEventListener('resize', place);
    place();
  });

  /* ============================================================= carousel */
  var viewport = document.getElementById('carouselViewport');
  var dots = document.getElementById('carouselDots');
  var prev = document.getElementById('prevSlide');
  var next = document.getElementById('nextSlide');
  var countOut = document.getElementById('carouselCount');
  var slides = viewport ? Array.prototype.slice.call(viewport.querySelectorAll('.slide')) : [];
  var cur = 0;
  var art = window.OrpheoArt;

  slides.forEach(function (s, i) {
    var host = s.querySelector('[data-art]');
    if (!host || !art) return;
    host.innerHTML = art.make('disc', {
      r: Number(host.dataset.r) || 84,
      label: host.dataset.label || '#E11D48',
      labelTop: 'ORPHEO',
      labelSub: host.dataset.tag || '0x00',
      labelInk: host.dataset.label === '#F1F5F9' ? '#0B0D14' : null,
      clear: host.dataset.clear === '1',
      test: host.dataset.test === '1',
      density: Number(host.dataset.density) || 18,
      ticks: true
    });
  });

  function step() {
    if (!slides.length) return 1;
    var a = slides[0].getBoundingClientRect();
    var gap = 12;
    return a.width + gap;
  }
  function goTo(i, smooth) {
    if (!viewport) return;
    cur = clamp(i, 0, slides.length - 1);
    viewport.scrollTo({ left: cur * step(), behavior: smooth === false || reduce ? 'auto' : 'smooth' });
    sync();
  }
  function sync() {
    if (dots) {
      Array.prototype.forEach.call(dots.children, function (d, i) {
        d.setAttribute('aria-current', String(i === cur));
      });
    }
    if (countOut) countOut.textContent = pad(cur + 1) + ' / ' + pad(slides.length);
    if (prev) prev.disabled = cur === 0;
    if (next) next.disabled = cur === slides.length - 1;
  }

  if (viewport && dots) {
    dots.innerHTML = slides.map(function (s, i) {
      return '<button type="button" data-i="' + i + '" aria-current="' + (i === 0) + '" aria-label="Go to pressing ' + (i + 1) + '"></button>';
    }).join('');
    dots.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) goTo(Number(b.dataset.i));
    });
    if (prev) prev.addEventListener('click', function () { goTo(cur - 1); });
    if (next) next.addEventListener('click', function () { goTo(cur + 1); });

    viewport.addEventListener('scroll', function () {
      var i = Math.round(viewport.scrollLeft / step());
      if (i !== cur) { cur = clamp(i, 0, slides.length - 1); sync(); }
    }, { passive: true });

    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(cur - 1); }
    });

    /* drag to scroll */
    var down = false, startX = 0, startLeft = 0;
    viewport.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;
      down = true; startX = e.clientX; startLeft = viewport.scrollLeft;
      viewport.classList.add('is-drag');
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      viewport.scrollLeft = startLeft - (e.clientX - startX);
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      viewport.classList.remove('is-drag');
      goTo(Math.round(viewport.scrollLeft / step()), false);
    });

    window.addEventListener('resize', function () { goTo(cur, false); });
    sync();
  }
})();
