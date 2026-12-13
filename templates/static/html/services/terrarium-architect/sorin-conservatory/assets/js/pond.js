/* Sorin — the koi basin. Ripples, carp, lily pads on a warm winter pond. */
(function () {
  'use strict';
  const canvas = document.querySelector('[data-basin]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const W = 1200, H = 620;
  const CX = 600, CY = 344, RX = 470, RY = 214;

  let w = 0, h = 0, dpr = 1, scale = 1, offX = 0, offY = 0;
  let ripples = [];
  let still = false;
  let last = 0;
  let raf = 0;

  const rand = (a, b) => a + Math.random() * (b - a);

  const PALETTE = [
    { body: '#FB7185', spot: '#F0FDF9', fin: 'rgba(251,113,133,.55)', belly: '#FFE4E8' },
    { body: '#F0FDF9', spot: '#FB7185', fin: 'rgba(240,253,249,.4)', belly: '#FFFFFF' },
    { body: '#14332B', spot: '#34D399', fin: 'rgba(52,211,153,.35)', belly: '#3C6A5D' },
    { body: '#E9C46A', spot: '#0C1B18', fin: 'rgba(233,196,106,.45)', belly: '#FFF1C9' },
    { body: '#FB7185', spot: '#0C1B18', fin: 'rgba(251,113,133,.5)', belly: '#FFD9DF' }
  ];

  const fish = Array.from({ length: 5 }, (_, i) => ({
    x: rand(CX - 220, CX + 220),
    y: rand(CY - 80, CY + 90),
    a: rand(0, Math.PI * 2),
    speed: rand(14, 26),
    size: rand(30, 46),
    phase: rand(0, 10),
    turn: rand(-0.4, 0.4),
    pal: PALETTE[i % PALETTE.length],
    flee: 0
  }));

  const pads = [
    { x: 250, y: 470, r: 54, a: 0.3 },
    { x: 372, y: 520, r: 40, a: -0.5 },
    { x: 900, y: 452, r: 62, a: 1.1 },
    { x: 1000, y: 522, r: 36, a: 2.2 },
    { x: 700, y: 210, r: 34, a: 0.8 }
  ];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    w = rect.width || 1200;
    h = rect.height || 620;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    scale = Math.max(w / W, h / H);
    offX = (w - W * scale) / 2;
    offY = (h - H * scale) / 2;
  };

  const withLogical = (fn) => {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.translate(offX, offY);
    ctx.scale(scale, scale);
    fn();
    ctx.restore();
  };

  const toLogical = (clientX, clientY) => {
    const r = canvas.getBoundingClientRect();
    return { x: (clientX - r.left - offX) / scale, y: (clientY - r.top - offY) / scale };
  };

  const addRipple = (x, y, strength = 1, maxR = 150) => {
    if (still) return;
    ripples.push({ x, y, r: 4, max: maxR * strength, life: 0, alpha: 0.55 * strength });
    if (ripples.length > 26) ripples.shift();
    fish.forEach((f) => {
      const d = Math.hypot(f.x - x, f.y - y);
      if (d < 260) {
        f.a += (Math.atan2(f.y - y, f.x - x) - f.a) * 0.35;
        f.flee = 1;
      }
    });
  };

  /* ---------- scenery ---------- */
  const drawWater = (t) => {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.translate(offX, offY);
    ctx.scale(scale, scale);

    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0E3930');
    g.addColorStop(0.42, '#0A2A23');
    g.addColorStop(1, '#04120F');
    ctx.fillStyle = g;
    ctx.fillRect(-offX / scale, -offY / scale, w / scale, h / scale);

    // glasshouse ribs mirrored in the surface
    const rib = ctx.createLinearGradient(0, 0, 0, 120);
    rib.addColorStop(0, 'rgba(207,243,232,.16)');
    rib.addColorStop(1, 'rgba(207,243,232,0)');
    ctx.fillStyle = rib;
    ctx.fillRect(0, 0, W, 130);

    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      const x = 90 + i * 170;
      const sway = Math.sin(t * 0.5 + i) * 12;
      const lg = ctx.createLinearGradient(x + sway, 0, x + sway + 26, 200);
      lg.addColorStop(0, 'rgba(240,253,249,.1)');
      lg.addColorStop(1, 'rgba(240,253,249,0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(x + sway, 0);
      ctx.lineTo(x + sway + 24, 0);
      ctx.lineTo(x + sway + 46, 200);
      ctx.lineTo(x + sway + 16, 200);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';

    // caustic bands
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 5; i++) {
      const y = 170 + i * 78 + Math.sin(t * 0.4 + i * 1.3) * 8;
      ctx.strokeStyle = `rgba(52,211,153,${0.05 - i * 0.006})`;
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(-20, y);
      for (let x = 0; x <= W + 20; x += 60) {
        ctx.lineTo(x, y + Math.sin(x * 0.009 + t * 0.55 + i) * 7);
      }
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';

    // basin rim shadow
    const rim = ctx.createRadialGradient(CX, CY, RY * 0.6, CX, CY, RX * 1.05);
    rim.addColorStop(0, 'rgba(4,18,15,0)');
    rim.addColorStop(0.86, 'rgba(4,18,15,.28)');
    rim.addColorStop(1, 'rgba(4,18,15,.72)');
    ctx.fillStyle = rim;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  };

  const drawPad = (p, t) => {
    const bob = Math.sin(t * 0.8 + p.a) * 2.2;
    ctx.save();
    ctx.translate(p.x, p.y + bob);
    ctx.rotate(p.a + Math.sin(t * 0.3 + p.a) * 0.02);
    ctx.beginPath();
    ctx.ellipse(0, 0, p.r, p.r * 0.62, 0, 0.34, Math.PI * 2 - 0.34);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, -p.r, 0, p.r);
    g.addColorStop(0, '#1E5F4A');
    g.addColorStop(1, '#0C3529');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(52,211,153,.28)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(-p.r * 0.12, -p.r * 0.1, p.r * 0.86, p.r * 0.42, 0, 0.4, Math.PI * 2 - 0.2);
    ctx.strokeStyle = 'rgba(207,243,232,.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  };

  const drawFish = (f, t) => {
    const depth = (f.y - (CY - RY)) / (RY * 2);
    const sc = 0.72 + depth * 0.5;
    const swim = Math.sin(t * 2.2 + f.phase);
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.a);
    ctx.scale(f.size * sc / 40, f.size * sc / 40);
    ctx.globalAlpha = 0.62 + depth * 0.34;

    // tail
    ctx.beginPath();
    ctx.moveTo(-34, 0);
    ctx.quadraticCurveTo(-46, -16 + swim * 5, -58, -12 + swim * 7);
    ctx.quadraticCurveTo(-50, 0, -58, 12 + swim * 7);
    ctx.quadraticCurveTo(-46, 16 + swim * 5, -34, 0);
    ctx.fillStyle = f.pal.fin;
    ctx.fill();

    // body
    ctx.beginPath();
    ctx.moveTo(-35, 0);
    ctx.bezierCurveTo(-30, -15, -6, -20, 14, -17);
    ctx.bezierCurveTo(30, -14, 38, -8, 38, 0);
    ctx.bezierCurveTo(38, 8, 30, 14, 14, 17);
    ctx.bezierCurveTo(-6, 20, -30, 15, -35, 0);
    ctx.closePath();
    const bg = ctx.createLinearGradient(0, -18, 0, 18);
    bg.addColorStop(0, f.pal.body);
    bg.addColorStop(1, f.pal.belly);
    ctx.fillStyle = bg;
    ctx.fill();

    // spots, clipped to the body
    ctx.save();
    ctx.clip();
    ctx.fillStyle = f.pal.spot;
    ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.ellipse(8, -6, 9, 6, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-10, 5, 6, 4, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(22, 6, 4.5, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // pectoral fin
    ctx.beginPath();
    ctx.moveTo(10, 8);
    ctx.quadraticCurveTo(4, 20 + swim * 3, 18, 15);
    ctx.closePath();
    ctx.fillStyle = 'rgba(240,253,249,.35)';
    ctx.fill();

    // eye
    ctx.beginPath();
    ctx.arc(30, -5, 2.1, 0, Math.PI * 2);
    ctx.fillStyle = '#04120F';
    ctx.fill();

    // rim light
    ctx.beginPath();
    ctx.moveTo(-30, -6);
    ctx.bezierCurveTo(-8, -18, 18, -16, 34, -6);
    ctx.strokeStyle = 'rgba(240,253,249,.28)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();
  };

  const drawRipples = () => {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.translate(offX, offY);
    ctx.scale(scale, scale);
    for (const r of ripples) {
      const p = r.life;
      const alpha = r.alpha * (1 - p);
      if (alpha <= 0.01) continue;
      for (let k = 0; k < 3; k++) {
        const rr = r.r + k * 9;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, rr, rr * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(214,245,235,${alpha / (k + 1.6)})`;
        ctx.lineWidth = 1.6 - k * 0.4;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.r * 0.5, r.r * 0.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(207,243,232,${alpha * 0.16})`;
      ctx.fill();
    }
    ctx.restore();
  };

  const step = (now) => {
    const t = now / 1000;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;

    // ripples
    ripples = ripples.filter((r) => {
      r.life += dt * (still ? 0.35 : 0.9);
      r.r += (r.max - r.r) * dt * 1.9;
      return r.life < 1;
    });

    if (!still) {
      for (const f of fish) {
        f.flee = Math.max(0, f.flee - dt * 0.6);
        const boost = 1 + f.flee * 2.2;
        f.turn += Math.sin(t * 0.7 + f.phase) * 0.012;
        f.turn = Math.max(-0.5, Math.min(0.5, f.turn));
        f.a += f.turn * dt;
        const sp = f.speed * boost * dt;
        f.x += Math.cos(f.a) * sp;
        f.y += Math.sin(f.a) * sp * 0.62;
        const nx = (f.x - CX) / (RX * 0.86);
        const ny = (f.y - CY) / (RY * 0.84);
        const d = nx * nx + ny * ny;
        if (d > 1) {
          const toC = Math.atan2(CY - f.y, CX - f.x);
          let diff = ((toC - f.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
          f.a += diff * 0.06;
          f.x += (CX - f.x) * 0.002;
          f.y += (CY - f.y) * 0.002;
        }
      }
      // ambient surface movement
      if (Math.random() < dt * 0.5) {
        addRipple(rand(140, W - 140), rand(140, H - 90), 0.25, 90);
      }
    }

    drawWater(t);
    withLogical(() => {
      pads.forEach((p) => drawPad(p, t));
      // far fish first
      [...fish].sort((a, b) => a.y - b.y).forEach((f) => drawFish(f, t));
    });
    drawRipples();

    raf = requestAnimationFrame(step);
  };

  const stillFrame = () => {
    drawWater(0);
    withLogical(() => {
      pads.forEach((p) => drawPad(p, 0));
      [...fish].sort((a, b) => a.y - b.y).forEach((f) => drawFish(f, 0));
    });
    drawRipples();
  };

  /* ---------- interaction ---------- */
  let lastRipple = 0;
  let lastPos = null;
  canvas.addEventListener('pointermove', (e) => {
    const p = toLogical(e.clientX, e.clientY);
    const now = performance.now();
    if (lastPos) {
      const d = Math.hypot(p.x - lastPos.x, p.y - lastPos.y);
      if (now - lastRipple > 70 && d > 4) {
        addRipple(p.x, p.y, Math.min(0.9, 0.22 + d / 260), 130);
        lastRipple = now;
      }
    }
    lastPos = p;
  }, { passive: true });
  canvas.addEventListener('pointerleave', () => { lastPos = null; });
  canvas.addEventListener('pointerdown', (e) => {
    const p = toLogical(e.clientX, e.clientY);
    addRipple(p.x, p.y, 1, 260);
    addRipple(p.x + 2, p.y + 1, 0.6, 180);
  });

  const pebble = document.querySelector('[data-pebble]');
  if (pebble) {
    pebble.addEventListener('click', () => {
      if (still) {
        still = false;
        const s = document.querySelector('[data-still]');
        if (s) s.setAttribute('aria-pressed', 'false');
        if (window.Sorin && window.Sorin.toast) window.Sorin.toast({ title: 'The water starts moving again', body: 'Surface rings resume from the far rim.' });
      }
      const x = rand(CX - RX * 0.6, CX + RX * 0.6);
      const y = rand(CY - RY * 0.5, CY + RY * 0.5);
      addRipple(x, y, 1.2, 300);
      addRipple(x + 1, y, 0.8, 210);
    });
  }

  const stillBtn = document.querySelector('[data-still]');
  if (stillBtn) {
    stillBtn.addEventListener('click', () => {
      still = !still;
      stillBtn.setAttribute('aria-pressed', String(still));
      stillBtn.textContent = still ? 'Let it move' : 'Still the water';
      if (still) ripples = ripples.slice(-3);
      if (!running) stillFrame();
    });
  }

  resize();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); if (!running) stillFrame(); }, 180);
  });

  let running = false;
  const start = () => {
    if (running) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(step);
  };
  const stop = () => {
    running = false;
    if (raf) cancelAnimationFrame(raf);
  };

  if (reduced.matches) {
    stillFrame();
    canvas.addEventListener('pointerdown', (e) => {
      const p = toLogical(e.clientX, e.clientY);
      ripples = [{ x: p.x, y: p.y, r: 40, max: 160, life: 0.1, alpha: 0.5 }];
      stillFrame();
    });
  } else {
    // only animate while the basin is on screen
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => (en.isIntersecting ? start() : stop()));
      }, { rootMargin: '120px' });
      io.observe(canvas);
    } else {
      start();
    }
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
  }
})();
