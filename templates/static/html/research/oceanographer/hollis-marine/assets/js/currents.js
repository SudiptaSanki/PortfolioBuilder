/* Hollis Marine — currents: velocity heat map, ASCII harmonics, lens badge, glossary, vessels */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ====================================================================
     1. Sea-surface current heat map
     ==================================================================== */
  var wrap = document.getElementById('heatWrap');
  var canvas = document.getElementById('heatCanvas');
  if (wrap && canvas) {
    var ctx = canvas.getContext('2d');
    var COLS = 26, ROWS = 13;
    var W = 1, H = 1, dpr = 1;
    var mode = 'speed';
    var hover = { c: 16, r: 6, on: false };
    var kbd = false;
    var particles = [];
    var running = !reduce;
    var t = 0;

    var readout = {
      cell: document.getElementById('heatCell'),
      speed: document.getElementById('heatSpeed'),
      dir: document.getElementById('heatDir'),
      sst: document.getElementById('heatSst'),
      sub: document.getElementById('heatSub'),
      labelL: document.getElementById('legendL'),
      labelR: document.getElementById('legendR'),
      scale: document.getElementById('heatScale')
    };

    var GRID = [];

    function buildGrid() {
      var raw = [], min = Infinity, max = -Infinity;
      for (var r = 0; r < ROWS; r++) {
        raw[r] = [];
        for (var c = 0; c < COLS; c++) {
          var x = c / (COLS - 1), y = r / (ROWS - 1);
          var jet = Math.exp(-Math.pow((y - (0.56 + 0.1 * Math.sin(x * 4.6 + 0.7))) / 0.115, 2)) * (0.5 + 0.75 * Math.sin(Math.PI * Math.min(1, x * 1.08)));
          var coastal = 0.55 * Math.exp(-Math.pow((y - 0.19) / 0.075, 2)) * Math.exp(-Math.pow((x - 0.36) / 0.3, 2));
          var eddy = 0.8 * Math.exp(-Math.pow((x - 0.74) / 0.085, 2) - Math.pow((y - 0.36) / 0.11, 2));
          var shoal = 0.45 * Math.exp(-Math.pow((x - 0.13) / 0.075, 2) - Math.pow((y - 0.79) / 0.085, 2));
          var v = 0.16 + jet + coastal + eddy + shoal;
          var ang = 202 + 58 * Math.sin(x * 5.1 + y * 3.4) + 18 * Math.cos(y * 8.2);
          var sst = 10.4 + x * 1.7 + y * 0.7 + 0.2 * Math.sin(x * 7 + y * 5);
          raw[r][c] = { raw: v, a: ((ang % 360) + 360) % 360, x: x, y: y, sst: sst };
          if (v < min) min = v;
          if (v > max) max = v;
        }
      }
      var span = max - min || 1;
      for (var r2 = 0; r2 < ROWS; r2++) {
        GRID[r2] = [];
        for (var c2 = 0; c2 < COLS; c2++) {
          var cellData = raw[r2][c2];
          GRID[r2][c2] = {
            v: 0.08 + ((cellData.raw - min) / span) * 2.5,
            a: cellData.a,
            x: cellData.x,
            y: cellData.y,
            sst: cellData.sst
          };
        }
      }
    }

    function field(c, r) {
      return GRID[r] ? GRID[r][c] : { v: 1, a: 200, x: 0.5, y: 0.5, sst: 11 };
    }

    function size() {
      var rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (W < 560) { COLS = 14; ROWS = 10; } else { COLS = 26; ROWS = 13; }
      hover.c = Math.min(hover.c, COLS - 1);
      hover.r = Math.min(hover.r, ROWS - 1);
      buildGrid();
      var dims = document.getElementById('heatDims');
      if (dims) dims.textContent = COLS + ' × ' + ROWS + ' cells';
      seed();
    }

    function seed() {
      particles = [];
      for (var i = 0; i < 140; i++) {
        particles.push({ x: Math.random() * W, y: Math.random() * H, life: Math.random() });
      }
    }

    function ramp(t) {
      t = Math.max(0, Math.min(1, t));
      var stops = [
        [0, [7, 42, 59]],
        [0.34, [14, 116, 144]],
        [0.62, [34, 211, 238]],
        [0.84, [253, 164, 175]],
        [1, [244, 63, 94]]
      ];
      for (var i = 0; i < stops.length - 1; i++) {
        var a = stops[i], b = stops[i + 1];
        if (t <= b[0]) {
          var k = (t - a[0]) / (b[0] - a[0] || 1);
          return 'rgb(' + Math.round(a[1][0] + (b[1][0] - a[1][0]) * k) + ',' +
            Math.round(a[1][1] + (b[1][1] - a[1][1]) * k) + ',' +
            Math.round(a[1][2] + (b[1][2] - a[1][2]) * k) + ')';
        }
      }
      return 'rgb(244,63,94)';
    }

    function angleColor(a) {
      var t = a / 360;
      var stops = [[0, [34, 211, 238]], [0.25, [253, 164, 175]], [0.5, [244, 63, 94]], [0.75, [14, 116, 144]], [1, [34, 211, 238]]];
      for (var i = 0; i < stops.length - 1; i++) {
        var s = stops[i], e = stops[i + 1];
        if (t <= e[0]) {
          var k = (t - s[0]) / (e[0] - s[0] || 1);
          return 'rgb(' + Math.round(s[1][0] + (e[1][0] - s[1][0]) * k) + ',' +
            Math.round(s[1][1] + (e[1][1] - s[1][1]) * k) + ',' +
            Math.round(s[1][2] + (e[1][2] - s[1][2]) * k) + ')';
        }
      }
      return '#22d3ee';
    }

    function compass(a) {
      var dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
      return dirs[Math.round(a / 22.5) % 16];
    }

    function draw() {
      var cw = W / COLS, ch = H / ROWS;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#04121d';
      ctx.fillRect(0, 0, W, H);

      for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
          var f = field(c, r);
          var fill = mode === 'speed' ? ramp(f.v / 2.6) : angleColor(f.a);
          ctx.fillStyle = fill;
          ctx.globalAlpha = mode === 'speed' ? 0.92 : 0.42;
          ctx.fillRect(c * cw + 0.6, r * ch + 0.6, cw - 1.2, ch - 1.2);
          ctx.globalAlpha = 1;
        }
      }

      // direction arrows
      if (mode === 'direction') {
        ctx.strokeStyle = 'rgba(241,245,249,.72)';
        ctx.fillStyle = 'rgba(241,245,249,.72)';
        ctx.lineWidth = 1;
        for (var rr = 0; rr < ROWS; rr++) {
          for (var cc = 0; cc < COLS; cc++) {
            var ff = field(cc, rr);
            var cx = cc * cw + cw / 2, cy = rr * ch + ch / 2;
            var len = Math.min(cw, ch) * 0.34;
            var rad = (ff.a - 90) * Math.PI / 180;
            var ex = cx + Math.cos(rad) * len, ey = cy + Math.sin(rad) * len;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(rad) * len, cy - Math.sin(rad) * len);
            ctx.lineTo(ex, ey);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(ex, ey);
            ctx.lineTo(ex - Math.cos(rad - 0.5) * 4.5, ey - Math.sin(rad - 0.5) * 4.5);
            ctx.lineTo(ex - Math.cos(rad + 0.5) * 4.5, ey - Math.sin(rad + 0.5) * 4.5);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      // drifting particles
      ctx.save();
      for (var p = 0; p < particles.length; p++) {
        var q = particles[p];
        var cx2 = Math.min(COLS - 1, Math.floor(q.x / cw));
        var cy2 = Math.min(ROWS - 1, Math.floor(q.y / ch));
        var fv = field(cx2, cy2);
        if (running) {
          var rad2 = (fv.a - 90) * Math.PI / 180;
          q.x += Math.cos(rad2) * fv.v * 0.55;
          q.y += Math.sin(rad2) * fv.v * 0.55;
          q.life -= 0.002;
        }
        if (q.x < 0 || q.x > W || q.y < 0 || q.y > H || q.life <= 0) {
          q.x = Math.random() * W; q.y = Math.random() * H; q.life = 0.6 + Math.random() * 0.4;
        }
        ctx.fillStyle = 'rgba(241,245,249,' + (0.18 + Math.min(0.5, fv.v * 0.2)) + ')';
        ctx.beginPath();
        ctx.arc(q.x, q.y, 1.1 + fv.v * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // hover / keyboard cursor
      if (hover.on || kbd) {
        var hx = hover.c * cw, hy = hover.r * ch;
        ctx.strokeStyle = '#F1F5F9';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(hx + 1, hy + 1, cw - 2, ch - 2);
        var cur = document.getElementById('heatCursor');
        if (cur) {
          cur.style.display = 'block';
          cur.style.left = hx + 'px';
          cur.style.top = hy + 'px';
          cur.style.width = cw + 'px';
          cur.style.height = ch + 'px';
        }
      } else {
        var cur2 = document.getElementById('heatCursor');
        if (cur2) cur2.style.display = 'none';
      }

      // direction ticks in speed mode for instrument density
      if (mode === 'speed' && W > 560) {
        ctx.strokeStyle = 'rgba(241,245,249,.24)';
        ctx.lineWidth = 1;
        for (var tr = 0; tr < ROWS; tr++) {
          for (var tc = 0; tc < COLS; tc++) {
            var tf = field(tc, tr);
            var tanx = tc * cw + cw / 2, tany = tr * ch + ch / 2;
            var tlen = Math.min(cw, ch) * 0.2;
            var trad = (tf.a - 90) * Math.PI / 180;
            ctx.beginPath();
            ctx.moveTo(tanx - Math.cos(trad) * tlen, tany - Math.sin(trad) * tlen);
            ctx.lineTo(tanx + Math.cos(trad) * tlen, tany + Math.sin(trad) * tlen);
            ctx.stroke();
          }
        }
      }
    }

    function updateReadout() {
      var f = field(hover.c, hover.r);
      var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (readout.cell) readout.cell.textContent = letters[hover.r] + '-' + String(hover.c + 1).padStart(2, '0');
      if (readout.speed) readout.speed.innerHTML = f.v.toFixed(2) + '<small>kn</small>';
      if (readout.dir) readout.dir.textContent = Math.round(f.a) + '° ' + compass(f.a);
      if (readout.sst) readout.sst.textContent = f.sst.toFixed(1) + ' °C';
      if (readout.sub) readout.sub.textContent = (43.9 + (1 - hover.r / (ROWS - 1)) * 0.5).toFixed(3) + '° N  ' + (-69.3 + (hover.c / (COLS - 1)) * 0.6).toFixed(3) + '° W';
      canvas.setAttribute('aria-label', 'Current field cell ' + letters[hover.r] + '-' + String(hover.c + 1).padStart(2, '0') + ': ' + f.v.toFixed(2) + ' knots, setting ' + compass(f.a) + ', sea temperature ' + f.sst.toFixed(1) + ' degrees. Use arrow keys to move.');
    }

    function pointerCell(e) {
      var rect = canvas.getBoundingClientRect();
      var x = e.clientX - rect.left, y = e.clientY - rect.top;
      hover.c = Math.max(0, Math.min(COLS - 1, Math.floor((x / rect.width) * COLS)));
      hover.r = Math.max(0, Math.min(ROWS - 1, Math.floor((y / rect.height) * ROWS)));
      hover.on = true;
      kbd = false;
      wrap.classList.add('is-live');
      updateReadout();
    }

    canvas.addEventListener('pointermove', pointerCell);
    canvas.addEventListener('pointerdown', pointerCell);
    canvas.addEventListener('pointerleave', function () {
      hover.on = false;
      if (!kbd) wrap.classList.remove('is-live');
    });
    canvas.addEventListener('focus', function () { kbd = true; updateReadout(); });
    canvas.addEventListener('blur', function () { kbd = false; });
    canvas.addEventListener('keydown', function (e) {
      var moved = true;
      if (e.key === 'ArrowRight') hover.c = Math.min(COLS - 1, hover.c + 1);
      else if (e.key === 'ArrowLeft') hover.c = Math.max(0, hover.c - 1);
      else if (e.key === 'ArrowDown') hover.r = Math.min(ROWS - 1, hover.r + 1);
      else if (e.key === 'ArrowUp') hover.r = Math.max(0, hover.r - 1);
      else moved = false;
      if (moved) {
        e.preventDefault();
        kbd = true;
        wrap.classList.add('is-live');
        updateReadout();
      }
    });

    document.querySelectorAll('[data-heat-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.dataset.heatMode;
        document.querySelectorAll('[data-heat-mode]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        if (readout.labelL) readout.labelL.textContent = mode === 'speed' ? '0.0 kn — slack' : 'North-setting';
        if (readout.labelR) readout.labelR.textContent = mode === 'speed' ? '2.6 kn — spring flood' : 'South-setting';
        if (readout.scale) {
          readout.scale.style.background = mode === 'speed'
            ? 'linear-gradient(90deg,#072a3b 0%,#0e7490 34%,#22d3ee 62%,#fda4af 84%,#f43f5e 100%)'
            : 'linear-gradient(90deg,#22d3ee 0%,#fda4af 25%,#f43f5e 50%,#0e7490 75%,#22d3ee 100%)';
        }
        draw();
      });
    });

    var pause = document.getElementById('heatPause');
    if (pause) {
      pause.addEventListener('click', function () {
        running = !running;
        pause.setAttribute('aria-pressed', String(!running));
        pause.textContent = running ? 'Pause drift' : 'Resume drift';
      });
    }

    var ro = ('ResizeObserver' in window) ? new ResizeObserver(function () { size(); draw(); }) : null;
    if (ro) ro.observe(canvas);
    else window.addEventListener('resize', function () { size(); draw(); });

    size();
    updateReadout();
    draw();
    if (!reduce) {
      (function loop() {
        t += 0.02;
        draw();
        requestAnimationFrame(loop);
      })();
    }
  }

  /* ====================================================================
     2. ASCII tide-harmonic waveform with reveal
     ==================================================================== */
  var asciiEl = document.getElementById('asciiOut');
  (function () {
    if (!asciiEl) return;
    var parts = [
      { k: 'M2', a: 1.42, p: 0.4, per: 12.42, on: true, w: 1.42 },
      { k: 'S2', a: 0.42, p: 1.9, per: 12.0, on: true, w: 0.42 },
      { k: 'N2', a: 0.28, p: 3.1, per: 12.66, on: true, w: 0.28 },
      { k: 'K1', a: 0.16, p: 0.8, per: 23.93, on: true, w: 0.16 },
      { k: 'O1', a: 0.11, p: 4.2, per: 25.82, on: false, w: 0.11 }
    ];
    var COLS = 72, ROWS = 11;
    var shown = COLS;

    function fitCols() {
      var fig = asciiEl.parentElement;
      if (!fig) return 72;
      var w = fig.clientWidth - 44;
      var fs = parseFloat(window.getComputedStyle(asciiEl).fontSize) || 9;
      return Math.max(32, Math.min(118, Math.floor(w / (fs * 0.6)) - 6));
    }
    var raf2 = null;
    var rangeEl = document.getElementById('asciiRange');
    var domEl = document.getElementById('asciiDominant');

    function heightAt(hour) {
      var sum = 0;
      parts.forEach(function (p) {
        if (!p.on) return;
        sum += p.a * Math.cos((2 * Math.PI * hour) / p.per - p.p);
      });
      return sum;
    }

    function build() {
      var vals = [];
      for (var i = 0; i < COLS; i++) vals.push(heightAt((i / (COLS - 1)) * 24));
      var min = Math.min.apply(null, vals);
      var max = Math.max.apply(null, vals);
      var mid = (min + max) / 2;
      var lines = [];
      for (var r = 0; r < ROWS; r++) lines.push(new Array(COLS).fill(' '));

      var prevRow = null;
      for (var c = 0; c < COLS; c++) {
        var hn = (vals[c] - min) / (max - min || 1);
        var row = Math.round((1 - hn) * (ROWS - 1));
        var prev = vals[Math.max(0, c - 1)];
        var next = vals[Math.min(COLS - 1, c + 1)];
        var slope = next - prev;
        var ch;
        if (Math.abs(slope) < 0.012) ch = (hn > 0.82 || hn < 0.18) ? '-' : '=';
        else if (slope > 0.05) ch = '/';
        else if (slope < -0.05) ch = '\\';
        else ch = slope > 0 ? '/' : '\\';
        lines[row][c] = ch;
        if (prevRow !== null && row !== prevRow) {
          var step = row > prevRow ? 1 : -1;
          for (var rr = prevRow + step; rr !== row; rr += step) {
            if (lines[rr][c] === ' ') lines[rr][c] = '|';
          }
        }
        prevRow = row;
      }

      var gutter = function (ri) {
        var label = '';
        if (ri === 0) label = max.toFixed(1);
        else if (ri === Math.floor((ROWS - 1) / 2)) label = mid.toFixed(1);
        else if (ri === ROWS - 1) label = min.toFixed(1);
        return (label || '').padStart(4, ' ') + ' |';
      };

      var out = lines.map(function (line, ri) {
        var str = gutter(ri);
        for (var k = 0; k < COLS; k++) {
          if (k > shown) { str += ' '; continue; }
          var chr = line[k] || ' ';
          str += chr === '<' ? '&lt;' : chr === '>' ? '&gt;' : chr === '&' ? '&amp;' : chr;
        }
        return str;
      });
      asciiEl.innerHTML = out.join('\n');

      if (rangeEl) rangeEl.textContent = (max - min).toFixed(2) + ' m';
      var active = parts.filter(function (p) { return p.on; });
      var dom = active.slice().sort(function (a, b) { return b.w - a.w; })[0];
      if (domEl) domEl.textContent = dom ? dom.k + ' · ' + dom.a.toFixed(2) + ' m' : '—';
    }

    function reveal() {
      cancelAnimationFrame(raf2);
      if (reduce) { shown = COLS; build(); return; }
      shown = 0;
      var start = performance.now();
      function step(now) {
        var k = Math.min(1, (now - start) / 1500);
        shown = Math.round(k * COLS);
        build();
        if (k < 1) raf2 = requestAnimationFrame(step);
      }
      raf2 = requestAnimationFrame(step);
    }

    document.querySelectorAll('[data-const]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.dataset.const;
        var part = parts.filter(function (p) { return p.k === key; })[0];
        if (!part) return;
        part.on = !part.on;
        btn.setAttribute('aria-pressed', String(part.on));
        reveal();
      });
    });

    var replay = document.getElementById('asciiReplay');
    if (replay) replay.addEventListener('click', reveal);

    var started = false;
    var colsLabel = document.getElementById('asciiCols');
    function noteCols(){ if (colsLabel) colsLabel.textContent = COLS + ' columns'; }
    COLS = fitCols();
    shown = COLS;
    noteCols();
    window.addEventListener('resize', function () {
      var n = fitCols();
      if (n === COLS) return;
      COLS = n;
      shown = COLS;
      noteCols();
      build();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !started) {
          started = true;
          reveal();
        }
      }, { threshold: 0.25 }).observe(asciiEl);
    } else {
      reveal();
    }
  })();

  /* ====================================================================
     3. Lighthouse lens: eyes follow the pointer
     ==================================================================== */
  var lens = document.getElementById('lensBadge');
  if (lens) {
    var stage = lens.closest('.lens-stage') || lens;
    var pupils = lens.querySelectorAll('[data-pupil]');
    var eyes = lens.querySelectorAll('[data-eye]');
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    function moveLens(e) {
      var r = lens.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = e.clientX - cx, dy = e.clientY - cy;
      var max = r.width * 0.055;
      var dist = Math.hypot(dx, dy) || 1;
      var k = Math.min(1, dist / (r.width / 2)) * max;
      var ox = (dx / dist) * k, oy = (dy / dist) * k;
      pupils.forEach(function (p) {
        p.setAttribute('transform', 'translate(' + ox.toFixed(2) + ' ' + oy.toFixed(2) + ')');
      });
    }

    if (fine) {
      stage.addEventListener('pointermove', moveLens);
      stage.addEventListener('pointerleave', function () {
        pupils.forEach(function (p) { p.setAttribute('transform', 'translate(0 0)'); });
      });
    } else {
      stage.addEventListener('pointerdown', moveLens);
    }

    if (!reduce) {
      var blink = function () {
        eyes.forEach(function (eye) { eye.classList.add('is-blink'); });
        setTimeout(function () {
          eyes.forEach(function (eye) { eye.classList.remove('is-blink'); });
        }, 160);
        setTimeout(blink, 3600 + Math.random() * 3600);
      };
      setTimeout(blink, 2400);
    }
  }

  /* ====================================================================
     4. Glossary: tooltip + popover
     ==================================================================== */
  var termDefs = {
    shelfbreak: {
      kicker: 'Bathymetry',
      title: 'Shelf break',
      body: 'The hinge where the continental shelf tips into the slope, usually between 120 and 200 m in the Gulf of Maine. Currents speed up as the water shallows against it, which is why the fishing is good and the moorings are heavy.',
      rows: [['Depth here', '120–200 m'], ['Gradient', '1:18'], ['Survey lines', '7']]
    },
    m2: {
      kicker: 'Harmonics',
      title: 'M2 — principal lunar semidiurnal',
      body: 'The largest tide constituent in Penobscot Bay, driven by the moon passing overhead every 12 h 25 min. Take M2 out of the record and what is left is mostly weather and the shape of the bay.',
      rows: [['Period', '12.4206 h'], ['Amplitude', '1.42 m'], ['Share of range', '58%']]
    },
    adcp: {
      kicker: 'Instrument',
      title: 'ADCP',
      body: 'Acoustic Doppler Current Profiler. It sends a pulse up the water column and listens for the Doppler shift from particles drifting with the tide, returning a velocity profile in one-metre bins.',
      rows: [['Frequency', '600 kHz'], ['Bins', '1 m × 38'], ['Deployment', 'Seabed frame']]
    }
  };

  var tip = document.createElement('div');
  tip.className = 'tip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = false;
  document.body.appendChild(tip);

  var pop = document.createElement('div');
  pop.className = 'pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-modal', 'false');
  pop.hidden = false;
  document.body.appendChild(pop);

  var activeTerm = null;
  var fine2 = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function place(el, anchor, offset) {
    var r = anchor.getBoundingClientRect();
    var w = el.offsetWidth, h = el.offsetHeight;
    var left = r.left + r.width / 2 - w / 2 + window.scrollX;
    var top = r.bottom + offset + window.scrollY;
    if (left < 12 + window.scrollX) left = 12 + window.scrollX;
    if (left + w > window.innerWidth - 12 + window.scrollX) left = window.innerWidth - 12 - w + window.scrollX;
    if (r.bottom + offset + h > window.innerHeight) top = r.top - h - offset + window.scrollY;
    el.style.left = left + 'px';
    el.style.top = top + 'px';
  }

  document.querySelectorAll('.term').forEach(function (term) {
    var def = termDefs[term.dataset.term];
    if (!def) return;

    term.setAttribute('tabindex', '0');
    term.setAttribute('role', 'button');
    term.setAttribute('aria-label', def.title + ' — open definition');

    if (fine2) {
      term.addEventListener('pointerenter', function () {
        tip.textContent = def.kicker + ' · ' + def.title;
        tip.classList.add('is-on');
        place(tip, term, 8);
      });
      term.addEventListener('pointerleave', function () {
        tip.classList.remove('is-on');
      });
    }

    term.addEventListener('click', function () {
      if (activeTerm === term) { closePop(); return; }
      openPop(term, def);
    });
    term.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPop(term, def);
      }
    });
  });

  function openPop(term, def) {
    tip.classList.remove('is-on');
    activeTerm = term;
    pop.innerHTML = '<button class="pop-close" type="button" aria-label="Close definition">' +
      '<svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" stroke-width="1.6"/></svg></button>' +
      '<span class="mono">' + def.kicker + '</span><h4>' + def.title + '</h4><p>' + def.body + '</p>' +
      '<dl>' + def.rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>';
    pop.classList.add('is-on');
    place(pop, term, 12);
    pop.querySelector('.pop-close').addEventListener('click', closePop);
    var btn = pop.querySelector('.pop-close');
    if (btn) btn.focus({ preventScroll: true });
  }

  function closePop() {
    pop.classList.remove('is-on');
    if (activeTerm) activeTerm.focus({ preventScroll: true });
    activeTerm = null;
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && pop.classList.contains('is-on')) closePop();
  });
  document.addEventListener('click', function (e) {
    if (!pop.classList.contains('is-on')) return;
    if (pop.contains(e.target)) return;
    if (e.target.closest && e.target.closest('.term')) return;
    closePop();
  });
  window.addEventListener('scroll', function () {
    if (pop.classList.contains('is-on') && activeTerm) place(pop, activeTerm, 12);
    tip.classList.remove('is-on');
  }, { passive: true });

  /* ====================================================================
     5. Survey vessel carousel
     ==================================================================== */
  var car = document.querySelector('.car-viewport');
  if (car) {
    var track = car.querySelector('.car-track');
    var cards = Array.prototype.slice.call(track.children);
    var prev = document.getElementById('carPrev');
    var next = document.getElementById('carNext');
    var countEl = document.getElementById('carCount');
    var dotsEl = document.getElementById('carDots');
    var index = 0;

    function perView() {
      if (window.innerWidth <= 620) return 1;
      if (window.innerWidth <= 900) return 2;
      return 3;
    }
    function maxIndex() { return Math.max(0, cards.length - perView()); }

    function layout() {
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 20;
      var w = car.clientWidth;
      var pv = perView();
      var cardW = (w - gap * (pv - 1)) / pv;
      cards.forEach(function (c) {
        c.style.flexBasis = cardW + 'px';
      });
      index = Math.min(index, maxIndex());
      track.style.transform = 'translateX(' + (-(index * (cardW + gap))).toFixed(1) + 'px)';
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === maxIndex();
      if (countEl) countEl.innerHTML = '<b>' + String(index + 1).padStart(2, '0') + '</b> / ' + String(maxIndex() + 1).padStart(2, '0');
      if (dotsEl) {
        dotsEl.innerHTML = '';
        for (var i = 0; i <= maxIndex(); i++) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
          if (i === index) b.setAttribute('aria-current', 'true');
          b.addEventListener('click', function (n) {
            return function () { index = n; layout(); };
          }(i));
          dotsEl.appendChild(b);
        }
      }
    }

    if (prev) prev.addEventListener('click', function () { if (index > 0) { index--; layout(); } });
    if (next) next.addEventListener('click', function () { if (index < maxIndex()) { index++; layout(); } });

    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' && index < maxIndex()) { e.preventDefault(); index++; layout(); }
      if (e.key === 'ArrowLeft' && index > 0) { e.preventDefault(); index--; layout(); }
    });

    var startX = null;
    car.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    car.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) < 40) return;
      if (dx < 0 && index < maxIndex()) index++;
      else if (dx > 0 && index > 0) index--;
      layout();
    });

    window.addEventListener('resize', layout);
    layout();
    setTimeout(layout, 250);
  }
})();
