// CINDER & FLUX - cursor-driven fluid melt and spark shedding.
//
// Zero-dependency Canvas 2D simulation, inspired by the cursor-driven text shed
// in Codrops "Building The Spark" (Ethan Chiu, Dec 2026), rebuilt from scratch
// with no WebGPU:
//
//   1. The wordmark is rasterised once into offscreen buffers (steel, hot amber,
//      blurred glow) and sampled into a pool of spawn points that sit on the
//      actual letterforms.
//   2. Pointer motion injects velocity into a coarse 2D flow grid that decays
//      every frame. Nothing else touches the grid.
//   3. Each frame the wordmark is re-composed tile by tile: tiles where the
//      flow is below threshold are copied crisp; tiles above threshold shear
//      along the flow, glow hot amber and drip. Tiles inside the flow shed
//      ballistic sparks (gravity, drag, bouncing floor embers, additive
//      streaks) from the letterform samples.
//   4. "Strike arc" (and a short intro on first load) runs a jagged arc across
//      the letters that injects flow and throws sparks as it travels.
//   5. When the flow decays and the last spark dies, the render loop stops. The
//      page idles at zero CPU until the next pointer event.

const TAU = Math.PI * 2;

const FONT_FAMILY = '"Big Shoulders Display", "Arial Narrow", Impact, sans-serif';
const FONT = `900 200px ${FONT_FAMILY}`;
const fontStr = (size) => `900 ${size}px ${FONT_FAMILY}`;
const LINE_HEIGHT = 0.84;
const MELT_THRESHOLD = 1.6;
const FLOW_GAIN = 0.058;
const FLOW_DECAY = 0.9; // per 60 Hz frame
const MAX_SPARKS = 1200;

const AMBER = [255, 138, 62];
const EMBER = [255, 96, 36];
const HOT = [255, 214, 160];
const CYAN = [110, 211, 255];
const WHITE = [242, 248, 255];

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);

function rgba(c, a) {
  return `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;
}

export function createSparkStage(canvas, opts = {}) {
  const root = opts.root || canvas;
  const ctx = canvas.getContext('2d', { alpha: true });
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

  const stats = {
    ready: false,
    reduced: mq.matches,
    awake: false,
    particles: 0,
    peak: 0,
    spawned: 0,
    bounces: 0,
    arcs: 0,
    arcActive: false,
    samples: 0,
    dpr: 1,
    wordmark: { x: 0, y: 0, w: 0, h: 0 },
    floorY: 0,
    frames: 0,
    lastFrameMs: 0,
  };

  // ---------------------------------------------------------------- layout
  let W = 0;
  let H = 0;
  let dpr = 1;
  let Wd = 0;
  let Hd = 0;
  let floorY = 0;
  let block = { x: 0, y: 0, w: 0, h: 0 };
  let textLines = [];

  // offscreen wordmark buffers (device px, canvas-sized)
  let wm = null;
  let wmHot = null;
  let wmGlow = null;

  // samples on the letterforms (device px)
  let sampleX = new Float32Array(0);
  let sampleY = new Float32Array(0);
  let sampleCount = 0;
  let sampleCursor = 0;

  // flow grid (device px space)
  let cols = 0;
  let rows = 0;
  let cellSize = 1;
  let fvx = new Float32Array(0);
  let fvy = new Float32Array(0);
  let peak = 0;

  // melt tiles
  let tile = 1;
  let tileX = 0;
  let tileY = 0;
  let tileCols = 0;
  let tileRows = 0;

  // sparks: ring of plain objects
  const sparks = [];
  let sparkHead = 0;
  let sparkLive = 0;

  const arcs = [];
  const bursts = [];

  // pointer state (CSS px relative to canvas)
  let dragging = false;
  let hasLast = false;
  let lastX = 0;
  let lastY = 0;
  let lastPointerT = -1e9;

  let rafId = 0;
  let lastT = 0;
  let simT = 0;
  let idleSince = 0;
  let lastW = -1;
  let lastH = -1;
  let lastDpr = -1;
  let destroyed = false;
  let introTimer = 0;
  let userInteracted = false;

  // ---------------------------------------------------------------- helpers
  function cssW() {
    return canvas.clientWidth || root.clientWidth || window.innerWidth;
  }
  function cssH() {
    return canvas.clientHeight || root.clientHeight || window.innerHeight;
  }

  function refreshStats() {
    stats.particles = sparkLive;
    stats.peak = peak;
    stats.arcActive = arcs.length > 0;
    stats.dpr = dpr;
    stats.wordmark = {
      x: block.x / dpr,
      y: block.y / dpr,
      w: block.w / dpr,
      h: block.h / dpr,
    };
    stats.floorY = floorY / dpr;
    stats.samples = sampleCount;
  }

  // ---------------------------------------------------------------- build wordmark
  function layoutWordmark() {
    const wCss = cssW();
    const hCss = cssH();
    const twoLine = !(wCss / hCss > 1.9 || hCss < 560);
    const lines = twoLine ? ['CINDER', '& FLUX'] : ['CINDER & FLUX'];

    const probe = document.createElement('canvas');
    const pctx = probe.getContext('2d');
    pctx.font = FONT;
    const ratios = lines.map((t) => pctx.measureText(t).width / 200);
    const maxRatio = Math.max(...ratios);

    const availW = wCss * (twoLine ? 0.88 : 0.9);
    const availH = hCss * (twoLine ? 0.56 : 0.3);
    const fontByW = (availW * dpr) / maxRatio;
    const fontByH = (availH * dpr) / (lines.length * LINE_HEIGHT);
    const fontSize = Math.max(40 * dpr, Math.min(fontByW, fontByH, 620 * dpr));

    const widths = ratios.map((r) => r * fontSize);
    const lineH = fontSize * LINE_HEIGHT;
    const blockH = lineH * lines.length;
    const blockW = Math.max(...widths);
    const leftX = wCss * 0.06 * dpr;
    const rightX = (wCss * 0.94) * dpr;

    const centerY = hCss * (twoLine ? 0.452 : 0.46) * dpr;
    const topY = centerY - blockH / 2;

    const placed = [];
    lines.forEach((text, i) => {
      let x;
      if (twoLine) {
        x = i === 0 ? leftX : rightX - widths[i];
      } else {
        x = (Wd - widths[i]) / 2;
      }
      const y = topY + lineH * (i + 0.5);
      placed.push({ text, x, y, width: widths[i] });
    });

    textLines = placed;

    let minX = Infinity;
    let maxX = -Infinity;
    for (const p of placed) {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x + p.width);
    }
    block = {
      x: Math.max(0, minX - fontSize * 0.06),
      y: Math.max(0, topY - fontSize * 0.04),
      w: Math.min(Wd, maxX - minX + fontSize * 0.12),
      h: Math.min(Hd, blockH + fontSize * 0.08),
    };
    block.x = Math.floor(block.x);
    block.y = Math.floor(block.y);
    block.w = Math.ceil(Math.min(Wd - block.x, block.w));
    block.h = Math.ceil(Math.min(Hd - block.y, block.h));

    return { fontSize, placed };
  }

  function buildWordmark() {
    const { fontSize, placed } = layoutWordmark();

    wm = document.createElement('canvas');
    wm.width = Wd;
    wm.height = Hd;
    const c = wm.getContext('2d', { willReadFrequently: true });
    c.font = fontStr(fontSize);
    c.textBaseline = 'middle';
    c.textAlign = 'left';
    c.fillStyle = '#EDF1F5';
    for (const p of placed) c.fillText(p.text, p.x, p.y);

    // hot amber buffer: vertical gradient across the block
    wmHot = document.createElement('canvas');
    wmHot.width = Wd;
    wmHot.height = Hd;
    const h = wmHot.getContext('2d');
    h.font = fontStr(fontSize);
    h.textBaseline = 'middle';
    h.textAlign = 'left';
    const g = h.createLinearGradient(0, block.y, 0, block.y + block.h);
    g.addColorStop(0, '#FFE1B4');
    g.addColorStop(0.34, '#FFAE58');
    g.addColorStop(0.68, '#FF7A2F');
    g.addColorStop(1, '#DB4418');
    h.fillStyle = g;
    for (const p of placed) h.fillText(p.text, p.x, p.y);

    // blurred glow buffer
    wmGlow = document.createElement('canvas');
    wmGlow.width = Wd;
    wmGlow.height = Hd;
    const gl = wmGlow.getContext('2d');
    try {
      gl.filter = `blur(${Math.round(14 * dpr)}px)`;
      gl.drawImage(wmHot, 0, 0);
      gl.filter = 'none';
    } catch (e) {
      gl.globalAlpha = 0.5;
      gl.drawImage(wmHot, 0, 0);
    }

    // sample the letterforms from the alpha channel
    const img = c.getImageData(0, 0, Wd, Hd).data;
    const step = Math.max(2, Math.round((fontSize > 260 * dpr ? 6 : 5) * dpr));
    const xs = [];
    const ys = [];
    const jitter = step * 0.5;
    for (let y = 0; y < Hd; y += step) {
      const row = y * Wd * 4;
      for (let x = 0; x < Wd; x += step) {
        if (img[row + x * 4 + 3] > 140) {
          xs.push(x + (Math.random() - 0.5) * jitter);
          ys.push(y + (Math.random() - 0.5) * jitter);
        }
      }
    }
    sampleCount = xs.length;
    sampleX = new Float32Array(xs);
    sampleY = new Float32Array(ys);
    sampleCursor = 0;

    // flow grid and melt tiles
    cellSize = Math.max(12, Math.round(26 * dpr));
    cols = Math.ceil(Wd / cellSize);
    rows = Math.ceil(Hd / cellSize);
    fvx = new Float32Array(cols * rows);
    fvy = new Float32Array(cols * rows);

    tile = Math.max(12, Math.round(22 * dpr));
    tileCols = Math.ceil(Wd / tile);
    tileRows = Math.ceil(Hd / tile);

    let inset = 0;
    try {
      inset = opts.floorInset ? opts.floorInset() : 0;
    } catch (e) {
      inset = 0;
    }
    floorY = inset > 24 ? Math.round(Hd - inset * dpr) : Math.round(Hd * 0.8);
  }

  // ---------------------------------------------------------------- flow
  function flowAt(px, py) {
    let cx = (px / cellSize) | 0;
    let cy = (py / cellSize) | 0;
    if (cx < 0) cx = 0;
    else if (cx >= cols) cx = cols - 1;
    if (cy < 0) cy = 0;
    else if (cy >= rows) cy = rows - 1;
    const i = cy * cols + cx;
    return [fvx[i], fvy[i]];
  }

  function inject(x, y, dx, dy, gain) {
    const radius = 104 * dpr;
    const sigma = radius * 0.52;
    const x0 = Math.max(0, Math.floor((x - radius) / cellSize));
    const x1 = Math.min(cols - 1, Math.floor((x + radius) / cellSize));
    const y0 = Math.max(0, Math.floor((y - radius) / cellSize));
    const y1 = Math.min(rows - 1, Math.floor((y + radius) / cellSize));
    const inv = 1 / (2 * sigma * sigma);
    for (let cy = y0; cy <= y1; cy += 1) {
      const dyc = (cy + 0.5) * cellSize - y;
      for (let cx = x0; cx <= x1; cx += 1) {
        const dxc = (cx + 0.5) * cellSize - x;
        const d2 = dxc * dxc + dyc * dyc;
        if (d2 > radius * radius) continue;
        const w = Math.exp(-d2 * inv);
        const i = cy * cols + cx;
        fvx[i] += dx * gain * w;
        fvy[i] += dy * gain * w;
      }
    }
  }

  function injectRadial(x, y, strength) {
    const radius = 130 * dpr;
    const x0 = Math.max(0, Math.floor((x - radius) / cellSize));
    const x1 = Math.min(cols - 1, Math.floor((x + radius) / cellSize));
    const y0 = Math.max(0, Math.floor((y - radius) / cellSize));
    const y1 = Math.min(rows - 1, Math.floor((y + radius) / cellSize));
    for (let cy = y0; cy <= y1; cy += 1) {
      const dyc = (cy + 0.5) * cellSize - y;
      for (let cx = x0; cx <= x1; cx += 1) {
        const dxc = (cx + 0.5) * cellSize - x;
        const d = Math.hypot(dxc, dyc);
        if (d > radius || d < 1) continue;
        const w = 1 - d / radius;
        const i = cy * cols + cx;
        fvx[i] += (dxc / d) * strength * w;
        fvy[i] += (dyc / d) * strength * w;
      }
    }
  }

  function stepFlow(dt) {
    const k = Math.pow(FLOW_DECAY, dt * 60);
    let p = 0;
    for (let i = 0; i < fvx.length; i += 1) {
      const ax = fvx[i] * k;
      const ay = fvy[i] * k;
      if (ax > 0.002 || ax < -0.002 || ay > 0.002 || ay < -0.002) {
        fvx[i] = ax;
        fvy[i] = ay;
        const s = Math.hypot(ax, ay);
        if (s > p) p = s;
      } else {
        fvx[i] = 0;
        fvy[i] = 0;
      }
    }
    peak = p;
  }

  // ---------------------------------------------------------------- sparks
  function spawnSpark(x, y, vx, vy, life, size, kind) {
    let s;
    if (sparkLive < MAX_SPARKS) {
      s = sparks[sparkHead] || (sparks[sparkHead] = {});
      sparkLive += 1;
    } else {
      s = sparks[sparkHead];
    }
    sparkHead = (sparkHead + 1) % MAX_SPARKS;
    s.x = x;
    s.y = y;
    s.px = x;
    s.py = y;
    s.vx = vx;
    s.vy = vy;
    s.life = life;
    s.maxLife = life;
    s.size = size;
    s.kind = kind;
    s.bounces = 0;
    s.active = true;
    stats.spawned += 1;
  }

  function shedFromWordmark() {
    if (peak < MELT_THRESHOLD || sampleCount === 0 || sparkLive > 720) return;
    const attempts = Math.min(560, 120 + Math.round(peak * 22));
    for (let k = 0; k < attempts; k += 1) {
      sampleCursor = (sampleCursor + 7 + ((Math.random() * 11) | 0)) % sampleCount;
      const x = sampleX[sampleCursor];
      const y = sampleY[sampleCursor];
      const [vx, vy] = flowAt(x, y);
      const speed = Math.hypot(vx, vy);
      if (speed < MELT_THRESHOLD) continue;
      const heat = clamp((speed - MELT_THRESHOLD) / (MELT_THRESHOLD * 2), 0, 1);
      if (Math.random() > 0.42 + heat * 0.46) continue;
      const inv = 1 / speed;
      const nx = vx * inv;
      const ny = vy * inv;
      const kick = 150 + Math.random() * 520 + speed * 20;
      const side = (Math.random() - 0.5) * 300;
      const lift = 40 + Math.random() * 110;
      const kindRoll = Math.random();
      const kind = kindRoll < 0.07 ? 2 : kindRoll < 0.4 ? 1 : 0;
      spawnSpark(
        x,
        y,
        nx * kick - ny * side + vx * 9,
        ny * kick + nx * side - lift,
        rand(0.32, 0.95),
        rand(0.8, 1.9) * dpr,
        kind
      );
    }
  }

  function burstAt(x, y) {
    const radius = 170 * dpr;
    let count = 0;
    for (let k = 0; k < 260 && count < 46; k += 1) {
      const i = (Math.random() * sampleCount) | 0;
      const sx = sampleX[i];
      const sy = sampleY[i];
      const d = Math.hypot(sx - x, sy - y);
      if (d > radius) continue;
      count += 1;
      const inv = 1 / Math.max(8, d);
      const k2 = rand(200, 780);
      spawnSpark(
        sx,
        sy,
        (sx - x) * inv * k2 + rand(-110, 110),
        (sy - y) * inv * k2 - rand(80, 320),
        rand(0.45, 1.15),
        rand(0.9, 2.1) * dpr,
        Math.random() < 0.22 ? 2 : Math.random() < 0.4 ? 1 : 0
      );
    }
    bursts.push({ x, y, age: 0 });
  }

  function updateSparks(dt) {
    if (sparkLive === 0) return;
    const g = 1650 * dpr;
    const drag = Math.pow(0.985, dt * 60);
    let live = 0;
    for (let n = 0; n < MAX_SPARKS; n += 1) {
      const s = sparks[n];
      if (!s || !s.active) continue;
      s.px = s.x;
      s.py = s.y;
      s.vy += g * dt;
      s.vx *= drag;
      s.vy *= drag;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.y >= floorY && s.vy > 0) {
        s.y = floorY;
        if (s.bounces < 2 && Math.abs(s.vy) > 70 * dpr) {
          s.vy = -s.vy * 0.4;
          s.vx *= 0.62;
          s.bounces += 1;
          stats.bounces += 1;
          // a tiny horizontal ember skitter on the floor
          if (Math.random() < 0.5) {
            const j = (Math.random() * MAX_SPARKS) | 0;
            const e = sparks[j];
            if (!e || !e.active) {
              spawnSpark(s.x, floorY, s.vx * rand(0.3, 0.9), -rand(30, 120) * dpr, rand(0.2, 0.45), rand(0.6, 1.2) * dpr, 0);
            }
          }
        } else {
          s.vx *= 0.8;
          s.vy = 0;
          if (s.life > 0.1) s.life = 0.1;
        }
      }
      s.life -= dt;
      if (s.life <= 0) {
        s.active = false;
      } else {
        live += 1;
      }
    }
    sparkLive = live;
  }

  // ---------------------------------------------------------------- arcs
  function makeJag(x0, x1, yBase, amp, n, drift) {
    const pts = [];
    for (let i = 0; i <= n; i += 1) {
      const t = i / n;
      const x = lerp(x0, x1, t);
      const env = Math.sin(Math.PI * t);
      const y =
        yBase +
        Math.sin(t * Math.PI * 1.0) * drift +
        (i % 2 === 0 ? -1 : 1) * (0.35 + Math.random() * 0.65) * amp * (0.4 + env);
      pts.push([x, y]);
    }
    return pts;
  }

  function strikeArc() {
    if (stats.reduced || destroyed) return false;
    wake();
    const yMid = block.y + block.h * 0.5;
    const x0 = block.x - 30 * dpr;
    const x1 = block.x + block.w + 30 * dpr;
    const pts = makeJag(x0, x1, yMid, 46 * dpr, 16, block.h * 0.2);
    const branches = [];
    for (let b = 0; b < 2; b += 1) {
      const at = 3 + ((Math.random() * 8) | 0);
      const [bx, by] = pts[at];
      const dir = b === 0 ? -1 : 1;
      const ex = bx + dir * rand(70, 190) * dpr;
      const ey = by + (Math.random() < 0.5 ? -1 : 1) * rand(50, 140) * dpr;
      const bp = [];
      const m = 4;
      for (let i = 0; i <= m; i += 1) {
        const t = i / m;
        bp.push([
          lerp(bx, ex, t) + (i % 2 ? rand(-14, 14) * dpr : 0),
          lerp(by, ey, t) + (i % 2 ? rand(-16, 16) * dpr : 0),
        ]);
      }
      branches.push({ at, pts: bp });
    }
    arcs.push({ t: 0, dur: 0.62, pts, branches });
    stats.arcs += 1;
    return true;
  }

  function updateArcs(dt) {
    for (let a = arcs.length - 1; a >= 0; a -= 1) {
      const arc = arcs[a];
      arc.t += dt;
      const p = arc.t / arc.dur;
      if (p >= 1) {
        arcs.splice(a, 1);
        continue;
      }
      // head of the arc
      const f = p * (arc.pts.length - 1);
      const i0 = Math.min(arc.pts.length - 2, Math.floor(f));
      const t = f - i0;
      const [ax, ay] = arc.pts[i0];
      const [bx, by] = arc.pts[i0 + 1];
      const hx = lerp(ax, bx, t);
      const hy = lerp(ay, by, t);
      const tx = bx - ax;
      const ty = by - ay;
      const tl = Math.hypot(tx, ty) || 1;
      // inject flow along the head so letters melt as the arc crosses them
      inject(hx, hy, (tx / tl) * 18, (ty / tl) * 18 + rand(-5, 5), 0.36);
      // throw sparks off the head
      const n = 12 + ((Math.random() * 8) | 0);
      for (let k = 0; k < n; k += 1) {
        const ox = (Math.random() - 0.5) * 46 * dpr;
        const oy = (Math.random() - 0.5) * 46 * dpr;
        const sp = rand(240, 900);
        const mixAngle = Math.atan2(ty, tx) + rand(-1.15, 1.15);
        const r = Math.random();
        spawnSpark(
          hx + ox,
          hy + oy,
          Math.cos(mixAngle) * sp + rand(-60, 60),
          Math.sin(mixAngle) * sp + rand(-60, 60) - rand(20, 140),
          rand(0.4, 1.15),
          rand(0.9, 2.2) * dpr,
          r < 0.3 ? 2 : r < 0.55 ? 1 : 0
        );
      }
    }
  }

  // ---------------------------------------------------------------- paint
  function drawFloor() {
    const x0 = Wd * 0.06;
    const x1 = Wd * 0.94;
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(0, 'rgba(237,241,245,0)');
    g.addColorStop(0.5, 'rgba(237,241,245,0.2)');
    g.addColorStop(1, 'rgba(237,241,245,0)');
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = g;
    ctx.fillRect(x0, floorY, x1 - x0, Math.max(1, Math.round(dpr)));
    // warm bounce light on the floor while embers are alive
    if (sparkLive > 0) {
      const glow = ctx.createLinearGradient(0, floorY - 46 * dpr, 0, floorY + 8 * dpr);
      glow.addColorStop(0, 'rgba(255,122,47,0)');
      glow.addColorStop(1, `rgba(255,122,47,${(0.1 * Math.min(1, sparkLive / 90)).toFixed(3)})`);
      ctx.fillStyle = glow;
      ctx.fillRect(x0, floorY - 46 * dpr, x1 - x0, 54 * dpr);
    }
  }

  function paintWordmark(now) {
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    const b = block;
    const tx0 = Math.max(0, Math.floor(b.x / tile));
    const tx1 = Math.min(tileCols - 1, Math.floor((b.x + b.w - 1) / tile));
    const ty0 = Math.max(0, Math.floor(b.y / tile));
    const ty1 = Math.min(tileRows - 1, Math.floor((b.y + b.h - 1) / tile));
    const glowPad = Math.round(12 * dpr);

    for (let ty = ty0; ty <= ty1; ty += 1) {
      const y = ty * tile;
      const sh = Math.min(tile, Hd - y);
      if (sh <= 0) continue;
      const cy = y + sh * 0.5;
      for (let tx = tx0; tx <= tx1; tx += 1) {
        const x = tx * tile;
        const sw = Math.min(tile, Wd - x);
        if (sw <= 0) continue;
        const cx = x + sw * 0.5;

        const [vx, vy] = flowAt(cx, cy);
        const speed = Math.hypot(vx, vy);
        const heat = clamp((speed - MELT_THRESHOLD) / (MELT_THRESHOLD * 1.7), 0, 1);
        if (heat <= 0.015) {
          ctx.drawImage(wm, x, y, sw, sh, x, y, sw, sh);
          continue;
        }
        const seed = tx * 12.9898 + ty * 78.233;
        const jx = Math.sin(now * 0.031 + seed) * heat * 2.6 * dpr;
        const jy = Math.cos(now * 0.027 + seed * 1.7) * heat * 2.6 * dpr;
        const k = 0.85 + heat * 1.75;
        const ox = vx * k;
        const oy = vy * k;
        // glow halo (additive, from the pre-blurred buffer)
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = clamp(0.62 * heat + 0.14, 0, 0.9);
        const gx = x + ox - glowPad;
        const gy = y + oy - glowPad;
        const gw = sw + glowPad * 2;
        const gh = sh + glowPad * 2;
        const sgx = clamp(gx, 0, Wd - 1);
        const sgy = clamp(gy, 0, Hd - 1);
        const sgw = Math.min(gw, Wd - sgx);
        const sgh = Math.min(gh, Hd - sgy);
        if (sgw > 0 && sgh > 0) ctx.drawImage(wmGlow, sgx, sgy, sgw, sgh, sgx, sgy, sgw, sgh);
        // hot slice, torn into three horizontal bands that slip further along the
        // flow as they go down, so the letterform reads as shearing and dripping
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        const bands = 3;
        const bh = sh / bands;
        for (let b = 0; b < bands; b += 1) {
          const by = y + b * bh;
          const f = (b + 0.4) / bands;
          const bx = ox * (0.72 + f * 0.55) + jx * (0.5 + f);
          const byOff = oy * (0.72 + f * 0.55) + jy * (0.5 + f) + heat * f * tile * 0.34;
          ctx.drawImage(wmHot, x, by, sw, bh, x + bx, by + byOff, sw, bh);
        }
        // molten drip tail on very hot tiles
        if (heat > 0.55) {
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.42 * heat;
          const drip = heat * tile * 1.15;
          ctx.drawImage(wmHot, x, y + sh * 0.55, sw, sh * 0.45, x + ox * 1.2 + jx, y + oy + jy + drip, sw, sh * 0.45);
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
    }
  }

  function paintArcs(now) {
    for (let a = 0; a < arcs.length; a += 1) {
      const arc = arcs[a];
      const p = clamp(arc.t / arc.dur, 0, 1);
      const flick = 0.72 + 0.28 * Math.abs(Math.sin(now * 0.05 + a * 2.1));
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const drawPartial = (pts, limit) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        const maxF = (pts.length - 1) * limit;
        for (let i = 1; i < pts.length; i += 1) {
          if (i <= maxF) {
            ctx.lineTo(pts[i][0], pts[i][1]);
          } else {
            const f = maxF - (i - 1);
            if (f > 0) {
              ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f));
            }
            break;
          }
        }
        ctx.stroke();
      };

      const passes = [
        [11 * dpr, rgba(CYAN, 0.12 * flick)],
        [4.4 * dpr, rgba(CYAN, 0.5 * flick)],
        [1.7 * dpr, rgba(WHITE, 0.95 * flick)],
      ];
      for (const [lw, col] of passes) {
        ctx.lineWidth = lw;
        ctx.strokeStyle = col;
        drawPartial(arc.pts, p);
        for (const br of arc.branches) {
          const local = clamp((p * (arc.pts.length - 1) - br.at) / 3.2, 0, 1);
          if (local > 0) drawPartial(br.pts, local);
        }
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function paintBursts() {
    for (let i = bursts.length - 1; i >= 0; i -= 1) {
      const b = bursts[i];
      const age = b.age / 0.36;
      if (age >= 1) {
        bursts.splice(i, 1);
        continue;
      }
      const r = (20 + age * 120) * dpr;
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineWidth = 2.2 * dpr * (1 - age);
      ctx.strokeStyle = rgba(AMBER, 0.5 * (1 - age));
      ctx.beginPath();
      ctx.arc(b.x, b.y, r, 0, TAU);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  function paintSparks() {
    if (sparkLive === 0) return;
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (let n = 0; n < MAX_SPARKS; n += 1) {
      const s = sparks[n];
      if (!s || !s.active) continue;
      const lf = clamp(s.life / s.maxLife, 0, 1);
      const a = lf < 0.35 ? lf / 0.35 : 1 - (lf - 0.35) / 0.65 * 0.35;
      const tail = 0.026;
      const tx = s.x - s.vx * tail;
      const ty = s.y - s.vy * tail;
      let core = HOT;
      let halo = AMBER;
      if (s.kind === 2) {
        core = WHITE;
        halo = CYAN;
      } else if (s.kind === 0) {
        core = EMBER;
        halo = EMBER;
      }
      // soft halo streak
      ctx.strokeStyle = rgba(halo, 0.16 * a);
      ctx.lineWidth = s.size * 3.4;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
      // hot core streak
      ctx.strokeStyle = rgba(core, 0.92 * a);
      ctx.lineWidth = s.size;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
      // bright head
      if (lf > 0.3) {
        ctx.fillStyle = rgba(WHITE, 0.85 * a);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.62, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function paintStatic() {
    ctx.clearRect(0, 0, Wd, Hd);
    ctx.drawImage(wm, 0, 0);
    drawFloor();
  }

  function paint(now) {
    ctx.clearRect(0, 0, Wd, Hd);
    paintWordmark(now);
    drawFloor();
    paintArcs(now);
    paintBursts();
    paintSparks();
    refreshStats();
  }

  // ---------------------------------------------------------------- loop
  function busy(now) {
    return sparkLive > 0 || arcs.length > 0 || bursts.length > 0 || peak > 0.1 || now - lastPointerT < 140;
  }

  function tick(now) {
    if (destroyed) return;
    rafId = 0;
    const dt = lastT ? Math.min(0.05, Math.max(0.004, (now - lastT) / 1000)) : 0.016;
    lastT = now;

    simT += dt;
    stepFlow(dt);
    for (let i = 0; i < bursts.length; i += 1) bursts[i].age += dt;
    updateArcs(dt);
    shedFromWordmark();
    updateSparks(dt);
    paint(now);
    stats.frames += 1;
    stats.lastFrameMs = Math.round(now);

    if (busy(now)) {
      idleSince = 0;
      stats.awake = true;
      canvas.dataset.awake = '1';
      rafId = requestAnimationFrame(tick);
    } else if (!idleSince) {
      idleSince = now;
      rafId = requestAnimationFrame(tick);
    } else if (now - idleSince < 420) {
      rafId = requestAnimationFrame(tick);
    } else {
      // settle: one final crisp frame, then sleep
      paintStatic();
      peak = 0;
      refreshStats();
      stats.awake = false;
      canvas.dataset.awake = '0';
      lastT = 0;
    }
  }

  function wake() {
    if (destroyed || stats.reduced) return;
    if (rafId) return;
    idleSince = 0;
    lastT = 0;
    stats.awake = true;
    canvas.dataset.awake = '1';
    rafId = requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------- pointer
  function localPoint(e) {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  function onPointerMove(e) {
    if (stats.reduced) return;
    if (e.pointerType !== 'mouse' && !dragging) return;
    const [x, y] = localPoint(e);
    if (hasLast) {
      const dx = clamp(x - lastX, -64, 64);
      const dy = clamp(y - lastY, -64, 64);
      if (dx !== 0 || dy !== 0) {
        inject(x * dpr, y * dpr, dx * dpr, dy * dpr, FLOW_GAIN);
        lastPointerT = performance.now();
        userInteracted = true;
        wake();
      }
    }
    lastX = x;
    lastY = y;
    hasLast = true;
  }

  function onPointerDown(e) {
    if (stats.reduced) return;
    dragging = true;
    const [x, y] = localPoint(e);
    lastX = x;
    lastY = y;
    hasLast = true;
    userInteracted = true;
    lastPointerT = performance.now();
    if (e.target === canvas || e.target === root) {
      injectRadial(x * dpr, y * dpr, 15);
      burstAt(x * dpr, y * dpr);
      wake();
    }
  }

  function onPointerUp() {
    dragging = false;
  }

  function onPointerLeave() {
    hasLast = false;
    dragging = false;
  }

  // ---------------------------------------------------------------- resize
  let resizeRaf = 0;
  function resize() {
    if (destroyed) return;
    const wCss = cssW();
    const hCss = cssH();
    const ndpr = clamp(window.devicePixelRatio || 1, 1, 2);
    // the ResizeObserver fires once right after observe() with the same box:
    // ignore no-op resizes so a running intro arc or stroke is never wiped
    if (stats.ready && Math.round(wCss) === lastW && Math.round(hCss) === lastH && ndpr === lastDpr) return;
    dpr = ndpr;
    lastW = Math.round(wCss);
    lastH = Math.round(hCss);
    lastDpr = ndpr;
    W = Math.round(wCss);
    H = Math.round(hCss);
    Wd = Math.max(2, Math.round(wCss * dpr));
    Hd = Math.max(2, Math.round(hCss * dpr));
    canvas.width = Wd;
    canvas.height = Hd;
    buildWordmark();
    // stop any in-flight motion cleanly
    for (let n = 0; n < MAX_SPARKS; n += 1) if (sparks[n]) sparks[n].active = false;
    sparkLive = 0;
    arcs.length = 0;
    bursts.length = 0;
    peak = 0;
    refreshStats();
    paintStatic();
    stats.ready = true;
    canvas.dataset.ready = '1';
    canvas.dataset.awake = '0';
  }

  function scheduleResize() {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      resize();
    });
  }

  // ---------------------------------------------------------------- lifecycle
  let ro = null;
  async function start() {
    try {
      await document.fonts.load('900 200px "Big Shoulders Display"');
      await document.fonts.load('16px "Instrument Sans"').catch(() => {});
      await document.fonts.load('400 14px "Commit Mono"').catch(() => {});
    } catch (e) {}
    try {
      await document.fonts.ready;
    } catch (e) {}
    if (destroyed) return;
    resize();
    ro = new ResizeObserver(() => scheduleResize());
    ro.observe(canvas);
    window.addEventListener('resize', scheduleResize);
    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    root.addEventListener('pointerleave', onPointerLeave, { passive: true });
    mq.addEventListener('change', onMq);
    if (!stats.reduced && !userInteracted) {
      introTimer = window.setTimeout(() => {
        if (!destroyed && !userInteracted && !stats.reduced && stats.arcs === 0) strikeArc();
      }, 60);
    }
  }

  function onMq() {
    stats.reduced = mq.matches;
    if (stats.reduced) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      for (let n = 0; n < MAX_SPARKS; n += 1) if (sparks[n]) sparks[n].active = false;
      sparkLive = 0;
      arcs.length = 0;
      bursts.length = 0;
      fvx.fill(0);
      fvy.fill(0);
      peak = 0;
      stats.awake = false;
      canvas.dataset.awake = '0';
      paintStatic();
      refreshStats();
    } else {
      wake();
    }
  }

  function destroy() {
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    if (introTimer) clearTimeout(introTimer);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', scheduleResize);
    root.removeEventListener('pointermove', onPointerMove);
    root.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    root.removeEventListener('pointerleave', onPointerLeave);
    mq.removeEventListener('change', onMq);
  }

  const api = {
    stats,
    getStats: () => {
      refreshStats();
      return { ...stats, arcs: stats.arcs };
    },
    strikeArc,
    wake,
    destroy,
  };

  start();

  return api;
}
