/* Linden Civic Observatory — isometric sensor map.
   Terrain is drawn once to an offscreen canvas; the live layer redraws the
   station markers, the selected catchment and hover state. */

(function () {
  var canvas = document.getElementById('sensorMap');
  if (!canvas || !window.LINDEN) return;

  var host = canvas.parentElement;
  var ctx = canvas.getContext('2d');
  var terrain = document.createElement('canvas');
  var tctx = terrain.getContext('2d');

  var N = 46;
  var grid = [];
  var river = window.LINDEN.river;
  var stations = window.LINDEN.stations.filter(function (s) {
    return window.LINDEN.onMap.indexOf(s.id) > -1;
  });

  var TW = 40, TH = 22, HGT = 1, cx = 0, cy = 0, dpr = 1;
  var W = 0, H = 0;
  var hovered = null;
  var selected = stations[0] ? stations[0].id : null;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nodes = {};
  var tip = document.querySelector('.hero-tip');
  var compact = false;
  var narrow = false;

  /* ---------- terrain maths ---------- */

  function hash2(i, j) {
    var n = (i * 374761393 + j * 668265263 + 1013904223) | 0;
    n = (n ^ (n >> 13)) * 1274126177;
    n = n ^ (n >> 16);
    return ((n >>> 0) % 10000) / 10000;
  }

  function vnoise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y);
    var xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf);
    var v = yf * yf * (3 - 2 * yf);
    var a = hash2(xi, yi), b = hash2(xi + 1, yi);
    var c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
    return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
  }

  function fbm(x, y) {
    return 0.55 * vnoise(x * 0.105, y * 0.105) +
           0.28 * vnoise(x * 0.23 + 7.2, y * 0.23 + 3.1) +
           0.17 * vnoise(x * 0.48 + 2.4, y * 0.48 + 9.5);
  }

  function segDist(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay;
    var len = dx * dx + dy * dy;
    var t = len ? ((px - ax) * dx + (py - ay) * dy) / len : 0;
    t = Math.max(0, Math.min(1, t));
    var qx = ax + t * dx, qy = ay + t * dy;
    return Math.hypot(px - qx, py - qy);
  }

  function riverDistance(px, py) {
    var best = 1e9;
    for (var i = 0; i < river.length - 1; i++) {
      var d = segDist(px, py, river[i][0], river[i][1], river[i + 1][0], river[i + 1][1]);
      if (d < best) best = d;
    }
    return best;
  }

  function buildGrid() {
    var raw = [];
    var min = 1e9, max = -1e9;
    for (var j = 0; j < N; j++) {
      var row = [];
      for (var i = 0; i < N; i++) {
        var e = fbm(i + 4, j + 4);
        var dx = i - 4, dy = j - 4;
        e += 0.26 * Math.exp(-(dx * dx + dy * dy) / 46);
        var d = riverDistance(i, j);
        e -= 0.19 * Math.exp(-(d * d) / 5.2);
        row.push(e);
        if (e < min) min = e;
        if (e > max) max = e;
      }
      raw.push(row);
    }
    grid = raw.map(function (row) {
      return row.map(function (e) { return (e - min) / (max - min); });
    });
  }

  function elevAt(i, j) {
    i = Math.max(0, Math.min(N - 1, i));
    j = Math.max(0, Math.min(N - 1, j));
    return grid[j][i];
  }

  function isoX(gx, gy) { return cx + (gx - gy) * TW / 2; }
  function isoY(gx, gy, e) { return cy + (gx + gy) * TH / 2 - (e || 0) * HGT; }

  function mix(a, b, t) {
    var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    var ar = pa >> 16, ag = (pa >> 8) & 255, ab = pa & 255;
    var br = pb >> 16, bg = (pb >> 8) & 255, bb = pb & 255;
    var r = Math.round(ar + (br - ar) * t);
    var g = Math.round(ag + (bg - ag) * t);
    var bl = Math.round(ab + (bb - ab) * t);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }

  function terrainColor(e, shade) {
    var t = Math.max(0, Math.min(1, e * 0.86 + (shade || 0)));
    return mix('#061b17', '#2e6b55', t);
  }

  /* ---------- layout ---------- */

  function stationBounds() {
    var dMin = 1e9, dMax = -1e9, sMin = 1e9, sMax = -1e9;
    stations.forEach(function (s) {
      var d = s.grid[0] - s.grid[1], sum = s.grid[0] + s.grid[1];
      if (d < dMin) dMin = d;
      if (d > dMax) dMax = d;
      if (sum < sMin) sMin = sum;
      if (sum > sMax) sMax = sum;
    });
    return { dMin: dMin, dMax: dMax, sMin: sMin, sMax: sMax };
  }

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = host.clientWidth;
    H = host.clientHeight;
    if (!W || !H) return;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';

    compact = W < 720;
    narrow = W < 1180;
    var copy = document.querySelector('.hero-copy');
    var conEl = document.querySelector('.console');
    var safeLeft = 0, safeRight = W, safeTop = 0, safeBottom = H;

    if (!compact && copy && conEl) {
      var hr = host.getBoundingClientRect();
      var cr = copy.getBoundingClientRect();
      var nr = conEl.getBoundingClientRect();
      safeLeft = Math.max(0, cr.right - hr.left + 26);
      safeTop = 84;
      safeBottom = Math.max(260, nr.top - hr.top - 18);
    }

    TW = compact ? Math.max(20, Math.min(30, W / 14)) : Math.max(30, Math.min(56, W / 30));
    TH = TW * 0.54;
    HGT = TW * 0.62;

    var b = stationBounds();

    if (compact) {
      cx = W / 2 - ((b.dMin + b.dMax) / 2) * TW / 2;
      cy = H / 2 - ((b.sMin + b.sMax) / 2) * TH / 2 + HGT * 0.3;
    } else {
      var availW = Math.max(220, safeRight - safeLeft);
      var availH = Math.max(240, safeBottom - safeTop);
      var needW = (b.dMax - b.dMin) * TW / 2;
      var needH = (b.sMax - b.sMin) * TH / 2;
      if (needW > availW) {
        TW *= availW / needW;
        TH = TW * 0.54; HGT = TW * 0.62;
        needW = (b.dMax - b.dMin) * TW / 2;
        needH = (b.sMax - b.sMin) * TH / 2;
      }
      if (needH > availH) {
        TW *= availH / needH;
        TH = TW * 0.54; HGT = TW * 0.62;
      }
      cx = safeLeft + 36 - b.dMin * TW / 2;
      cy = safeTop + 34 - b.sMin * TH / 2 + HGT * 0.3;
    }

    terrain.width = canvas.width;
    terrain.height = canvas.height;
    tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawTerrain();
    positionNodes();
    draw();
  }

  /* ---------- static terrain ---------- */

  function tile(i, j, e) {
    var x = isoX(i, j);
    var y = isoY(i, j, e);
    var shade = Math.max(-0.06, Math.min(0.1, (elevAt(i - 1, j - 1) - e) * 1.1));
    tctx.beginPath();
    tctx.moveTo(x, y - TH / 2);
    tctx.lineTo(x + TW / 2, y);
    tctx.lineTo(x, y + TH / 2);
    tctx.lineTo(x - TW / 2, y);
    tctx.closePath();
    tctx.fillStyle = terrainColor(e, shade);
    tctx.fill();

    var band = Math.floor(e * 11);
    var up = Math.floor(elevAt(i - 1, j) * 11);
    var right = Math.floor(elevAt(i, j - 1) * 11);
    if (band !== up || band !== right) {
      tctx.strokeStyle = 'rgba(108, 168, 148, 0.17)';
      tctx.lineWidth = 1;
      tctx.stroke();
    }
  }

  function drawTerrain() {
    tctx.clearRect(0, 0, W, H);

    var i, j;
    for (j = 0; j < N; j++) {
      for (i = 0; i < N; i++) tile(i, j, grid[j][i]);
    }

    /* river banks then water */
    tctx.save();
    tctx.lineJoin = 'round';
    tctx.lineCap = 'round';
    tctx.beginPath();
    river.forEach(function (p, k) {
      var x = isoX(p[0], p[1]);
      var y = isoY(p[0], p[1], riverElev(p));
      if (k === 0) tctx.moveTo(x, y);
      else tctx.lineTo(x, y);
    });
    tctx.strokeStyle = '#123c4b';
    tctx.lineWidth = Math.max(7, TW * 0.2);
    tctx.stroke();
    tctx.strokeStyle = '#235f78';
    tctx.lineWidth = Math.max(3.4, TW * 0.095);
    tctx.stroke();
    tctx.strokeStyle = '#2f7695';
    tctx.lineWidth = Math.max(1, TW * 0.026);
    tctx.stroke();
    tctx.restore();

    /* roads: two thin lines through the town */
    tctx.save();
    tctx.strokeStyle = 'rgba(58, 105, 92, 0.5)';
    tctx.lineWidth = 1.2;
    var roads = [
      [[11, 8], [12.4, 11.6], [13.6, 14.4], [15, 17.2]],
      [[8.5, 13.4], [12, 12.6], [16, 12], [19.5, 13], [22, 16]],
      [[15, 17.2], [19, 18.6], [23, 21], [27, 24.4]]
    ];
    roads.forEach(function (r) {
      tctx.beginPath();
      r.forEach(function (p, k) {
        var x = isoX(p[0], p[1]);
        var y = isoY(p[0], p[1], elevAt(Math.round(p[0]), Math.round(p[1])));
        if (k === 0) tctx.moveTo(x, y); else tctx.lineTo(x, y);
      });
      tctx.stroke();
    });
    tctx.restore();

    /* town blocks */
    var blocks = [
      [12.1, 10.6, 0.9], [12.9, 11.4, 1.3], [13.8, 10.9, 0.8], [13.2, 12.2, 1.6],
      [14.2, 11.8, 1.1], [14.6, 12.9, 0.9], [12.4, 12.6, 0.7], [15.2, 11.4, 1.4],
      [11.6, 11.8, 0.6], [13.6, 13.4, 1.0], [15.8, 12.6, 0.8], [14.9, 13.8, 0.7]
    ].sort(function (a, b) { return (a[0] + a[1]) - (b[0] + b[1]); });

    blocks.forEach(function (b) {
      var gx = b[0], gy = b[1];
      var e = elevAt(Math.round(gx), Math.round(gy));
      var hgt = 9 + b[2] * 13;
      var x = isoX(gx, gy), y = isoY(gx, gy, e);
      var wq = TW * 0.24, hq = TH * 0.24;
      tctx.beginPath();
      tctx.moveTo(x, y - hgt - hq);
      tctx.lineTo(x + wq, y - hgt);
      tctx.lineTo(x, y - hgt + hq);
      tctx.lineTo(x - wq, y - hgt);
      tctx.closePath();
      tctx.fillStyle = '#1e4b40';
      tctx.fill();
      tctx.beginPath();
      tctx.moveTo(x - wq, y - hgt);
      tctx.lineTo(x, y - hgt + hq);
      tctx.lineTo(x, y + hq);
      tctx.lineTo(x - wq, y);
      tctx.closePath();
      tctx.fillStyle = '#153c33';
      tctx.fill();
      tctx.beginPath();
      tctx.moveTo(x + wq, y - hgt);
      tctx.lineTo(x, y - hgt + hq);
      tctx.lineTo(x, y + hq);
      tctx.lineTo(x + wq, y);
      tctx.closePath();
      tctx.fillStyle = '#19443a';
      tctx.fill();
    });

    /* sparse tree marks on the ridge */
    var rnd = (function (s) { return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })(77);
    tctx.fillStyle = 'rgba(43, 96, 80, 0.85)';
    for (var t = 0; t < 520; t++) {
      var tx = rnd() * (N - 1), ty = rnd() * (N - 1);
      var te = elevAt(Math.round(tx), Math.round(ty));
      if (te < 0.34) continue;
      var px = isoX(tx, ty), py = isoY(tx, ty, te);
      var r = 0.7 + rnd() * 1.7;
      tctx.beginPath();
      tctx.arc(px, py, r, 0, Math.PI * 2);
      tctx.fill();
    }

    /* area names, lightly set into the terrain */
    tctx.fillStyle = 'rgba(163, 199, 188, 0.3)';
    tctx.font = '500 10px "Commit Mono", monospace';
    tctx.textAlign = 'center';
    [
      { gx: 1, gy: 14, label: 'NORTH RIDGE' },
      { gx: 34, gy: 25, label: 'HARBOUR' },
      { gx: 24, gy: 29, label: 'DELTA' }
    ].forEach(function (a) {
      var ax = isoX(a.gx, a.gy);
      var ay = isoY(a.gx, a.gy, elevAt(Math.round(a.gx), Math.round(a.gy)));
      if (ax < 70 || ax > W - 90 || ay < 90 || ay > H - 40) return;
      tctx.fillText(a.label, ax, ay);
    });
    tctx.textAlign = 'left';

    /* faint frame ticks and a north mark */
    tctx.strokeStyle = 'rgba(80, 128, 116, 0.35)';
    tctx.lineWidth = 1;
    for (var k = 0; k < 7; k++) {
      var yy = H - 18 - k * 72;
      tctx.beginPath();
      tctx.moveTo(18, yy);
      tctx.lineTo(k % 2 ? 26 : 30, yy);
      tctx.stroke();
    }
  }

  function riverElev(p) {
    var i = Math.round(p[0]), j = Math.round(p[1]);
    if (i < 0) i = 0;
    if (j < 0) j = 0;
    return elevAt(Math.min(N - 1, i), Math.min(N - 1, j)) - 0.035;
  }

  /* ---------- dynamic layer ---------- */

  function stationPoint(s) {
    var gx = s.grid[0], gy = s.grid[1];
    var e = elevAt(Math.round(gx), Math.round(gy));
    return { x: isoX(gx, gy), y: isoY(gx, gy, e), e: e };
  }

  function isHot(s) { return s.pm25 > 15 || s.status === 'watch'; }

  function draw(ts) {
    var t = ts || 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(terrain, 0, 0, W, H);

    /* selected catchment */
    var sel = stations.filter(function (s) { return s.id === selected; })[0];
    if (sel) {
      var p = stationPoint(sel);
      var r = Math.max(52, TW * 1.9);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(1, 0.55);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    /* stations */
    stations.forEach(function (s) {
      var p = stationPoint(s);
      var hot = isHot(s);
      var isSel = s.id === selected;
      var isHov = s.id === hovered;
      var pulse = (Math.sin(t / 900 + s.grid[0]) + 1) / 2;
      var color = hot ? '#d97706' : '#7fb6dc';

      if (!reduced) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5 + pulse * (isSel ? 15 : 10), 0, Math.PI * 2);
        ctx.strokeStyle = hot ? 'rgba(217, 119, 6, ' + (0.34 - pulse * 0.22) + ')' : 'rgba(95, 154, 199, ' + (0.3 - pulse * 0.2) + ')';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      if (isSel || isHov) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
        ctx.strokeStyle = isSel ? '#f0b46a' : '#9dc7e4';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      /* diamond marker */
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.PI / 4);
      var sz = isSel ? 5.2 : 3.6;
      ctx.fillStyle = isSel ? '#f5a742' : (hot ? '#d97706' : '#dce9ef');
      ctx.fillRect(-sz, -sz, sz * 2, sz * 2);
      ctx.strokeStyle = '#0a231f';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(-sz, -sz, sz * 2, sz * 2);
      ctx.restore();

      if ((!compact && !narrow) || isSel || isHov) {
        ctx.font = '500 10px "Commit Mono", monospace';
        ctx.fillStyle = isSel ? '#ffd9a8' : 'rgba(198, 217, 212, 0.86)';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(s.name.toUpperCase(), p.x + 12, p.y - 1);
      }
    });

    /* north arrow */
    var nx = W - 34, ny = H - 46;
    ctx.save();
    ctx.strokeStyle = 'rgba(198, 217, 212, 0.5)';
    ctx.fillStyle = 'rgba(198, 217, 212, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(nx, ny - 14);
    ctx.lineTo(nx, ny + 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(nx, ny - 20);
    ctx.lineTo(nx - 4, ny - 11);
    ctx.lineTo(nx + 4, ny - 11);
    ctx.closePath();
    ctx.fill();
    ctx.font = '9px "Commit Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('N', nx, ny + 24);
    ctx.restore();

    if (!reduced) raf = requestAnimationFrame(draw);
  }

  var raf = 0;

  /* ---------- DOM nodes over the canvas ---------- */

  function buildNodes() {
    stations.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'map-node';
      b.setAttribute('data-id', s.id);
      b.setAttribute('aria-label', s.name + ', ' + s.region + '. Show live readings.');
      b.setAttribute('aria-pressed', s.id === selected ? 'true' : 'false');
      b.addEventListener('mouseenter', function () { hovered = s.id; showTip(s); });
      b.addEventListener('mouseleave', function () { hovered = null; hideTip(); });
      b.addEventListener('focus', function () { hovered = s.id; showTip(s); });
      b.addEventListener('blur', function () { hovered = null; hideTip(); });
      b.addEventListener('click', function () { selectStation(s.id); });
      host.appendChild(b);
      nodes[s.id] = b;
    });
  }

  function positionNodes() {
    stations.forEach(function (s) {
      var b = nodes[s.id];
      if (!b) return;
      var p = stationPoint(s);
      b.style.left = p.x + 'px';
      b.style.top = p.y + 'px';
    });
  }

  function showTip(s) {
    if (!tip) return;
    var p = stationPoint(s);
    tip.innerHTML = '<b>' + s.name + '</b><span>' + s.temp.toFixed(1) + '°C · ' + s.pm25.toFixed(1) + ' µg/m³</span>';
    tip.style.left = p.x + 'px';
    tip.style.top = p.y + 'px';
    tip.classList.add('is-on');
  }

  function hideTip() { if (tip) tip.classList.remove('is-on'); }

  function selectStation(id) {
    if (!id) return;
    selected = id;
    Object.keys(nodes).forEach(function (k) {
      nodes[k].setAttribute('aria-pressed', k === id ? 'true' : 'false');
      nodes[k].classList.toggle('is-on', k === id);
    });
    hideTip();
    window.dispatchEvent(new CustomEvent('station:select', { detail: { id: id } }));
    if (!reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    else draw();
  }

  /* ---------- wiring ---------- */

  buildGrid();
  buildNodes();
  layout();

  var ro;
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(function () { layout(); });
    ro.observe(host);
  } else {
    window.addEventListener('resize', layout);
  }

  window.addEventListener('resize', positionNodes);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { cancelAnimationFrame(raf); layout(); });
  }

  if (reduced) {
    draw();
  } else {
    raf = requestAnimationFrame(draw);
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelAnimationFrame(raf);
    else if (!reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
  });

  window.LINDEN_MAP = {
    select: selectStation,
    get selected() { return selected; },
    redraw: layout
  };

  /* pause the pulse loop when the hero leaves the viewport */
  if ('IntersectionObserver' in window) {
    var hero = document.querySelector('.hero');
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !reduced && !document.hidden) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        } else if (!e.isIntersecting) {
          cancelAnimationFrame(raf);
        }
      });
    }, { threshold: 0.02 }).observe(hero);
  }
})();
