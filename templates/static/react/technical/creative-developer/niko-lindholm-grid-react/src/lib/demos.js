/* Procedural mini-demos for the seven builds. Each one is drawn in Canvas 2D so the
   portfolio ships with zero stock imagery: `drawDemo(kind, ctx, w, h, t)` paints a
   single frame at time t (seconds) into a context already scaled to CSS pixels. */

const C = {
  void: '#0A0B0E',
  void2: '#0D0F15',
  panel: '#12151C',
  line: '#1C2029',
  line2: '#2A303C',
  red: '#FF3B1F',
  redSoft: 'rgba(255,59,31,0.55)',
  bone: '#F2F3F5',
  steel: '#8B93A1'
};

function mono(ctx, size = 9, alpha = 0.62, weight = 500) {
  ctx.font = `${weight} ${size}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = `rgba(139,147,161,${alpha})`;
  ctx.textBaseline = 'alphabetic';
}

function frame(ctx, w, h) {
  ctx.fillStyle = C.void;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(28,32,41,0.9)';
  ctx.lineWidth = 1;
  const gx = w / 8;
  const gy = h / 5;
  ctx.beginPath();
  for (let i = 1; i < 8; i += 1) {
    ctx.moveTo(Math.round(i * gx) + 0.5, 0);
    ctx.lineTo(Math.round(i * gx) + 0.5, h);
  }
  for (let j = 1; j < 5; j += 1) {
    ctx.moveTo(0, Math.round(j * gy) + 0.5);
    ctx.lineTo(w, Math.round(j * gy) + 0.5);
  }
  ctx.stroke();
}

function corner(ctx, w, h, left, right) {
  mono(ctx, 9, 0.68);
  ctx.textAlign = 'left';
  ctx.fillText(left, 14, h - 12);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,59,31,0.8)';
  ctx.fillText(right, w - 14, h - 12);
  ctx.textAlign = 'left';
}

/* 1 — Aurelia Flux: low-res fluid light field upscaled with smoothing. */
let fluxCanvas = null;
function drawFlux(ctx, w, h, t) {
  const iw = 84;
  const ih = 50;
  if (!fluxCanvas) {
    fluxCanvas = document.createElement('canvas');
    fluxCanvas.width = iw;
    fluxCanvas.height = ih;
  }
  const fctx = fluxCanvas.getContext('2d');
  const img = fctx.createImageData(iw, ih);
  const d = img.data;
  const tt = t * 0.9;
  for (let y = 0; y < ih; y += 1) {
    const v = y / ih;
    for (let x = 0; x < iw; x += 1) {
      const u = x / iw;
      const dx = u - 0.5;
      const dy = v - 0.5;
      const rad = Math.sqrt(dx * dx + dy * dy);
      const f =
        Math.sin(u * 6.5 + tt) * Math.cos(v * 5.5 - tt * 1.15) +
        Math.sin((u + v) * 4.6 - tt * 0.8) +
        Math.cos(rad * 11.5 - tt * 1.4);
      const n = Math.max(0, Math.min(1, 0.5 + 0.42 * Math.sin(f * 2.3)));
      const n2 = Math.max(0, n - 0.62) / 0.38;
      const i = (y * iw + x) * 4;
      d[i] = Math.min(255, 10 + 245 * n * (0.58 + 0.42 * n) + 150 * n2 * n2);
      d[i + 1] = Math.min(255, 11 + 48 * n * n + 168 * n2 * n2 * n2);
      d[i + 2] = Math.min(255, 15 + 16 * n + 170 * n2 * n2 * n2);
      d[i + 3] = 255;
    }
  }
  fctx.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(fluxCanvas, 0, 0, w, h);

  /* hairline scan + reticle */
  ctx.strokeStyle = 'rgba(242,243,245,0.16)';
  ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
  const sx = w * (0.5 + 0.32 * Math.sin(tt * 0.55));
  ctx.strokeStyle = 'rgba(242,243,245,0.35)';
  ctx.beginPath();
  ctx.moveTo(sx + 0.5, 0);
  ctx.lineTo(sx + 0.5, h);
  ctx.stroke();
  corner(ctx, w, h, 'FLUX FIELD · GLSL', '60 FPS');
}

/* 2 — Kide Waveform: layered waveform bars with a moving playhead. */
function drawWave(ctx, w, h, t) {
  frame(ctx, w, h);
  const pad = 26;
  const cy = h * 0.52;
  const bars = 44;
  const bw = (w - pad * 2) / bars;
  for (let i = 0; i < bars; i += 1) {
    const u = i / (bars - 1);
    const env = Math.sin(u * Math.PI) * 0.72 + 0.28;
    const amp =
      env *
      (0.5 +
        0.28 * Math.sin(t * 2.6 + i * 0.52) +
        0.16 * Math.sin(t * 4.1 - i * 0.31) +
        0.08 * Math.cos(t * 7.3 + i * 1.4));
    const bh = Math.max(3, Math.abs(amp) * h * 0.44);
    const x = pad + i * bw + 1;
    const hot = i / bars < ((t * 0.16) % 1.1);
    ctx.fillStyle = hot ? 'rgba(255,59,31,0.92)' : 'rgba(255,59,31,0.42)';
    ctx.fillRect(x, cy - bh, Math.max(2, bw - 3), bh);
    ctx.fillStyle = 'rgba(139,147,161,0.22)';
    ctx.fillRect(x, cy + 3, Math.max(2, bw - 3), bh * 0.34);
  }
  ctx.strokeStyle = 'rgba(28,32,41,1)';
  ctx.beginPath();
  ctx.moveTo(pad, cy + 0.5);
  ctx.lineTo(w - pad, cy + 0.5);
  ctx.stroke();
  const px = pad + (((t * 0.16) % 1.08) / 1.08) * (w - pad * 2);
  ctx.strokeStyle = 'rgba(242,243,245,0.7)';
  ctx.beginPath();
  ctx.moveTo(px + 0.5, 18);
  ctx.lineTo(px + 0.5, h - 30);
  ctx.stroke();
  ctx.fillStyle = C.red;
  ctx.beginPath();
  ctx.arc(px, 18, 2.4, 0, Math.PI * 2);
  ctx.fill();
  corner(ctx, w, h, 'KIDE WAVEFORM · 11 MS', '−6 dB');
}

/* 3 — Takt Motion Kit: three easing curves with riders tracing them. */
function bezPoint(p0, p1, p2, p3, u) {
  const m = 1 - u;
  return m * m * m * p0 + 3 * m * m * u * p1 + 3 * m * u * u * p2 + u * u * u * p3;
}
function drawEase(ctx, w, h, t) {
  frame(ctx, w, h);
  const x0 = 34;
  const x3 = w - 34;
  const y0 = h - 42;
  const y3 = 34;
  const curves = [
    { c1: [0.16, 1], c2: [0.3, 1], col: 'rgba(255,59,31,0.95)', off: 0 },
    { c1: [0.34, 1.56], c2: [0.64, 1], col: 'rgba(242,243,245,0.7)', off: 0.33 },
    { c1: [0.4, 0], c2: [0.2, 1], col: 'rgba(139,147,161,0.65)', off: 0.66 }
  ];
  curves.forEach((c) => {
    const p1x = x0 + (x3 - x0) * c.c1[0];
    const p1y = y0 - (y0 - y3) * c.c1[1];
    const p2x = x0 + (x3 - x0) * c.c2[0];
    const p2y = y0 - (y0 - y3) * c.c2[1];
    ctx.strokeStyle = c.col;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(p1x, p1y, p2x, p2y, x3, y3);
    ctx.stroke();
    for (let k = 0; k < 9; k += 1) {
      const u = (((t * 0.5 + c.off) % 1) - k * 0.016 + 1) % 1;
      const px = bezPoint(x0, p1x, p2x, x3, u);
      const py = bezPoint(y0, p1y, p2y, y3, u);
      ctx.globalAlpha = k === 0 ? 1 : 0.5 - k * 0.05;
      ctx.fillStyle = k === 0 ? c.col : c.col;
      ctx.beginPath();
      ctx.arc(px, py, k === 0 ? 4 : Math.max(0.6, 2.6 - k * 0.25), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  });
  ctx.strokeStyle = 'rgba(242,243,245,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x0, y0 + 0.5);
  ctx.lineTo(x3, y0 + 0.5);
  ctx.moveTo(x0 + 0.5, y0);
  ctx.lineTo(x0 + 0.5, y3);
  ctx.stroke();
  corner(ctx, w, h, 'TAKT · MOVE 07 · SPRING', 'cubic-bezier');
}

/* 4 — Norr Layout System: colour tokens, spacing bars and a live type scale. */
function drawTokens(ctx, w, h, t) {
  frame(ctx, w, h);
  const swatches = [C.red, C.bone, C.steel, '#2A303C', '#12151C'];
  const names = ['action', 'ink', 'muted', 'line', 'surface'];
  const sx = 24;
  swatches.forEach((col, i) => {
    const y = 28 + i * 30;
    const pulse = i === Math.floor((t * 0.9) % 5) ? 1 : 0;
    ctx.fillStyle = col;
    ctx.fillRect(sx, y, 26, 22);
    ctx.strokeStyle = pulse ? C.red : 'rgba(242,243,245,0.22)';
    ctx.lineWidth = pulse ? 2 : 1;
    ctx.strokeRect(sx + 0.5 - pulse, y + 0.5 - pulse, 25 + pulse * 2, 21 + pulse * 2);
    mono(ctx, 9, 0.78);
    ctx.fillText(names[i], sx + 36, y + 14);
  });
  /* type scale on the right */
  const tx = Math.round(w * 0.42);
  const scale = [
    { label: 'display / 64', h: 16, wf: 0.92, y: 34 },
    { label: 'title / 36', h: 10, wf: 0.72, y: 72 },
    { label: 'body / 17', h: 5, wf: 0.6, y: 108 },
    { label: 'mono / 12', h: 3, wf: 0.46, y: 136 },
    { label: 'caption / 11', h: 2, wf: 0.34, y: 158 }
  ];
  scale.forEach((row, i) => {
    const grow = 0.86 + 0.14 * Math.sin(t * 1.4 - i * 0.5);
    const bw = (w - tx - 24) * row.wf * grow;
    ctx.fillStyle = i === 0 ? C.bone : i === 1 ? 'rgba(242,243,245,0.82)' : 'rgba(139,147,161,0.72)';
    ctx.fillRect(tx, row.y, bw, row.h);
    mono(ctx, 9, 0.6);
    ctx.fillText(row.label, tx, row.y + row.h + 12);
  });
  /* spacing ruler */
  const ry = h - 44;
  ctx.fillStyle = 'rgba(255,59,31,0.8)';
  const tick = Math.abs(Math.sin(t * 1.8)) * (w - tx - 24);
  ctx.fillRect(tx, ry, tick, 2);
  corner(ctx, w, h, 'NORR · 240 TOKENS · 1 SOURCE', '8 PT');
}

/* 5 — Meridian Particle Field: 200 particles orbiting a lens core. */
function drawParticles(ctx, w, h, t) {
  ctx.fillStyle = C.void;
  ctx.fillRect(0, 0, w, h);
  const cx = w * 0.5;
  const cy = h * 0.48;
  const R = Math.min(w, h) * 0.34;
  /* lens rings */
  ctx.strokeStyle = 'rgba(255,59,31,0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(139,147,161,0.28)';
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.3);
  g.addColorStop(0, 'rgba(255,59,31,0.34)');
  g.addColorStop(0.4, 'rgba(255,59,31,0.07)');
  g.addColorStop(1, 'rgba(255,59,31,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 200; i += 1) {
    const a = i * 2.399963 + t * (0.12 + (i % 7) * 0.012);
    const rr = R * (0.18 + 0.95 * (((i * 0.618) % 1) ** 0.8));
    const wob = Math.sin(t * 0.9 + i * 0.7) * 10;
    const x = cx + Math.cos(a) * (rr + wob);
    const y = cy + Math.sin(a) * (rr + wob) * 0.62;
    const size = 0.8 + ((i * 13) % 10) / 9;
    ctx.fillStyle = i % 5 === 0 ? 'rgba(242,243,245,0.85)' : i % 3 === 0 ? 'rgba(255,59,31,0.95)' : 'rgba(255,59,31,0.52)';
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = C.bone;
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(242,243,245,0.32)';
  ctx.beginPath();
  ctx.moveTo(cx - 26, cy + 0.5);
  ctx.lineTo(cx + 26, cy + 0.5);
  ctx.moveTo(cx + 0.5, cy - 26);
  ctx.lineTo(cx + 0.5, cy + 26);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242,243,245,0.16)';
  ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
  corner(ctx, w, h, 'MERIDIAN · 280K · 1 DRAW CALL', 'GPU');
}

/* 6 — Sisu Pulse Campaign: bouncing kinetic wordmark over rising steam blocks. */
function drawType(ctx, w, h, t) {
  frame(ctx, w, h);
  /* steam blocks rise and settle */
  for (let i = 0; i < 5; i += 1) {
    const phase = ((t * 0.34 + i * 0.2) % 1 + 1) % 1;
    const bx = 26 + i * ((w - 52) / 5) + 8;
    const bh = (h * 0.5) * Math.sin(phase * Math.PI);
    ctx.fillStyle = i === 2 ? 'rgba(255,59,31,0.24)' : 'rgba(255,59,31,0.13)';
    ctx.fillRect(bx, h - 34 - bh, (w - 52) / 5 - 16, bh);
  }
  /* kinetic word */
  const word = 'PULSE';
  const fs = Math.min(h * 0.44, (w - 80) / 3.9);
  ctx.font = `800 ${fs}px Syne, "Space Grotesk", sans-serif`;
  ctx.textBaseline = 'middle';
  const widths = word.split('').map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + (word.length - 1) * fs * 0.02;
  let x = (w - total) / 2;
  word.split('').forEach((ch, i) => {
    const bounce = Math.sin(t * 2.6 - i * 0.72) * fs * 0.11;
    const rot = Math.sin(t * 2.6 - i * 0.72 + 0.8) * 0.045;
    ctx.save();
    ctx.translate(x + widths[i] / 2, h * 0.46 + bounce);
    ctx.rotate(rot);
    ctx.fillStyle = i === 3 ? C.bone : C.red;
    ctx.fillText(ch, -widths[i] / 2, 0);
    ctx.restore();
    x += widths[i] + fs * 0.02;
  });
  /* baseline ticks */
  ctx.strokeStyle = 'rgba(242,243,245,0.25)';
  for (let i = 0; i < 12; i += 1) {
    const tx = 26 + i * ((w - 52) / 11);
    ctx.beginPath();
    ctx.moveTo(tx + 0.5, h - 44);
    ctx.lineTo(tx + 0.5, h - 32);
    ctx.stroke();
  }
  corner(ctx, w, h, 'SISU PULSE · CUT 14', 'RISE / SETTLE');
}

/* 7 — Helmi Component Grid: cards snapping to a 12-column grid. */
function drawGrid(ctx, w, h, t) {
  frame(ctx, w, h);
  const pad = 26;
  const cols = 12;
  const colW = (w - pad * 2) / cols;
  /* highlight a travelling column pair */
  const hi = Math.floor((t * 2.2) % cols);
  ctx.fillStyle = 'rgba(255,59,31,0.16)';
  ctx.fillRect(pad + hi * colW, 18, colW * 2 - 4, h - 56);

  const blocks = [
    { col: 0, span: 5, row: 0, h: 20, tone: 'bone' },
    { col: 5, span: 4, row: 0, h: 20, tone: 'steel' },
    { col: 0, span: 12, row: 1, h: 44, tone: 'panel' },
    { col: 0, span: 3, row: 2, h: 30, tone: 'red' },
    { col: 3, span: 5, row: 2, h: 30, tone: 'panel' },
    { col: 8, span: 4, row: 2, h: 30, tone: 'steel' }
  ];
  const rows = [22, 56, 112];
  blocks.forEach((b, i) => {
    const shift = Math.sin(t * 1.6 + i) * 2.5;
    const x = pad + b.col * colW + 2 + shift;
    const y = rows[b.row] + 4;
    const bw = b.span * colW - 6;
    ctx.fillStyle =
      b.tone === 'red'
        ? 'rgba(255,59,31,0.9)'
        : b.tone === 'bone'
        ? 'rgba(242,243,245,0.88)'
        : b.tone === 'steel'
        ? 'rgba(139,147,161,0.5)'
        : 'rgba(28,32,41,1)';
    ctx.fillRect(x, y, bw, b.h);
    if (b.tone === 'panel') {
      ctx.strokeStyle = 'rgba(139,147,161,0.35)';
      ctx.strokeRect(x + 0.5, y + 0.5, bw - 1, b.h - 1);
      ctx.fillStyle = 'rgba(139,147,161,0.55)';
      ctx.fillRect(x + 8, y + 10, bw * (0.4 + 0.2 * Math.sin(t * 1.7 + i)), 4);
      ctx.fillStyle = 'rgba(139,147,161,0.3)';
      ctx.fillRect(x + 8, y + 20, bw * 0.3, 3);
    }
  });
  corner(ctx, w, h, 'HELMI · 12 COL · WCAG 2.2 AA', '112 C');
}

const DRAWERS = {
  flux: drawFlux,
  wave: drawWave,
  ease: drawEase,
  tokens: drawTokens,
  particles: drawParticles,
  type: drawType,
  grid: drawGrid
};

export function drawDemo(kind, ctx, w, h, t) {
  ctx.save();
  ctx.clearRect(0, 0, w, h);
  const fn = DRAWERS[kind] || drawGrid;
  fn(ctx, w, h, t);
  ctx.restore();
}
