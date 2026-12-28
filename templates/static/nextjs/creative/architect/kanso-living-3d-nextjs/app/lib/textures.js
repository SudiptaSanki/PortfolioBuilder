/* Kanso Living — procedural canvas textures.
   Every surface in the pavilion and material lab is drawn here at runtime:
   zero image files, zero external requests. Pure canvas 2D, no three import. */

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/* M-01 — Yakisugi charred cedar: alligator char plates over long sugi grain. */
function drawCedar(ctx, w, h) {
  const r = mulberry32(101);
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, '#170f0b');
  g.addColorStop(0.22, '#2a1b13');
  g.addColorStop(0.5, '#1b120d');
  g.addColorStop(0.76, '#33221a');
  g.addColorStop(1, '#150e0a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Long sugi grain — sinuous vertical streaks, warm umber and carbon black.
  for (let i = 0; i < 190; i += 1) {
    const x0 = r() * w;
    const amp = 2 + r() * 7;
    const ph = r() * 6.28;
    const freq = 0.006 + r() * 0.012;
    const light = r() > 0.52;
    ctx.strokeStyle = light
      ? `rgba(120, 78, 48, ${0.05 + r() * 0.2})`
      : `rgba(4, 3, 2, ${0.16 + r() * 0.4})`;
    ctx.lineWidth = 0.6 + r() * 2.4;
    ctx.beginPath();
    for (let y = 0; y <= h; y += 8) {
      const x = x0 + Math.sin(y * freq + ph) * amp;
      if (y === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Alligator-char plates — bevel-lit cracks that read as burnt scale.
  for (let i = 0; i < 120; i += 1) {
    const cx = r() * w;
    const cy = r() * h;
    const rw = 4 + r() * 16;
    const rh = 8 + r() * 34;
    ctx.fillStyle = `rgba(5, 4, 3, ${0.18 + r() * 0.34})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw, rh, (r() - 0.5) * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(122, 76, 42, ${0.06 + r() * 0.16})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cx + 1, cy - 1, rw + 1.5, rh + 2, (r() - 0.5) * 0.35, Math.PI * 0.9, Math.PI * 1.9);
    ctx.stroke();
  }

  // Deep checks (drying cracks).
  for (let i = 0; i < 26; i += 1) {
    const x = r() * w;
    const y = r() * h;
    const len = 30 + r() * 110;
    ctx.strokeStyle = `rgba(2, 2, 2, ${0.5 + r() * 0.4})`;
    ctx.lineWidth = 1 + r() * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + (r() - 0.5) * 8, y + len * 0.3, x + (r() - 0.5) * 10, y + len * 0.6, x + (r() - 0.5) * 6, y + len);
    ctx.stroke();
  }
}

/* M-02 — Honed travertine Classico: strata bands, open pores, quiet veins. */
function drawTravertine(ctx, w, h) {
  const r = mulberry32(202);
  ctx.fillStyle = '#bfac92';
  ctx.fillRect(0, 0, w, h);

  // Sedimentary strata bands.
  for (let i = 0; i < 26; i += 1) {
    const y = (i / 26) * h + (r() - 0.5) * 14;
    const th = 3 + r() * 16;
    const tone = r();
    ctx.fillStyle = tone > 0.6
      ? `rgba(214, 198, 174, ${0.14 + r() * 0.24})`
      : tone > 0.3
        ? `rgba(168, 148, 122, ${0.12 + r() * 0.24})`
        : `rgba(132, 112, 88, ${0.08 + r() * 0.18})`;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 24) {
      ctx.lineTo(x, y + Math.sin(x * 0.012 + i * 1.7) * 6 + Math.sin(x * 0.04 + i) * 2);
    }
    ctx.lineTo(w, y + th);
    for (let x = w; x >= 0; x -= 24) {
      ctx.lineTo(x, y + th + Math.sin(x * 0.012 + i * 1.7) * 6);
    }
    ctx.closePath();
    ctx.fill();
  }

  // Open pores — stretched, mostly horizontal, varied depth.
  for (let i = 0; i < 560; i += 1) {
    const x = r() * w;
    const y = r() * h;
    const rx = 1.2 + r() * 6.5;
    const ry = 0.5 + r() * 1.9;
    ctx.fillStyle = r() > 0.72
      ? `rgba(92, 76, 58, ${0.22 + r() * 0.34})`
      : `rgba(112, 94, 72, ${0.12 + r() * 0.26})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (r() - 0.5) * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Calcite veins.
  for (let i = 0; i < 16; i += 1) {
    let x = r() * w;
    let y = r() * h;
    ctx.strokeStyle = `rgba(232, 220, 200, ${0.12 + r() * 0.22})`;
    ctx.lineWidth = 0.6 + r() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s += 1) {
      x += 18 + r() * 42;
      y += (r() - 0.5) * 16;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

/* M-03 — Hand-brushed unlaquered brass: linear brush, warm highlights, patina. */
function drawBrass(ctx, w, h) {
  const r = mulberry32(303);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#a87c38');
  g.addColorStop(0.2, '#d7a652');
  g.addColorStop(0.42, '#b88a40');
  g.addColorStop(0.63, '#e6ba6c');
  g.addColorStop(0.82, '#c1913f');
  g.addColorStop(1, '#9a7132');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 620; i += 1) {
    const y = r() * h;
    const x0 = r() * w * 0.4;
    const len = w * (0.4 + r() * 0.7);
    ctx.strokeStyle = r() > 0.5
      ? `rgba(255, 228, 166, ${0.03 + r() * 0.14})`
      : `rgba(74, 50, 18, ${0.03 + r() * 0.14})`;
    ctx.lineWidth = 0.5 + r() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x0 + len, y + (r() - 0.5) * 1.6);
    ctx.stroke();
  }

  for (let i = 0; i < 14; i += 1) {
    const x = r() * w;
    const y = r() * h;
    const rad = 18 + r() * 60;
    const pg = ctx.createRadialGradient(x, y, 0, x, y, rad);
    pg.addColorStop(0, `rgba(96, 84, 48, ${0.08 + r() * 0.08})`);
    pg.addColorStop(1, 'rgba(96, 84, 48, 0)');
    ctx.fillStyle = pg;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
}

/* Warm oak — engawa deck boards and interior floor. */
function drawOak(ctx, w, h) {
  const r = mulberry32(404);
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, '#7c532c');
  g.addColorStop(0.3, '#98683a');
  g.addColorStop(0.62, '#875a30');
  g.addColorStop(1, '#734a26');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 150; i += 1) {
    const x0 = r() * w;
    const amp = 1.5 + r() * 5;
    const ph = r() * 6.28;
    const dark = r() > 0.45;
    ctx.strokeStyle = dark
      ? `rgba(48, 28, 12, ${0.08 + r() * 0.24})`
      : `rgba(206, 156, 98, ${0.05 + r() * 0.16})`;
    ctx.lineWidth = 0.6 + r() * 2;
    ctx.beginPath();
    for (let y = 0; y <= h; y += 10) {
      const x = x0 + Math.sin(y * 0.014 + ph) * amp;
      if (y === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 6; i += 1) {
    const x = r() * w;
    const y = r() * h;
    for (let k = 3; k > 0; k -= 1) {
      ctx.strokeStyle = `rgba(52, 30, 12, ${0.14 + k * 0.06})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x, y, k * 4.5, k * 8, 0.3, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

/* Raked dark gravel for the garden bed. */
function drawGravel(ctx, w, h) {
  const r = mulberry32(505);
  ctx.fillStyle = '#25292e';
  ctx.fillRect(0, 0, w, h);
  // Zen raked lines along x.
  for (let y = 0; y < h; y += 10) {
    ctx.strokeStyle = `rgba(120, 132, 146, ${0.05 + r() * 0.06})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      const yy = y + Math.sin(x * 0.02 + y * 0.05) * 2.4;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    ctx.beginPath();
    ctx.moveTo(0, y + 4);
    ctx.lineTo(w, y + 4);
    ctx.stroke();
  }
  for (let i = 0; i < 2300; i += 1) {
    const x = r() * w;
    const y = r() * h;
    const rad = 0.7 + r() * 2.1;
    const t = r();
    ctx.fillStyle = t > 0.7
      ? `rgba(86, 94, 104, ${0.35 + r() * 0.4})`
      : t > 0.35
        ? `rgba(30, 34, 39, ${0.5 + r() * 0.4})`
        : `rgba(56, 62, 70, ${0.35 + r() * 0.4})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rad, rad * 0.7, r() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* Woven igusa tatami. */
function drawTatami(ctx, w, h) {
  const r = mulberry32(606);
  ctx.fillStyle = '#b29c62';
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(226, 208, 156, 0.24)' : 'rgba(92, 76, 40, 0.2)';
    ctx.fillRect(0, y, w, 1);
  }
  for (let i = 0; i < 60; i += 1) {
    ctx.fillStyle = `rgba(96, 78, 38, ${0.04 + r() * 0.08})`;
    ctx.fillRect(r() * w, 0, 1 + r() * 2, h);
  }
}

/* Grayscale ripple height map for the reflecting pool (used as bumpMap, scrolled over time). */
function drawWaterBump(ctx, w, h) {
  const r = mulberry32(707);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i += 1) {
    const y0 = r() * h;
    const amp = 2 + r() * 5;
    const freq = 0.018 + r() * 0.04;
    const ph = r() * 6.28;
    ctx.strokeStyle = r() > 0.5 ? `rgba(255,255,255,${0.08 + r() * 0.26})` : `rgba(0,0,0,${0.08 + r() * 0.26})`;
    ctx.lineWidth = 1 + r() * 2.6;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const y = y0 + Math.sin(x * freq + ph) * amp + Math.sin(x * freq * 2.7 + ph * 2) * amp * 0.4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

const DRAWERS = {
  cedar: [512, 512, drawCedar],
  travertine: [512, 512, drawTravertine],
  brass: [512, 256, drawBrass],
  oak: [512, 512, drawOak],
  gravel: [512, 512, drawGravel],
  tatami: [256, 256, drawTatami],
  water: [256, 256, drawWaterBump],
};

const CACHE = {};
const URL_CACHE = {};

export function textureCanvas(kind) {
  if (!CACHE[kind]) {
    const [w, h, fn] = DRAWERS[kind];
    const c = makeCanvas(w, h);
    fn(c.getContext('2d'), w, h);
    CACHE[kind] = c;
  }
  return CACHE[kind];
}

/* Data-URL swatch for HTML UI (material buttons, spec cards). */
export function swatchDataURL(kind) {
  if (!URL_CACHE[kind]) {
    const src = textureCanvas(kind);
    const c = makeCanvas(220, 140);
    const ctx = c.getContext('2d');
    const scale = Math.max(220 / src.width, 140 / src.height);
    const sw = src.width * scale;
    const sh = src.height * scale;
    ctx.drawImage(src, (220 - sw) / 2, (140 - sh) / 2, sw, sh);
    URL_CACHE[kind] = c.toDataURL('image/jpeg', 0.82);
  }
  return URL_CACHE[kind];
}
