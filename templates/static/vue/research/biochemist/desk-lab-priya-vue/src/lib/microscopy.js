// Procedural Canvas 2D microscopy — six animated cellular samples, each painted in two
// regimes: crisp Brightfield (pale, transmitted light) and Fluorescence (glowing teal/lime
// on a dark field). Deterministic (seeded), no photographs, no external assets.
//
// createMicroscopyPainter(canvas) → { paint(kind, uvness, t) }
//   kind   : 'mito' | 'sparks' | 'actin' | 'pores' | 'droplets' | 'contacts'
//   uvness : 0 = brightfield, 1 = fluorescence (values in between cross-fade)
//   t      : seconds (frozen at any value for prefers-reduced-motion)
import { cv, rng, TAU, clamp } from './util.js';

export const MICRO_SIZE = 512;

const C = {
  teal: [20, 184, 166],
  tealHi: [94, 234, 212],
  aqua: [45, 212, 191],
  lime: [132, 204, 22],
  limeHi: [190, 242, 100],
  ice: [216, 236, 239],
};
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

/* ------------------------------------------------------------------ sprites */

function makeSprite(size, stops) {
  const { c, g } = cv(size, size);
  const r = size / 2;
  const gr = g.createRadialGradient(r, r, 0, r, r, r);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  return c;
}

let SPR = null;
function sprites() {
  if (SPR) return SPR;
  SPR = {
    glowTeal: makeSprite(128, [[0, rgba(C.tealHi, 0.95)], [0.32, rgba(C.teal, 0.55)], [0.7, rgba(C.teal, 0.14)], [1, rgba(C.teal, 0)]]),
    glowLime: makeSprite(128, [[0, rgba(C.limeHi, 0.95)], [0.32, rgba(C.lime, 0.55)], [0.7, rgba(C.lime, 0.14)], [1, rgba(C.lime, 0)]]),
    glowWhite: makeSprite(128, [[0, 'rgba(244,255,252,1)'], [0.3, 'rgba(210,255,240,0.6)'], [1, 'rgba(210,255,240,0)']]),
    glowSoftTeal: makeSprite(128, [[0, rgba(C.teal, 0.55)], [0.5, rgba(C.teal, 0.2)], [1, rgba(C.teal, 0)]]),
    droplet: makeSprite(128, [[0, 'rgba(250,255,225,1)'], [0.3, 'rgba(206,245,120,0.98)'], [0.62, 'rgba(132,204,22,0.82)'], [0.86, 'rgba(110,180,20,0.25)'], [1, 'rgba(110,180,20,0)']]),
    dotTeal: makeSprite(64, [[0, rgba(C.tealHi, 1)], [0.45, rgba(C.teal, 0.95)], [0.8, rgba(C.teal, 0.25)], [1, rgba(C.teal, 0)]]),
  };
  return SPR;
}

/* ------------------------------------------------------------------ geometry helpers */

function cellPath(g, c, grow = 1) {
  const N = 22;
  g.beginPath();
  for (let i = 0; i <= N; i += 1) {
    const a = (i / N) * TAU;
    const w = 1 + 0.075 * Math.sin(a * 3 + c.ph) + 0.045 * Math.sin(a * 5 + c.ph * 2.3);
    const x = Math.cos(a) * c.rx * w * grow;
    const y = Math.sin(a) * c.ry * w * grow;
    const co = Math.cos(c.rot);
    const si = Math.sin(c.rot);
    const px = c.x + x * co - y * si;
    const py = c.y + x * si + y * co;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.closePath();
}

function insideCell(rnd, c, k = 0.62) {
  const a = rnd() * TAU;
  const rr = Math.sqrt(rnd()) * k;
  const x = Math.cos(a) * rr * c.rx;
  const y = Math.sin(a) * rr * c.ry;
  const co = Math.cos(c.rot);
  const si = Math.sin(c.rot);
  return { x: c.x + x * co - y * si, y: c.y + x * si + y * co };
}

function makeCells(rnd, n, { spread = 168, rMin = 40, rMax = 78, elong = 1.45, rot0 = 0, rotSpread = Math.PI, minD = 58 }) {
  const cells = [];
  let guard = 0;
  while (cells.length < n && guard < 800) {
    guard += 1;
    const a = rnd() * TAU;
    const rr = Math.sqrt(rnd()) * spread;
    const x = 256 + Math.cos(a) * rr;
    const y = 256 + Math.sin(a) * rr;
    const ry = rMin + rnd() * (rMax - rMin);
    const rx = Math.min(112, ry * (1 + rnd() * (elong - 1)));
    if (cells.some((c) => Math.hypot(c.x - x, c.y - y) < (Math.max(c.rx, c.ry) + Math.max(rx, ry)) * 0.52)) continue;
    cells.push({ x, y, rx, ry: Math.min(rx, ry), rot: rot0 + (rnd() - 0.5) * rotSpread, ph: rnd() * TAU, seed: rnd() });
  }
  void minD;
  return cells;
}

/* ------------------------------------------------------------------ backgrounds */

function bgDark(g, S) {
  const gr = g.createRadialGradient(S * 0.5, S * 0.5, S * 0.05, S * 0.5, S * 0.5, S * 0.62);
  gr.addColorStop(0, '#07302f');
  gr.addColorStop(0.55, '#041a1c');
  gr.addColorStop(1, '#010a0c');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  // sensor grain, deterministic
  const rnd = rng(77);
  for (let i = 0; i < 900; i += 1) {
    g.fillStyle = `rgba(140,230,220,${(0.02 + rnd() * 0.04).toFixed(3)})`;
    g.fillRect(rnd() * S, rnd() * S, 1, 1);
  }
}

function bgBright(g, S) {
  const gr = g.createRadialGradient(S * 0.5, S * 0.48, S * 0.06, S * 0.5, S * 0.5, S * 0.66);
  gr.addColorStop(0, '#f8fcfc');
  gr.addColorStop(0.6, '#e8f2f3');
  gr.addColorStop(1, '#cfe1e4');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  const rnd = rng(78);
  for (let i = 0; i < 700; i += 1) {
    g.fillStyle = `rgba(90,120,128,${(0.02 + rnd() * 0.03).toFixed(3)})`;
    g.fillRect(rnd() * S, rnd() * S, 1, 1);
  }
}

function vignette(g, S) {
  const gr = g.createRadialGradient(S / 2, S / 2, S * 0.34, S / 2, S / 2, S * 0.52);
  gr.addColorStop(0, 'rgba(0,0,0,0)');
  gr.addColorStop(1, 'rgba(0,6,8,0.42)');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
}

/* ------------------------------------------------------------------ per-kind builders */

function buildKind(kind) {
  const rnd = rng(kind.length * 7919 + kind.charCodeAt(0) * 131 + 17);
  if (kind === 'mito') {
    const cells = makeCells(rnd, 14, { spread: 164, rMin: 32, rMax: 54, elong: 1.45 });
    const mitos = [];
    for (let i = 0; i < 84; i += 1) {
      const c = cells[Math.floor(rnd() * cells.length)];
      const p = insideCell(rnd, c, 0.7);
      mitos.push({
        x: p.x, y: p.y,
        len: 15 + rnd() * 22,
        ang: rnd() * Math.PI,
        bend: (rnd() - 0.5) * 12,
        ph: rnd() * TAU,
        sp: 0.4 + rnd() * 0.5,
        amp: 2.5 + rnd() * 3.5,
        lime: rnd() > 0.22,
      });
    }
    return { cells, mitos };
  }
  if (kind === 'sparks') {
    const cells = makeCells(rnd, 8, { spread: 132, rMin: 30, rMax: 42, elong: 2.5, rot0: 0.12, rotSpread: 1.15 });
    const sites = [];
    for (let i = 0; i < 30; i += 1) {
      const c = cells[Math.floor(rnd() * cells.length)];
      const p = insideCell(rnd, c, 0.78);
      const site = { x: p.x, y: p.y, peak: 12 + rnd() * 16, period: 2.2 + rnd() * 2.6, phase: rnd() * 5, dur: 0.42 + rnd() * 0.22 };
      sites.push(site);
      if (i % 4 === 0) {
        sites.push({ x: p.x + (rnd() > 0.5 ? 1 : -1) * (13 + rnd() * 8), y: p.y + (rnd() - 0.5) * 14, peak: site.peak * 0.85, period: site.period, phase: site.phase + site.dur * 0.55, dur: site.dur });
      }
    }
    return { cells, sites };
  }
  if (kind === 'actin') {
    const cells = makeCells(rnd, 10, { spread: 146, rMin: 42, rMax: 64, elong: 1.5 });
    cells.forEach((c) => {
      const d = (rnd() > 0.5 ? 1 : -1) * c.rx * (0.55 + rnd() * 0.25);
      const dy = (rnd() - 0.5) * c.ry * 0.5;
      const co = Math.cos(c.rot);
      const si = Math.sin(c.rot);
      c.pole = { x: c.x + d * co - dy * si, y: c.y + d * si + dy * co };
      c.waveT = 2.2 + rnd() * 1.8;
      c.wph = rnd() * 10;
      c.maxR = Math.hypot(c.rx, c.ry) * 2.05;
      c.fibers = [];
      for (let k = 0; k < 4; k += 1) {
        const o = (rnd() - 0.5) * c.ry * 1.1;
        c.fibers.push({ o, a: c.rot + (rnd() - 0.5) * 0.5, len: c.rx * (0.5 + rnd() * 0.4) });
      }
    });
    return { cells };
  }
  if (kind === 'pores') {
    const nuclei = [
      { x: 224, y: 232, rx: 104, ry: 86, rot: -0.18, ph: 0.4 },
      { x: 372, y: 330, rx: 64, ry: 56, rot: 0.36, ph: 1.9 },
      { x: 116, y: 372, rx: 52, ry: 46, rot: -0.3, ph: 3.1 },
    ];
    const pores = [];
    nuclei.forEach((nu, ni) => {
      const rimN = Math.round((TAU * ((nu.rx + nu.ry) / 2)) / 10.5);
      for (let i = 0; i < rimN; i += 1) {
        const a = (i / rimN) * TAU + (rnd() - 0.5) * 0.02;
        const rr = 1 + (rnd() - 0.5) * 0.035;
        const x = Math.cos(a) * nu.rx * rr;
        const y = Math.sin(a) * nu.ry * rr;
        const co = Math.cos(nu.rot);
        const si = Math.sin(nu.rot);
        pores.push({ x: nu.x + x * co - y * si, y: nu.y + x * si + y * co, cx: nu.x, cy: nu.y, th: Math.atan2(y, x), r: 1.7 + rnd() * 1.1, ph: rnd() * TAU, lime: (i + ni) % 3 === 0, rim: true, nu: ni });
      }
      for (let i = 0; i < 16; i += 1) {
        const p = insideCell(rnd, nu, 0.72);
        pores.push({ x: p.x, y: p.y, cx: nu.x, cy: nu.y, th: Math.atan2(p.y - nu.y, p.x - nu.x), r: 1.4 + rnd() * 0.9, ph: rnd() * TAU, lime: rnd() > 0.6, rim: false, nu: ni });
      }
    });
    const cells = makeCells(rnd, 6, { spread: 178, rMin: 22, rMax: 34, elong: 1.25 });
    return { nuclei, pores, cells };
  }
  if (kind === 'droplets') {
    const cells = makeCells(rnd, 8, { spread: 140, rMin: 46, rMax: 68, elong: 1.35 });
    const drops = [];
    for (let i = 0; i < 52; i += 1) {
      const c = cells[Math.floor(rnd() * cells.length)];
      const p = insideCell(rnd, c, 0.78);
      const big = rnd() > 0.68;
      drops.push({ x: p.x, y: p.y, r: big ? 9 + rnd() * 6.5 : 3.6 + rnd() * 4.6, ph: rnd() * TAU, sp: 0.7 + rnd() * 0.9, amp: 1.2 + rnd() * 1.8 });
    }
    const mitos = [];
    for (let i = 0; i < 30; i += 1) {
      const c = cells[Math.floor(rnd() * cells.length)];
      const p = insideCell(rnd, c, 0.74);
      mitos.push({ x: p.x, y: p.y, len: 9 + rnd() * 10, ang: rnd() * Math.PI, ph: rnd() * TAU });
    }
    return { cells, drops, mitos };
  }
  // contacts
  const cells = makeCells(rnd, 6, { spread: 168, rMin: 46, rMax: 70, elong: 1.3 });
  const tubules = [];
  for (let i = 0; i < 15; i += 1) {
    let x = 60 + rnd() * 392;
    let y = 60 + rnd() * 392;
    let a = rnd() * TAU;
    const pts = [[x, y]];
    const n = 6 + Math.floor(rnd() * 3);
    for (let k = 0; k < n; k += 1) {
      a += (rnd() - 0.5) * 1.5;
      const step = 22 + rnd() * 26;
      x = clamp(x + Math.cos(a) * step, 34, 478);
      y = clamp(y + Math.sin(a) * step, 34, 478);
      pts.push([x, y]);
    }
    tubules.push({ pts, ph: rnd() * TAU });
  }
  const mitos = [];
  for (let i = 0; i < 22; i += 1) {
    const t = tubules[Math.floor(rnd() * tubules.length)];
    const p = t.pts[Math.floor(rnd() * t.pts.length)];
    mitos.push({ x: p[0] + (rnd() - 0.5) * 26, y: p[1] + (rnd() - 0.5) * 26, len: 16 + rnd() * 16, ang: rnd() * Math.PI, ph: rnd() * TAU, bend: (rnd() - 0.5) * 8 });
  }
  const contacts = [];
  for (let i = 0; i < 20; i += 1) {
    const t = tubules[Math.floor(rnd() * tubules.length)];
    const p = t.pts[Math.floor(rnd() * (t.pts.length - 1))];
    contacts.push({ x: p[0] + (rnd() - 0.5) * 8, y: p[1] + (rnd() - 0.5) * 8, ph: rnd() * TAU, s: 7 + rnd() * 6 });
  }
  const vesicles = [];
  for (let i = 0; i < 16; i += 1) {
    vesicles.push({ tub: Math.floor(rnd() * tubules.length), t0: rnd(), sp: 0.05 + rnd() * 0.08, ph: rnd() * TAU });
  }
  return { cells, tubules, mitos, contacts, vesicles };
}

/* ------------------------------------------------------------------ static layers */

function cellDark(g, c) {
  const R = Math.max(c.rx, c.ry) * 1.18;
  const gr = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, R);
  gr.addColorStop(0, rgba(C.teal, 0.26));
  gr.addColorStop(0.62, rgba(C.teal, 0.12));
  gr.addColorStop(1, rgba(C.teal, 0));
  g.fillStyle = gr;
  cellPath(g, c, 1.06);
  g.fill();
  g.strokeStyle = rgba(C.tealHi, 0.22);
  g.lineWidth = 1.4;
  cellPath(g, c, 1);
  g.stroke();
}

function cellBright(g, c) {
  const R = Math.max(c.rx, c.ry) * 1.12;
  const gr = g.createRadialGradient(c.x - c.rx * 0.25, c.y - c.ry * 0.25, 4, c.x, c.y, R);
  gr.addColorStop(0, 'rgba(226,240,243,0.95)');
  gr.addColorStop(0.72, 'rgba(196,220,226,0.82)');
  gr.addColorStop(1, 'rgba(170,202,212,0.72)');
  g.fillStyle = gr;
  cellPath(g, c, 1);
  g.fill();
  g.strokeStyle = 'rgba(40,70,84,0.82)';
  g.lineWidth = 2.4;
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.9)';
  g.lineWidth = 1.1;
  cellPath(g, c, 0.945);
  g.stroke();
  // phase-bright inner rim
  g.strokeStyle = 'rgba(255,255,255,0.5)';
  g.lineWidth = 4;
  cellPath(g, c, 0.9);
  g.stroke();
}

function nucleusDark(g, x, y, rx, ry, rot, strength = 1) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  const gr = g.createRadialGradient(-rx * 0.2, -ry * 0.2, rx * 0.1, 0, 0, Math.max(rx, ry));
  gr.addColorStop(0, `rgba(72,214,228,${0.5 * strength})`);
  gr.addColorStop(0.7, `rgba(20,150,175,${0.28 * strength})`);
  gr.addColorStop(1, `rgba(10,90,110,${0.15 * strength})`);
  g.fillStyle = gr;
  g.beginPath();
  g.ellipse(0, 0, rx, ry, 0, 0, TAU);
  g.fill();
  g.strokeStyle = `rgba(120,240,240,${0.5 * strength})`;
  g.lineWidth = 1.8;
  g.stroke();
  g.restore();
}

function nucleusBright(g, x, y, rx, ry, rot) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  const ngr = g.createRadialGradient(-rx * 0.2, -ry * 0.2, rx * 0.1, 0, 0, Math.max(rx, ry));
  ngr.addColorStop(0, 'rgba(150,188,198,0.85)');
  ngr.addColorStop(1, 'rgba(108,150,164,0.72)');
  g.fillStyle = ngr;
  g.strokeStyle = 'rgba(36,64,78,0.85)';
  g.lineWidth = 2.2;
  g.beginPath();
  g.ellipse(0, 0, rx, ry, 0, 0, TAU);
  g.fill();
  g.stroke();
  g.fillStyle = 'rgba(40,66,80,0.6)';
  g.beginPath();
  g.ellipse(rx * 0.22, -ry * 0.16, rx * 0.24, ry * 0.22, 0.4, 0, TAU);
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.5)';
  g.beginPath();
  g.ellipse(-rx * 0.3, -ry * 0.34, rx * 0.3, ry * 0.16, -0.5, 0, TAU);
  g.fill();
  g.restore();
}

const STATIC = {};

function staticLayer(kind, mode, S) {
  const key = `${kind}:${mode}:${S}`;
  if (STATIC[key]) return STATIC[key];
  const { c, g } = cv(S, S);
  g.scale(S / 512, S / 512);
  const d = KINDS[kind];
  if (mode === 'dark') bgDark(g, 512);
  else bgBright(g, 512);

  if (kind === 'mito') {
    d.cells.forEach((cell) => {
      if (mode === 'dark') {
        cellDark(g, cell);
        nucleusDark(g, cell.x + Math.cos(cell.ph) * 8, cell.y + Math.sin(cell.ph) * 8, cell.rx * 0.4, cell.ry * 0.38, cell.rot);
      } else {
        cellBright(g, cell);
        nucleusBright(g, cell.x + Math.cos(cell.ph) * 8, cell.y + Math.sin(cell.ph) * 8, cell.rx * 0.4, cell.ry * 0.38, cell.rot);
      }
    });
  } else if (kind === 'sparks') {
    d.cells.forEach((cell) => {
      if (mode === 'dark') {
        cellDark(g, cell);
        // striations
        g.save();
        cellPath(g, cell);
        g.clip();
        g.translate(cell.x, cell.y);
        g.rotate(cell.rot);
        g.strokeStyle = rgba(C.tealHi, 0.09);
        g.lineWidth = 1.2;
        for (let x = -cell.rx; x <= cell.rx; x += 9) {
          g.beginPath();
          g.moveTo(x, -cell.ry);
          g.lineTo(x, cell.ry);
          g.stroke();
        }
        g.restore();
        nucleusDark(g, cell.x, cell.y, cell.rx * 0.3, cell.ry * 0.5, cell.rot, 0.85);
      } else {
        cellBright(g, cell);
        g.save();
        cellPath(g, cell);
        g.clip();
        g.translate(cell.x, cell.y);
        g.rotate(cell.rot);
        g.strokeStyle = 'rgba(60,88,100,0.26)';
        g.lineWidth = 1.3;
        for (let x = -cell.rx; x <= cell.rx; x += 9) {
          g.beginPath();
          g.moveTo(x, -cell.ry);
          g.lineTo(x, cell.ry);
          g.stroke();
        }
        g.restore();
        nucleusBright(g, cell.x, cell.y, cell.rx * 0.3, cell.ry * 0.5, cell.rot);
      }
    });
  } else if (kind === 'actin') {
    d.cells.forEach((cell) => {
      if (mode === 'dark') {
        cellDark(g, cell);
        g.save();
        cellPath(g, cell);
        g.clip();
        g.translate(cell.x, cell.y);
        cell.fibers.forEach((f) => {
          g.save();
          g.rotate(f.a);
          g.strokeStyle = rgba(C.tealHi, 0.16);
          g.lineWidth = 1.3;
          g.beginPath();
          g.moveTo(-f.len, f.o);
          g.lineTo(f.len, f.o);
          g.stroke();
          g.restore();
        });
        g.restore();
        nucleusDark(g, cell.x, cell.y, cell.rx * 0.34, cell.ry * 0.36, cell.rot, 0.9);
      } else {
        cellBright(g, cell);
        g.save();
        cellPath(g, cell);
        g.clip();
        g.translate(cell.x, cell.y);
        cell.fibers.forEach((f) => {
          g.save();
          g.rotate(f.a);
          g.strokeStyle = 'rgba(60,90,100,0.25)';
          g.lineWidth = 1.4;
          g.beginPath();
          g.moveTo(-f.len, f.o);
          g.lineTo(f.len, f.o);
          g.stroke();
          g.restore();
        });
        g.restore();
        nucleusBright(g, cell.x, cell.y, cell.rx * 0.34, cell.ry * 0.36, cell.rot);
      }
    });
  } else if (kind === 'pores') {
    d.cells.forEach((cell) => {
      if (mode === 'dark') {
        cellDark(g, cell);
        nucleusDark(g, cell.x, cell.y, cell.rx * 0.5, cell.ry * 0.5, cell.rot, 0.7);
      } else {
        cellBright(g, cell);
        nucleusBright(g, cell.x, cell.y, cell.rx * 0.5, cell.ry * 0.5, cell.rot);
      }
    });
    d.nuclei.forEach((nu) => {
      if (mode === 'dark') {
        g.save();
        g.translate(nu.x, nu.y);
        g.rotate(nu.rot);
        const gr = g.createRadialGradient(0, 0, nu.ry * 0.1, 0, 0, nu.rx * 1.08);
        gr.addColorStop(0, 'rgba(36,170,190,0.34)');
        gr.addColorStop(0.75, 'rgba(16,120,140,0.26)');
        gr.addColorStop(1, 'rgba(20,184,166,0.12)');
        g.fillStyle = gr;
        g.beginPath();
        g.ellipse(0, 0, nu.rx, nu.ry, 0, 0, TAU);
        g.fill();
        g.strokeStyle = rgba(C.tealHi, 0.55);
        g.lineWidth = 2.4;
        g.stroke();
        g.fillStyle = 'rgba(4,30,36,0.55)';
        g.beginPath();
        g.ellipse(-nu.rx * 0.2, nu.ry * 0.12, nu.rx * 0.24, nu.ry * 0.2, 0.3, 0, TAU);
        g.fill();
        g.restore();
      } else {
        g.save();
        g.translate(nu.x, nu.y);
        g.rotate(nu.rot);
        g.fillStyle = 'rgba(196,222,228,0.7)';
        g.strokeStyle = 'rgba(50,80,94,0.75)';
        g.lineWidth = 2.6;
        g.beginPath();
        g.ellipse(0, 0, nu.rx, nu.ry, 0, 0, TAU);
        g.fill();
        g.stroke();
        g.fillStyle = 'rgba(56,84,96,0.55)';
        g.beginPath();
        g.ellipse(-nu.rx * 0.2, nu.ry * 0.12, nu.rx * 0.24, nu.ry * 0.2, 0.3, 0, TAU);
        g.fill();
        g.fillStyle = 'rgba(255,255,255,0.55)';
        g.beginPath();
        g.ellipse(nu.rx * 0.26, -nu.ry * 0.3, nu.rx * 0.34, nu.ry * 0.14, -0.4, 0, TAU);
        g.fill();
        g.restore();
      }
    });
  } else if (kind === 'droplets') {
    d.cells.forEach((cell) => {
      if (mode === 'dark') {
        cellDark(g, cell);
        nucleusDark(g, cell.x, cell.y, cell.rx * 0.3, cell.ry * 0.3, cell.rot, 0.8);
      } else {
        cellBright(g, cell);
        nucleusBright(g, cell.x, cell.y, cell.rx * 0.3, cell.ry * 0.3, cell.rot);
      }
    });
  } else if (kind === 'contacts') {
    d.cells.forEach((cell) => {
      if (mode === 'dark') {
        cellDark(g, cell);
        nucleusDark(g, cell.x, cell.y, cell.rx * 0.3, cell.ry * 0.3, cell.rot, 0.7);
      } else {
        cellBright(g, cell);
        nucleusBright(g, cell.x, cell.y, cell.rx * 0.3, cell.ry * 0.3, cell.rot);
      }
    });
    // ER tubules (static)
    d.tubules.forEach((t) => {
      g.lineJoin = 'round';
      g.lineCap = 'round';
      const path = () => {
        g.beginPath();
        g.moveTo(t.pts[0][0], t.pts[0][1]);
        for (let i = 1; i < t.pts.length - 1; i += 1) {
          const mx = (t.pts[i][0] + t.pts[i + 1][0]) / 2;
          const my = (t.pts[i][1] + t.pts[i + 1][1]) / 2;
          g.quadraticCurveTo(t.pts[i][0], t.pts[i][1], mx, my);
        }
        const L = t.pts[t.pts.length - 1];
        g.lineTo(L[0], L[1]);
      };
      if (mode === 'dark') {
        path();
        g.strokeStyle = rgba(C.teal, 0.18);
        g.lineWidth = 7;
        g.stroke();
        path();
        g.strokeStyle = rgba(C.tealHi, 0.5);
        g.lineWidth = 2.4;
        g.stroke();
      } else {
        path();
        g.strokeStyle = 'rgba(58,98,104,0.5)';
        g.lineWidth = 2.6;
        g.stroke();
      }
    });
  }
  STATIC[key] = c;
  return c;
}

/* ------------------------------------------------------------------ dynamic painters */

function drawRod(g, x0, y0, x1, y1, bend, w, col, alpha) {
  const mx = (x0 + x1) / 2 - (y1 - y0) * 0 + bend * (y0 === y1 ? 1 : 1);
  const dx = x1 - x0;
  const dy = y1 - y0;
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L;
  const ny = dx / L;
  const cx = (x0 + x1) / 2 + nx * bend;
  const cy = (y0 + y1) / 2 + ny * bend;
  g.beginPath();
  g.moveTo(x0, y0);
  g.quadraticCurveTo(cx, cy, x1, y1);
  g.strokeStyle = col;
  g.globalAlpha = alpha;
  g.lineWidth = w;
  g.lineCap = 'round';
  g.stroke();
  g.globalAlpha = 1;
  void mx;
}

const DYNAMIC = {
  mito(g, d, mode, t, S) {
    const sp = sprites();
    if (mode === 'dark') {
      g.globalCompositeOperation = 'lighter';
      d.mitos.forEach((m) => {
        const dx = Math.cos(t * m.sp * 0.35 + m.ph) * m.amp;
        const dy = Math.sin(t * m.sp * 0.3 + m.ph * 1.3) * m.amp;
        const ang = m.ang + Math.sin(t * m.sp * 0.5 + m.ph) * 0.28;
        const x = m.x + dx;
        const y = m.y + dy;
        const hx = (Math.cos(ang) * m.len) / 2;
        const hy = (Math.sin(ang) * m.len) / 2;
        const glow = m.lime ? sp.glowLime : sp.glowTeal;
        const w0 = m.len * 1.5;
        g.globalAlpha = 0.34;
        g.drawImage(glow, x - w0, y - w0 * 0.72, w0 * 2, w0 * 1.44);
        g.globalAlpha = 1;
        drawRod(g, x - hx, y - hy, x + hx, y + hy, m.bend, 5.2, m.lime ? rgba(C.lime, 0.62) : rgba(C.teal, 0.62), 1);
        drawRod(g, x - hx, y - hy, x + hx, y + hy, m.bend, 2.1, m.lime ? rgba(C.limeHi, 0.95) : rgba(C.tealHi, 0.95), 1);
      });
      g.globalCompositeOperation = 'source-over';
    } else {
      d.mitos.forEach((m) => {
        const dx = Math.cos(t * m.sp * 0.35 + m.ph) * m.amp;
        const dy = Math.sin(t * m.sp * 0.3 + m.ph * 1.3) * m.amp;
        const ang = m.ang + Math.sin(t * m.sp * 0.5 + m.ph) * 0.28;
        const x = m.x + dx;
        const y = m.y + dy;
        const hx = (Math.cos(ang) * m.len) / 2;
        const hy = (Math.sin(ang) * m.len) / 2;
        drawRod(g, x - hx, y - hy, x + hx, y + hy, m.bend, 4.4, m.lime ? 'rgba(34,66,52,0.9)' : 'rgba(30,66,78,0.9)', 1);
        drawRod(g, x - hx - 0.6, y - hy - 0.6, x + hx - 0.6, y + hy - 0.6, m.bend, 1.3, 'rgba(255,255,255,0.65)', 1);
      });
    }
  },

  sparks(g, d, mode, t) {
    const sp = sprites();
    d.sites.forEach((s) => {
      const u = ((t + s.phase) % s.period + s.period) % s.period;
      if (u > s.dur) return;
      const p = u / s.dur;
      const e = 1 - Math.pow(1 - p, 2.4);
      const rad = s.peak * (0.3 + 0.7 * e);
      const a = Math.pow(1 - p, 1.5);
      if (mode === 'dark') {
        g.globalCompositeOperation = 'lighter';
        g.globalAlpha = a * 0.85;
        g.drawImage(sp.glowTeal, s.x - rad * 1.5, s.y - rad * 1.5, rad * 3, rad * 3);
        g.globalAlpha = a * 0.95;
        g.drawImage(sp.glowWhite, s.x - rad * 0.55, s.y - rad * 0.55, rad * 1.1, rad * 1.1);
        g.globalAlpha = 1;
        g.globalCompositeOperation = 'source-over';
      } else {
        g.globalAlpha = a;
        g.strokeStyle = 'rgba(40,74,104,0.7)';
        g.lineWidth = 1.6;
        g.beginPath();
        g.arc(s.x, s.y, rad, 0, TAU);
        g.stroke();
        g.fillStyle = 'rgba(70,110,140,0.28)';
        g.fill();
        g.globalAlpha = 1;
      }
    });
  },

  actin(g, d, mode, t) {
    d.cells.forEach((c) => {
      const maxR = c.maxR;
      const r0 = (((t * (c.wph % 1 ? 1 : 1)) / c.waveT + c.wph) % 1) * maxR;
      // period = waveT seconds for the wave to cross maxR
      const rw = ((t / c.waveT + c.wph) % 1 + 1) % 1;
      const r = rw * maxR;
      if (r < 2) return;
      const fade = Math.pow(1 - rw, 1.25);
      g.save();
      cellPath(g, c);
      g.clip();
      for (let k = 0; k < 3; k += 1) {
        const rr = r - k * 7.5;
        if (rr < 1) continue;
        const al = fade * (k === 0 ? 1 : k === 1 ? 0.5 : 0.24);
        g.beginPath();
        const N = 44;
        for (let i = 0; i <= N; i += 1) {
          const a = (i / N) * TAU;
          const wob = 1 + 0.045 * Math.sin(a * 5 + c.ph + t * 0.3);
          const px = c.pole.x + Math.cos(a) * rr * wob;
          const py = c.pole.y + Math.sin(a) * rr * wob;
          if (i === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        if (mode === 'dark') {
          g.globalCompositeOperation = 'lighter';
          g.strokeStyle = rgba(C.lime, 0.4 * al);
          g.lineWidth = k === 0 ? 13 : 8;
          g.stroke();
          g.strokeStyle = rgba(C.limeHi, 0.95 * al);
          g.lineWidth = k === 0 ? 2.4 : 1.4;
          g.stroke();
          g.globalCompositeOperation = 'source-over';
        } else {
          g.strokeStyle = `rgba(64,96,74,${0.62 * al})`;
          g.lineWidth = k === 0 ? 3.2 : 1.8;
          g.stroke();
        }
      }
      g.restore();
      void r0;
    });
  },

  pores(g, d, mode, t) {
    const sp = sprites();
    const sweep = t * 0.75;
    if (mode === 'dark') g.globalCompositeOperation = 'lighter';
    d.pores.forEach((p) => {
      const tw = 0.55 + 0.45 * Math.sin(t * 2.1 + p.ph);
      const boost = Math.pow(Math.max(0, Math.cos(p.th - sweep)), 8);
      const a = clamp(tw * 0.55 + boost * 1.0, 0, 1);
      const col = p.lime ? sp.glowLime : sp.glowTeal;
      if (mode === 'dark') {
        g.globalAlpha = a * 0.85;
        const sz = p.r * 7.2;
        g.drawImage(col, p.x - sz, p.y - sz, sz * 2, sz * 2);
        g.globalAlpha = Math.min(1, a * 1.1);
        g.drawImage(sp.glowWhite, p.x - p.r * 1.5, p.y - p.r * 1.5, p.r * 3, p.r * 3);
        g.globalAlpha = 1;
      } else {
        g.globalAlpha = 0.35 + 0.6 * a;
        g.fillStyle = 'rgba(40,72,86,0.85)';
        g.beginPath();
        g.arc(p.x, p.y, p.r * 0.82, 0, TAU);
        g.fill();
        g.globalAlpha = 1;
      }
    });
    if (mode === 'dark') g.globalCompositeOperation = 'source-over';
  },

  droplets(g, d, mode, t) {
    const sp = sprites();
    d.mitos.forEach((m) => {
      if (mode === 'dark') {
        g.globalCompositeOperation = 'lighter';
        const hx = (Math.cos(m.ang) * m.len) / 2;
        const hy = (Math.sin(m.ang) * m.len) / 2;
        const sw = Math.sin(t * 0.7 + m.ph) * 2;
        drawRod(g, m.x - hx + sw, m.y - hy, m.x + hx + sw, m.y + hy, 3, 4.2, rgba(C.teal, 0.5), 1);
        drawRod(g, m.x - hx + sw, m.y - hy, m.x + hx + sw, m.y + hy, 3, 1.7, rgba(C.tealHi, 0.85), 1);
        g.globalCompositeOperation = 'source-over';
      } else {
        const hx = (Math.cos(m.ang) * m.len) / 2;
        const hy = (Math.sin(m.ang) * m.len) / 2;
        drawRod(g, m.x - hx, m.y - hy, m.x + hx, m.y + hy, 3, 3.2, 'rgba(34,84,84,0.75)', 1);
      }
    });
    if (mode === 'dark') g.globalCompositeOperation = 'lighter';
    d.drops.forEach((p) => {
      const x = p.x + Math.sin(t * p.sp * 0.6 + p.ph) * p.amp;
      const y = p.y + Math.cos(t * p.sp * 0.5 + p.ph * 1.4) * p.amp;
      const r = p.r * (1 + 0.055 * Math.sin(t * 1.3 + p.ph));
      if (mode === 'dark') {
        g.globalAlpha = 0.5;
        g.drawImage(sp.glowLime, x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8);
        g.globalAlpha = 1;
        g.drawImage(sp.droplet, x - r * 1.25, y - r * 1.25, r * 2.5, r * 2.5);
      } else {
        g.fillStyle = 'rgba(236,244,222,0.92)';
        g.strokeStyle = 'rgba(66,94,58,0.8)';
        g.lineWidth = 1.5;
        g.beginPath();
        g.arc(x, y, r, 0, TAU);
        g.fill();
        g.stroke();
        g.fillStyle = 'rgba(255,255,255,0.85)';
        g.beginPath();
        g.arc(x - r * 0.3, y - r * 0.32, r * 0.28, 0, TAU);
        g.fill();
      }
    });
    if (mode === 'dark') g.globalCompositeOperation = 'source-over';
  },

  contacts(g, d, mode, t) {
    const sp = sprites();
    // mitochondria (lime rods, gentle sway) under the contacts
    d.mitos.forEach((m) => {
      const ang = m.ang + Math.sin(t * 0.4 + m.ph) * 0.08;
      const hx = (Math.cos(ang) * m.len) / 2;
      const hy = (Math.sin(ang) * m.len) / 2;
      if (mode === 'dark') {
        g.globalCompositeOperation = 'lighter';
        g.globalAlpha = 0.3;
        const w0 = m.len * 1.25;
        g.drawImage(sp.glowLime, m.x - w0, m.y - w0 * 0.7, w0 * 2, w0 * 1.4);
        g.globalAlpha = 1;
        drawRod(g, m.x - hx, m.y - hy, m.x + hx, m.y + hy, m.bend, 4.6, rgba(C.lime, 0.6), 1);
        drawRod(g, m.x - hx, m.y - hy, m.x + hx, m.y + hy, m.bend, 1.9, rgba(C.limeHi, 0.92), 1);
        g.globalCompositeOperation = 'source-over';
      } else {
        drawRod(g, m.x - hx, m.y - hy, m.x + hx, m.y + hy, m.bend, 4.2, 'rgba(46,78,44,0.9)', 1);
        drawRod(g, m.x - hx - 0.5, m.y - hy - 0.5, m.x + hx - 0.5, m.y + hy - 0.5, m.bend, 1.2, 'rgba(255,255,255,0.6)', 1);
      }
    });
    // cargo travelling along the ER
    d.vesicles.forEach((v) => {
      const tub = d.tubules[v.tub];
      const u = ((t * v.sp + v.t0) % 1 + 1) % 1;
      const fi = u * (tub.pts.length - 1);
      const i0 = Math.floor(fi);
      const i1 = Math.min(tub.pts.length - 1, i0 + 1);
      const f = fi - i0;
      const x = tub.pts[i0][0] + (tub.pts[i1][0] - tub.pts[i0][0]) * f;
      const y = tub.pts[i0][1] + (tub.pts[i1][1] - tub.pts[i0][1]) * f;
      if (mode === 'dark') {
        g.globalCompositeOperation = 'lighter';
        g.globalAlpha = 0.8;
        g.drawImage(sp.glowTeal, x - 7, y - 7, 14, 14);
        g.globalAlpha = 1;
        g.drawImage(sp.glowWhite, x - 3, y - 3, 6, 6);
        g.globalCompositeOperation = 'source-over';
      } else {
        g.fillStyle = 'rgba(40,90,100,0.8)';
        g.beginPath();
        g.arc(x, y, 2, 0, TAU);
        g.fill();
      }
    });
    // contact sites (pulsing)
    d.contacts.forEach((p) => {
      const pulse = 0.55 + 0.45 * Math.sin(t * 1.8 + p.ph);
      if (mode === 'dark') {
        g.globalCompositeOperation = 'lighter';
        const sz = p.s * (1.5 + 0.5 * pulse);
        g.globalAlpha = 0.5 + 0.45 * pulse;
        g.drawImage(sp.glowLime, p.x - sz, p.y - sz, sz * 2, sz * 2);
        g.globalAlpha = 0.9;
        g.drawImage(sp.glowWhite, p.x - p.s * 0.5, p.y - p.s * 0.5, p.s, p.s);
        g.globalAlpha = 1;
        g.globalCompositeOperation = 'source-over';
      } else {
        g.fillStyle = 'rgba(36,66,42,0.88)';
        g.beginPath();
        g.arc(p.x, p.y, 2.6 + pulse * 0.7, 0, TAU);
        g.fill();
        g.strokeStyle = 'rgba(60,96,70,0.5)';
        g.lineWidth = 1.2;
        g.beginPath();
        g.arc(p.x, p.y, 5 + pulse * 2, 0, TAU);
        g.stroke();
      }
    });
  },
};

/* ------------------------------------------------------------------ builder cache */

const KINDS = {};
function kindData(kind) {
  if (!KINDS[kind]) KINDS[kind] = buildKind(kind);
  return KINDS[kind];
}

/* ------------------------------------------------------------------ painter */

export function createMicroscopyPainter(canvas, size = MICRO_SIZE) {
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext('2d');
  const buf = cv(size, size);
  Object.keys(KINDS).forEach(() => {});

  function paintMode(ctx, kind, mode, t) {
    const d = kindData(kind);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(staticLayer(kind, mode, size), 0, 0);
    ctx.save();
    ctx.scale(size / 512, size / 512);
    DYNAMIC[kind](ctx, d, mode, t);
    ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // lens / field vignette to settle the circular field
    if (mode === 'dark') vignette(ctx, size);
    else {
      const gr = ctx.createRadialGradient(size / 2, size / 2, size * 0.32, size / 2, size / 2, size * 0.53);
      gr.addColorStop(0, 'rgba(40,70,78,0)');
      gr.addColorStop(0.75, 'rgba(40,70,78,0.12)');
      gr.addColorStop(1, 'rgba(30,58,66,0.34)');
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, size, size);
    }
  }

  function paint(kind, uvness, t) {
    if (!DYNAMIC[kind]) kind = 'mito';
    const uv = clamp(uvness, 0, 1);
    if (uv <= 0.004) {
      paintMode(g, kind, 'bright', t);
      return;
    }
    if (uv >= 0.996) {
      paintMode(g, kind, 'dark', t);
      return;
    }
    // cross-fade: bright frame on the output, dark frame composited at alpha = uv
    paintMode(g, kind, 'bright', t);
    paintMode(buf.g, kind, 'dark', t);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = uv;
    g.drawImage(buf.c, 0, 0);
    g.globalAlpha = 1;
  }

  return { canvas, size, paint };
}

// One-shot render of a sample frame into any 2D canvas (used by the dossier dialog).
export function paintMicroscopyFrame(ctx, size, kind, uvness, t) {
  const c = cv(size, size);
  const p = createMicroscopyPainter(c.c, size);
  p.paint(kind, uvness, t);
  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(c.c, 0, 0);
}
