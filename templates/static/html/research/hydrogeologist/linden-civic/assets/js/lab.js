/* Linden Civic Observatory — watershed lab.
   A small, honest teaching model: canopy and rain set the runoff coefficient,
   the rational method gives a peak flow, wind carries the heat plume. The
   canvas draws the same numbers as the readouts. */

(function () {
  var canvas = document.getElementById('labCanvas');
  if (!canvas) return;

  var wrap = canvas.parentElement;
  var ctx = canvas.getContext('2d');
  var off = document.createElement('canvas');
  var octx = off.getContext('2d');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var COLS = 80, ROWS = 48;
  var W = 0, H = 0, dpr = 1;
  var terrainDirty = true;

  var BASELINE = { canopy: 62, rain: 4, heat: 2.4, wind: 3.6, dir: 235 };
  var state = Object.assign({}, BASELINE);
  var m = {};

  var els = {
    canopy: document.getElementById('canopy'),
    rain: document.getElementById('rain'),
    heat: document.getElementById('heat'),
    wind: document.getElementById('wind'),
    canopyVal: document.getElementById('canopyVal'),
    rainVal: document.getElementById('rainVal'),
    heatVal: document.getElementById('heatVal'),
    windVal: document.getElementById('windVal'),
    dirVal: document.getElementById('dirVal'),
    dirName: document.getElementById('dirName'),
    dirCard: document.getElementById('dirCard'),
    needle: document.getElementById('needle'),
    compass: document.getElementById('compass'),
    cCoef: document.getElementById('rCoef'),
    cCoefNote: document.getElementById('rCoefNote'),
    cQ: document.getElementById('rQ'),
    cQNote: document.getElementById('rQNote'),
    cInt: document.getElementById('rInt'),
    cIntNote: document.getElementById('rIntNote'),
    cTemp: document.getElementById('rTemp'),
    cTempNote: document.getElementById('rTempNote'),
    cPlume: document.getElementById('rPlume'),
    cPlumeNote: document.getElementById('rPlumeNote'),
    verdict: document.getElementById('verdict'),
    verdictSub: document.getElementById('verdictSub'),
    ovRain: document.getElementById('ovRain'),
    ovCanopy: document.getElementById('ovCanopy'),
    ovWind: document.getElementById('ovWind'),
    scenario: document.getElementById('scenarioName')
  };

  var CARD = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
  var CARD_SHORT = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

  /* ---------- terrain ---------- */

  function hash(i, j) {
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
    var a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
  }

  function riverX(y) {
    return 0.5 + 0.085 * Math.sin(y * 3.3 + 0.6) + 0.03 * Math.sin(y * 7.4);
  }

  function elev(x, y) {
    var d = Math.abs(x - riverX(y));
    var n = (vnoise(x * 9, y * 9) - 0.5) * 0.09;
    return Math.max(0, Math.min(1, 0.5 * (1 - y) + d * 1.15 + n));
  }

  function shade(hexA, hexB, t) {
    var a = parseInt(hexA.slice(1), 16), b = parseInt(hexB.slice(1), 16);
    var r = Math.round((a >> 16) + (((b >> 16) - (a >> 16)) * t));
    var g = Math.round(((a >> 8) & 255) + ((((b >> 8) & 255) - ((a >> 8) & 255)) * t));
    var bl = Math.round((a & 255) + (((b & 255) - (a & 255)) * t));
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }

  function canopyField(x, y) {
    return Math.max(0, Math.min(1, 0.25 + (1 - y) * 0.75 + (vnoise(x * 5 + 3, y * 5) - 0.5) * 0.3));
  }

  function drawTerrain() {
    var cw = W / COLS, ch = H / ROWS;
    var canopy = state.canopy / 100;
    octx.clearRect(0, 0, W, H);

    for (var j = 0; j < ROWS; j++) {
      for (var i = 0; i < COLS; i++) {
        var x = (i + 0.5) / COLS, y = (j + 0.5) / ROWS;
        var e = elev(x, y);
        var slope = (elev(x - 0.008, y - 0.008) - e) * 5.5;
        var t = Math.max(0, Math.min(1, e * 0.95 + Math.max(-0.22, Math.min(0.3, slope))));
        var col = shade('#0c2b24', '#4a8a70', t);
        if (e < 0.055) col = shade('#123c4b', '#25708a', t);
        octx.fillStyle = col;
        octx.fillRect(i * cw, j * ch, cw + 0.7, ch + 0.7);
      }
    }

    /* contour lines */
    octx.strokeStyle = 'rgba(140, 214, 190, 0.26)';
    octx.lineWidth = 1;
    for (var j2 = 0; j2 < ROWS; j2++) {
      for (var i2 = 0; i2 < COLS; i2++) {
        var e0 = Math.floor(elev((i2 + 0.5) / COLS, (j2 + 0.5) / ROWS) * 12);
        var e1 = Math.floor(elev((i2 + 0.5) / COLS, (j2 - 0.5) / ROWS) * 12);
        if (e0 === e1) continue;
        octx.beginPath();
        octx.moveTo(i2 * cw, j2 * ch);
        octx.lineTo((i2 + 1) * cw, j2 * ch);
        octx.stroke();
      }
    }

    /* canopy: tree specks, denser on the upper slopes */
    var rnd = (function (seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; })(53);
    octx.fillStyle = 'rgba(104, 178, 143, 0.5)';
    var trees = Math.round(canopy * 2600);
    for (var t2 = 0; t2 < trees; t2++) {
      var tx = rnd(), ty = rnd();
      if (elev(tx, ty) < 0.06) continue;
      if (rnd() > canopyField(tx, ty)) continue;
      octx.fillRect(tx * W, ty * H, 1.4, 1.4);
    }

    /* river */
    octx.beginPath();
    for (var k = 0; k <= 60; k++) {
      var yy = k / 60;
      var xx = riverX(yy) * W;
      if (k === 0) octx.moveTo(xx, yy * H); else octx.lineTo(xx, yy * H);
    }
    octx.strokeStyle = '#16455a';
    octx.lineWidth = Math.max(6, W * 0.016);
    octx.lineCap = 'round';
    octx.stroke();
    octx.strokeStyle = '#3d92ad';
    octx.lineWidth = Math.max(1.8, W * 0.0045);
    octx.stroke();

    /* town: blocks with amber roofs */
    var town = { x: 0.3 * W, y: 0.52 * H, w: 0.24 * W, h: 0.19 * H };
    var rb = (function (seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; })(19);
    for (var b = 0; b < 30; b++) {
      var bw = 4 + rb() * 9, bh = 4 + rb() * 10;
      var bx = town.x + rb() * (town.w - bw), by = town.y + rb() * (town.h - bh);
      octx.fillStyle = 'rgba(9, 30, 26, 0.86)';
      octx.fillRect(bx, by, bw, bh);
      octx.fillStyle = 'rgba(217, 119, 6, 0.34)';
      octx.fillRect(bx, by, bw, 1.5);
    }

    /* station marks */
    octx.font = '9px "Commit Mono", monospace';
    octx.fillStyle = 'rgba(232, 238, 242, 0.8)';
    var gauges = [
      { x: riverX(0.86) * W, y: 0.86 * H, label: 'LN-01' },
      { x: 0.4 * W, y: 0.6 * H, label: 'LN-04' }
    ];
    gauges.forEach(function (g) {
      octx.save();
      octx.translate(g.x, g.y);
      octx.rotate(Math.PI / 4);
      octx.fillStyle = '#e8eef2';
      octx.fillRect(-2.4, -2.4, 4.8, 4.8);
      octx.restore();
      octx.fillText(g.label, g.x + 11, g.y + 3);
    });
  }

  /* ---------- model ---------- */

  function compute() {
    var canopy = state.canopy / 100;
    var interception = state.rain * canopy * 0.28;
    var eff = Math.max(0, state.rain - interception);
    var C = Math.min(0.92, 0.12 + 0.5 * (1 - canopy) + 0.06);
    var Q = 0.278 * C * eff * 4.2;
    var cooling = Math.min(1.8, state.rain * 0.035);
    var temp = 22.6 + state.heat * 0.9 - canopy * 4.4 - cooling;
    var plume = state.wind * (1 + Math.max(0, state.heat) * 0.07) / (1 + state.rain * 0.06);
    return {
      canopy: state.canopy, rain: state.rain, C: C, Q: Q,
      interception: interception, eff: eff, temp: temp, plume: plume,
      share: state.rain > 0 ? (interception / state.rain) * 100 : 0
    };
  }

  function level(v, a, b, c)  { return v < a ? 0 : v < b ? 1 : v < c ? 2 : 3; }

  function paintNumbers() {
    var q = m.Q, c = m.C, t = m.temp, p = m.plume;
    els.cCoef.textContent = c.toFixed(2);
    els.cCoefNote.textContent = c < 0.3 ? 'Soaks before it runs' : c < 0.5 ? 'Mixed response' : 'Runs off quickly';

    els.cQ.textContent = q.toFixed(2);
    els.cQNote.textContent = q < 1.8 ? 'Well within the channel' : q < 2.8 ? 'Channel filling' : q < 3.8 ? 'Culvert running full' : 'Over the culvert';
    els.cQNote.classList.toggle('warn', q >= 2.8);

    els.cInt.textContent = m.rain > 0 ? m.interception.toFixed(2) : '0.00';
    els.cIntNote.textContent = m.rain > 0 ? Math.round(m.share) + '% of the rain' : 'Dry canopy';

    els.cTemp.textContent = t.toFixed(1);
    els.cTempNote.textContent = t < 22 ? 'Cool, ridge-like' : t < 27 ? 'Comfortable' : t < 30 ? 'Warm' : 'Heat stress at the square';

    els.cPlume.textContent = p.toFixed(1);
    els.cPlumeNote.textContent = p < 1.5 ? 'Falls out by the school' : p < 3 ? 'Falls out at the ridge' : 'Crosses the river';

    var sev = Math.max(level(q, 1.8, 2.8, 3.8), level(t, 25, 29, 32));
    var v = ['Within range', 'Elevated', 'Culvert at capacity', 'Floodplain spill'][sev];
    if (q < 2.8 && t >= 32) v = 'Heat stress';
    els.verdict.textContent = v;
    els.verdictSub.textContent = sev >= 3 ? 'Peak flow exceeds the culvert' :
      sev === 2 ? 'Culvert capacity is 3.8 m³/s' :
      sev === 1 ? 'Watch the low road' : 'Channel holds the flow';

    els.ovRain.textContent = state.rain.toFixed(1);
    els.ovCanopy.textContent = state.canopy;
    els.ovWind.textContent = state.dir + '° / ' + state.wind.toFixed(1);
    els.canopyVal.textContent = state.canopy;
    els.rainVal.textContent = state.rain.toFixed(1);
    els.heatVal.textContent = (state.heat >= 0 ? '+' : '−') + Math.abs(state.heat).toFixed(1);
    els.windVal.textContent = state.wind.toFixed(1);
    els.dirVal.textContent = state.dir;
    els.dirName.textContent = CARD[Math.round(state.dir / 45) % 8].replace(/^./, function (s) { return s.toUpperCase(); });
    els.dirCard.textContent = state.dir + '° · ' + CARD_SHORT[Math.round(state.dir / 45) % 8] + ' · dragging sets the vector';
    els.needle.setAttribute('transform', 'rotate(' + state.dir + ' 48 48)');
    els.compass.setAttribute('aria-valuenow', state.dir);
    els.compass.setAttribute('aria-valuetext', state.dir + ' degrees, ' + CARD[Math.round(state.dir / 45) % 8]);
  }

  /* ---------- particles ---------- */

  var rain = [];
  var flow = [];
  var plume = [];

  function spawnRain() {
    return { x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.03, len: 0.01 + Math.random() * 0.02 };
  }

  function spawnFlow() {
    var x = 0.06 + Math.random() * 0.88;
    var y = Math.random() * 0.85;
    return { x: x, y: y, life: 0 };
  }

  function spawnPlume() {
    return {
      x: 0.3 + Math.random() * 0.24,
      y: 0.52 + Math.random() * 0.19,
      age: 0,
      life: 3 + Math.random() * 4,
      drift: (Math.random() - 0.5) * 0.5
    };
  }

  function resetParticles() {
    rain.length = 0;
    flow.length = 0;
    var nRain = Math.round(state.rain * 5);
    for (var i = 0; i < nRain; i++) rain.push(spawnRain());
    var nFlow = Math.round(10 + m.C * 120 * Math.min(1, state.rain / 8));
    for (var j = 0; j < nFlow; j++) flow.push(spawnFlow());
    if (!plume.length) for (var k = 0; k < 90; k++) plume.push(spawnPlume());
  }

  function windVec() {
    var r = state.dir * Math.PI / 180;
    return { x: -Math.sin(r), y: Math.cos(r) };
  }

  function stepParticles(dt) {
    var w = windVec();
    var alpha = Math.min(1, state.rain / 6);

    for (var i = 0; i < rain.length; i++) {
      var r = rain[i];
      r.y += r.v * dt * 26;
      r.x += w.x * 0.02 * dt * 8;
      if (r.y > 1 || r.x < 0 || r.x > 1) rain[i] = spawnRain();
    }

    for (var j = 0; j < flow.length; j++) {
      var f = flow[j];
      var eps = 0.004;
      var gx = elev(f.x + eps, f.y) - elev(f.x - eps, f.y);
      var gy = elev(f.x, f.y + eps) - elev(f.x, f.y - eps);
      var sp = (0.02 + m.C * 0.05) * (0.4 + alpha);
      f.x -= gx * sp * dt * 22;
      f.y -= gy * sp * dt * 22;
      f.life += dt;
      if (Math.abs(f.x - riverX(f.y)) < 0.012 || f.y > 1 || f.x < 0 || f.x > 1 || f.life > 14) {
        flow[j] = spawnFlow();
      }
    }

    for (var k = 0; k < plume.length; k++) {
      var p = plume[k];
      p.age += dt;
      var speed = 0.012 + state.wind * 0.006;
      p.x += (w.x * speed + p.drift * 0.002) * dt * 8;
      p.y += (w.y * speed) * dt * 8;
      if (p.age > p.life || p.x < -0.1 || p.x > 1.1 || p.y < -0.1 || p.y > 1.1) {
        plume[k] = spawnPlume();
      }
    }
  }

  /* ---------- draw ---------- */

  var last = 0;

  function draw(ts) {
    var t = ts || 0;
    var dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
    last = t;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(off, 0, 0, W, H);

    if (!reduced) stepParticles(dt);

    /* heat plume */
    var w = windVec();
    var plumeLen = Math.min(1.05, 0.1 + m.plume * 0.09);
    for (var k = 0; k < plume.length; k++) {
      var p = plume[k];
      var lifeT = p.age / p.life;
      ctx.globalAlpha = Math.max(0, (1 - lifeT) * 0.26);
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(p.x * W, p.y * H, 1.4 + lifeT * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    /* plume direction hint */
    if (m.plume > 0.2) {
      var ox = 0.42 * W, oy = 0.62 * H;
      ctx.save();
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.5)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + w.x * plumeLen * W, oy + w.y * plumeLen * W);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    /* rain */
    ctx.strokeStyle = 'rgba(120, 178, 219, 0.55)';
    ctx.lineWidth = 1;
    for (var i = 0; i < rain.length; i++) {
      var r = rain[i];
      ctx.beginPath();
      ctx.moveTo(r.x * W, r.y * H);
      ctx.lineTo(r.x * W + w.x * r.len * W * 0.5, r.y * H - r.len * H);
      ctx.stroke();
    }

    /* runoff */
    for (var j = 0; j < flow.length; j++) {
      var f = flow[j];
      var e = elev(f.x, f.y);
      ctx.fillStyle = e < 0.1 ? 'rgba(160, 214, 240, 0.9)' : 'rgba(90, 170, 220, 0.8)';
      ctx.fillRect(f.x * W - 1, f.y * H - 1, 2, 2);
    }

    /* river pulse */
    var ph = reduced ? 0.5 : (Math.sin(t / 900) + 1) / 2;
    ctx.save();
    ctx.globalAlpha = 0.18 + ph * 0.2;
    ctx.beginPath();
    for (var s = 0; s <= 40; s++) {
      var yy = s / 40;
      var xx = riverX(yy) * W;
      if (s === 0) ctx.moveTo(xx, yy * H); else ctx.lineTo(xx, yy * H);
    }
    ctx.strokeStyle = '#8fd0ea';
    ctx.lineWidth = Math.max(1.2, W * 0.003);
    ctx.stroke();
    ctx.restore();

    if (!reduced) raf = requestAnimationFrame(draw);
  }

  var raf = 0;

  /* ---------- sizing & state ---------- */

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = wrap.clientWidth;
    H = wrap.clientHeight;
    if (!W || !H) return;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    off.width = canvas.width;
    off.height = canvas.height;
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawTerrain();
    resetParticles();
    if (reduced) draw();
  }

  function setFill(input) {
    var min = parseFloat(input.min), max = parseFloat(input.max);
    var pct = ((parseFloat(input.value) - min) / (max - min)) * 100;
    input.style.setProperty('--fill', pct + '%');
  }

  function syncControls() {
    els.canopy.value = state.canopy;
    els.rain.value = state.rain;
    els.heat.value = state.heat;
    els.wind.value = state.wind;
    [els.canopy, els.rain, els.heat, els.wind].forEach(setFill);
  }

  function readAll() {
    state.canopy = parseFloat(els.canopy.value);
    state.rain = parseFloat(els.rain.value);
    state.heat = parseFloat(els.heat.value);
    state.wind = parseFloat(els.wind.value);
    m = compute();
    paintNumbers();
    if (reduced) draw();
  }

  [els.canopy, els.rain, els.heat, els.wind].forEach(function (input) {
    input.addEventListener('input', function () {
      setFill(input);
      var key = input.id;
      readAll();
      if (key === 'canopy') { drawTerrain(); resetParticles(); }
      if (key === 'rain') resetParticles();
      markCustom();
    });
  });

  function markCustom() {
    var match = ['baseline', 'heatwave', 'monsoon', 'reforest'].filter(function (name) {
      var p = PRESETS[name];
      return p.canopy === state.canopy && p.rain === state.rain && Math.abs(p.heat - state.heat) < 0.11 && Math.abs(p.wind - state.wind) < 0.21;
    })[0];
    document.querySelectorAll('.preset').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-preset') === match ? 'true' : 'false');
    });
    els.scenario.textContent = match ? PRESETS[match].label : 'Custom scenario';
  }

  /* ---------- compass ---------- */

  function setDir(deg) {
    var d = ((deg % 360) + 360) % 360;
    state.dir = Math.round(d) % 360;
    m = compute();
    paintNumbers();
    markCustom();
    if (reduced) draw();
  }

  function pointerDir(e) {
    var r = els.compass.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var a = Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180 / Math.PI;
    setDir(a);
  }

  var dragging = false;

  els.compass.addEventListener('pointerdown', function (e) {
    dragging = true;
    els.compass.setPointerCapture(e.pointerId);
    pointerDir(e);
    e.preventDefault();
  });
  els.compass.addEventListener('pointermove', function (e) {
    if (dragging) pointerDir(e);
  });
  els.compass.addEventListener('pointerup', function () { dragging = false; });
  els.compass.addEventListener('pointercancel', function () { dragging = false; });
  els.compass.addEventListener('keydown', function (e) {
    var step = e.shiftKey ? 30 : 5;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setDir(state.dir - step); e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setDir(state.dir + step); e.preventDefault(); }
    if (e.key === 'Home') { setDir(0); e.preventDefault(); }
    if (e.key === 'End') { setDir(180); e.preventDefault(); }
  });

  /* ---------- presets ---------- */

  var PRESETS = {
    baseline: { canopy: 62, rain: 4, heat: 2.4, wind: 3.6, dir: 235, label: 'Baseline · 2026' },
    heatwave: { canopy: 62, rain: 0, heat: 6, wind: 2, dir: 90, label: 'Heatwave · day four' },
    monsoon: { canopy: 62, rain: 42, heat: 1, wind: 8, dir: 200, label: 'Monsoon · hour six' },
    reforest: { canopy: 88, rain: 4, heat: 1.2, wind: 3.6, dir: 235, label: 'Reforest · 2040 target' }
  };

  document.querySelectorAll('.preset').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var p = PRESETS[btn.getAttribute('data-preset')];
      if (!p) return;
      state.canopy = p.canopy; state.rain = p.rain; state.heat = p.heat;
      state.wind = p.wind; state.dir = p.dir;
      syncControls();
      m = compute();
      paintNumbers();
      drawTerrain();
      resetParticles();
      document.querySelectorAll('.preset').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      els.scenario.textContent = p.label;
      if (reduced) draw();
    });
  });

  document.getElementById('resetBtn').addEventListener('click', function () {
    var p = PRESETS.baseline;
    state = Object.assign({}, p);
    delete state.label;
    state.dir = BASELINE.dir;
    syncControls();
    m = compute();
    paintNumbers();
    drawTerrain();
    resetParticles();
    document.querySelectorAll('.preset').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-preset') === 'baseline' ? 'true' : 'false');
    });
    els.scenario.textContent = p.label;
    if (reduced) draw();
  });

  /* ---------- boot ---------- */

  var ro;
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(function () { resize(); });
    ro.observe(wrap);
  } else {
    window.addEventListener('resize', resize);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { resize(); if (reduced) draw(); });
  }

  syncControls();
  m = compute();
  paintNumbers();
  resize();

  if (!reduced) raf = requestAnimationFrame(draw);
  else draw();

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelAnimationFrame(raf);
    else if (!reduced) { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(draw); }
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !reduced && !document.hidden) {
          cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(draw);
        } else if (!en.isIntersecting) {
          cancelAnimationFrame(raf);
        }
      });
    }, { threshold: 0.02 }).observe(wrap);
  }

  window.LINDEN_LAB = { state: state, recompute: function () { m = compute(); paintNumbers(); } };
})();
