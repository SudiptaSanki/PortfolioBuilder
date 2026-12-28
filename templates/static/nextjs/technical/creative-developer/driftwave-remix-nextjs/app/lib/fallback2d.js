// Driftwave Synth — Canvas 2D fallback visualizer.
// Used for ?no3d, when WebGL is unavailable, or after a WebGL context loss.
// It consumes the same 64-band spectrum + energy interface as the Three.js stage
// so presets, stem mutes and BPM changes stay visible without WebGL.

import { SCENES, SCENE_MAP } from '../data/content.js';

const BAR_COUNT = 64;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function parseHex(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
const mixRgb = (a, b, t) => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

export function create2DStage(host, api) {
  const canvas = document.createElement('canvas');
  canvas.className = 'dw-canvas dw-2d';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    throw new Error('no 2d context');
  }

  const startScene = SCENE_MAP[api.getState().sceneId] || SCENES[0];
  let colA = parseHex(startScene.accent[0]);
  let colB = parseHex(startScene.accent[1]);
  let colC = parseHex(startScene.accent[2]);
  let tgtA = colA.slice();
  let tgtB = colB.slice();
  let tgtC = colC.slice();
  let lastSceneId = startScene.id;

  const bands = new Float32Array(BAR_COUNT);
  const barH = new Float32Array(BAR_COUNT);
  const rawE = { bass: 0, mid: 0, high: 0, beat: 0, level: 0 };
  const eSm = { bass: 0, mid: 0, high: 0, beat: 0, level: 0 };
  let simTime = 0;
  let spin = 0;
  let userRot = 0;
  let pointerNX = 0;
  let pointerNY = 0;
  let dragging = false;
  let lastPX = 0;
  let lastPY = 0;
  let W = 1;
  let H = 1;

  const onDown = (ev) => {
    if (ev.button !== undefined && ev.button !== 0) return;
    dragging = true;
    lastPX = ev.clientX;
    lastPY = ev.clientY;
    canvas.classList.add('is-grabbing');
    try {
      canvas.setPointerCapture(ev.pointerId);
    } catch (e) {
      /* noop */
    }
  };
  const onMove = (ev) => {
    if (dragging) {
      userRot += (ev.clientX - lastPX) * 0.011;
      lastPX = ev.clientX;
      lastPY = ev.clientY;
      wake();
      return;
    }
    if (ev.pointerType === 'mouse') {
      const r = canvas.getBoundingClientRect();
      pointerNX = ((ev.clientX - r.left) / r.width - 0.5) * 2;
      pointerNY = ((ev.clientY - r.top) / r.height - 0.5) * 2;
    }
  };
  const onUp = (ev) => {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove('is-grabbing');
    try {
      if (ev && ev.pointerId !== undefined) canvas.releasePointerCapture(ev.pointerId);
    } catch (e) {
      /* noop */
    }
  };
  const onLeave = () => {
    pointerNX = 0;
    pointerNY = 0;
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('pointerleave', onLeave);

  // Dust motes (deterministic)
  const motes = [];
  let seed = 4321;
  const rnd = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  };
  for (let i = 0; i < 46; i++) {
    motes.push({ x: rnd(), y: rnd(), s: 0.6 + rnd() * 1.8, p: rnd() * 6.28, v: 0.3 + rnd() * 0.7 });
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, host.clientWidth);
    H = Math.max(1, host.clientHeight);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(dt) {
    api.sample(bands, rawE);
    const st = api.getState();
    const sc = SCENE_MAP[st.sceneId] || SCENES[0];
    if (sc.id !== lastSceneId) {
      lastSceneId = sc.id;
      tgtA = parseHex(sc.accent[0]);
      tgtB = parseHex(sc.accent[1]);
      tgtC = parseHex(sc.accent[2]);
    }
    const kUp = (cur, tgt, up) => cur + (tgt - cur) * (tgt > cur ? up : 0.1);
    eSm.bass = kUp(eSm.bass, rawE.bass, 0.38);
    eSm.mid = kUp(eSm.mid, rawE.mid, 0.34);
    eSm.high = kUp(eSm.high, rawE.high, 0.36);
    eSm.beat = rawE.beat;
    eSm.level = kUp(eSm.level, rawE.level, 0.32);

    colA = mixRgb(colA, tgtA, 0.1);
    colB = mixRgb(colB, tgtB, 0.1);
    colC = mixRgb(colC, tgtC, 0.1);

    simTime += dt;
    const bpmNorm = (st.bpm - 96) / 32;
    spin += dt * (0.16 + bpmNorm * 0.16 + eSm.mid * 0.6 + eSm.level * 0.2);

    // Background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#11151d');
    bg.addColorStop(0.62, '#0f1117');
    bg.addColorStop(1, '#0b0d12');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Dot grid
    ctx.fillStyle = 'rgba(240,242,245,0.05)';
    const step = 44;
    for (let y = step / 2; y < H; y += step) {
      for (let x = step / 2; x < W; x += step) ctx.fillRect(x, y, 1.4, 1.4);
    }

    const cx = W * 0.5 + pointerNX * 14;
    const cy = H < 520 ? H * 0.46 : H * 0.45 + pointerNY * 8;
    const R = Math.min(W * 0.31, H * 0.28);

    // Stage floor glow
    const floorY = cy + R * 1.2;
    const fg = ctx.createRadialGradient(cx, floorY, 4, cx, floorY, R * 1.5);
    fg.addColorStop(0, rgba(colA, 0.34 + eSm.beat * 0.2));
    fg.addColorStop(0.5, rgba(colB, 0.12));
    fg.addColorStop(1, rgba(colB, 0));
    ctx.save();
    ctx.translate(cx, floorY);
    ctx.scale(1, 0.24);
    ctx.translate(-cx, -floorY);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(cx, floorY, R * 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Floor rings
    ctx.save();
    ctx.translate(cx, floorY);
    ctx.scale(1, 0.24);
    ctx.strokeStyle = rgba(colA, 0.42 + eSm.beat * 0.3);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, R * (0.95 + eSm.bass * 0.04), 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = rgba(colB, 0.3);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, R * 1.24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Dust motes
    for (const m of motes) {
      const mx = ((m.x + Math.sin(simTime * 0.2 * m.v + m.p) * 0.02) % 1) * W;
      const my = ((m.y - simTime * 0.008 * m.v + 1) % 1) * H;
      const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(simTime * 1.4 + m.p * 5));
      ctx.fillStyle = rgba(m.p > 3.1 ? colB : colA, 0.3 * tw);
      ctx.beginPath();
      ctx.arc(mx, my, m.s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Halo ellipses
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = rgba(colB, 0.42 + eSm.mid * 0.3);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, R * 1.28, R * 0.4, -0.42 + Math.sin(simTime * 0.3) * 0.1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = rgba(colA, 0.46 + eSm.high * 0.3);
    ctx.beginPath();
    ctx.ellipse(0, 0, R * 1.05, R * 0.34, 0.56 - Math.sin(simTime * 0.24) * 0.1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Radial frequency bars
    const rotBase = spin * 0.5 + userRot;
    const gainH = R * (0.42 + eSm.level * 0.3);
    for (let i = 0; i < BAR_COUNT; i++) {
      const target = 0.08 + bands[i] * (0.9 + eSm.level * 0.4);
      barH[i] += (target - barH[i]) * (target > barH[i] ? 0.5 : 0.16);
      const ang = rotBase + (i / BAR_COUNT) * Math.PI * 2;
      const r0 = R * 1.0;
      const r1 = r0 + barH[i] * gainH;
      const x = i / (BAR_COUNT - 1);
      const c = x < 0.5 ? mixRgb(colA, colB, x * 2) : mixRgb(colB, colC, (x - 0.5) * 2);
      const alpha = 0.62 + eSm.beat * 0.32;
      ctx.strokeStyle = rgba(c, alpha);
      ctx.lineWidth = Math.max(2.2, R * 0.028);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx.stroke();
    }
    // Base ring
    ctx.strokeStyle = rgba(colA, 0.5);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // Central faceted harmonic body
    const pts = 48;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(spin * 0.7 + userRot * 0.7);
    const bodyR = R * 0.62 * (1 + eSm.bass * 0.06 + eSm.beat * 0.035);
    ctx.beginPath();
    for (let i = 0; i <= pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const wave =
        Math.sin(a * 3 + simTime * 1.3) * 0.08 +
        Math.sin(a * 5 - simTime * 0.9) * 0.05 +
        Math.sin(a * 2 + simTime * 0.6) * 0.06;
      const r = bodyR * (1 + wave * (0.35 + eSm.bass * 1.15) + eSm.bass * 0.05);
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r * 0.86;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const bodyGrad = ctx.createRadialGradient(-bodyR * 0.3, -bodyR * 0.35, bodyR * 0.05, 0, 0, bodyR * 1.2);
    bodyGrad.addColorStop(0, rgba(mixRgb(colA, [255, 255, 255], 0.35), 0.85));
    bodyGrad.addColorStop(0.45, rgba(colA, 0.5 + eSm.beat * 0.2));
    bodyGrad.addColorStop(1, rgba(colB, 0.28));
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(colB, [255, 255, 255], 0.3), 0.85);
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner faceted core
    const coreR = R * 0.2 * (1 + eSm.beat * 0.32 + eSm.bass * 0.26);
    ctx.rotate(-spin * 1.4);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rr = i % 2 === 0 ? coreR : coreR * 0.72;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = rgba(colC, 0.9);
    ctx.fill();
    ctx.restore();
  }

  let raf = 0;
  let disposed = false;
  let visible = true;
  let lastNow = performance.now();
  let frames = 0;

  function renderOnce() {
    if (disposed) return;
    draw(0.016);
    frames += 1;
  }

  function loop() {
    raf = 0;
    if (disposed) return;
    if (!visible) {
      raf = requestAnimationFrame(loop);
      return;
    }
    const now = performance.now();
    const dt = clamp((now - lastNow) / 1000, 0.001, 0.05);
    lastNow = now;
    draw(dt);
    frames += 1;
    if (!api.isReduced()) raf = requestAnimationFrame(loop);
  }

  function wake() {
    if (disposed) return;
    if (api.isReduced()) {
      renderOnce();
      return;
    }
    if (!raf) {
      lastNow = performance.now();
      raf = requestAnimationFrame(loop);
    }
  }

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => {
      resize();
      if (api.isReduced()) renderOnce();
    });
    ro.observe(host);
  }
  const onWinResize = () => {
    resize();
    if (api.isReduced()) renderOnce();
  };
  window.addEventListener('resize', onWinResize);
  let io = null;
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) wake();
      },
      { threshold: 0.01 }
    );
    io.observe(host);
  }

  resize();
  renderOnce();
  if (!api.isReduced()) wake();

  return {
    mode: 'canvas2d',
    wake,
    renderOnce,
    resize,
    getInfo() {
      return { frames, energy: { ...eSm }, visible, reduced: api.isReduced(), interaction: { rotY: userRot, rotX: 0 } };
    },
    destroy() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      window.removeEventListener('resize', onWinResize);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.remove();
    },
  };
}
