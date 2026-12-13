/* Cinder Press — riso plate engine.
   Procedural halftone artwork drawn on canvas: two inks, angled screens,
   dot gain on hover, misregistration on the second drum, paper speck. */

var CP = (window.CP = window.CP || {});

CP.inks = {
  black: '#111827',
  graphite: '#4B5563',
  federal: '#3D5588',
  cobalt: '#2563EB',
  vermilion: '#DC2626',
  fluorPink: '#FF48B0',
  fluorOrange: '#FF6E4A',
  brightRed: '#E23A46',
  aqua: '#5EC8E5',
  teal: '#0E7C86',
  green: '#00A95C',
  sunflower: '#FFB511'
};

CP.paper = '#E8ECF0';
CP.paperDeep = '#DCE2E8';

/* deterministic rng */
CP.rng = function (seed) {
  let a = (seed | 0) || 1;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

CP.hash = function (str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

/* ---------- masks ---------- */

function maskCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  const scale = 1 / 3;
  c.width = Math.max(40, Math.round(w * scale));
  c.height = Math.max(40, Math.round(h * scale));
  const x = c.getContext('2d');
  x.fillStyle = '#000';
  x.fillRect(0, 0, c.width, c.height);
  x.save();
  draw(x, c.width, c.height);
  x.restore();
  const data = x.getImageData(0, 0, c.width, c.height).data;
  const cov = new Float32Array(c.width * c.height);
  for (let i = 0; i < cov.length; i++) {
    const a = data[i * 4 + 3] / 255;
    cov[i] = ((data[i * 4] * 0.299 + data[i * 4 + 1] * 0.587 + data[i * 4 + 2] * 0.114) / 255) * a;
  }
  return { cov, w: c.width, h: c.height };
}

function sampleMask(m, x, y, w, h) {
  let mx = Math.round((x / w) * (m.w - 1));
  let my = Math.round((y / h) * (m.h - 1));
  if (mx < 0 || my < 0 || mx >= m.w || my >= m.h) return 0;
  return m.cov[my * m.w + mx];
}

function white(v) { return 'rgba(255,255,255,' + v + ')'; }

/* Each art kind returns the two ink masks. */
function buildMasks(kind, w, h, seed) {
  const rnd = CP.rng(seed);
  const short = Math.min(w, h);

  const artA = {
    glyph(x, W, H) {
      const letter = lettersOf(seed)[0];
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      const size = H * 0.94;
      x.font = `600 ${size}px Switzer, system-ui, sans-serif`;
      x.fillText(letter, W / 2, H * 0.52);
      /* knock a riso stripe out of the counter */
      x.globalCompositeOperation = 'destination-out';
      x.fillStyle = '#000';
      for (let i = 0; i < 5; i++) {
        x.fillRect(0, H * (0.24 + i * 0.11), W, H * 0.016);
      }
    },
    bands(x, W, H) {
      x.fillStyle = '#fff';
      const rows = 7 + Math.floor(rnd() * 4);
      for (let i = 0; i < rows; i++) {
        const y0 = (i / rows) * H;
        const thick = H / rows * (0.32 + rnd() * 0.5);
        const skew = (rnd() - 0.5) * W * 0.12;
        x.beginPath();
        x.moveTo(-W * 0.1, y0 + skew);
        x.lineTo(W * 1.1, y0 - skew);
        x.lineTo(W * 1.1, y0 - skew + thick);
        x.lineTo(-W * 0.1, y0 + skew + thick);
        x.closePath();
        x.fill();
      }
    },
    arcs(x, W, H) {
      x.strokeStyle = '#fff';
      x.lineWidth = Math.max(2, short * 0.045);
      const cx = W * (0.32 + rnd() * 0.36);
      const cy = H * (0.34 + rnd() * 0.3);
      const n = 8 + Math.floor(rnd() * 5);
      for (let i = 1; i <= n; i++) {
        const r = (i / n) * short * 1.15;
        x.beginPath();
        x.arc(cx, cy, r, Math.PI * (0.9 + rnd() * 0.3), Math.PI * (2.1 + rnd() * 0.5));
        x.stroke();
      }
    },
    grid(x, W, H) {
      x.fillStyle = '#fff';
      const cols = 6 + Math.floor(rnd() * 3);
      const rows = 8 + Math.floor(rnd() * 3);
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          if (rnd() < 0.28) continue;
          const s = Math.min(W / cols, H / rows) * (0.36 + rnd() * 0.5);
          x.fillRect((i + 0.5) * (W / cols) - s / 2, (j + 0.5) * (H / rows) - s / 2, s, s);
        }
      }
    },
    wave(x, W, H) {
      x.strokeStyle = '#fff';
      x.lineWidth = Math.max(2, short * 0.022);
      const n = 9 + Math.floor(rnd() * 5);
      const amp = H * (0.05 + rnd() * 0.05);
      for (let i = 0; i < n; i++) {
        const base = H * (0.14 + (i / (n - 1)) * 0.72);
        x.beginPath();
        for (let px = 0; px <= W; px += 3) {
          const y = base + Math.sin((px / W) * Math.PI * (2 + rnd() * 0.2) + i * 0.4) * amp;
          px === 0 ? x.moveTo(px, y) : x.lineTo(px, y);
        }
        x.stroke();
      }
    },
    type(x, W, H) {
      const size = Math.max(3.4, H * 0.042);
      x.font = `500 ${size}px Switzer, system-ui, sans-serif`;
      x.fillStyle = '#fff';
      x.textBaseline = 'top';
      const pad = W * 0.07;
      const words = ('Ink passes through the master and lands on the sheet wet. Two colours mean two passes and a night on the rack before the second drum goes on. We line it up by eye and leave the drift where it falls. Uncoated stock drinks the first pass and holds the second. ').split(' ');
      let i = 0, y = H * 0.1, line = '';
      while (y < H * 0.94 && i < 600) {
        const word = words[i % words.length];
        i++;
        const test = line ? line + ' ' + word : word;
        if (x.measureText(test).width > W - pad * 2) {
          if (line) x.fillText(line, pad, y);
          y += size * 1.5;
          line = '';
          if (x.measureText(word).width > W - pad * 2) { i++; }
        } else {
          line = test;
        }
      }
      if (line) x.fillText(line, pad, y);
    },
    glyphwide(x, W, H) {
      const letter = lettersOf(seed)[0];
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      const size = H * 0.98;
      x.save();
      x.translate(W / 2, H * 0.5);
      x.scale(Math.min(2.6, (W * 0.62) / (size * 0.62)), 1);
      x.font = `600 ${size}px Switzer, system-ui, sans-serif`;
      x.fillText(letter, 0, 0);
      x.restore();
      x.globalCompositeOperation = 'destination-out';
      x.fillStyle = '#000';
      for (let i = 0; i < 4; i++) x.fillRect(0, H * (0.3 + i * 0.13), W, H * 0.015);
    },
    burst(x, W, H) {
      x.strokeStyle = '#fff';
      x.lineWidth = Math.max(2, short * 0.02);
      const cx = W * (0.4 + rnd() * 0.2);
      const cy = H * (0.4 + rnd() * 0.2);
      const n = 30;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rnd() * 0.05;
        x.beginPath();
        x.moveTo(cx + Math.cos(a) * short * 0.04, cy + Math.sin(a) * short * 0.04);
        x.lineTo(cx + Math.cos(a) * short * 1.1, cy + Math.sin(a) * short * 1.1);
        x.stroke();
      }
    }
  };

  const artB = {
    circle(x, W, H) {
      x.fillStyle = '#fff';
      x.beginPath();
      x.arc(W * (0.34 + rnd() * 0.32), H * (0.38 + rnd() * 0.28), short * (0.24 + rnd() * 0.14), 0, Math.PI * 2);
      x.fill();
    },
    bar(x, W, H) {
      x.fillStyle = '#fff';
      const y0 = H * (0.42 + rnd() * 0.2);
      x.fillRect(0, y0, W, H * (0.1 + rnd() * 0.12));
    },
    wedge(x, W, H) {
      x.fillStyle = '#fff';
      x.beginPath();
      x.moveTo(W * 1.04, H * -0.04);
      x.lineTo(W * 1.04, H * (0.42 + rnd() * 0.2));
      x.lineTo(W * (0.38 + rnd() * 0.2), H * 1.04);
      x.lineTo(W * -0.04, H * 1.04);
      x.closePath();
      x.fill();
    },
    stipple(x, W, H) {
      x.fillStyle = '#fff';
      for (let i = 0; i < 240; i++) {
        const s = Math.max(0.7, short * 0.0019 * (0.4 + rnd()));
        x.beginPath();
        x.arc(rnd() * W, rnd() * H, s, 0, Math.PI * 2);
        x.fill();
      }
    },
    ring(x, W, H) {
      x.strokeStyle = '#fff';
      x.lineWidth = Math.max(2, short * 0.06);
      x.beginPath();
      x.arc(W * (0.42 + rnd() * 0.2), H * (0.42 + rnd() * 0.2), short * (0.3 + rnd() * 0.12), 0, Math.PI * 2);
      x.stroke();
    },
    none() {}
  };

  const keysA = Object.keys(artA);
  const keysB = Object.keys(artB);
  const kindA = artA[kind] ? kind : 'bands';
  const kindB = keysB[CP.hash(kind + seed) % (keysB.length - 1)];
  const m1 = maskCanvas(w, h, artA[kindA]);
  const m2 = maskCanvas(w, h, artB[kindB]);
  return [m1, m2];
}

function lettersOf(seed) {
  const pool = ['C', 'P', 'K', 'M', 'S', 'A', 'R', 'X', 'W', 'E'];
  return pool[seed % pool.length];
}

/* ---------- halftone screens ---------- */

function screen(ctx, mask, w, h, ink, cfg) {
  const pitch = cfg.pitch;
  const angle = (cfg.angle * Math.PI) / 180;
  const gain = cfg.gain || 0;
  const shiftX = cfg.shiftX || 0;
  const shiftY = cfg.shiftY || 0;
  const rnd = CP.rng(cfg.seed || 7);
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const cx = w / 2 + shiftX, cy = h / 2 + shiftY;
  const R = Math.hypot(w, h) / 2 + pitch;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.fillStyle = ink;
  ctx.beginPath();
  let n = 0;
  for (let v = -R; v < R; v += pitch) {
    for (let u = -R; u < R; u += pitch) {
      const dx = cx + u * cos - v * sin;
      const dy = cy + u * sin + v * cos;
      let c = sampleMask(mask, dx, dy, w, h);
      if (c <= 0.008) continue;
      c = Math.min(1, c * (1 + gain * 0.9));
      const r = pitch * 0.635 * Math.sqrt(c);
      if (r < 0.3) continue;
      const jx = (rnd() - 0.5) * pitch * 0.16;
      const jy = (rnd() - 0.5) * pitch * 0.16;
      ctx.moveTo(u + jx + r, v + jy);
      ctx.arc(u + jx, v + jy, r, 0, Math.PI * 2);
      if (++n % 900 === 0) {
        ctx.fill();
        ctx.beginPath();
      }
    }
  }
  ctx.fill();
  ctx.restore();
}

/* ---------- plate drawing ---------- */

CP.drawPlate = function (canvas, o) {
  const opts = Object.assign({
    kind: 'bands',
    seed: 3,
    inkA: CP.inks.vermilion,
    inkB: CP.inks.federal,
    pitch: 0,
    paper: CP.paper,
    grain: true,
    gain: 0,
    misreg: 0,
    margin: 0
  }, o || {});

  const rect = canvas.getBoundingClientRect();
  const cssW = Math.max(24, Math.round(opts.w || rect.width || canvas.width || 300));
  const cssH = Math.max(24, Math.round(opts.h || rect.height || canvas.height || 380));
  /* keep the backing store inside a pixel budget so big plates do not exhaust the canvas memory */
  const budget = 2.2e6;
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1, Math.sqrt(budget / (cssW * cssH))));
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssW, cssH);
  ctx.fillStyle = opts.paper;
  ctx.fillRect(0, 0, cssW, cssH);

  const pitch = opts.pitch || Math.max(3.2, Math.min(7.5, cssW / 58));
  const m = opts.masks || buildMasks(opts.kind, cssW, cssH, CP.hash(opts.kind + ':' + opts.seed));
  const m2 = opts.masks2 || m[1];

  /* drum two sits under drum one, offset when it is out of register */
  screen(ctx, m2, cssW, cssH, opts.inkB, {
    pitch: pitch * 1.06,
    angle: 75,
    gain: opts.gain * 0.7,
    shiftX: opts.misreg,
    shiftY: opts.misreg * 0.6,
    seed: opts.seed + 41
  });

  ctx.globalCompositeOperation = 'multiply';
  screen(ctx, m[0], cssW, cssH, opts.inkA, {
    pitch,
    angle: 15,
    gain: opts.gain,
    seed: opts.seed
  });
  ctx.globalCompositeOperation = 'source-over';

  if (opts.grain) {
    const rnd = CP.rng(opts.seed + 99);
    ctx.fillStyle = 'rgba(17,24,39,0.16)';
    const n = Math.round((cssW * cssH) / 2600);
    for (let i = 0; i < n; i++) {
      const s = rnd() < 0.85 ? 1 : 1.6;
      ctx.fillRect(rnd() * cssW, rnd() * cssH, s, s);
    }
  }

  if (opts.registration) {
    ctx.strokeStyle = 'rgba(17,24,39,0.35)';
    ctx.lineWidth = 1;
    const m0 = Math.max(8, cssW * 0.045);
    ctx.beginPath();
    ctx.moveTo(m0, m0); ctx.lineTo(m0 + 9, m0);
    ctx.moveTo(m0, m0); ctx.lineTo(m0, m0 + 9);
    ctx.moveTo(cssW - m0, cssH - m0); ctx.lineTo(cssW - m0 - 9, cssH - m0);
    ctx.moveTo(cssW - m0, cssH - m0); ctx.lineTo(cssW - m0, cssH - m0 - 9);
    ctx.stroke();
  }

  return { w: cssW, h: cssH, masks: m, masks2: m2, pitch };
};

/* hover with dot gain + drum drift */
CP.hoverPlate = function (canvas, o, strength) {
  const base = Object.assign({}, o || {});
  let raf = 0, t0 = 0, from = 0, to = 0;
  const target = strength || 0.55;

  function frame(now) {
    if (!t0) t0 = now;
    const p = Math.min(1, (now - t0) / 240);
    const e = 1 - Math.pow(1 - p, 3);
    const g = from + (to - from) * e;
    CP.drawPlate(canvas, Object.assign({}, base, {
      gain: g,
      misreg: g * 1.8
    }));
    if (p < 1) raf = requestAnimationFrame(frame);
  }
  function go(value) {
    cancelAnimationFrame(raf);
    from = value === target ? 0 : from;
    to = value;
    t0 = 0;
    raf = requestAnimationFrame(frame);
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!fine || reduce) return;

  let current = 0;
  canvas.addEventListener('pointerenter', () => {
    from = current; to = target; t0 = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  });
  canvas.addEventListener('pointerleave', () => {
    from = target; to = 0; t0 = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  });
};

/* ---------- ASCII proof ---------- */

CP.drawAscii = function (pre, o) {
  const opts = Object.assign({ kind: 'glyph', seed: 5, cols: 44, ramp: ' .:-=+*#%@' }, o || {});
  const rect = pre.getBoundingClientRect();
  const cssW = Math.max(60, Math.round(opts.w || rect.width || 280));
  const cssH = Math.max(40, Math.round(opts.h || rect.height || 160));
  const mask = buildMasks(opts.kind, cssW, cssH, CP.hash(opts.kind + ':' + opts.seed))[0];

  const cols = opts.cols;
  const rows = Math.max(6, Math.round(cols * (cssH / cssW) * 0.57));
  const ramp = opts.ramp;
  let out = '';
  for (let r = 0; r < rows; r++) {
    let line = '';
    for (let c = 0; c < cols; c++) {
      const v = mask.cov[Math.floor((r / rows) * (mask.h - 1)) * mask.w + Math.floor((c / cols) * (mask.w - 1))] || 0;
      line += ramp[Math.min(ramp.length - 1, Math.round(v * (ramp.length - 1)))];
    }
    out += line + '\n';
  }
  pre.textContent = out;
  return out;
};

/* ---------- observer: draw plates as they enter ---------- */
CP.autoDraw = function (root) {
  const nodes = (root || document).querySelectorAll('[data-plate]');
  const load = (el) => {
    if (el.dataset.drawn === '1') return;
    el.dataset.drawn = '1';
    const o = JSON.parse(el.dataset.plate || '{}');
    if (o.h) o.h = el.getBoundingClientRect().height || o.h;
    CP.drawPlate(el, o);
    if (o.hover) CP.hoverPlate(el, o, o.hover === true ? 0.55 : Number(o.hover));
  };
  if (!('IntersectionObserver' in window)) {
    nodes.forEach(load);
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      load(e.target);
    });
  }, { rootMargin: '200px 0px' });
  nodes.forEach((n) => io.observe(n));
};

/* redraw text-based plates once the webfont is available */
CP.fontReady = document.fonts && document.fonts.ready
  ? document.fonts.ready.then(() => {
      if (!document.querySelector('[data-plate][data-text]')) return;
      document.querySelectorAll('[data-plate][data-text]').forEach((el) => {
        el.dataset.drawn = '';
        const o = JSON.parse(el.dataset.plate || '{}');
        if (o.h) o.h = el.getBoundingClientRect().height || o.h;
        CP.drawPlate(el, o);
        if (o.hover) CP.hoverPlate(el, o, o.hover === true ? 0.55 : Number(o.hover));
      });
    })
  : Promise.resolve();
