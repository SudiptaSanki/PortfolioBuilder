/* Hollis Marine — left-bleed tide & buoy panorama (Canvas 2D) */
(function () {
  'use strict';

  var wrap = document.querySelector('.hero-sea');
  var canvas = document.getElementById('seaCanvas');
  if (!wrap || !canvas) return;

  var ctx = canvas.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, dpr = 1;
  var t = 0, running = true, visible = true, interacting = false;
  var wakes = [];
  var isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var buoys = [
    { id: 'HM-07', x: 0.014, y: 0.63, s: 1.15, phase: 0.4, kind: 'spar', label: 'HM-07' },
    { id: 'HM-12', x: 0.27, y: 0.72, s: 1.55, phase: 2.1, kind: 'torus', label: 'HM-12' },
    { id: 'HM-31', x: 0.53, y: 0.655, s: 0.85, phase: 4.4, kind: 'glider', label: 'HM-31' },
    { id: 'HM-44', x: 0.83, y: 0.70, s: 1.1, phase: 1.2, kind: 'spar', label: 'HM-44' }
  ];
  var particles = [];

  function size() {
    var r = wrap.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedParticles();
  }

  function seedParticles() {
    particles = [];
    var n = Math.round((W * H) / 34000);
    for (var i = 0; i < n; i++) {
      particles.push({
        x: Math.random() * W,
        y: H * (0.44 + Math.random() * 0.56),
        r: 0.4 + Math.random() * 1.1,
        sp: 0.06 + Math.random() * 0.16,
        a: 0.06 + Math.random() * 0.3,
        ph: Math.random() * 6.28
      });
    }
  }

  function horizon() { return H * 0.42; }

  function drawSky() {
    var hz = horizon();
    var sky = ctx.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, '#061a28');
    sky.addColorStop(0.55, '#072334');
    sky.addColorStop(1, '#0a2c3f');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, hz);

    // marine layer haze
    var haze = ctx.createLinearGradient(0, hz - H * 0.18, 0, hz);
    haze.addColorStop(0, 'rgba(34, 211, 238, 0)');
    haze.addColorStop(1, 'rgba(34, 211, 238, 0.10)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, hz - H * 0.18, W, H * 0.18);

    // lighthouse at the bleed edge: only the right half is in frame
    var lx = -26, ly = hz;
    ctx.fillStyle = 'rgba(203, 213, 225, 0.30)';
    ctx.beginPath();
    ctx.moveTo(lx + 6, ly);
    ctx.lineTo(lx + 14, ly - 62);
    ctx.lineTo(lx + 34, ly - 62);
    ctx.lineTo(lx + 42, ly);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(241, 245, 249, 0.42)';
    ctx.fillRect(lx + 10, ly - 66, 30, 5);
    ctx.fillRect(lx + 16, ly - 72, 18, 7);
    ctx.fillStyle = 'rgba(5, 19, 32, 0.55)';
    ctx.fillRect(lx + 20, ly - 60, 10, 8);
    ctx.fillStyle = 'rgba(241, 245, 249, 0.22)';
    ctx.fillRect(lx + 4, ly - 16, 40, 16);
    // rocky base, cut by the edge
    ctx.fillStyle = 'rgba(241, 245, 249, 0.10)';
    ctx.beginPath();
    ctx.moveTo(-10, ly);
    ctx.lineTo(lx + 8, ly - 10);
    ctx.lineTo(lx + 26, ly - 4);
    ctx.lineTo(lx + 52, ly - 9);
    ctx.lineTo(lx + 62, ly);
    ctx.closePath();
    ctx.fill();
    // lamp and sweep
    var lampX = lx + 25, lampY = ly - 69;
    var glow = ctx.createRadialGradient(lampX, lampY, 0, lampX, lampY, H * 0.5);
    glow.addColorStop(0, 'rgba(34, 211, 238, 0.30)');
    glow.addColorStop(0.35, 'rgba(34, 211, 238, 0.06)');
    glow.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W * 0.62, hz + 20);
    // rotating beam, visible as a faint wedge
    var beam = (t * 0.22) % (Math.PI * 2);
    ctx.save();
    ctx.translate(lampX, lampY);
    ctx.rotate(beam);
    var wedge = ctx.createLinearGradient(0, 0, W * 0.55, 0);
    wedge.addColorStop(0, 'rgba(165, 243, 252, 0.16)');
    wedge.addColorStop(1, 'rgba(165, 243, 252, 0)');
    ctx.fillStyle = wedge;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(W * 0.55, -H * 0.05);
    ctx.lineTo(W * 0.55, H * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(234, 252, 255, 0.85)';
    ctx.fillRect(lampX - 2, lampY - 2, 4, 4);

    // stars / aerial marks
    for (var i = 0; i < 26; i++) {
      var sx = ((i * 137.5) % W);
      var sy = (i * 53.3) % (hz * 0.72);
      ctx.fillStyle = 'rgba(241, 245, 249,' + (0.04 + (i % 5) * 0.014) + ')';
      ctx.fillRect(sx, sy, 1, 1);
    }
  }

  function wavePath(amp, freq, speed, base, offset) {
    ctx.beginPath();
    ctx.moveTo(0, base + Math.sin(t * speed + offset) * amp);
    for (var x = 0; x <= W; x += 12) {
      var y = base +
        Math.sin(x * freq + t * speed + offset) * amp +
        Math.sin(x * freq * 2.3 + t * speed * 0.7 + offset * 1.7) * amp * 0.32;
      ctx.lineTo(x, y);
    }
    return ctx;
  }

  function drawSea() {
    var hz = horizon();
    var sea = ctx.createLinearGradient(0, hz, 0, H);
    sea.addColorStop(0, '#0b3348');
    sea.addColorStop(0.28, '#08263a');
    sea.addColorStop(1, '#041018');
    ctx.fillStyle = sea;
    ctx.fillRect(0, hz, W, H - hz);

    // horizon rule
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, hz + 0.5);
    ctx.lineTo(W, hz + 0.5);
    ctx.stroke();

    // perspective depth grid
    ctx.save();
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.09)';
    ctx.lineWidth = 1;
    for (var i = 0; i < 9; i++) {
      var yy = hz + Math.pow(i / 9, 1.65) * (H - hz);
      ctx.beginPath();
      ctx.moveTo(0, yy);
      ctx.lineTo(W, yy);
      ctx.stroke();
    }
    for (var j = 0; j <= 8; j++) {
      var bx = (j / 8) * W;
      ctx.beginPath();
      ctx.moveTo(W * 0.5 + (bx - W * 0.5) * 0.34, hz);
      ctx.lineTo(bx, H);
      ctx.stroke();
    }
    ctx.restore();

    // far swell
    for (var k = 0; k < 4; k++) {
      var base = hz + (k + 1) * (H - hz) * 0.115;
      wavePath(2.2 + k * 1.1, 0.012 + k * 0.004, 0.55 + k * 0.09, base, k * 1.9);
      ctx.strokeStyle = 'rgba(34, 211, 238,' + (0.18 - k * 0.025) + ')';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // near swell with fill
    var nearBase = H * 0.80;
    wavePath(9, 0.008, 0.42, nearBase, 0.6);
    var fill = ctx.createLinearGradient(0, nearBase - 20, 0, H);
    fill.addColorStop(0, 'rgba(12, 52, 74, 0.85)');
    fill.addColorStop(1, 'rgba(4, 16, 24, 0.95)');
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    wavePath(9, 0.008, 0.42, nearBase, 0.6);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // crest highlights
    wavePath(4, 0.021, 0.6, H * 0.90, 2.2);
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.12)';
    ctx.stroke();

    // drifting particles
    for (var p = 0; p < particles.length; p++) {
      var q = particles[p];
      if (running) q.x += q.sp;
      if (q.x > W + 4) q.x = -4;
      q.y += Math.sin(t * 0.5 + q.ph) * 0.06;
      ctx.fillStyle = 'rgba(165, 243, 252,' + q.a + ')';
      ctx.beginPath();
      ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function buoyFloat(b) {
    var bob = Math.sin(t * 0.9 + b.phase) * 5 * b.s;
    var tilt = Math.sin(t * 0.7 + b.phase * 1.4) * 0.05;
    return { x: b.x * W, y: b.y * H + bob, tilt: tilt };
  }

  function drawSpar(b, pos, s) {
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(pos.tilt);
    // mooring line
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.12)';
    ctx.beginPath();
    ctx.moveTo(0, 8 * s);
    ctx.quadraticCurveTo(6 * s, 60 * s, b.x * W * 0.02, H - pos.y);
    ctx.stroke();
    // tower
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.9)';
    ctx.lineWidth = 1.6 * s;
    ctx.beginPath();
    ctx.moveTo(0, 6 * s);
    ctx.lineTo(0, -58 * s);
    ctx.stroke();
    // cross braces
    ctx.lineWidth = 0.9 * s;
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
    ctx.beginPath();
    ctx.moveTo(0, -20 * s); ctx.lineTo(-11 * s, -30 * s);
    ctx.moveTo(0, -20 * s); ctx.lineTo(11 * s, -30 * s);
    ctx.moveTo(0, -40 * s); ctx.lineTo(-8 * s, -48 * s);
    ctx.moveTo(0, -40 * s); ctx.lineTo(8 * s, -48 * s);
    ctx.stroke();
    // solar panel
    ctx.fillStyle = 'rgba(14, 116, 144, 0.85)';
    ctx.fillRect(-13 * s, -62 * s, 26 * s, 3 * s);
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.5)';
    ctx.lineWidth = 0.6;
    ctx.strokeRect(-13 * s, -62 * s, 26 * s, 3 * s);
    // body
    var body = ctx.createLinearGradient(0, -12 * s, 0, 14 * s);
    body.addColorStop(0, '#f1f5f9');
    body.addColorStop(1, '#93a8b8');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(-6 * s, -12 * s);
    ctx.lineTo(6 * s, -12 * s);
    ctx.lineTo(9 * s, 10 * s);
    ctx.quadraticCurveTo(0, 18 * s, -9 * s, 10 * s);
    ctx.closePath();
    ctx.fill();
    // coral band
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(-7.2 * s, -5 * s, 14.4 * s, 3 * s);
    // waterline
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.55)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(0, 9 * s, 13 * s, 2.4 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
    // beacon
    var lit = (Math.sin(t * 1.6 + b.phase) + 1) / 2;
    var g = ctx.createRadialGradient(0, -63 * s, 0, 0, -63 * s, 16 * s);
    g.addColorStop(0, 'rgba(34, 211, 238,' + (0.55 + lit * 0.4) + ')');
    g.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, -63 * s, 16 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eafcff';
    ctx.beginPath();
    ctx.arc(0, -63 * s, 1.8 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTorus(b, pos, s) {
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(pos.tilt * 0.6);
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.14)';
    ctx.beginPath();
    ctx.moveTo(0, 10 * s);
    ctx.lineTo(-6 * s, H - pos.y);
    ctx.stroke();
    // ring
    var ring = ctx.createLinearGradient(-30 * s, -20 * s, 30 * s, 20 * s);
    ring.addColorStop(0, '#e2e8f0');
    ring.addColorStop(0.55, '#8ea6b8');
    ring.addColorStop(1, '#cbd5e1');
    ctx.strokeStyle = ring;
    ctx.lineWidth = 9 * s;
    ctx.beginPath();
    ctx.ellipse(0, 0, 30 * s, 12 * s, -0.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(5, 19, 32, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 30 * s, 12 * s, -0.18, 0, Math.PI * 2);
    ctx.stroke();
    // mast + instruments
    ctx.strokeStyle = '#dbe6ee';
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.moveTo(4 * s, 0);
    ctx.lineTo(4 * s, -34 * s);
    ctx.stroke();
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(1 * s, -30 * s, 6 * s, 2.4 * s);
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.arc(4 * s, -35 * s, 1.7 * s, 0, Math.PI * 2);
    ctx.fill();
    // submerged sensor cage
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.55)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, 9 * s);
    ctx.lineTo(0, 26 * s);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 30 * s, 4 * s, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawGlider(b, pos, s) {
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(pos.tilt);
    // wing
    var wing = ctx.createLinearGradient(-40 * s, 0, 40 * s, 0);
    wing.addColorStop(0, 'rgba(203, 213, 225, 0.5)');
    wing.addColorStop(0.5, '#e2e8f0');
    wing.addColorStop(1, 'rgba(203, 213, 225, 0.5)');
    ctx.fillStyle = wing;
    ctx.beginPath();
    ctx.moveTo(-44 * s, 2 * s);
    ctx.lineTo(-10 * s, -3 * s);
    ctx.lineTo(10 * s, -3 * s);
    ctx.lineTo(44 * s, 2 * s);
    ctx.lineTo(10 * s, 6 * s);
    ctx.lineTo(-10 * s, 6 * s);
    ctx.closePath();
    ctx.fill();
    // body
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.ellipse(0, 0, 14 * s, 4.6 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(-3 * s, -1 * s, 6 * s, 2 * s);
    // tail antenna
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-13 * s, 0);
    ctx.lineTo(-22 * s, -9 * s);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-22 * s, -9 * s, 1.4 * s, 0, Math.PI * 2);
    ctx.fillStyle = '#22d3ee';
    ctx.fill();
    // reflection
    ctx.fillStyle = 'rgba(34, 211, 238, 0.10)';
    ctx.beginPath();
    ctx.ellipse(0, 14 * s, 34 * s, 4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawRing(x, y, r, alpha, color) {
    ctx.strokeStyle = color.replace('A', alpha.toFixed(3));
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    drawSky();
    drawSea();

    // persistent slow pings from the live buoys
    buoys.forEach(function (b, i) {
      var pos = buoyFloat(b);
      if (b.kind === 'spar') drawSpar(b, pos, b.s);
      else if (b.kind === 'torus') drawTorus(b, pos, b.s);
      else drawGlider(b, pos, b.s);

      var cycle = (t * 0.35 + i * 0.9) % 1;
      var maxR = 62 * b.s;
      drawRing(pos.x, pos.y + 8 * b.s, 6 + cycle * maxR, 0.30 * (1 - cycle), 'rgba(34, 211, 238, A)');

      // label
      ctx.font = '9px "Commit Mono", monospace';
      ctx.fillStyle = 'rgba(165, 243, 252, 0.5)';
      ctx.fillText(b.label, pos.x + 14 * b.s, pos.y + 26 * b.s);
    });

    // wakes from pointer
    for (var i = wakes.length - 1; i >= 0; i--) {
      var w = wakes[i];
      w.r += 1.5;
      w.a *= 0.965;
      if (w.a < 0.01) { wakes.splice(i, 1); continue; }
      ctx.strokeStyle = 'rgba(165, 243, 252, ' + w.a.toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function loop() {
    if (!running || !visible) {
      requestAnimationFrame(loop);
      return;
    }
    t += 0.012;
    draw();
    requestAnimationFrame(loop);
  }

  /* ------- interactions ------- */
  function localPoint(e) {
    var r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function pingBuoy(b) {
    var pos = buoyFloat(b);
    for (var i = 0; i < 3; i++) {
      wakes.push({ x: pos.x, y: pos.y, r: 8 + i * 26, a: 0.55 - i * 0.12 });
    }
    var msgs = {
      'HM-07': 'Spar buoy · 3.2 m swell, 9.1 s period. Battery 84%.',
      'HM-12': 'Torus buoy · SST 11.4 °C, salinity 32.1 psu. All sensors nominal.',
      'HM-31': 'Wave glider · 41 km offshore, heading 214°. Upload queued.',
      'HM-44': 'Spar buoy · wind 18 kn SSW, barometer falling 2.1 hPa/3h.'
    };
    if (window.HMToast) {
      window.HMToast({ id: b.id, body: msgs[b.id] || 'Telemetry packet received.' });
    }
  }

  canvas.addEventListener('pointerdown', function (e) {
    var p = localPoint(e);
    wakes.push({ x: p.x, y: p.y, r: 2, a: 0.5 });
    var nearest = null, best = 70;
    buoys.forEach(function (b) {
      var pos = buoyFloat(b);
      var d = Math.hypot(pos.x - p.x, pos.y - p.y);
      if (d < best) { best = d; nearest = b; }
    });
    if (nearest) pingBuoy(nearest);
  });

  if (isFine) {
    var lastMove = 0;
    canvas.addEventListener('pointermove', function (e) {
      var now = performance.now();
      if (now - lastMove < 90) return;
      lastMove = now;
      var p = localPoint(e);
      if (p.y > horizon() - 10) wakes.push({ x: p.x, y: p.y, r: 1, a: 0.16 });
    });
  }

  var pingBtn = document.querySelector('[data-hero-ping]');
  if (pingBtn) {
    pingBtn.addEventListener('click', function () {
      var b = buoys[1];
      pingBuoy(b);
      pingBtn.classList.add('is-active');
      setTimeout(function () { pingBtn.classList.remove('is-active'); }, 260);
    });
  }

  var motionBtn = document.querySelector('[data-hero-motion]');
  if (motionBtn) {
    if (reduce) motionBtn.textContent = 'Motion off';
    motionBtn.addEventListener('click', function () {
      running = !running;
      motionBtn.classList.toggle('is-active', !running);
      motionBtn.textContent = running ? 'Pause drift' : 'Resume drift';
      motionBtn.setAttribute('aria-pressed', String(!running));
    });
  }

  /* ------- tide readout ------- */
  var tideEl = document.querySelector('[data-tide-clock]');
  var levelEl = document.querySelector('[data-tide-level]');
  function tickClock() {
    var d = new Date();
    if (tideEl) {
      tideEl.textContent = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    if (levelEl) {
      // a 12h 25m semidiurnal approximation for a plausible readout
      var mins = d.getHours() * 60 + d.getMinutes();
      var level = 1.55 + Math.sin((mins / 745) * Math.PI * 2 - 1.9) * 1.55;
      levelEl.textContent = level.toFixed(2);
    }
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ------- lifecycle ------- */
  var ro = ('ResizeObserver' in window) ? new ResizeObserver(function () { size(); draw(); }) : null;
  if (ro) ro.observe(wrap);
  else window.addEventListener('resize', function () { size(); draw(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.01 }).observe(wrap);
  }
  document.addEventListener('visibilitychange', function () {
    visible = !document.hidden && visible;
  });

  size();
  if (reduce) {
    t = 3.2;
    draw();
  } else {
    requestAnimationFrame(loop);
  }
})();
