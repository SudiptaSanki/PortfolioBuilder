/* Taro Acoustics · blueprint grid: expandable acoustic cells + Canvas 2D readout. */
(function () {
  'use strict';

  var grid = document.getElementById('bp-grid');
  if (!grid) return;

  var cells = Array.prototype.slice.call(grid.querySelectorAll('.bp-cell'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var pinned = cells.filter(function (c) { return c.getAttribute('data-open') === 'true'; })[0] || null;
  var raf = 0;
  var start = 0;

  var CFG = {
    hall:    { rt: 0.42, cycles: 26, amp: 0.86 },
    cistern: { rt: 8.60, cycles: 15, amp: 1.0 },
    gallery: { rt: 0.90, cycles: 22, amp: 0.9 },
    chamber: { rt: 0.28, cycles: 30, amp: 0.78 },
    stair:   { rt: 2.40, cycles: 18, amp: 0.94 },
    court:   { rt: 1.60, cycles: 20, amp: 0.9 }
  };

  function cellName(cell) { return cell.getAttribute('data-cell'); }

  function canvasOf(cell) { return cell.querySelector('canvas[data-wave]'); }

  function sizeCanvas(canvas) {
    var r = canvas.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.round(r.width * dpr);
    var h = Math.round(r.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    return true;
  }

  function drawCell(canvas, name, t) {
    if (!sizeCanvas(canvas)) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var ctx = canvas.getContext('2d');
    var w = canvas.width / dpr;
    var h = canvas.height / dpr;
    var cfg = CFG[name] || CFG.hall;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    /* grid */
    ctx.strokeStyle = 'rgba(233,238,242,0.07)';
    ctx.lineWidth = 1;
    for (var gx = 0; gx < w; gx += 34) {
      ctx.beginPath();
      ctx.moveTo(Math.round(gx) + 0.5, 0);
      ctx.lineTo(Math.round(gx) + 0.5, h);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(233,238,242,0.16)';
    ctx.beginPath();
    ctx.moveTo(0, Math.round(h / 2) + 0.5);
    ctx.lineTo(w, Math.round(h / 2) + 0.5);
    ctx.stroke();

    var mid = h / 2;
    var span = w;
    var t0 = t / 1000;

    /* envelope and filled trace */
    ctx.beginPath();
    ctx.moveTo(0, mid);
    var pts = [];
    for (var x = 0; x <= span; x += 1.2) {
      var u = x / span;
      var env = Math.exp(-5.2 * u) * cfg.amp;
      var osc = Math.sin(u * Math.PI * 2 * cfg.cycles - t0 * 1.4) * 0.62
              + Math.sin(u * Math.PI * 2 * cfg.cycles * 2.31 + 1.2) * 0.2
              + Math.sin(u * Math.PI * 2 * 3.1 + 0.4) * 0.1;
      /* early reflections */
      var refl = 0;
      [0.03, 0.075, 0.128].forEach(function (d) {
        refl += Math.exp(-Math.pow((u - d) * 46, 2)) * 0.34 * Math.sin((u - d) * 240);
      });
      var v = mid + (osc * env + refl * Math.exp(-2.4 * u)) * (h * 0.42);
      pts.push([x, v]);
      ctx.lineTo(x, v);
    }
    ctx.lineTo(span, mid);
    ctx.closePath();
    ctx.fillStyle = 'rgba(20,158,117,0.14)';
    ctx.fill();

    ctx.beginPath();
    pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
    ctx.strokeStyle = 'rgba(127,227,196,0.9)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    /* decay envelope */
    ctx.beginPath();
    for (var ex = 0; ex <= span; ex += 4) {
      var eu = ex / span;
      var ey = mid - Math.exp(-5.2 * eu) * cfg.amp * h * 0.42;
      if (ex === 0) ctx.moveTo(ex, ey); else ctx.lineTo(ex, ey);
    }
    ctx.strokeStyle = 'rgba(233,238,242,0.22)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    /* rt60 marker: where the trace has fallen 60 dB */
    var rx = Math.min(span, span * 0.92);
    ctx.strokeStyle = 'rgba(181,62,36,0.55)';
    ctx.beginPath();
    ctx.moveTo(rx, 4);
    ctx.lineTo(rx, h - 4);
    ctx.stroke();

    if (reduce) return;

    /* playhead */
    var ph = ((t % 2600) / 2600) * span;
    ctx.strokeStyle = 'rgba(204,78,49,0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ph, 2);
    ctx.lineTo(ph, h - 2);
    ctx.stroke();
    ctx.fillStyle = '#cc4e31';
    ctx.beginPath();
    ctx.arc(ph, mid, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  function stopLoop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function loop(ts) {
    var cell = cells.filter(function (c) { return c.getAttribute('data-open') === 'true'; })[0];
    if (!cell) { stopLoop(); return; }
    if (!start) start = ts;
    var canvas = canvasOf(cell);
    if (!canvas) { stopLoop(); return; }
    drawCell(canvas, cellName(cell), ts - start);
    raf = requestAnimationFrame(loop);
  }

  function startLoop() {
    stopLoop();
    start = 0;
    if (reduce) {
      var cell = cells.filter(function (c) { return c.getAttribute('data-open') === 'true'; })[0];
      var canvas = cell && canvasOf(cell);
      if (canvas) drawCell(canvas, cellName(cell), 0);
      return;
    }
    raf = requestAnimationFrame(loop);
  }

  function openCell(cell, focusIt) {
    cells.forEach(function (c) {
      if (c === cell) return;
      if (c.getAttribute('data-open') === 'true') {
        c.setAttribute('data-open', 'false');
        var b = c.querySelector('.cell-hit');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
    var wasOpen = cell.getAttribute('data-open') === 'true';
    cell.setAttribute('data-open', 'true');
    var btn = cell.querySelector('.cell-hit');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    var det = cell.querySelector('.cell-detail');
    if (det) det.setAttribute('aria-hidden', 'false');
    grid.setAttribute('data-active', cellName(cell));
    if (!wasOpen) {
      window.setTimeout(startLoop, reduce ? 0 : 470);
      window.setTimeout(startLoop, 60);
    }
    if (focusIt) {
      var det = cell.querySelector('.cell-detail');
      if (det) det.setAttribute('tabindex', '-1');
    }
  }

  function closeCell(cell) {
    cell.setAttribute('data-open', 'false');
    var btn = cell.querySelector('.cell-hit');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    var det = cell.querySelector('.cell-detail');
    if (det) det.setAttribute('aria-hidden', 'true');
    stopLoop();
  }

  cells.forEach(function (cell) {
    var btn = cell.querySelector('.cell-hit');
    if (!btn) return;

    btn.addEventListener('click', function () {
      if (pinned === cell) {
        pinned = null;
        closeCell(cell);
      } else {
        pinned = cell;
        openCell(cell);
      }
    });

    if (canHover) {
      var leaveTimer = 0;
      var enterTimer = 0;
      cell.addEventListener('pointerenter', function () {
        if (pinned) return;
        window.clearTimeout(leaveTimer);
        window.clearTimeout(enterTimer);
        enterTimer = window.setTimeout(function () { openCell(cell); }, 220);
      });
      cell.addEventListener('pointerleave', function () {
        window.clearTimeout(enterTimer);
        if (pinned === cell) return;
        leaveTimer = window.setTimeout(function () { closeCell(cell); }, 380);
      });
    }

    cell.addEventListener('focusin', function () {
      if (pinned && pinned !== cell) return;
      openCell(cell);
    });
    cell.addEventListener('focusout', function (e) {
      if (pinned === cell) return;
      if (cell.contains(e.relatedTarget)) return;
      closeCell(cell);
    });
  });

  /* keep the live trace sharp after resize or font swap */
  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(startLoop, 180);
  });

  if (pinned) openCell(pinned);
  window.setTimeout(startLoop, 320);
})();
