/* Morita Kiln & Ceramics — scroll-driven firing curve + clay cross-section */
(function () {
  'use strict';
  var M = window.Morita;
  var hero = document.querySelector('[data-hero]');
  if (!hero || !M) return;

  var sticky = hero.querySelector('.hero-sticky');
  var cv = hero.querySelector('[data-hero-canvas]');
  var plotEl = hero.querySelector('[data-hero-plot]');
  var sectEl = hero.querySelector('[data-hero-sect]');
  var timeEl = hero.querySelector('[data-instr-time]');
  var tempEl = hero.querySelector('[data-instr-temp]');
  var coneEl = hero.querySelector('[data-instr-cone]');

  /* ---- firing curve (hours from strike) ---- */
  var PTS = [
    [0, 18], [4, 55], [8, 120], [12, 210], [16, 360], [20, 560], [24, 760],
    [28, 920], [32, 1020], [38, 1090], [44, 1150], [50, 1210], [54, 1260],
    [57, 1290], [60, 1300], [64, 1288], [68, 1190], [72, 1010], [76, 720],
    [80, 430], [85, 180], [92, 42]
  ];
  var CONES = [
    { c: '06', t: 1000 }, { c: '04', t: 1080 }, { c: '1', t: 1150 },
    { c: '6', t: 1230 }, { c: '10', t: 1300 }
  ];
  var TOTAL = 92, MAXT = 1400;

  function tempAt(h) {
    var i = 0;
    while (i < PTS.length - 2 && h > PTS[i + 1][0]) i++;
    var p1 = PTS[i], p2 = PTS[i + 1];
    var p0 = PTS[i - 1] || p1, p3 = PTS[i + 2] || p2;
    var dt = p2[0] - p1[0];
    var u = M.clamp((h - p1[0]) / dt, 0, 1);
    var m1 = ((p2[1] - p0[1]) / ((p2[0] - p0[0]) || 1)) * dt;
    var m2 = ((p3[1] - p1[1]) / ((p3[0] - p1[0]) || 1)) * dt;
    var u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p1[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[1] + (u3 - u2) * m2;
  }

  var SIZE = 0;
  function rel(el) {
    var a = el.getBoundingClientRect();
    var b = cv.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
  }

  function layout() {
    var r = sticky.getBoundingClientRect();
    if (!r.width) return;
    SIZE = M.fitCanvas(cv, r.width, r.height);
  }

  function drawSectionColumn(ctx, box, temp, f) {
    var hv = M.clamp((temp - 20) / 1280, 0, 1);
    var body = M.mix('#C3CFC8', '#48423A', hv * 0.92);
    var slip = M.mix('#D3DCD5', '#7A7264', hv);
    var glaze = M.mix('#B7C3BD', '#A89453', hv);
    var ashc = M.mix('#CBD4CD', '#4A4630', hv);

    var colW = Math.min(84, Math.max(52, box.w * 0.34));
    var colX = box.x + box.w - colW;
    var colH = Math.min(box.h * 0.72, 320);
    var colY = box.y + box.h * 0.5 - colH * 0.5 + 18;

    var wBody = 0.56, wSlip = 0.055, wGlaze = 0.13 + 0.1 * f, wAsh = 0.04 + 0.05 * f;
    var sum = wBody + wSlip + wGlaze + wAsh;
    var layers = [
      { k: 'BODY', c: body, w: wBody / sum, mm: '6.0' },
      { k: 'SLIP', c: slip, w: wSlip / sum, mm: '0.4' },
      { k: 'ASH GLAZE', c: glaze, w: wGlaze / sum, mm: (0.4 + 1.1 * f).toFixed(1) },
      { k: 'FLY ASH', c: ashc, w: wAsh / sum, mm: (0.5 * f).toFixed(1) }
    ];

    /* column body */
    ctx.save();
    var y = colY + colH;
    layers.forEach(function (L) {
      var hh = L.w * colH;
      y -= hh;
      ctx.fillStyle = L.c;
      ctx.fillRect(colX, y, colW, hh);
      /* label + leader */
      ctx.font = '9px "Commit Mono", monospace';
      ctx.fillStyle = '#93A9AA';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(L.k, colX - 12, y + hh / 2);
      ctx.fillStyle = 'rgba(147,169,170,0.55)';
      ctx.fillRect(colX - 8, Math.round(y + hh / 2), 8, 1);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#6E8482';
      ctx.font = '8.5px "Commit Mono", monospace';
      /* thickness on the right, inside */
    });
    ctx.restore();

    /* glaze gloss */
    var gy = colY + colH * (1 - (wBody + wSlip) / sum);
    var gh = colH * wGlaze / sum;
    var gl = ctx.createLinearGradient(colX, 0, colX + colW, 0);
    gl.addColorStop(0, 'rgba(255,255,255,0.18)');
    gl.addColorStop(0.5, 'rgba(255,255,255,0.02)');
    gl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gl;
    ctx.fillRect(colX, gy - gh, colW, gh);

    /* edges */
    ctx.strokeStyle = 'rgba(16,21,34,0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(colX + 0.5, colY + 0.5, colW - 1, colH - 1);
  }

  function drawSectionStrip(ctx, box, temp, f) {
    var hv = M.clamp((temp - 20) / 1280, 0, 1);
    var body = M.mix('#C3CFC8', '#48423A', hv * 0.92);
    var slip = M.mix('#D3DCD4', '#7A7264', hv);
    var glaze = M.mix('#B7C3BD', '#A89453', hv);
    var ashc = M.mix('#CBD4CD', '#4A4630', hv);

    var y = box.y + 14;
    var h = Math.max(12, box.h - 14);
    var x = box.x;
    var w = box.w;
    var segs = [
      { k: 'BODY', c: body, w: 0.42 },
      { k: 'SLIP', c: slip, w: 0.07 },
      { k: 'GLAZE', c: glaze, w: 0.30 },
      { k: 'ASH', c: ashc, w: 0.21 }
    ];
    ctx.save();
    ctx.font = '8px "Commit Mono", monospace';
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    var cx = x;
    segs.forEach(function (s, i) {
      var sw = w * s.w;
      ctx.fillStyle = 'rgba(167,188,188,0.75)';
      ctx.fillText(s.k, cx + (i === 0 ? 0 : 3), y - 4 - (i % 2) * 9);
      ctx.fillStyle = s.c;
      ctx.globalAlpha = i === 3 ? (0.35 + 0.65 * f) : 1;
      ctx.fillRect(cx, y, sw, h);
      ctx.globalAlpha = 1;
      if (i < 3) {
        ctx.fillStyle = 'rgba(26,35,58,0.9)';
        ctx.fillRect(cx + sw - 1, y, 1, h);
      }
      cx += sw;
    });
    ctx.restore();
  }

  function draw(f) {
    if (!SIZE) return;
    var ctx = SIZE.ctx, W = SIZE.w, H = SIZE.h;
    ctx.clearRect(0, 0, W, H);

    var plot = rel(plotEl);
    var wide = plot.w > 640;

    var colSpace = wide ? Math.min(250, plot.w * 0.24) : 0;
    var x0 = plot.x + 30;
    var x1 = plot.x + plot.w - (wide ? colSpace : 8);
    var y0 = plot.y + plot.h - 24;
    var y1 = plot.y + 16;

    var X = function (h) { return x0 + (h / TOTAL) * (x1 - x0); };
    var Y = function (t) { return y0 - (t / MAXT) * (y0 - y1); };

    /* reduction windows */
    ctx.save();
    ctx.fillStyle = 'rgba(234,88,12,0.055)';
    ctx.fillRect(X(22), y1, X(30) - X(22), y0 - y1);
    ctx.fillRect(X(34), y1, X(60) - X(34), y0 - y1);
    ctx.fillStyle = 'rgba(234,88,12,0.5)';
    ctx.fillRect(X(22), y1, X(30) - X(22), 1);
    ctx.fillRect(X(34), y1, X(60) - X(34), 1);
    ctx.restore();

    /* cone rules */
    ctx.save();
    ctx.font = '9px "Commit Mono", monospace';
    ctx.textBaseline = 'middle';
    CONES.forEach(function (c) {
      var cy = Y(c.t);
      ctx.strokeStyle = 'rgba(167,188,188,0.20)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0 + 26, cy);
      ctx.lineTo(x1, cy);
      ctx.stroke();
      ctx.fillStyle = '#8AA3A4';
      ctx.textAlign = 'left';
      ctx.fillText(c.c, plot.x + 2, cy);
      ctx.fillStyle = 'rgba(138,163,164,0.5)';
      ctx.fillRect(plot.x + 19, Math.round(cy), 6, 1);
    });
    ctx.restore();

    /* baseline + time ticks */
    ctx.save();
    ctx.strokeStyle = 'rgba(167,188,188,0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y0);
    ctx.stroke();
    ctx.font = '9px "Commit Mono", monospace';
    ctx.fillStyle = '#8AA3A4';
    ctx.textBaseline = 'top';
    [0, 24, 48, 72, 92].forEach(function (h) {
      var tx = X(h);
      ctx.fillStyle = 'rgba(167,188,188,0.35)';
      ctx.fillRect(Math.round(tx), y0, 1, 5);
      ctx.fillStyle = '#8AA3A4';
      ctx.textAlign = h === 0 ? 'left' : (h === 92 ? 'right' : 'center');
      ctx.fillText(h === 0 ? '0 h' : (h === 92 ? '92 h' : h + ''), tx, y0 + 9);
    });
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(167,188,188,0.7)';
    ctx.fillText('\u00b0C', plot.x, plot.y + 2);
    ctx.restore();

    /* sealed marker */
    var sx = X(60);
    ctx.save();
    ctx.strokeStyle = 'rgba(234,88,12,0.4)';
    ctx.beginPath();
    ctx.moveTo(sx, Y(1300) - 6);
    ctx.lineTo(sx, y0);
    ctx.stroke();
    ctx.fillStyle = '#C98A63';
    ctx.font = '9px "Commit Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('door sealed', sx - 6, Y(1300) - 10);
    ctx.restore();

    /* the curve */
    var N = 220;
    var curH = TOTAL * f;
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    /* full path, faint */
    ctx.beginPath();
    for (var i = 0; i <= N; i++) {
      var h = (i / N) * TOTAL;
      var px = X(h), py = Y(tempAt(h));
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = 'rgba(220,232,228,0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    /* travelled path */
    var M2 = Math.max(2, Math.round(N * f));
    ctx.beginPath();
    for (var j = 0; j <= M2; j++) {
      var h2 = (j / M2) * curH;
      var qx = X(h2), qy = Y(tempAt(h2));
      if (j === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    ctx.strokeStyle = '#D5E7E1';
    ctx.lineWidth = 2;
    ctx.shadowColor = 'rgba(213,231,225,0.35)';
    ctx.shadowBlur = 8;
    ctx.stroke();
    ctx.shadowBlur = 0;

    /* tip */
    var tipX = X(curH), tipY = Y(tempAt(curH));
    ctx.beginPath();
    ctx.arc(tipX, tipY, 9, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(234,88,12,0.16)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(tipX, tipY, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = '#EA580C';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(tipX, tipY, 6.4, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(234,88,12,0.55)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    /* cross-section */
    if (wide) {
      drawSectionColumn(ctx, { x: plot.x + plot.w - colSpace, y: plot.y, w: colSpace - 6, h: plot.h }, tempAt(curH), f);
    } else {
      var sect = rel(sectEl);
      drawSectionStrip(ctx, sect, tempAt(curH), f);
    }

    /* legend */
    ctx.save();
    ctx.font = '9px "Commit Mono", monospace';
    ctx.fillStyle = '#7E9394';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(234,88,12,0.55)';
    ctx.fillRect(x1 - 68, plot.y + 2, 9, 6);
    ctx.fillStyle = '#7E9394';
    ctx.fillText('reduction', x1, plot.y - 1);
    ctx.textAlign = 'left';
    ctx.restore();
  }

  var lastF = -1;
  function state() {
    var r = hero.getBoundingClientRect();
    var total = r.height - window.innerHeight;
    var f = total > 4 ? M.clamp(-r.top / total, 0, 1) : 1;
    if (M.reduced) f = 1;
    return f;
  }

  function render() {
    var f = state();
    draw(f);
    if (f !== lastF) {
      lastF = f;
      var hours = TOTAL * f;
      var t = tempAt(hours);
      var cone = '\u2014';
      for (var i = CONES.length - 1; i >= 0; i--) {
        if (t >= CONES[i].t - 12) { cone = CONES[i].c; break; }
      }
      var hot = t > 900;
      if (timeEl) timeEl.textContent = Math.round(hours) + ' h';
      if (tempEl) {
        tempEl.innerHTML = Math.round(t).toLocaleString('en-US') + '<span class="unit">&deg;C</span>';
        tempEl.classList.toggle('is-hot', hot);
      }
      if (coneEl) coneEl.textContent = cone;
      hero.classList.toggle('is-fired', f > 0.985);
    }
  }

  var raf = null;
  function queue() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = null; render(); });
  }

  M.watchSize(sticky, function () { layout(); render(); });
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  layout();
  render();
})();
