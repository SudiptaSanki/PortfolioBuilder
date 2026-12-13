/* Hollis Marine — pond ripple acoustic hydrophone tank */
(function () {
  'use strict';

  var stage = document.querySelector('.tank-stage');
  var canvas = document.getElementById('tankCanvas');
  var trace = document.getElementById('traceCanvas');
  if (!stage || !canvas || !trace) return;

  var ctx = canvas.getContext('2d');
  var tctx = trace.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 1, H = 1, TW = 1, TH = 1, dpr = 1;
  var ripples = [];
  var t = 0, muted = false;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var classes = {
    Vessel: ['86 Hz', 'Diesel thrum, 6 blades', 0.82],
    Biological: ['42–180 Hz', 'Humpback phrase, likely juvenile', 0.64],
    Weather: ['2.4 kHz', 'Rain squall crossing the bay', 0.91],
    Geological: ['4.1 Hz', 'Microseism, long-period swell', 0.38]
  };
  var classKeys = Object.keys(classes);
  var activeFilter = 'all';

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = canvas.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var tr = trace.getBoundingClientRect();
    TW = Math.max(1, Math.round(tr.width));
    TH = Math.max(1, Math.round(tr.height));
    trace.width = Math.round(TW * dpr);
    trace.height = Math.round(TH * dpr);
    tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!traceHistory.length || traceHistory.length !== TW) {
      traceHistory = new Array(TW).fill(0).map(function () { return (Math.random() - 0.5) * 0.05; });
    }
  }

  function waterline() { return H * 0.44; }
  function hydro() { return { x: W * 0.80, y: waterline() + 26 }; }

  function drawStage() {
    ctx.clearRect(0, 0, W, H);

    // air
    var air = ctx.createLinearGradient(0, 0, 0, waterline());
    air.addColorStop(0, 'rgba(10, 34, 51, 0.9)');
    air.addColorStop(1, 'rgba(8, 30, 44, 0.92)');
    ctx.fillStyle = air;
    ctx.fillRect(0, 0, W, waterline());

    // light shafts from the left
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < 4; i++) {
      var sx = W * (0.03 + i * 0.09);
      var g = ctx.createLinearGradient(sx, 0, sx + 60, waterline());
      g.addColorStop(0, 'rgba(34, 211, 238, 0.07)');
      g.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx + 26, 0);
      ctx.lineTo(sx + 92, waterline());
      ctx.lineTo(sx + 40, waterline());
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // water body
    var water = ctx.createLinearGradient(0, waterline(), 0, H);
    water.addColorStop(0, '#0a3d52');
    water.addColorStop(0.35, '#072c3d');
    water.addColorStop(1, '#03121c');
    ctx.fillStyle = water;
    ctx.fillRect(0, waterline(), W, H - waterline());

    // caustic bands
    ctx.save();
    ctx.globalAlpha = 0.5;
    for (var c = 0; c < 5; c++) {
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      var yb = waterline() + (c + 1) * (H - waterline()) * 0.16;
      for (var x = 0; x <= W; x += 14) {
        var yy = yb + Math.sin(x * 0.02 + t * 0.5 + c) * 4;
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    ctx.restore();

    // surface line, displaced by ripples
    ctx.beginPath();
    for (var x2 = 0; x2 <= W; x2 += 4) {
      var off = 0;
      for (var r = 0; r < ripples.length; r++) {
        var rp = ripples[r];
        var d = Math.abs(x2 - rp.x);
        off += Math.sin(d * 0.09 - rp.phase) * rp.amp * Math.exp(-d / 160) * 0.9;
      }
      var y2 = waterline() + Math.sin(x2 * 0.013 + t * 0.8) * 1.6 + off;
      if (x2 === 0) ctx.moveTo(x2, y2); else ctx.lineTo(x2, y2);
    }
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.65)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // ripple rings seen from just above the surface
    ripples.forEach(function (rp) {
      for (var k = 0; k < rp.rings; k++) {
        var rr = Math.max(0, rp.phase * 16 - k * 22);
        if (rr <= 0 || rr > 260) continue;
        var a = Math.max(0, 0.34 - rr / 320) * (1 - k * 0.22) * rp.life;
        ctx.strokeStyle = 'rgba(203, 213, 225,' + a.toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(rp.x, waterline() + 3, rr, rr * 0.19, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    // hydrophone unit and cable
    var h = hydro();
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(h.x, 14);
    ctx.quadraticCurveTo(h.x + 16, waterline() * 0.6, h.x, h.y - 12);
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(h.x - 9, h.y - 12, 18, 26);
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(h.x - 9, h.y - 4, 18, 3);
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.arc(h.x, h.y + 12, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '8px "Commit Mono", monospace';
    ctx.fillStyle = 'rgba(165, 243, 252, 0.7)';
    ctx.fillText('HM-A1', h.x + 16, h.y - 2);
    ctx.fillStyle = 'rgba(241, 245, 249, 0.3)';
    ctx.fillText('HYDROPHONE 30 M', h.x + 16, h.y + 10);

    // seabed
    ctx.fillStyle = 'rgba(7, 24, 34, 0.9)';
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, H - 18);
    for (var sxp = 0; sxp <= W; sxp += 10) {
      ctx.lineTo(sxp, H - 18 + Math.sin(sxp * 0.04) * 5 + Math.cos(sxp * 0.017) * 4);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var sxp2 = 0; sxp2 <= W; sxp2 += 10) {
      var sy = H - 18 + Math.sin(sxp2 * 0.04) * 5 + Math.cos(sxp2 * 0.017) * 4;
      if (sxp2 === 0) ctx.moveTo(sxp2, sy); else ctx.lineTo(sxp2, sy);
    }
    ctx.stroke();

    // listening cone from the hydrophone
    ctx.save();
    var cone = ctx.createLinearGradient(h.x, h.y, h.x - 120, H);
    cone.addColorStop(0, 'rgba(34, 211, 238, 0.10)');
    cone.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(h.x - 4, h.y + 4);
    ctx.lineTo(h.x - 150, H - 16);
    ctx.lineTo(h.x + 72, H - 16);
    ctx.lineTo(h.x + 5, h.y + 4);
    ctx.closePath();
    ctx.fill();
    ctx.setLineDash([3, 6]);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.20)';
    ctx.beginPath();
    ctx.moveTo(h.x - 4, h.y + 4);
    ctx.lineTo(h.x - 150, H - 16);
    ctx.moveTo(h.x + 5, h.y + 4);
    ctx.lineTo(h.x + 72, H - 16);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // marker ticks
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.12)';
    ctx.beginPath();
    ctx.moveTo(0, waterline() + 0.5);
    ctx.lineTo(W, waterline() + 0.5);
    ctx.stroke();
  }

  function sampleHydrophone() {
    var h = hydro();
    var sum = 0;
    for (var i = 0; i < ripples.length; i++) {
      var rp = ripples[i];
      var d = Math.hypot(rp.x - h.x, rp.y - h.y);
      var fall = Math.exp(-d / 220) * rp.life;
      sum += Math.sin(d * 0.22 - rp.phase * 2.4) * rp.amp * fall;
    }
    var noise = (Math.random() - 0.5) * 0.12;
    return sum * 0.85 + noise;
  }

  var traceHistory = [];

  function drawTrace() {
    tctx.clearRect(0, 0, TW, TH);
    tctx.strokeStyle = 'rgba(34, 211, 238, 0.15)';
    tctx.lineWidth = 1;
    tctx.beginPath();
    tctx.moveTo(0, TH / 2);
    tctx.lineTo(TW, TH / 2);
    tctx.stroke();

    if (muted) {
      tctx.font = '8px "Commit Mono", monospace';
      tctx.fillStyle = 'rgba(241, 245, 249, 0.35)';
      tctx.fillText('INPUT MUTED', 10, TH / 2 - 8);
      return;
    }

    var v = sampleHydrophone();
    traceHistory.push(v);
    if (traceHistory.length > TW) traceHistory.shift();

    tctx.beginPath();
    for (var i = 0; i < traceHistory.length; i++) {
      var y = TH / 2 - traceHistory[i] * (TH * 0.42);
      if (i === 0) tctx.moveTo(i, y); else tctx.lineTo(i, y);
    }
    tctx.strokeStyle = '#22d3ee';
    tctx.lineWidth = 1;
    tctx.stroke();

    // peak hold
    var peak = 0;
    for (var j = 0; j < traceHistory.length; j++) peak = Math.max(peak, Math.abs(traceHistory[j]));
    tctx.fillStyle = 'rgba(244, 63, 94, 0.8)';
    tctx.fillRect(TW - 2, TH / 2 - peak * (TH * 0.42) - 2, 2, 4);
  }

  function addRipple(x, y, amp) {
    ripples.push({ x: x, y: y, phase: 0, amp: amp, rings: 5, life: 1 });
    stage.classList.add('has-touch');
    if (ripples.length > 7) ripples.shift();
  }

  function logContact(kind, freq, label, conf) {
    var list = document.getElementById('tankLog');
    if (!list) return;
    var li = document.createElement('li');
    var now = new Date();
    li.dataset.kind = kind;
    li.innerHTML = '<time>' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '</time>' +
      '<b>' + label + '<span>' + kind + ' · ' + freq + '</span></b>' +
      '<em>' + conf.toFixed(2) + '</em>';
    if (activeFilter !== 'all' && activeFilter !== kind) li.hidden = true;
    list.prepend(li);
    while (list.children.length > 6) list.removeChild(list.lastElementChild);
  }

  function classifyAndLog() {
    var kind = classKeys[Math.floor(Math.random() * classKeys.length)];
    var data = classes[kind];
    var conf = Math.min(0.97, data[2] + (Math.random() - 0.5) * 0.18);
    logContact(kind, data[0], data[1], conf);
  }

  function loop() {
    if (!document.hidden) {
      t += reduce ? 0 : 0.03;
      ripples.forEach(function (rp) {
        if (!reduce) rp.phase += 0.9;
        rp.life *= 0.988;
      });
      ripples = ripples.filter(function (rp) { return rp.life > 0.02; });
      drawStage();
      drawTrace();
      if (!reduce && Math.random() < 0.0015) {
        addRipple(Math.random() * W, waterline(), 0.5);
      }
    }
    requestAnimationFrame(loop);
  }

  function point(e) {
    var r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  var lastDrop = 0;
  canvas.addEventListener('pointerdown', function (e) {
    var p = point(e);
    addRipple(p.x, p.y, 1.15);
    setTimeout(classifyAndLog, 420);
  });
  if (fine) {
    canvas.addEventListener('pointermove', function (e) {
      var now = performance.now();
      if (now - lastDrop < 150) return;
      lastDrop = now;
      var p = point(e);
      if (p.y > waterline() - 30) addRipple(p.x, waterline(), 0.4);
    });
  }

  var pingBtn = document.querySelector('[data-tank-ping]');
  if (pingBtn) {
    pingBtn.addEventListener('click', function () {
      addRipple(hydro().x - 26, waterline(), 1.5);
      logContact('Vessel', '214 m', 'Transponder return', 0.99);
    });
  }

  var muteBtn = document.querySelector('[data-tank-mute]');
  if (muteBtn) {
    muteBtn.addEventListener('click', function () {
      muted = !muted;
      muteBtn.setAttribute('aria-pressed', String(muted));
      muteBtn.textContent = muted ? 'Unmute' : 'Mute input';
    });
  }

  document.querySelectorAll('[data-tank-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.dataset.tankFilter;
      document.querySelectorAll('[data-tank-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      var rows = document.querySelectorAll('#tankLog li');
      rows.forEach(function (row) {
        row.hidden = activeFilter !== 'all' && row.dataset.kind !== activeFilter;
      });
    });
  });

  var ro = ('ResizeObserver' in window) ? new ResizeObserver(function () { size(); drawStage(); }) : null;
  if (ro) ro.observe(stage);
  else window.addEventListener('resize', size);

  size();
  drawStage();
  drawTrace();
  if (!reduce) requestAnimationFrame(loop);
  else setInterval(function () { drawStage(); drawTrace(); }, 1000);
})();
