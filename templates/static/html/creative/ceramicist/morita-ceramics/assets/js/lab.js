/* Morita Kiln & Ceramics — wheel & glaze simulator */
(function () {
  'use strict';
  var M = window.Morita, V = window.MoritaVessel;
  if (!M || !V) return;

  var DEFAULTS = { rpm: 110, moisture: 19, ratio: 3.2, reduction: 60 };
  var s = { rpm: 110, moisture: 19, ratio: 3.2, reduction: 60 };

  var stageEl = document.querySelector('.lab-stage-inner');
  var cv = document.querySelector('[data-lab-canvas]');
  var noteEl = document.querySelector('[data-lab-note]');
  var dotEl = document.querySelector('[data-lab-dot]');
  var meltEl = document.querySelector('[data-lab-melt]');
  var wallEl = document.querySelector('[data-lab-wall]');
  var coneEl = document.querySelector('[data-lab-cone]');
  var inputs = Array.prototype.slice.call(document.querySelectorAll('[data-slider]'));
  var outs = {};
  Array.prototype.forEach.call(document.querySelectorAll('[data-out]'), function (o) {
    outs[o.dataset.out] = o;
  });

  var size = null, visible = true, angle = 0, last = 0;

  function metrics() {
    var melt = 100 * (1 - Math.exp(-(s.ratio - 0.8) / 2.2)) + (s.reduction - 50) * 0.12;
    melt = M.clamp(melt, 0, 100);
    var cone = 5.8 + (melt / 100) * 4.4;
    var wall = 3.0 + (s.moisture - 19) * 0.30 + (120 - s.rpm) * 0.010 + Math.max(0, s.rpm - 190) * 0.015;
    wall = M.clamp(wall, 1.3, 9);
    var instability = M.clamp(
      Math.abs(s.moisture - 19.5) / 7 + Math.abs(s.rpm - 115) / 230 + Math.max(0, s.rpm - 200) / 150, 0, 1);
    return { melt: melt, cone: cone, wall: wall, instability: instability };
  }

  function glazeColor() {
    var r = M.clamp(s.reduction, 0, 100);
    if (r < 50) return M.mix('#A9C7BF', '#2F8A7B', r / 50);
    return M.mix('#2F8A7B', '#8A3A40', (r - 50) / 50);
  }

  function statusText(m) {
    if (s.moisture < 14.5) return ['Too dry. The rim will tear before you get a second pull.', true];
    if (s.moisture > 23.5) return ['Too wet. The shoulder leans over while the wheel is still turning.', true];
    if (s.rpm < 45) return ['Barely turning. The clay goes oval and the wall closes in.', true];
    if (s.rpm > 205) return ['Too fast. Water leaves the wall and the rim flares out.', true];
    if (m.melt > 84) return ['This glaze will run past the foot and take the shelf with it at cone 10.', true];
    if (m.melt < 34) return ['Stiff glaze. It stays dry and matte, even at cone 10.', true];
    if (s.reduction > 88) return ['Heavy reduction. Copper goes red, iron goes flat grey, ash turns olive.', false];
    return ['Holds. This is close to how firing 42 was set.', false];
  }

  /* ---------------- drawing ---------------- */
  var FORM = V.FORMS.tsubo;
  var MAXR = 0.445;

  function smoothstep(a, b, t) {
    var x = M.clamp((t - a) / (b - a), 0, 1);
    return x * x * (3 - 2 * x);
  }

  function geoms(w, h, m) {
    var cx = w * 0.5;
    var cy = h * 0.78;
    var rx = Math.min(w * 0.40, h * 0.62);
    var ry = rx * 0.155;
    var S = Math.min((h * 0.44) / FORM.h, (w * 0.25) / MAXR);
    var baseY = cy - ry * 0.12;
    return { cx: cx, cy: cy, rx: rx, ry: ry, S: S, baseY: baseY };
  }

  function radiusAt(t, g, m) {
    var base = V.sampleProfile(FORM.profile, t);
    var rpmF = s.rpm / 240;
    var flare = rpmF * 0.055 * smoothstep(0.62, 1, t);
    var sagAmt = (s.moisture - 19) / 7 * 0.045;
    var sag = sagAmt * Math.sin(Math.PI * Math.min(1, t * 0.98)) * (1 - t * 0.25);
    return Math.max(0.04, (base + flare + sag)) * g.S;
  }

  function silhouettePath(ctx, g, m, t, offset) {
    var N = 54;
    var phase = t * 0.0011;
    var wob = m.instability * 0.05 * g.S;
    ctx.beginPath();
    for (var i = 0; i <= N; i++) {
      var u = i / N;
      var off = Math.sin(u * 3.1 + phase) * wob * u;
      var r = radiusAt(u, g, m);
      if (i === 0) ctx.moveTo(g.cx - r + off, g.baseY - u * FORM.h * g.S);
      else ctx.lineTo(g.cx - r + off, g.baseY - u * FORM.h * g.S);
    }
    var rimR = radiusAt(1, g, m);
    var offR = Math.sin(3.1 + phase) * wob;
    var rimY = g.baseY - FORM.h * g.S;
    ctx.quadraticCurveTo(g.cx + offR, rimY - rimR * 0.30, g.cx + rimR + offR, rimY);
    for (var j = N; j >= 0; j--) {
      var u2 = j / N;
      var off2 = Math.sin(u2 * 3.1 + phase) * wob * u2;
      var r2 = radiusAt(u2, g, m);
      ctx.lineTo(g.cx + r2 + off2, g.baseY - u2 * FORM.h * g.S);
    }
    ctx.quadraticCurveTo(g.cx, g.baseY + rimR * 0.14, g.cx - radiusAt(0, g, m), g.baseY);
    ctx.closePath();
  }

  function drawWheel(ctx, g, m) {
    var spin = M.clamp(s.rpm / 240, 0, 1);
    /* head */
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(g.cx, g.cy, g.rx, g.ry, 0, 0, Math.PI * 2);
    var hg = ctx.createLinearGradient(g.cx - g.rx, 0, g.cx + g.rx, 0);
    hg.addColorStop(0, '#28334F');
    hg.addColorStop(0.5, '#33405F');
    hg.addColorStop(1, '#232D48');
    ctx.fillStyle = hg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(198,218,213,0.28)';
    ctx.lineWidth = 1;
    ctx.stroke();

    /* concentric rings */
    [0.86, 0.58].forEach(function (f) {
      ctx.beginPath();
      ctx.ellipse(g.cx, g.cy, g.rx * f, g.ry * f, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(198,218,213,' + (0.10 + spin * 0.10) + ')';
      ctx.stroke();
    });

    /* radial marks */
    var n = 10;
    for (var i = 0; i < n; i++) {
      var a = angle + (i / n) * Math.PI * 2;
      var x1 = g.cx + Math.cos(a) * g.rx * 0.44;
      var y1 = g.cy + Math.sin(a) * g.ry * 0.44;
      var x2 = g.cx + Math.cos(a) * g.rx * 0.96;
      var y2 = g.cy + Math.sin(a) * g.ry * 0.96;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(198,218,213,' + (0.10 + spin * 0.14) + ')';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    /* spin smear */
    if (spin > 0.25) {
      ctx.beginPath();
      ctx.ellipse(g.cx, g.cy, g.rx * 0.985, g.ry * 0.985, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(198,218,213,' + (spin * 0.20) + ')';
      ctx.lineWidth = 2 + spin * 4;
      ctx.stroke();
    }
    ctx.restore();

    /* floor reflection */
    var fg = ctx.createRadialGradient(g.cx, g.cy, 0, g.cx, g.cy, g.rx * 1.6);
    fg.addColorStop(0, 'rgba(13,148,136,0.14)');
    fg.addColorStop(1, 'rgba(13,148,136,0)');
    ctx.save();
    ctx.scale(1, 0.30);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(g.cx, g.cy / 0.30, g.rx * 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function draw(time) {
    if (!size) return;
    var ctx = size.ctx, w = size.w, h = size.h, m = metrics();
    ctx.clearRect(0, 0, w, h);

    var bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1E2942');
    bg.addColorStop(0.62, '#17203A');
    bg.addColorStop(1, '#111828');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    var g = geoms(w, h, m);
    drawWheel(ctx, g, m);

    /* vessel body */
    ctx.save();
    silhouettePath(ctx, g, m, time, 0);
    ctx.clip();

    var left = g.cx - g.rx, wide = g.rx * 2;
    var top = g.baseY - FORM.h * g.S * 1.05;
    var tall = FORM.h * g.S * 1.1 + g.ry;

    var clay = ctx.createLinearGradient(g.cx - g.rx * 0.7, 0, g.cx + g.rx * 0.7, 0);
    clay.addColorStop(0, '#93A8A1');
    clay.addColorStop(0.22, '#D3DDD6');
    clay.addColorStop(0.55, '#C6D4CD');
    clay.addColorStop(1, '#8FA39C');
    ctx.fillStyle = clay;
    ctx.fillRect(left, top, wide, tall);

    /* throwing rings */
    ctx.strokeStyle = 'rgba(16,21,34,0.13)';
    ctx.lineWidth = 1;
    for (var ri = 1; ri < 14; ri++) {
      var u = ri / 14;
      var rr = radiusAt(u, g, m);
      ctx.beginPath();
      ctx.ellipse(g.cx, g.baseY - u * FORM.h * g.S, rr, rr * 0.14, 0, 0, Math.PI);
      ctx.stroke();
    }

    /* wet sheen */
    var sh = ctx.createLinearGradient(g.cx - g.rx * 0.6, 0, g.cx + g.rx * 0.4, 0);
    sh.addColorStop(0, 'rgba(255,255,255,0)');
    sh.addColorStop(0.34, 'rgba(255,255,255,0.13)');
    sh.addColorStop(0.6, 'rgba(255,255,255,0.06)');
    sh.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sh;
    ctx.fillRect(left, top, wide, tall);

    /* predicted glaze */
    var gc = glazeColor();
    var melt = m.melt / 100;
    var pg = ctx.createLinearGradient(0, g.baseY - FORM.h * g.S, 0, g.baseY);
    pg.addColorStop(0, M.rgba(gc, 0.04));
    pg.addColorStop(0.45, M.rgba(gc, 0.16 + melt * 0.18));
    pg.addColorStop(0.82, M.rgba(gc, 0.34 + melt * 0.3));
    pg.addColorStop(1, M.rgba(M.mix(gc, '#0B2A26', 0.4), 0.58));
    ctx.fillStyle = pg;
    ctx.fillRect(left, top, wide, tall);

    /* pooling band over the foot */
    var poolH = (0.05 + melt * 0.16) * FORM.h * g.S;
    ctx.beginPath();
    ctx.moveTo(left, g.baseY + g.ry);
    for (var px = -1; px <= 1; px += 0.02) {
      var wave = Math.sin(px * 3.2 + 1.2) * 0.14 + Math.sin(px * 7.5 + 2.2) * 0.05;
      ctx.lineTo(g.cx + px * g.rx, g.baseY - poolH * (0.75 + wave));
    }
    ctx.lineTo(left + wide, g.baseY + g.ry);
    ctx.closePath();
    var pgrad = ctx.createLinearGradient(0, g.baseY - poolH * 1.15, 0, g.baseY + g.ry);
    pgrad.addColorStop(0, M.rgba(gc, 0));
    pgrad.addColorStop(0.5, M.rgba(M.mix(gc, '#0B2A26', 0.35), 0.34));
    pgrad.addColorStop(1, M.rgba(M.mix(gc, '#0B2A26', 0.45), 0.5));
    ctx.fillStyle = pgrad;
    ctx.fill();

    /* drips */
    var dripN = 2 + Math.round(melt * 2);
    var maxLen = (0.10 + melt * 0.34) * FORM.h * g.S;
    for (var d = 0; d < dripN; d++) {
      var fx = (d + 0.5) / dripN;
      var rimR = radiusAt(0.96, g, m);
      var dx = g.cx + (fx * 2 - 1) * rimR * 0.95;
      var len = maxLen * (0.45 + 0.55 * Math.abs(Math.sin(d * 2.3 + 1)));
      var wdt = Math.max(1.2, g.rx * 0.007);
      var t0 = g.baseY - FORM.h * g.S * 0.95;
      var dg = ctx.createLinearGradient(0, t0, 0, t0 + len);
      dg.addColorStop(0, M.rgba(gc, 0.30));
      dg.addColorStop(0.6, M.rgba(gc, 0.22));
      dg.addColorStop(1, M.rgba(gc, 0.0));
      ctx.beginPath();
      ctx.moveTo(dx - wdt, t0);
      ctx.bezierCurveTo(dx - wdt * 0.6, t0 + len * 0.5, dx - wdt * 0.8, t0 + len * 0.85, dx, t0 + len);
      ctx.bezierCurveTo(dx + wdt * 0.8, t0 + len * 0.85, dx + wdt * 0.6, t0 + len * 0.5, dx + wdt, t0);
      ctx.closePath();
      ctx.fillStyle = dg;
      ctx.fill();
    }

    /* inner contour of the pool */
    ctx.beginPath();
    for (var r2 = -1; r2 <= 1; r2 += 0.02) {
      var w2 = Math.sin(r2 * 3.2 + 2.1) * 0.12 + Math.sin(r2 * 7.5 + 0.6) * 0.04;
      var y2 = g.baseY - poolH * (0.42 + w2);
      if (r2 === -1) ctx.moveTo(g.cx + r2 * g.rx, y2);
      else ctx.lineTo(g.cx + r2 * g.rx, y2);
    }
    ctx.strokeStyle = M.rgba(gc, 0.28);
    ctx.lineWidth = 1;
    ctx.stroke();

    /* contour at the pooling line */
    ctx.beginPath();
    for (var q = -1; q <= 1; q += 0.02) {
      var wave2 = Math.sin(q * 3.2 + 1.2) * 0.14 + Math.sin(q * 7.5 + 2.2) * 0.05;
      var yq = g.baseY - poolH * (0.75 + wave2);
      if (q === -1) ctx.moveTo(g.cx + q * g.rx, yq);
      else ctx.lineTo(g.cx + q * g.rx, yq);
    }
    ctx.strokeStyle = V.hexA('#DFF3EE', 0.5);
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.restore();

    /* rim */
    var rimR2 = radiusAt(1, g, m);
    var rimY = g.baseY - FORM.h * g.S;
    ctx.beginPath();
    ctx.ellipse(g.cx, rimY, rimR2, rimR2 * 0.15, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.30)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(g.cx, rimY, rimR2 * 0.94, rimR2 * 0.14, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(150,170,164,0.75)';
    ctx.fill();

    /* foot shadow on the head */
    var fs = ctx.createRadialGradient(g.cx, g.baseY, 0, g.cx, g.baseY, g.rx * 0.6);
    fs.addColorStop(0, 'rgba(10,14,22,0.45)');
    fs.addColorStop(1, 'rgba(10,14,22,0)');
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(g.cx, g.baseY, g.rx * 0.6, g.ry * 0.9, 0, 0, Math.PI * 2);
    ctx.fillStyle = fs;
    ctx.fill();
    ctx.restore();
  }

  /* ---------------- ui ---------------- */
  function sync() {
    var m = metrics();
    if (outs.rpm) outs.rpm.textContent = s.rpm;
    if (outs.moisture) outs.moisture.textContent = s.moisture.toFixed(1);
    if (outs.ratio) outs.ratio.textContent = s.ratio.toFixed(1);
    if (outs.reduction) outs.reduction.textContent = s.reduction;
    if (meltEl) meltEl.textContent = Math.round(m.melt);
    if (wallEl) wallEl.textContent = m.wall.toFixed(1);
    if (coneEl) coneEl.textContent = m.cone.toFixed(1);
    var st = statusText(m);
    if (noteEl) noteEl.textContent = st[0];
    if (dotEl) dotEl.classList.toggle('warn', st[1]);
    inputs.forEach(function (inp) {
      if (inp.dataset.slider === 'moisture') inp.value = s.moisture;
      if (inp.dataset.slider === 'ratio') inp.value = s.ratio;
      if (inp.dataset.slider === 'rpm') inp.value = s.rpm;
      if (inp.dataset.slider === 'reduction') inp.value = s.reduction;
    });
    draw(performance.now());
  }

  inputs.forEach(function (inp) {
    inp.addEventListener('input', function () {
      s[inp.dataset.slider] = parseFloat(inp.value);
      sync();
    });
  });

  var PRESETS = {
    ash: { rpm: 110, moisture: 19, ratio: 3.2, reduction: 65 },
    celadon: { rpm: 120, moisture: 20, ratio: 2.6, reduction: 48 },
    copper: { rpm: 95, moisture: 18.5, ratio: 3.0, reduction: 92 },
    matte: { rpm: 135, moisture: 21, ratio: 1.5, reduction: 28 }
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-preset]'), function (b) {
    b.addEventListener('click', function () {
      var p = PRESETS[b.dataset.preset];
      if (!p) return;
      s.rpm = p.rpm; s.moisture = p.moisture; s.ratio = p.ratio; s.reduction = p.reduction;
      sync();
    });
  });
  var resetBtn = document.querySelector('[data-lab-reset]');
  if (resetBtn) resetBtn.addEventListener('click', function () {
    s = { rpm: DEFAULTS.rpm, moisture: DEFAULTS.moisture, ratio: DEFAULTS.ratio, reduction: DEFAULTS.reduction };
    sync();
  });

  /* ---------------- loop ---------------- */
  if (cv && stageEl) {
    M.watchSize(stageEl, function (w, h) {
      size = M.fitCanvas(cv, w, h);
      draw(performance.now());
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { rootMargin: '100px' });
      io.observe(stageEl);
    }
    function loop(t) {
      if (last) angle += (s.rpm / 240) * 0.0022 * Math.min(64, t - last) * 2.2;
      last = t;
      if (visible) draw(t);
      if (!M.reduced) requestAnimationFrame(loop);
    }
    if (!M.reduced) requestAnimationFrame(loop);
  }

  sync();
})();
