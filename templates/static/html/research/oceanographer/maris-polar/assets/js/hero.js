/* Maris Polar — Sky Tear: aurora behind a rime-covered camera view */
(() => {
  'use strict';

  const stage = document.querySelector('[data-sky-stage]');
  const canvas = document.querySelector('[data-sky-canvas]');
  if (!stage || !canvas) return;
  const MP = window.MP;
  const ctx0 = canvas.getContext('2d');
  if (!ctx0) return;

  const stateLabel = document.querySelector('[data-sky-state]');
  const peelBtn = document.querySelector('[data-sky-peel]');

  let W = 1, H = 1, DPR = 1;
  let visible = true;
  let t0 = performance.now();
  let open = 0;
  let target = 0;
  let tearY = 0;
  let dragging = false;
  let dragStart = { x: 0, y: 0 };
  let startTearY = 0;

  const seed = (n) => {
    let s = n;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  };
  const rand = seed(20261208);

  let stars = [];
  let speckles = [];
  let cracks = [];
  let flakes = [];
  let noise = [];
  let frost = [];
  let streaks = [];
  let crystals = [];
  let iceTexture = null;
  let breaks = [];
  let rays = [];

  function build() {
    const count = Math.round((W * H) / 9000);
    stars = Array.from({ length: 90 }, () => ({
      x: rand() * W,
      y: rand() * H * 0.7,
      r: rand() * 1.4 + 0.3,
      p: rand() * Math.PI * 2,
      s: 0.4 + rand() * 1.4,
    }));
    speckles = Array.from({ length: Math.min(1500, count * 14) }, () => ({
      x: rand() * W,
      y: rand() * H,
      r: 0.6 + rand() * 2.1,
      a: 0.08 + rand() * 0.55,
      dark: rand() > 0.78,
    }));
    cracks = Array.from({ length: 7 }, () => {
      let x = rand() * W;
      let y = rand() * H;
      const pts = [[x, y]];
      const steps = 4 + Math.floor(rand() * 6);
      let ax = (rand() - 0.5) * 2;
      let ay = (rand() - 0.5) * 2;
      for (let i = 0; i < steps; i++) {
        ax += (rand() - 0.5) * 0.5;
        ay += (rand() - 0.5) * 0.5;
        x += ax * W * 0.08;
        y += ay * H * 0.05;
        pts.push([x, y]);
      }
      return { pts, a: 0.12 + rand() * 0.2, w: rand() > 0.6 ? 1.5 : 0.7 };
    });
    frost = Array.from({ length: 5 }, () => ({
      x: rand() * W,
      y: rand() * H,
      r: Math.max(W, H) * (0.18 + rand() * 0.26),
      a: 0.05 + rand() * 0.09,
      cool: rand() > 0.45,
    }));
    streaks = Array.from({ length: 34 }, () => ({
      x: rand() * W,
      y: rand() * H,
      len: W * (0.03 + rand() * 0.14),
      a: 0.02 + rand() * 0.09,
      tilt: (rand() - 0.5) * H * 0.03,
    }));
    crystals = Array.from({ length: 40 }, () => ({
      x: rand() * W,
      y: rand() * H,
      r: 2 + rand() * 7,
      a: 0.12 + rand() * 0.3,
      arms: 3 + Math.floor(rand() * 3),
      rot: rand() * Math.PI,
    }));
    flakes = Array.from({ length: 46 }, () => ({
      x: rand() * W,
      y: rand() * H,
      r: 0.6 + rand() * 1.5,
      v: 5 + rand() * 16,
      d: rand() * Math.PI * 2,
      a: 0.15 + rand() * 0.45,
    }));
    noise = Array.from({ length: 72 }, () => rand());
    breaks = Array.from({ length: 15 }, () => (rand() - 0.5) * 0.022);
    breaks[0] = 0;
    breaks[14] = 0;
    breaks[7] = 0.018;
    breaks[8] = 0.014;
    rays = Array.from({ length: 150 }, () => ({
      x: rand() * W,
      y: H * (0.50 + rand() * 0.28),
      len: H * (0.26 + rand() * 0.32),
      a: 0.07 + rand() * 0.26,
      w: 0.8 + rand() * 2.2,
      ph: rand() * Math.PI * 2,
      sp: 0.0003 + rand() * 0.0009,
      slant: (rand() - 0.5) * 16,
    }));

    /* bake the static rime texture once */
    const tc = document.createElement('canvas');
    tc.width = Math.max(1, Math.round(W * DPR));
    tc.height = Math.max(1, Math.round(H * DPR));
    const tx = tc.getContext('2d');
    tx.scale(DPR, DPR);
    for (const f of frost) {
      const rg = tx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
      rg.addColorStop(0, f.cool ? `rgba(130,176,203,${f.a})` : `rgba(255,255,255,${f.a * 1.5})`);
      rg.addColorStop(1, 'rgba(255,255,255,0)');
      tx.fillStyle = rg;
      tx.fillRect(0, 0, W, H);
    }

    /* fractured plates — the structure that reads as sea ice rather than fog */
    for (let f = 0; f < 10; f++) {
      const cx = rand() * W;
      const cy = rand() * H;
      const n = 5 + Math.floor(rand() * 3);
      const R = Math.min(W, H) * (0.12 + rand() * 0.28);
      const pts = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand() * 0.6;
        const r = R * (0.55 + rand() * 0.75);
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.72]);
      }
      tx.beginPath();
      pts.forEach(([x, y], i) => (i ? tx.lineTo(x, y) : tx.moveTo(x, y)));
      tx.closePath();
      tx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.13)' : 'rgba(120,165,195,0.11)';
      tx.fill();
      tx.strokeStyle = 'rgba(58,92,112,0.16)';
      tx.lineWidth = 1.1;
      tx.stroke();
      tx.strokeStyle = 'rgba(255,255,255,0.28)';
      tx.lineWidth = 0.8;
      tx.beginPath();
      pts.forEach(([x, y], i) => (i ? tx.lineTo(x, y - 1) : tx.moveTo(x, y - 1)));
      tx.stroke();
    }
    for (const sp of speckles) {
      tx.fillStyle = sp.dark ? `rgba(84,120,140,${sp.a * 0.45})` : `rgba(255,255,255,${sp.a})`;
      tx.beginPath();
      tx.arc(sp.x, sp.y, Math.max(0.8, sp.r), 0, Math.PI * 2);
      tx.fill();
    }
    tx.lineCap = 'round';
    for (const s of streaks) {
      tx.strokeStyle = `rgba(255,255,255,${s.a})`;
      tx.lineWidth = 1.4;
      tx.beginPath();
      tx.moveTo(s.x, s.y);
      tx.lineTo(s.x + s.len, s.y + s.tilt);
      tx.stroke();
    }
    for (const c of crystals) {
      tx.strokeStyle = `rgba(255,255,255,${c.a})`;
      tx.lineWidth = 0.8;
      for (let i = 0; i < c.arms; i++) {
        const a = c.rot + (i / c.arms) * Math.PI * 2;
        tx.beginPath();
        tx.moveTo(c.x, c.y);
        tx.lineTo(c.x + Math.cos(a) * c.r, c.y + Math.sin(a) * c.r);
        tx.stroke();
      }
    }
    for (const c of cracks) {
      tx.strokeStyle = `rgba(52,86,106,${c.a})`;
      tx.lineWidth = c.w;
      tx.beginPath();
      c.pts.forEach(([x, y], i) => (i ? tx.lineTo(x, y) : tx.moveTo(x, y)));
      tx.stroke();
      tx.strokeStyle = `rgba(255,255,255,${c.a * 0.55})`;
      tx.lineWidth = c.w * 0.5;
      tx.stroke();
    }
    iceTexture = tc;
  }

  function resize() {
    const fit = MP.fitCanvas(canvas);
    W = fit.w; H = fit.h; DPR = fit.dpr;
    if (!tearY) tearY = H * 0.52;
    build();
  }

  function noiseAt(x) {
    const f = (x / W) * (noise.length - 1);
    const i = Math.floor(f);
    const k = f - i;
    const a = noise[i % noise.length];
    const b = noise[(i + 1) % noise.length];
    return a + (b - a) * k;
  }

  function edge(x, side, t) {
    const f = MP.clamp(x / Math.max(W, 1), 0, 1) * (breaks.length - 1);
    const i = Math.floor(f);
    const k = f - i;
    const a = breaks[i] ?? 0;
    const b = breaks[Math.min(i + 1, breaks.length - 1)] ?? a;
    const jag = a + (b - a) * k;
    const grain = (noiseAt(x) - 0.5) * H * 0.006;
    const base = side === 0 ? tearY - 4 : tearY + 4;
    return base + jag * H + grain + (side === 0 ? -1 : 1) * open * H * 0.135;
  }

  function icePath(side, t) {
    const p = new Path2D();
    const step = Math.max(6, W / 64);
    if (side === 0) {
      p.moveTo(0, 0);
      p.lineTo(W, 0);
      for (let x = W; x >= 0; x -= step) p.lineTo(x, edge(x, 0, t));
    } else {
      p.moveTo(0, H);
      p.lineTo(W, H);
      for (let x = W; x >= 0; x -= step) p.lineTo(x, edge(x, 1, t));
    }
    p.closePath();
    return p;
  }

  function drawAurora(t) {
    ctx0.globalCompositeOperation = 'lighter';
    const wash = ctx0.createLinearGradient(0, 0, 0, H);
    wash.addColorStop(0, 'rgba(14,165,233,0)');
    wash.addColorStop(0.22, 'rgba(14,165,233,0.05)');
    wash.addColorStop(0.45, 'rgba(56,189,248,0.07)');
    wash.addColorStop(0.68, 'rgba(45,212,191,0.04)');
    wash.addColorStop(1, 'rgba(14,165,233,0)');
    ctx0.fillStyle = wash;
    ctx0.fillRect(0, 0, W, H);
    const bands = [
      { y: 0.12, amp: 0.06, col: '56,189,248', a: 0.18, speed: 0.00013, ph: 0.0, hgt: 0.52 },
      { y: 0.22, amp: 0.085, col: '125,211,252', a: 0.14, speed: 0.00019, ph: 1.8, hgt: 0.46 },
      { y: 0.32, amp: 0.055, col: '45,212,191', a: 0.11, speed: 0.00011, ph: 3.4, hgt: 0.40 },
      { y: 0.42, amp: 0.10, col: '14,165,233', a: 0.15, speed: 0.00023, ph: 5.1, hgt: 0.36 },
      { y: 0.52, amp: 0.05, col: '224,242,254', a: 0.09, speed: 0.00009, ph: 2.3, hgt: 0.34 },
      { y: 0.6, amp: 0.06, col: '56,189,248', a: 0.08, speed: 0.00017, ph: 4.2, hgt: 0.30 },
    ];
    bands.forEach((b, idx) => {
      const grad = ctx0.createLinearGradient(0, H * b.y, 0, H * (b.y + b.hgt));
      grad.addColorStop(0, `rgba(${b.col},0)`);
      grad.addColorStop(0.28, `rgba(${b.col},${b.a})`);
      grad.addColorStop(0.62, `rgba(${b.col},${b.a * 0.42})`);
      grad.addColorStop(1, `rgba(${b.col},0)`);
      ctx0.fillStyle = grad;
      ctx0.beginPath();
      const pts = 46;
      for (let i = 0; i <= pts; i++) {
        const x = (i / pts) * W;
        const y = H * b.y + Math.sin(x * 0.006 + t * b.speed + b.ph) * H * b.amp + Math.sin(x * 0.014 - t * b.speed * 1.7 + idx) * H * b.amp * 0.45;
        if (i === 0) ctx0.moveTo(x, y); else ctx0.lineTo(x, y);
      }
      for (let i = pts; i >= 0; i--) {
        const x = (i / pts) * W;
        const y = H * (b.y + b.hgt) + Math.sin(x * 0.006 + t * b.speed + b.ph + 0.6) * H * b.amp;
        ctx0.lineTo(x, y);
      }
      ctx0.closePath();
      ctx0.fill();
    });
    /* vertical rays — the striation that makes it read as a curtain */
    rays.forEach((r, i) => {
      const flick = 0.55 + 0.45 * Math.sin(t * r.sp + r.ph);
      const col = i % 5 === 0 ? '125,211,252' : i % 7 === 0 ? '45,212,191' : '56,189,248';
      ctx0.strokeStyle = `rgba(${col},${r.a * flick})`;
      ctx0.lineWidth = r.w;
      ctx0.beginPath();
      ctx0.moveTo(r.x, r.y);
      ctx0.lineTo(r.x + r.slant, r.y - r.len * (0.7 + 0.3 * flick));
      ctx0.stroke();
    });

    ctx0.globalCompositeOperation = 'source-over';
  }

  function drawStars(t) {
    for (const s of stars) {
      const a = 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.0012 * s.s + s.p));
      ctx0.fillStyle = `rgba(226,240,250,${a})`;
      ctx0.fillRect(s.x, s.y, s.r, s.r);
    }
  }

  function drawSlab(path, side, t) {
    const grad = ctx0.createLinearGradient(0, 0, W * 0.35, H);
    grad.addColorStop(0, side === 0 ? '#D6E7F2' : '#C3D8E6');
    grad.addColorStop(0.5, '#C6DCEA');
    grad.addColorStop(1, side === 0 ? '#AEC7DA' : '#9FBBCE');
    ctx0.save();
    ctx0.globalAlpha = 0.93;
    ctx0.fillStyle = grad;
    ctx0.fill(path);
    ctx0.globalAlpha = 1;
    ctx0.clip(path);

    if (iceTexture) ctx0.drawImage(iceTexture, 0, 0, W, H);
    /* sky glow bleeding through the rime at the top of the frame */
    if (side === 0) {
      const glow = ctx0.createLinearGradient(0, 0, 0, H * 0.5);
      glow.addColorStop(0, 'rgba(56,189,248,0.16)');
      glow.addColorStop(1, 'rgba(56,189,248,0)');
      ctx0.fillStyle = glow;
      ctx0.fillRect(0, 0, W, H * 0.5);
    }
    /* soft sheen bands */
    const sheen = ctx0.createLinearGradient(W * 0.1, 0, W * 0.9, H);
    sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
    sheen.addColorStop(0.4, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.75, 'rgba(120,170,200,0.10)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx0.fillStyle = sheen;
    ctx0.fillRect(0, 0, W, H);
    ctx0.restore();

    /* lit rim along the tear */
    ctx0.save();
    ctx0.strokeStyle = 'rgba(186,230,253,0.85)';
    ctx0.lineWidth = 2;
    ctx0.shadowColor = 'rgba(56,189,248,0.85)';
    ctx0.shadowBlur = 12;
    ctx0.beginPath();
    const step = Math.max(6, W / 64);
    for (let x = 0; x <= W; x += step) {
      const y = edge(x, side, t);
      if (x === 0) ctx0.moveTo(x, y); else ctx0.lineTo(x, y);
    }
    ctx0.stroke();
    ctx0.restore();
  }

  function drawSnow(t) {
    for (const f of flakes) {
      const y = ((f.y + (t * 0.001 * f.v)) % (H + 20)) - 10;
      const x = (f.x + Math.sin(t * 0.0004 + f.d) * 12 + W) % W;
      ctx0.fillStyle = `rgba(235,246,252,${f.a})`;
      ctx0.beginPath();
      ctx0.arc(x, y, f.r, 0, Math.PI * 2);
      ctx0.fill();
    }
  }

  function frame(now) {
    if (!visible) { requestAnimationFrame(frame); return; }
    const t = MP.reduced ? 2400 : now - t0;

    if (MP.reduced) {
      open = target;
    } else {
      open += (target - open) * 0.11;
      if (Math.abs(target - open) < 0.001) open = target;
    }

    const sky = ctx0.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#020A12');
    sky.addColorStop(0.45, '#05141F');
    sky.addColorStop(1, '#07202E');
    ctx0.fillStyle = sky;
    ctx0.fillRect(0, 0, W, H);

    drawStars(t);
    drawAurora(t);

    const up = icePath(0, t);
    const down = icePath(1, t);
    ctx0.save();
    ctx0.translate(0, -open * 22);
    drawSlab(up, 0, t);
    ctx0.restore();
    ctx0.save();
    ctx0.translate(0, open * 22);
    drawSlab(down, 1, t);
    ctx0.restore();

    /* faint cold fog at the seam, and aurora leaking through when sealed */
    const seamGlow = ctx0.createLinearGradient(0, tearY - H * 0.05, 0, tearY + H * 0.05);
    seamGlow.addColorStop(0, 'rgba(14,165,233,0)');
    seamGlow.addColorStop(0.5, `rgba(56,189,248,${0.22 + 0.28 * open})`);
    seamGlow.addColorStop(1, 'rgba(14,165,233,0)');
    ctx0.fillStyle = seamGlow;
    ctx0.fillRect(0, tearY - H * 0.05, W, H * 0.1);
    ctx0.strokeStyle = `rgba(186,230,253,${0.5 - open * 0.2})`;
    ctx0.lineWidth = 1;
    ctx0.beginPath();
    for (let x = 0; x <= W; x += Math.max(6, W / 64)) {
      const y = (edge(x, 0, t) + edge(x, 1, t)) / 2;
      if (x === 0) ctx0.moveTo(x, y); else ctx0.lineTo(x, y);
    }
    ctx0.stroke();

    drawSnow(t);

    const isOpen = open > 0.45;
    stage.dataset.open = isOpen ? '1' : '0';
    stage.classList.toggle('is-open', isOpen);

    requestAnimationFrame(frame);
  }

  /* ---- interaction ---- */
  const setOpen = (v) => {
    target = MP.clamp(v, 0, 1);
    if (stateLabel) stateLabel.textContent = target > 0.45 ? 'Ice open · aurora visible' : target > 0.05 ? 'Peeling' : 'Ice sealed';
    if (peelBtn) {
      peelBtn.setAttribute('aria-pressed', String(target > 0.45));
      peelBtn.textContent = target > 0.45 ? 'Close' : 'Peel';
    }
  };

  const localPoint = (e) => {
    const r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    dragStart = localPoint(e);
    startTearY = tearY;
    stage.classList.add('is-dragging');
    stage.setPointerCapture?.(e.pointerId);
    setOpen(0.02);
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const p = localPoint(e);
    const dist = Math.hypot(p.x - dragStart.x, p.y - dragStart.y);
    tearY = MP.clamp(startTearY + (p.y - dragStart.y) * 0.4, H * 0.18, H * 0.82);
    setOpen(MP.clamp(dist / (H * 0.42), 0, 1));
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    setOpen(target > 0.5 ? 1 : 0);
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('pointerleave', (e) => { if (dragging && e.pointerType === 'mouse') endDrag(); });

  peelBtn?.addEventListener('click', () => {
    tearY = H * 0.52;
    setOpen(target > 0.45 ? 0 : 1);
  });

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => { resize(); if (!H) tearY = 0; });
    ro.observe(stage);
  } else {
    window.addEventListener('resize', resize);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.01 }).observe(stage);
  }

  resize();
  requestAnimationFrame(frame);
})();
