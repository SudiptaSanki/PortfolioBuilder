// Sable — every frame in this template is drawn, not photographed.
// One deterministic painter feeds the hero strip, the ledger preview, the
// screening room and the grade comparator, so the stills stay consistent.
//
// The look is built in layers: a graded sky or wall, a blurred key light,
// mid-ground structure, a sharp silhouette, then halation, grain and a vignette.

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;

export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PALETTES = {
  cool:   { deep: '#070C12', mid: '#16242F', pale: '#8FA9BA', light: '#E2EDF4', key: '#CFE7F3', accent: '#2E7E97', ink: '#05080B', warm: '#3A4A57' },
  crimson:{ deep: '#0D070B', mid: '#2A1019', pale: '#A67584', light: '#F2DDE3', key: '#F3C6D2', accent: '#E11D48', ink: '#080407', warm: '#40222C' },
  steel:  { deep: '#0A0E13', mid: '#1B2530', pale: '#8B9DAE', light: '#D9E2EA', key: '#BFD2E3', accent: '#4F7893', ink: '#06090C', warm: '#33414E' },
  silver: { deep: '#101316', mid: '#262C32', pale: '#B0B7BD', light: '#EFF2F4', key: '#E3E9ED', accent: '#8896A2', ink: '#0A0C0E', warm: '#3C4249' }
};

function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

function lin(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [t, c] of stops) g.addColorStop(t, c);
  return g;
}

function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, hexA(color, alpha));
  g.addColorStop(0.35, hexA(color, alpha * 0.42));
  g.addColorStop(1, hexA(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

function blurred(ctx, px, fn) {
  ctx.save();
  ctx.filter = `blur(${px}px)`;
  fn();
  ctx.restore();
}

// horizontal anamorphic streak across a light source
function flare(ctx, x, y, len, thickness, color, alpha) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const g = ctx.createLinearGradient(x - len / 2, y, x + len / 2, y);
  g.addColorStop(0, hexA(color, 0));
  g.addColorStop(0.28, hexA(color, alpha * 0.35));
  g.addColorStop(0.5, hexA(color, alpha));
  g.addColorStop(0.72, hexA(color, alpha * 0.35));
  g.addColorStop(1, hexA(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(x, y, len / 2, thickness, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function skyline(ctx, rnd, w, y, h, P, lit = 0.5) {
  let x = -w * 0.04;
  while (x < w * 1.04) {
    const bw = w * (0.03 + rnd() * 0.07);
    const bh = h * (0.3 + rnd() * 0.7);
    ctx.fillStyle = P.ink;
    ctx.fillRect(x, y - bh, bw, bh + h);
    if (rnd() < lit) {
      const cols = 2 + Math.floor(rnd() * 4);
      const rows = 2 + Math.floor(rnd() * 5);
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          if (rnd() > 0.55) continue;
          ctx.fillStyle = hexA(rnd() > 0.86 ? P.accent : P.key, 0.1 + rnd() * 0.5);
          ctx.fillRect(x + bw * (0.12 + (c / cols) * 0.78), y - bh + bh * (0.08 + (r / rows) * 0.8), Math.max(1, bw * 0.045), Math.max(1, h * 0.012));
        }
      }
    }
    x += bw + w * 0.004;
  }
}

function ridge(ctx, rnd, y, amp, color, w, h) {
  ctx.beginPath();
  ctx.moveTo(-10, y + amp);
  let x = -10;
  while (x < w + 20) {
    const step = w * (0.03 + rnd() * 0.09);
    const dy = (rnd() - 0.5) * amp * 2;
    ctx.bezierCurveTo(x + step * 0.4, y - dy, x + step * 0.7, y + dy * 0.5, x + step, y);
    x += step;
  }
  ctx.lineTo(w + 20, h + 20);
  ctx.lineTo(-10, h + 20);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function fog(ctx, rnd, w, h, color, alpha, bands, y0 = 0.4, y1 = 0.8) {
  for (let i = 0; i < bands; i++) {
    const y = h * lerp(y0, y1, rnd());
    const hh = h * (0.03 + rnd() * 0.1);
    const g = lin(ctx, 0, y, 0, y + hh, [
      [0, hexA(color, 0)],
      [0.5, hexA(color, alpha * (0.5 + rnd() * 0.6))],
      [1, hexA(color, 0)]
    ]);
    blurred(ctx, Math.max(2, h * 0.008), () => {
      ctx.fillStyle = g;
      ctx.fillRect(0, y, w, hh);
    });
  }
}

// a person, read as a silhouette. proportions chosen so it never looks like a blob
function person(ctx, x, baseY, height, color, opts = {}) {
  const headR = height * 0.07;
  const shoulder = height * 0.125;
  const hip = height * 0.088;
  const neckY = baseY - height + headR * 2;
  const shoulderY = neckY + height * 0.045;
  const hipY = baseY - height * 0.42;
  ctx.fillStyle = color;

  // head
  ctx.beginPath();
  ctx.ellipse(x, baseY - height + headR, headR * 0.86, headR, 0, 0, TAU);
  ctx.fill();
  // neck
  ctx.fillRect(x - headR * 0.32, neckY - height * 0.01, headR * 0.64, height * 0.05);
  // torso: coat shape
  ctx.beginPath();
  ctx.moveTo(x - shoulder, shoulderY);
  ctx.quadraticCurveTo(x - shoulder * 1.04, hipY - height * 0.04, x - hip, hipY);
  ctx.lineTo(x + hip, hipY);
  ctx.quadraticCurveTo(x + shoulder * 1.04, hipY - height * 0.04, x + shoulder, shoulderY);
  ctx.quadraticCurveTo(x, shoulderY - height * 0.035, x - shoulder, shoulderY);
  ctx.closePath();
  ctx.fill();
  // legs
  ctx.beginPath();
  ctx.moveTo(x - hip, hipY - height * 0.005);
  ctx.lineTo(x - hip * 0.34, baseY);
  ctx.lineTo(x - hip * 0.06, baseY);
  ctx.lineTo(x + hip * 0.04, hipY);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + hip, hipY - height * 0.005);
  ctx.lineTo(x + hip * 0.34, baseY);
  ctx.lineTo(x + hip * 0.06, baseY);
  ctx.lineTo(x - hip * 0.04, hipY);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = height * 0.042;
  ctx.lineCap = 'round';
  // the left arm always hangs; the right one can reach
  ctx.beginPath();
  ctx.moveTo(x - shoulder * 0.86, shoulderY + height * 0.02);
  ctx.quadraticCurveTo(x - shoulder * 1.04, shoulderY + height * 0.16, x - shoulder * 0.9, hipY - height * 0.02);
  ctx.stroke();
  ctx.beginPath();
  if (opts.arm) {
    ctx.moveTo(x + shoulder * 0.86, shoulderY + height * 0.02);
    ctx.quadraticCurveTo(
      x + shoulder * (opts.arm + 0.55), shoulderY + height * (0.06 + opts.arm * 0.3),
      x + shoulder * (opts.arm + 0.95), shoulderY + height * (0.14 + opts.arm * 0.42)
    );
  } else {
    ctx.moveTo(x + shoulder * 0.86, shoulderY + height * 0.02);
    ctx.quadraticCurveTo(x + shoulder * 1.04, shoulderY + height * 0.16, x + shoulder * 0.9, hipY - height * 0.02);
  }
  ctx.stroke();
  if (opts.rim) {
    ctx.strokeStyle = hexA(opts.rimColor || '#CFE7F3', opts.rim);
    ctx.lineWidth = Math.max(1, height * 0.008);
    ctx.beginPath();
    ctx.moveTo(x - shoulder * 0.92, shoulderY + height * 0.01);
    ctx.quadraticCurveTo(x - shoulder * 1.02, hipY - height * 0.05, x - hip * 0.86, hipY);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x - headR * 0.28, baseY - height + headR, headR * 0.8, headR * 0.95, 0, Math.PI * 0.6, Math.PI * 1.4);
    ctx.stroke();
  }
}

// ---------- scenes ----------

const SCENES = {
  coast(ctx, rnd, w, h, P) {
    const horizon = h * 0.54;
    // sky
    ctx.fillStyle = lin(ctx, 0, 0, 0, horizon, [[0, P.deep], [0.45, P.mid], [0.86, P.pale], [1, P.light]]);
    ctx.fillRect(0, 0, w, horizon + 2);

    const sunX = w * 0.655;
    const sunY = horizon - h * 0.045;
    blurred(ctx, h * 0.05, () => glow(ctx, sunX, sunY, h * 0.34, P.key, 0.7));
    blurred(ctx, h * 0.012, () => glow(ctx, sunX, sunY, h * 0.075, P.light, 0.95));
    ctx.fillStyle = P.light;
    ctx.beginPath();
    ctx.arc(sunX, sunY, h * 0.019, 0, TAU);
    ctx.fill();
    flare(ctx, sunX, sunY, w * 0.62, h * 0.012, P.key, 0.28);

    // distant headland + lighthouse
    ridge(ctx, rnd, horizon - h * 0.012, h * 0.022, hexA(P.mid, 0.92), w, h);
    const lhX = w * 0.155;
    const lhY = horizon - h * 0.016;
    ctx.fillStyle = P.ink;
    ctx.fillRect(lhX - w * 0.0035, lhY - h * 0.045, w * 0.007, h * 0.045);
    ctx.fillStyle = hexA(P.light, 0.85);
    ctx.fillRect(lhX - w * 0.005, lhY - h * 0.058, w * 0.01, h * 0.014);
    blurred(ctx, h * 0.01, () => glow(ctx, lhX, lhY - h * 0.052, h * 0.05, P.accent, 0.5));

    // sea
    ctx.fillStyle = lin(ctx, 0, horizon, 0, h, [[0, hexA(P.pale, 0.85)], [0.18, P.mid], [0.7, P.ink], [1, P.ink]]);
    ctx.fillRect(0, horizon, w, h - horizon);

    // sun column on water, softened the way a long lens renders it
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const col = lin(ctx, 0, horizon, 0, h, [[0, hexA(P.light, 0.42)], [0.45, hexA(P.key, 0.12)], [1, hexA(P.key, 0)]]);
    blurred(ctx, Math.max(4, h * 0.018), () => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(sunX - w * 0.018, horizon);
      ctx.lineTo(sunX + w * 0.018, horizon);
      ctx.lineTo(sunX + w * 0.055, h);
      ctx.lineTo(sunX - w * 0.055, h);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();

    // wave lines, denser near the horizon
    for (let i = 0; i < 46; i++) {
      const t = Math.pow(rnd(), 1.8);
      const y = horizon + h * 0.02 + t * (h - horizon);
      const len = w * (0.02 + rnd() * 0.12) * (0.35 + t);
      ctx.fillStyle = hexA(P.light, 0.04 + (1 - t) * 0.16 * rnd());
      ctx.fillRect(rnd() * w, y, len, Math.max(1, h * 0.002 + t * h * 0.004));
    }

    // foreground rock outcrop, bottom left
    ctx.beginPath();
    ctx.moveTo(-10, h);
    ctx.lineTo(-10, h * 0.83);
    ctx.quadraticCurveTo(w * 0.05, h * 0.78, w * 0.12, h * 0.85);
    ctx.quadraticCurveTo(w * 0.2, h * 0.9, w * 0.3, h * 0.94);
    ctx.lineTo(w * 0.36, h);
    ctx.closePath();
    ctx.fillStyle = P.ink;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w * 0.62, h);
    ctx.quadraticCurveTo(w * 0.7, h * 0.93, w * 0.8, h * 0.955);
    ctx.lineTo(w * 0.84, h);
    ctx.closePath();
    ctx.fill();

    // two figures on the rocks, one with a tripod
    const baseY = h * 0.9;
    person(ctx, w * 0.2, baseY, h * 0.235, P.ink, { arm: 0.35, rim: 0.4, rimColor: P.key });
    person(ctx, w * 0.245, h * 0.895, h * 0.245, P.ink);
    ctx.strokeStyle = P.ink;
    ctx.lineWidth = Math.max(1.4, h * 0.005);
    ctx.beginPath();
    ctx.moveTo(w * 0.285, h * 0.7);
    ctx.lineTo(w * 0.272, h * 0.9);
    ctx.moveTo(w * 0.285, h * 0.7);
    ctx.lineTo(w * 0.3, h * 0.9);
    ctx.stroke();
    ctx.fillStyle = P.ink;
    ctx.fillRect(w * 0.276, h * 0.68, w * 0.018, h * 0.022);

    fog(ctx, rnd, w, h, P.light, 0.4, 3, 0.5, 0.6);
    // low cloud banks
    for (let i = 0; i < 7; i++) {
      const cy = h * (0.16 + rnd() * 0.28);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      blurred(ctx, h * 0.02, () => {
        ctx.fillStyle = hexA(P.pale, 0.04 + rnd() * 0.09);
        ctx.beginPath();
        ctx.ellipse(w * rnd(), cy, w * (0.12 + rnd() * 0.24), h * (0.012 + rnd() * 0.022), 0, 0, TAU);
        ctx.fill();
      });
      ctx.restore();
    }
    // a boat on the horizon and a line of birds
    ctx.fillStyle = P.ink;
    ctx.fillRect(w * 0.44, horizon - h * 0.008, w * 0.026, h * 0.007);
    ctx.fillRect(w * 0.451, horizon - h * 0.02, w * 0.002, h * 0.012);
    ctx.strokeStyle = hexA(P.ink, 0.75);
    ctx.lineWidth = Math.max(1, h * 0.002);
    for (let i = 0; i < 6; i++) {
      const bx = w * (0.3 + i * 0.017 + rnd() * 0.01);
      const by = h * (0.22 + rnd() * 0.05);
      ctx.beginPath();
      ctx.moveTo(bx - w * 0.006, by);
      ctx.quadraticCurveTo(bx - w * 0.002, by - h * 0.01, bx, by);
      ctx.quadraticCurveTo(bx + w * 0.002, by - h * 0.01, bx + w * 0.006, by);
      ctx.stroke();
    }
    ctx.fillStyle = lin(ctx, 0, horizon - h * 0.01, 0, horizon + h * 0.03, [[0, hexA(P.light, 0)], [0.5, hexA(P.light, 0.35)], [1, hexA(P.light, 0)]]);
    ctx.fillRect(0, horizon - h * 0.01, w, h * 0.04);
  },

  ferry(ctx, rnd, w, h, P) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, P.ink], [0.4, P.deep], [0.62, P.mid], [1, P.ink]]);
    ctx.fillRect(0, 0, w, h);
    const sky = h * 0.42;
    // distant city
    skyline(ctx, rnd, w, sky, h * 0.12, P, 0.75);
    blurred(ctx, h * 0.005, () => {
      for (let i = 0; i < 26; i++) {
        const x = rnd() * w;
        const y = sky - h * (0.01 + rnd() * 0.05);
        glow(ctx, x, y, h * 0.03, rnd() > 0.8 ? P.accent : P.key, 0.35 + rnd() * 0.4);
      }
    });
    // water
    const water = lin(ctx, 0, sky, 0, h, [[0, hexA(P.mid, 1)], [0.3, P.deep], [1, P.ink]]);
    ctx.fillStyle = water;
    ctx.fillRect(0, sky, w, h - sky);
    for (let i = 0; i < 34; i++) {
      const x = rnd() * w;
      const len = h * (0.06 + rnd() * 0.22);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const g = lin(ctx, 0, sky, 0, sky + len, [[0, hexA(rnd() > 0.85 ? P.accent : P.key, 0.22)], [1, hexA(P.key, 0)]]);
      blurred(ctx, 2, () => {
        ctx.fillStyle = g;
        ctx.fillRect(x - w * 0.004, sky, w * 0.008, len);
      });
      ctx.restore();
    }
    // deck
    ctx.fillStyle = P.ink;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.9);
    ctx.lineTo(w, h * 0.88);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    // rail in the foreground
    ctx.fillStyle = P.ink;
    ctx.fillRect(0, h * 0.855, w, h * 0.014);
    for (let x = 0; x < w; x += w * 0.085) ctx.fillRect(x, h * 0.855, w * 0.006, h * 0.09);
    ctx.fillStyle = hexA(P.light, 0.35);
    ctx.fillRect(0, h * 0.855, w, Math.max(1, h * 0.0025));
    // string lights slung above the deck
    ctx.strokeStyle = hexA(P.pale, 0.25);
    ctx.lineWidth = Math.max(1, h * 0.002);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.2);
    ctx.quadraticCurveTo(w * 0.5, h * 0.29, w, h * 0.18);
    ctx.stroke();
    for (let i = 1; i < 15; i++) {
      const t = i / 15;
      const x = w * t;
      const y = h * (0.2 + 0.09 * Math.sin(Math.PI * t)) + h * 0.008;
      blurred(ctx, h * 0.005, () => glow(ctx, x, y, h * 0.018, P.key, 0.5));
      ctx.fillStyle = hexA(P.light, 0.85);
      ctx.beginPath(); ctx.arc(x, y, h * 0.003, 0, TAU); ctx.fill();
    }
    // cabin edge, left
    ctx.fillStyle = P.ink;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.42); ctx.lineTo(w * 0.13, h * 0.45);
    ctx.lineTo(w * 0.17, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = hexA(P.pale, 0.12);
    ctx.fillRect(w * 0.02, h * 0.47, w * 0.06, h * 0.03);
    // one dancer, caught mid-turn against the rail
    person(ctx, w * 0.44, h * 0.9, h * 0.48, P.ink, { arm: 0.55, rim: 0.5, rimColor: P.key });
    // crimson lamp and its reflection
    const lx = w * 0.86;
    const ly = h * 0.4;
    ctx.fillStyle = P.ink;
    ctx.fillRect(lx - w * 0.002, ly, w * 0.004, h * 0.46);
    blurred(ctx, h * 0.02, () => glow(ctx, lx, ly, h * 0.16, P.accent, 0.85));
    ctx.fillStyle = P.accent;
    ctx.beginPath(); ctx.arc(lx, ly, h * 0.011, 0, TAU); ctx.fill();
    flare(ctx, lx, ly, w * 0.34, h * 0.008, P.accent, 0.4);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = lin(ctx, 0, sky, 0, h, [[0, hexA(P.accent, 0.3)], [1, hexA(P.accent, 0)]]);
    ctx.fillRect(lx - w * 0.012, sky, w * 0.024, h - sky);
    ctx.restore();
    fog(ctx, rnd, w, h, P.pale, 0.16, 2, 0.4, 0.55);
  },

  rail(ctx, rnd, w, h, P) {
    ctx.fillStyle = P.ink;
    ctx.fillRect(0, 0, w, h);
    const vx = w * 0.54;
    const vy = h * 0.46;
    // tunnel walls
    ctx.fillStyle = P.deep;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(vx - w * 0.1, vy - h * 0.09);
    ctx.lineTo(vx - w * 0.1, vy + h * 0.1); ctx.lineTo(0, h);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w, 0); ctx.lineTo(vx + w * 0.1, vy - h * 0.09);
    ctx.lineTo(vx + w * 0.1, vy + h * 0.1); ctx.lineTo(w, h);
    ctx.closePath(); ctx.fill();
    // headlight
    blurred(ctx, h * 0.05, () => glow(ctx, vx, vy, h * 0.45, P.key, 0.85));
    blurred(ctx, h * 0.015, () => glow(ctx, vx, vy, h * 0.12, P.light, 1));
    ctx.fillStyle = P.light;
    ctx.beginPath(); ctx.arc(vx, vy, h * 0.012, 0, TAU); ctx.fill();
    flare(ctx, vx, vy, w * 0.9, h * 0.02, P.key, 0.4);
    // light cone onto the floor
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = lin(ctx, vx, vy, vx, h, [[0, hexA(P.key, 0.22)], [1, hexA(P.key, 0)]]);
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    ctx.lineTo(vx + w * 0.3, h);
    ctx.lineTo(vx - w * 0.3, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // ceiling strip lights receding
    for (let i = 0; i < 6; i++) {
      const t = i / 6;
      const y = lerp(0, vy - h * 0.07, Math.pow(t, 1.7));
      const ww = lerp(w * 0.34, w * 0.03, t);
      ctx.fillStyle = hexA(P.light, 0.12 + t * 0.4);
      ctx.fillRect(vx - ww / 2, y + h * 0.01, ww, h * (0.006 + t * 0.003));
      if (i % 2 === 0) {
        blurred(ctx, h * 0.01, () => glow(ctx, vx, y + h * 0.015, h * 0.05, P.key, 0.16));
      }
    }
    // rails
    const rails = [[0.06, 0.56], [0.3, 0.52], [0.78, 0.52], [1.02, 0.56]];
    rails.forEach(([x, yy]) => {
      const gx = w * x;
      const gy = h * yy;
      const g = lin(ctx, gx, h, vx, vy, [[0, hexA(P.pale, 0.35)], [1, hexA(P.key, 0.95)]]);
      ctx.strokeStyle = g;
      ctx.lineWidth = Math.max(1.5, h * 0.005);
      ctx.beginPath();
      ctx.moveTo(gx, h);
      ctx.lineTo(lerp(vx, gx, 0.1), lerp(vy, h, 0.12));
      ctx.stroke();
    });
    // sleepers
    for (let i = 0; i < 12; i++) {
      const t = Math.pow(i / 12, 2.2);
      const y = lerp(h, vy, t);
      const spread = lerp(w * 0.96, w * 0.12, t);
      ctx.fillStyle = hexA(P.deep, 0.9);
      ctx.fillRect(vx - spread / 2, y, spread, Math.max(2, h * 0.006 + t * h * 0.026));
    }
    // platform
    ctx.fillStyle = hexA(P.deep, 0.98);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.72); ctx.lineTo(w * 0.2, h * 0.74);
    ctx.lineTo(w * 0.3, h); ctx.lineTo(0, h);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = hexA(P.light, 0.5);
    ctx.lineWidth = Math.max(2, h * 0.006);
    ctx.beginPath();
    ctx.moveTo(w * 0.02, h * 0.745);
    ctx.lineTo(w * 0.255, h);
    ctx.stroke();
    // wet reflections
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = hexA(P.key, 0.04 + rnd() * 0.1);
      ctx.fillRect(rnd() * w * 0.3, h * (0.78 + rnd() * 0.2), w * (0.02 + rnd() * 0.08), h * 0.003);
    }
    ctx.restore();
    // signal
    const sx = w * 0.845;
    const sy = h * 0.36;
    blurred(ctx, h * 0.02, () => glow(ctx, sx, sy, h * 0.13, P.accent, 0.75));
    ctx.fillStyle = P.accent;
    ctx.beginPath(); ctx.arc(sx, sy, h * 0.009, 0, TAU); ctx.fill();
    ctx.fillStyle = P.ink;
    ctx.fillRect(sx - w * 0.002, sy, w * 0.004, h * 0.3);
    fog(ctx, rnd, w, h, P.pale, 0.14, 2, 0.4, 0.6);
  },

  room(ctx, rnd, w, h, P) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, P.deep], [0.6, P.mid], [1, P.ink]]);
    ctx.fillRect(0, 0, w, h);
    // window
    const wx = w * 0.6, wy = h * 0.12, ww = w * 0.26, wh = h * 0.5;
    blurred(ctx, h * 0.02, () => glow(ctx, wx + ww / 2, wy + wh / 2, h * 0.55, P.key, 0.5));
    ctx.fillStyle = lin(ctx, wx, wy, wx, wy + wh, [[0, P.light], [0.6, P.pale], [1, P.mid]]);
    ctx.fillRect(wx, wy, ww, wh);
    // outside shapes, blown out
    ctx.fillStyle = hexA(P.deep, 0.25);
    ctx.fillRect(wx + ww * 0.08, wy + wh * 0.55, ww * 0.3, wh * 0.45);
    ctx.fillRect(wx + ww * 0.55, wy + wh * 0.4, ww * 0.25, wh * 0.6);
    // mullions
    ctx.fillStyle = P.ink;
    ctx.fillRect(wx + ww * 0.47, wy, Math.max(2, w * 0.008), wh);
    ctx.fillRect(wx, wy + wh * 0.42, ww, Math.max(2, h * 0.007));
    // curtain
    ctx.fillStyle = hexA(P.light, 0.55);
    ctx.beginPath();
    ctx.moveTo(wx - w * 0.01, wy - h * 0.05);
    ctx.quadraticCurveTo(wx - w * 0.09, wy + wh * 0.5, wx - w * 0.03, wy + wh + h * 0.06);
    ctx.lineTo(wx + w * 0.03, wy + wh + h * 0.06);
    ctx.quadraticCurveTo(wx - w * 0.03, wy + wh * 0.5, wx + w * 0.02, wy - h * 0.05);
    ctx.closePath();
    ctx.fill();
    // light on floor
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = lin(ctx, 0, wy + wh, 0, h, [[0, hexA(P.light, 0.22)], [1, hexA(P.light, 0)]]);
    ctx.beginPath();
    ctx.moveTo(wx, wy + wh); ctx.lineTo(wx + ww, wy + wh);
    ctx.lineTo(wx + ww + w * 0.12, h); ctx.lineTo(wx - w * 0.28, h);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    // a line where wall meets floor
    ctx.strokeStyle = hexA(P.pale, 0.14);
    ctx.lineWidth = Math.max(1, h * 0.002);
    ctx.beginPath(); ctx.moveTo(0, h * 0.66); ctx.lineTo(w * 0.55, h * 0.63); ctx.stroke();
    // boxes, foreground left
    const boxes = [
      [0.08, 0.62, 0.24, 0.19],
      [0.11, 0.45, 0.17, 0.17],
      [0.19, 0.5, 0.13, 0.12]
    ];
    boxes.forEach(([bx, by, bw, bh]) => {
      ctx.fillStyle = P.ink;
      ctx.fillRect(w * bx, h * by, w * bw, h * bh);
      ctx.fillStyle = hexA(P.pale, 0.12);
      ctx.fillRect(w * bx, h * by, w * bw, Math.max(1, h * 0.004));
      ctx.fillRect(w * bx, h * by, Math.max(1, w * 0.003), h * bh);
    });
    // a rug and its edge
    ctx.fillStyle = hexA(P.deep, 0.7);
    ctx.beginPath();
    ctx.moveTo(w * 0.3, h); ctx.lineTo(w * 0.42, h * 0.86);
    ctx.lineTo(w * 0.86, h * 0.88); ctx.lineTo(w * 0.92, h);
    ctx.closePath(); ctx.fill();
    // figure at the window, backlit
    person(ctx, w * 0.74, h * 0.86, h * 0.32, P.ink, { rim: 0.6, rimColor: P.key });
    // dust in the light
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 40; i++) {
      const x = wx - w * 0.1 + rnd() * ww * 1.25;
      const y = wy + rnd() * h * 0.5;
      ctx.fillStyle = hexA(P.light, 0.1 + rnd() * 0.4);
      ctx.fillRect(x, y, Math.max(1, w * 0.0016), Math.max(1, w * 0.0016));
    }
    ctx.restore();
    fog(ctx, rnd, w, h, P.pale, 0.12, 2, 0.2, 0.6);
  },

  ring(ctx, rnd, w, h, P) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, P.ink], [1, P.deep]]);
    ctx.fillRect(0, 0, w, h);
    // lamp and cone
    blurred(ctx, h * 0.03, () => glow(ctx, w * 0.5, h * 0.02, h * 0.7, P.key, 0.5));
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = lin(ctx, 0, 0, 0, h * 0.8, [[0, hexA(P.key, 0.3)], [1, hexA(P.key, 0)]]);
    ctx.beginPath();
    ctx.moveTo(w * 0.5, 0);
    ctx.lineTo(w * 0.86, h * 0.78);
    ctx.lineTo(w * 0.14, h * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // ring floor
    ctx.fillStyle = hexA(P.mid, 0.9);
    ctx.beginPath();
    ctx.moveTo(w * 0.08, h * 0.78);
    ctx.lineTo(w * 0.92, h * 0.78);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = hexA(P.pale, 0.06);
    for (let i = 0; i < 14; i++) {
      ctx.fillRect(rnd() * w, h * (0.8 + rnd() * 0.18), w * (0.05 + rnd() * 0.2), h * 0.002);
    }
    // ropes
    for (let i = 0; i < 3; i++) {
      const y = h * (0.5 + i * 0.075);
      ctx.strokeStyle = hexA(i === 1 ? P.accent : P.pale, i === 1 ? 0.5 : 0.45);
      ctx.lineWidth = Math.max(2, h * 0.008);
      ctx.beginPath();
      ctx.moveTo(0, y + h * 0.035);
      ctx.quadraticCurveTo(w * 0.5, y - h * 0.012, w, y + h * 0.035);
      ctx.stroke();
    }
    // posts
    ctx.fillStyle = P.ink;
    ctx.fillRect(w * 0.05, h * 0.28, w * 0.016, h * 0.7);
    ctx.fillRect(w * 0.936, h * 0.28, w * 0.016, h * 0.7);
    ctx.fillRect(w * 0.05, h * 0.28, w * 0.09, h * 0.01);
    // one fighter at the ropes, half out of the light
    person(ctx, w * 0.6, h * 0.96, h * 0.56, P.ink, { arm: 0.62, rim: 0.4, rimColor: P.key });
    // stool
    ctx.fillStyle = P.ink;
    ctx.fillRect(w * 0.16, h * 0.82, w * 0.05, h * 0.012);
    ctx.fillRect(w * 0.17, h * 0.83, w * 0.006, h * 0.1);
    ctx.fillRect(w * 0.2, h * 0.83, w * 0.006, h * 0.1);
    // audience heads along the bottom edge
    ctx.fillStyle = P.ink;
    for (let i = 0; i < 9; i++) {
      const x = w * (0.02 + i * 0.12 + rnd() * 0.03);
      const r = h * (0.03 + rnd() * 0.02);
      ctx.beginPath(); ctx.arc(x, h - r * 0.4, r, 0, TAU); ctx.fill();
    }
    fog(ctx, rnd, w, h, P.pale, 0.18, 2, 0.35, 0.6);
  },

  titles(ctx, rnd, w, h, P) {
    ctx.fillStyle = P.ink;
    ctx.fillRect(0, 0, w, h);
    blurred(ctx, h * 0.1, () => glow(ctx, w * 0.5, h * 0.5, h * 0.9, P.mid, 0.9));
    // faint radio spectrum
    for (let i = 0; i < 56; i++) {
      const x = (i / 56) * w;
      const amp = (0.03 + rnd() * 0.16) * h * (1 - Math.abs(x - w * 0.5) / (w * 0.8));
      ctx.fillStyle = hexA(P.accent, 0.05 + rnd() * 0.12);
      ctx.fillRect(x, h * 0.5 - amp, w * 0.0025, amp * 2);
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = P.light;
    ctx.font = `900 ${h * 0.3}px "Apfel Grotezk", "Switzer", sans-serif`;
    ctx.fillText('NIGHT', w * 0.5, h * 0.52);
    ctx.font = `400 ${h * 0.032}px "Commit Mono", monospace`;
    ctx.fillStyle = hexA(P.pale, 0.9);
    ctx.fillText('A SIX PART SERIES  /  EPISODE ONE', w * 0.5, h * 0.62);
    blurred(ctx, h * 0.008, () => glow(ctx, w * 0.5, h * 0.72, h * 0.05, P.accent, 0.7));
    ctx.fillStyle = P.accent;
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.72, h * 0.007, 0, TAU); ctx.fill();
    ctx.strokeStyle = hexA(P.pale, 0.25);
    ctx.lineWidth = Math.max(1, h * 0.002);
    ctx.beginPath();
    ctx.moveTo(w * 0.3, h * 0.86); ctx.lineTo(w * 0.7, h * 0.86);
    ctx.stroke();
  },

  studio(ctx, rnd, w, h, P) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, P.mid], [0.7, P.deep], [1, P.ink]]);
    ctx.fillRect(0, 0, w, h);
    // window light on the wall
    const wx = w * 0.1, wy = h * 0.14, ww = w * 0.2, wh = h * 0.4;
    blurred(ctx, h * 0.02, () => glow(ctx, wx + ww, wy + wh * 0.5, h * 0.5, P.key, 0.35));
    ctx.fillStyle = lin(ctx, wx, wy, wx + ww, wy + wh, [[0, hexA(P.light, 0.95)], [1, hexA(P.pale, 0.6)]]);
    ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = hexA(P.ink, 0.25);
    ctx.fillRect(wx + ww * 0.55, wy, ww * 0.06, wh);
    // table
    ctx.fillStyle = hexA(P.mid, 0.95);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.64); ctx.lineTo(w, h * 0.58);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = lin(ctx, 0, h * 0.58, 0, h, [[0, hexA(P.pale, 0.2)], [1, hexA(P.pale, 0)]]);
    ctx.fillRect(0, h * 0.6, w, h * 0.4);
    ctx.restore();
    // long shadow from the window frame
    ctx.fillStyle = hexA(P.ink, 0.35);
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.74); ctx.lineTo(w * 0.6, h * 0.82);
    ctx.lineTo(w * 0.62, h * 0.92); ctx.lineTo(w * 0.2, h * 0.84);
    ctx.closePath(); ctx.fill();
    // tall vessel
    const vx = w * 0.58, vyBase = h * 0.8, vw = w * 0.075, vh = h * 0.34;
    ctx.fillStyle = lin(ctx, vx - vw / 2, 0, vx + vw / 2, 0, [[0, hexA(P.light, 0.95)], [0.55, P.light], [1, hexA(P.pale, 0.5)]]);
    ctx.beginPath();
    ctx.moveTo(vx - vw * 0.28, vyBase - vh);
    ctx.quadraticCurveTo(vx - vw * 0.62, vyBase - vh * 0.55, vx - vw * 0.46, vyBase);
    ctx.lineTo(vx + vw * 0.46, vyBase);
    ctx.quadraticCurveTo(vx + vw * 0.62, vyBase - vh * 0.55, vx + vw * 0.28, vyBase - vh);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = hexA(P.ink, 0.35);
    ctx.beginPath();
    ctx.ellipse(vx, vyBase - vh, vw * 0.28, vh * 0.02, 0, 0, TAU);
    ctx.fill();
    // small bowl
    ctx.fillStyle = hexA(P.light, 0.9);
    ctx.beginPath();
    ctx.ellipse(w * 0.74, h * 0.79, w * 0.055, h * 0.035, 0, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = hexA(P.ink, 0.3);
    ctx.beginPath();
    ctx.ellipse(w * 0.74, h * 0.79, w * 0.055, h * 0.012, 0, 0, TAU);
    ctx.fill();
    // second object, dark
    ctx.fillStyle = P.ink;
    ctx.fillRect(w * 0.29, h * 0.6, w * 0.06, h * 0.09);
    ctx.fillStyle = hexA(P.pale, 0.16);
    ctx.fillRect(w * 0.29, h * 0.6, w * 0.06, h * 0.004);
    fog(ctx, rnd, w, h, P.pale, 0.1, 2, 0.3, 0.6);
  },

  street(ctx, rnd, w, h, P) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, P.deep], [0.45, P.mid], [1, P.ink]]);
    ctx.fillRect(0, 0, w, h);
    // buildings in perspective
    const vpx = w * 0.55, vpy = h * 0.58;
    const buildings = [
      [-0.1, 0.0, 0.3, 0.0], [0.22, 0.02, 0.26, 0.0],
      [0.72, 0.0, 0.34, 0.0]
    ];
    buildings.forEach(([bx, by, bw], i) => {
      const x = w * bx;
      const ww = w * bw;
      const top = i === 1 ? h * 0.1 : h * 0.06;
      ctx.fillStyle = P.ink;
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x + ww, top + h * 0.14);
      ctx.lineTo(x + ww, h);
      ctx.lineTo(x, h);
      ctx.closePath();
      ctx.fill();
      // windows
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 4; c++) {
          if (rnd() > 0.45) continue;
          const wxp = x + ww * (0.12 + c * 0.22);
          const wyp = top + h * 0.14 + (h * 0.7) * (r / 6);
          ctx.fillStyle = hexA(rnd() > 0.8 ? P.accent : P.key, 0.08 + rnd() * 0.3);
          ctx.fillRect(wxp, wyp, w * 0.012, h * 0.03);
        }
      }
    });
    // wet road
    ctx.fillStyle = P.ink;
    ctx.fillRect(0, h * 0.58, w, h * 0.42);
    // lamp pools
    [[0.16, 0.6, '#00D4FF'], [0.87, 0.62, P.accent]].forEach(([x, y, col]) => {
      blurred(ctx, h * 0.04, () => glow(ctx, w * x, h * y, h * 0.3, col, 0.45));
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = lin(ctx, 0, h * y, 0, h, [[0, hexA(col, 0.22)], [1, hexA(col, 0)]]);
      ctx.fillRect(w * (x - 0.05), h * y, w * 0.1, h * (1 - y));
      ctx.restore();
    });
    // figure under umbrella
    const fx = w * 0.52;
    person(ctx, fx, h * 0.92, h * 0.4, P.ink, { rim: 0.35, rimColor: P.key });
    ctx.fillStyle = P.ink;
    ctx.beginPath();
    ctx.ellipse(fx + w * 0.02, h * 0.5, w * 0.075, h * 0.045, 0, Math.PI, TAU);
    ctx.fill();
    ctx.fillRect(fx + w * 0.018, h * 0.5, w * 0.004, h * 0.12);
    // rain
    ctx.strokeStyle = hexA(P.pale, 0.22);
    for (let i = 0; i < 110; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const l = h * (0.02 + rnd() * 0.05);
      ctx.lineWidth = Math.max(1, w * 0.0008);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - l * 0.1, y + l);
      ctx.stroke();
    }
    fog(ctx, rnd, w, h, P.pale, 0.14, 2, 0.4, 0.7);
  },

  stage(ctx, rnd, w, h, P) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, P.deep], [1, P.ink]]);
    ctx.fillRect(0, 0, w, h);
    // shelves on the back wall
    ctx.fillStyle = hexA(P.mid, 0.55);
    ctx.fillRect(w * 0.02, h * 0.26, w * 0.34, h * 0.03);
    ctx.fillRect(w * 0.02, h * 0.4, w * 0.34, h * 0.03);
    for (let i = 0; i < 12; i++) {
      const x = w * (0.04 + rnd() * 0.3);
      const hh = h * (0.05 + rnd() * 0.08);
      ctx.fillStyle = hexA(P.pale, 0.08 + rnd() * 0.14);
      ctx.fillRect(x, h * 0.26 - hh, w * (0.01 + rnd() * 0.02), hh);
    }
    // hanging lamp
    ctx.strokeStyle = hexA(P.pale, 0.4);
    ctx.lineWidth = Math.max(1, h * 0.003);
    ctx.beginPath(); ctx.moveTo(w * 0.7, 0); ctx.lineTo(w * 0.7, h * 0.16); ctx.stroke();
    ctx.fillStyle = P.ink;
    ctx.beginPath();
    ctx.moveTo(w * 0.665, h * 0.165); ctx.lineTo(w * 0.735, h * 0.165);
    ctx.lineTo(w * 0.725, h * 0.23); ctx.lineTo(w * 0.675, h * 0.23);
    ctx.closePath(); ctx.fill();
    blurred(ctx, h * 0.03, () => glow(ctx, w * 0.7, h * 0.27, h * 0.55, P.key, 0.6));
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = lin(ctx, 0, h * 0.22, 0, h * 0.72, [[0, hexA(P.key, 0.28)], [1, hexA(P.key, 0)]]);
    ctx.beginPath();
    ctx.moveTo(w * 0.7, h * 0.23); ctx.lineTo(w * 0.9, h * 0.72);
    ctx.lineTo(w * 0.46, h * 0.72); ctx.closePath(); ctx.fill();
    ctx.restore();
    // table
    ctx.fillStyle = P.mid;
    ctx.fillRect(w * 0.06, h * 0.62, w * 0.86, h * 0.055);
    ctx.fillStyle = P.ink;
    ctx.fillRect(w * 0.06, h * 0.675, w * 0.86, h * 0.03);
    ctx.fillRect(w * 0.08, h * 0.7, w * 0.02, h * 0.3);
    ctx.fillRect(w * 0.88, h * 0.7, w * 0.02, h * 0.3);
    // gravel tray
    ctx.fillStyle = hexA(P.ink, 0.9);
    ctx.fillRect(w * 0.12, h * 0.53, w * 0.26, h * 0.09);
    for (let i = 0; i < 140; i++) {
      ctx.fillStyle = hexA(P.pale, 0.05 + rnd() * 0.22);
      const s = Math.max(1, w * 0.004);
      ctx.fillRect(w * (0.12 + rnd() * 0.25), h * (0.535 + rnd() * 0.07), s, s);
    }
    // shoe box
    ctx.fillStyle = hexA(P.pale, 0.85);
    ctx.fillRect(w * 0.48, h * 0.51, w * 0.14, h * 0.11);
    ctx.fillStyle = hexA(P.deep, 0.5);
    ctx.fillRect(w * 0.48, h * 0.545, w * 0.14, Math.max(1, h * 0.004));
    ctx.fillStyle = P.ink;
    ctx.fillRect(w * 0.5, h * 0.56, w * 0.02, h * 0.01);
    // mic boom
    ctx.strokeStyle = P.ink;
    ctx.lineWidth = Math.max(2, h * 0.012);
    ctx.beginPath();
    ctx.moveTo(w, h * 0.3); ctx.lineTo(w * 0.64, h * 0.42);
    ctx.stroke();
    ctx.fillStyle = hexA(P.pale, 0.9);
    ctx.beginPath(); ctx.ellipse(w * 0.63, h * 0.43, w * 0.035, h * 0.024, -0.28, 0, TAU); ctx.fill();
    // a chair pushed back from the table
    ctx.fillStyle = P.ink;
    ctx.fillRect(w * 0.7, h * 0.7, w * 0.05, h * 0.02);
    ctx.fillRect(w * 0.7, h * 0.72, w * 0.008, h * 0.18);
    ctx.fillRect(w * 0.745, h * 0.72, w * 0.008, h * 0.18);
    ctx.fillRect(w * 0.7, h * 0.62, w * 0.008, h * 0.08);
    fog(ctx, rnd, w, h, P.pale, 0.16, 2, 0.3, 0.65);
  }
};

// ---------- grain and grade ----------

let GRAIN = null;
function grainTile() {
  if (GRAIN) return GRAIN;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  const img = g.createImageData(512, 512);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = 110 + Math.random() * 36;
    d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  GRAIN = c;
  return c;
}

function grain(ctx, w, h, amount, rnd) {
  if (amount <= 0) return;
  const tile = grainTile();
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = Math.min(0.55, amount * 0.75);
  const ox = -rnd() * 200, oy = -rnd() * 200;
  ctx.drawImage(tile, ox, oy, w + 240, h + 240);
  ctx.restore();
}

function logGrade(ctx, w, h) {
  ctx.save();
  ctx.globalCompositeOperation = 'saturation';
  ctx.fillStyle = '#7C8794';
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'rgba(138, 150, 162, 0.44)';
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

function vignette(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h * 0.46, h * 0.2, w / 2, h * 0.5, h * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(0.65, 'rgba(0,0,0,0.16)');
  g.addColorStop(1, 'rgba(0,0,0,0.62)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}


function ratioValue(str) {
  if (!str) return 16 / 9;
  const [a, b] = str.split(':').map(Number);
  return b ? a / b : 16 / 9;
}

let MOTTLE = null;
function mottleTile() {
  if (MOTTLE) return MOTTLE;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  const img = g.createImageData(128, 128);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = 112 + Math.random() * 32;
    d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  MOTTLE = c;
  return c;
}

function texturePass(ctx, w, h, rnd) {
  const tile = mottleTile();
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.1;
  ctx.filter = 'blur(18px)';
  ctx.drawImage(tile, -rnd() * 200, -rnd() * 200, w * 1.4, h * 1.4);
  ctx.restore();
}

function soften(ctx, w, h) {
  const tmp = document.createElement('canvas');
  tmp.width = w; tmp.height = h;
  tmp.getContext('2d').drawImage(ctx.canvas, 0, 0);
  ctx.save();
  ctx.globalAlpha = 0.42;
  ctx.filter = `blur(${Math.max(1, h * 0.0035)}px)`;
  ctx.drawImage(tmp, 0, 0);
  ctx.restore();
}

function halation(ctx, w, h, amount) {
  const tmp = document.createElement('canvas');
  tmp.width = w; tmp.height = h;
  const tctx = tmp.getContext('2d');
  tctx.drawImage(ctx.canvas, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'lighten';
  ctx.globalAlpha = amount;
  ctx.filter = `blur(${Math.max(3, h * 0.014)}px)`;
  ctx.drawImage(tmp, 0, 0);
  ctx.restore();
}

/**
 * Paint a film still.
 * @param {HTMLCanvasElement} canvas
 * @param {object} film  entry from FILMS
 * @param {object} opts  { width, height, grade: 'graded' | 'log', bars }
 */
export function paintStill(canvas, film, opts = {}) {
  const w = Math.round(opts.width || canvas.width || 960);
  const h = Math.round(opts.height || canvas.height || 540);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scene = SCENES[film.scene] || SCENES.coast;
  const r = rng(((film.seed || hash(film.slug)) + film.year) >>> 0);
  const P = PALETTES[film.grade] || PALETTES.cool;

  ctx.save();
  ctx.clearRect(0, 0, w, h);
  scene(ctx, r, w, h, P);
  if (opts.grade === 'log') logGrade(ctx, w, h);
  // halation: bright areas bleed into their neighbours
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const hal = opts.grade === 'log' ? 0.05 : 0.1;
  glow(ctx, w * 0.55, h * 0.42, h * 0.85, P.key, hal);
  ctx.restore();
  halation(ctx, w, h, opts.grade === 'log' ? 0.12 : 0.22);
  soften(ctx, w, h);
  texturePass(ctx, w, h, r);
  grain(ctx, w, h, opts.grade === 'log' ? 0.24 : 0.32, r);
  vignette(ctx, w, h);
  ctx.restore();

  if (opts.bars) {
    const target = ratioValue(film.ratio);
    const frameRatio = w / h;
    if (target < frameRatio - 0.001) {
      const bh = Math.round((h - w / target) / 2);
      ctx.fillStyle = '#06070A';
      ctx.fillRect(0, 0, w, bh);
      ctx.fillRect(0, h - bh, w, bh);
    }
  }
}

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Portrait strips for the roster: a rim-lit head and shoulders, same negative stock.
export function paintPortrait(canvas, seed, tone = 'cool') {
  const w = (canvas.width = 520);
  const h = (canvas.height = 760);
  const ctx = canvas.getContext('2d');
  const r = rng(seed);
  const P = PALETTES[tone] || PALETTES.cool;
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, P.deep], [0.55, P.ink], [1, P.deep]]);
  ctx.fillRect(0, 0, w, h);
  // a defocused room behind: bokeh and a slatted window
  for (let i = 0; i < 9; i++) {
    blurred(ctx, 14, () => glow(ctx, w * (0.1 + r() * 0.9), h * (0.1 + r() * 0.5), w * (0.05 + r() * 0.18), P.pale, 0.08 + r() * 0.12));
  }
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = hexA(P.pale, 0.04 + r() * 0.04);
    ctx.fillRect(0, h * (0.08 + i * 0.11), w * (0.3 + r() * 0.45), h * 0.035);
  }
  const cx = w * (0.47 + r() * 0.06);
  const headR = w * 0.155;
  const headY = h * 0.4;
  const shoulderY = h * 0.66;
  ctx.fillStyle = P.ink;
  // shoulders
  ctx.beginPath();
  ctx.moveTo(w * 0.03, h);
  ctx.quadraticCurveTo(cx - w * 0.34, shoulderY + h * 0.02, cx - headR * 1.15, shoulderY - h * 0.04);
  ctx.lineTo(cx + headR * 1.15, shoulderY - h * 0.04);
  ctx.quadraticCurveTo(cx + w * 0.34, shoulderY + h * 0.02, w * 0.97, h);
  ctx.closePath();
  ctx.fill();
  // neck
  ctx.fillRect(cx - headR * 0.4, headY + headR * 0.6, headR * 0.8, h * 0.1);
  // head
  ctx.beginPath();
  ctx.ellipse(cx, headY, headR, headR * 1.2, 0, 0, TAU);
  ctx.fill();
  // hair mass
  ctx.beginPath();
  ctx.ellipse(cx, headY - headR * 0.28, headR * 1.04, headR * 0.92, 0, Math.PI * 0.95, TAU * 0.98);
  ctx.fill();
  // key light from the left, rim on the right
  const keyG = ctx.createRadialGradient(cx - headR * 1.4, headY - headR * 0.6, 0, cx - headR * 1.4, headY - headR * 0.6, headR * 4);
  keyG.addColorStop(0, hexA(P.pale, 0.22));
  keyG.addColorStop(1, hexA(P.pale, 0));
  ctx.fillStyle = keyG;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = hexA(P.key, 0.8);
  ctx.lineWidth = Math.max(2, w * 0.005);
  ctx.beginPath();
  ctx.ellipse(cx, headY, headR, headR * 1.2, 0, -Math.PI * 0.45, Math.PI * 0.05);
  ctx.stroke();
  ctx.strokeStyle = hexA(P.key, 0.35);
  ctx.beginPath();
  ctx.moveTo(cx + headR * 0.9, shoulderY - h * 0.02);
  ctx.quadraticCurveTo(cx + w * 0.19, shoulderY + h * 0.06, cx + w * 0.26, h * 0.97);
  ctx.stroke();
  // collar
  ctx.strokeStyle = hexA(P.pale, 0.2);
  ctx.lineWidth = Math.max(1, w * 0.004);
  ctx.beginPath();
  ctx.moveTo(cx - headR * 0.5, shoulderY - h * 0.02);
  ctx.lineTo(cx, shoulderY + h * 0.05);
  ctx.lineTo(cx + headR * 0.5, shoulderY - h * 0.02);
  ctx.stroke();
  grain(ctx, w, h, 0.4, r);
  vignette(ctx, w, h);
}
