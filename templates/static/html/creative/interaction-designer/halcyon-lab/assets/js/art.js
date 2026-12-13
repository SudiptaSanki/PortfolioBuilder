/* Halcyon Lab — procedural artwork.
   Every plate, clip and ASCII specimen is drawn here from a seed.
   No bitmaps, no external assets: the whole site ships as text. */

export const PROJECTS = [
  {
    id: 'nightjar',
    name: 'Nightjar Survey',
    discipline: 'Flight ops console',
    year: '2026',
    tagline: 'Night flights, one screen',
    blurb:
      'A mapping crew flies at 2am because that is when the air is still. We rebuilt their console around the two things they actually watch: wind at altitude and battery left in the wing.',
    result: 'Pre-flight checks fell from 14 minutes to 6',
    scope: 'Research, interface, design system',
    seed: 11,
    colors: { a: '#2dd4bf', b: '#f43f5e', c: '#a3e635' }
  },
  {
    id: 'tidewater',
    name: 'Tidewater Divers',
    discipline: 'Booking & tide windows',
    year: '2025',
    tagline: 'Book the water, not the calendar',
    blurb:
      'A dive school on the Welsh coast kept losing bookings to tide charts. The new flow shows the actual window — depth, current, visibility — before it asks for a card.',
    result: 'Online bookings up 38% in one season',
    scope: 'Product design, booking flow, copy',
    seed: 23,
    colors: { a: '#14b8a6', b: '#a3e635', c: '#82cfff' }
  },
  {
    id: 'ledgerline',
    name: 'Ledgerline',
    discipline: 'Invoice reconciliation',
    year: '2026',
    tagline: 'The maths, made visible',
    blurb:
      'Indie studios lose days matching invoices to projects. Ledgerline puts every mismatch on one line and lets you fix it with two keys instead of a spreadsheet.',
    result: 'Month-end close cut from 3 days to 4 hours',
    scope: 'Product design, data tables, keyboard model',
    seed: 37,
    colors: { a: '#a3e635', b: '#14b8a6', c: '#f43f5e' }
  },
  {
    id: 'orchard',
    name: 'Orchard Sound',
    discipline: 'Label site & player',
    year: '2024',
    tagline: 'A record label you can hear',
    blurb:
      'Fifty-one releases, no algorithm. The catalogue opens as a wall of sleeves and a player that keeps playing when you close the tab — because that is what people asked for.',
    result: 'Average listen 21 minutes, up from 4',
    scope: 'Art direction, front-end, audio player',
    seed: 43,
    colors: { a: '#f43f5e', b: '#a3e635', c: '#2dd4bf' }
  },
  {
    id: 'fathom',
    name: 'Fathom Archive',
    discipline: 'Public marine database',
    year: '2025',
    tagline: 'Ninety years of sea records',
    blurb:
      'A research trust had 90 years of survey cards in filing cabinets. Fathom turns them into a searchable map that still works when the connection drops at sea.',
    result: '62,000 records opened to the public',
    scope: 'Information architecture, search, offline mode',
    seed: 59,
    colors: { a: '#82cfff', b: '#2dd4bf', c: '#eef2f6' }
  },
  {
    id: 'kestrel',
    name: 'Kestrel Freight',
    discipline: 'Dispatch dashboard',
    year: '2023',
    tagline: 'Thirty trucks, one glance',
    blurb:
      'Dispatchers were juggling three windows and a radio. Kestrel puts every truck, delay and handover on a single board that reads at arm’s length across a noisy room.',
    result: 'Dispatch errors down 41%',
    scope: 'Dashboard design, live data, ops research',
    seed: 71,
    colors: { a: '#f43f5e', b: '#14b8a6', c: '#a3e635' }
  },
  {
    id: 'saltmarsh',
    name: 'Saltmarsh Atlas',
    discipline: 'Wetland mapping',
    year: '2024',
    tagline: 'Where the water goes',
    blurb:
      'A conservation charity needed to show 40 years of marsh retreat to people who do not read maps. We drew the coastline as a stack of years you can drag through.',
    result: 'Used in 14 school programmes',
    scope: 'Data visualisation, storytelling, accessibility',
    seed: 83,
    colors: { a: '#a3e635', b: '#2dd4bf', c: '#94a3b8' }
  },
  {
    id: 'moth',
    name: 'Moth & Main',
    discipline: 'Bookshop point of sale',
    year: '2023',
    tagline: 'A till that knows its stock',
    blurb:
      'Two floors, 9,000 titles, one counter. The till searches by half a title or a cover colour, and it works with gloves on in a cold shop in February.',
    result: 'Queue time halved on Saturdays',
    scope: 'Service design, touch UI, stock search',
    seed: 97,
    colors: { a: '#f43f5e', b: '#eef2f6', c: '#14b8a6' }
  }
];

export const SEASONS = {
  winter: { label: 'Winter', note: 'Sleet, low sun, 4°C', accent: '#82cfff' },
  spring: { label: 'Spring', note: 'Pollen, wet ground, 12°C', accent: '#a3e635' },
  summer: { label: 'Summer', note: 'Long light, dry air, 24°C', accent: '#2dd4bf' },
  autumn: { label: 'Autumn', note: 'Leaf fall, first frost, 9°C', accent: '#f43f5e' }
};

/* deterministic RNG so every redraw matches */
export function rng(seed) {
  let s = seed >>> 0;
  return function () {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export function fitCanvas(canvas, dprCap = 1.6) {
  const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h, dpr };
}

function bg(ctx, w, h, tone = '#080c12') {
  ctx.fillStyle = tone;
  ctx.fillRect(0, 0, w, h);
}

function grain(ctx, w, h, rand, color = 'rgba(238,242,246,0.13)', count = 90) {
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = rand() * 1.4 + 0.3;
    ctx.globalAlpha = 0.25 + rand() * 0.55;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, r, r);
  }
  ctx.globalAlpha = 1;
}

function contour(ctx, w, h, rand, color, cx, cy, rings, squash = 0.62, lw = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  for (let i = 0; i < rings; i++) {
    const base = (0.1 + i * 0.075) * Math.min(w, h);
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.001; a += Math.PI / 26) {
      const wob = 1 + Math.sin(a * 3 + i * 0.9 + rand() * 0.4) * 0.13 + Math.cos(a * 5 - i) * 0.06;
      const x = cx + Math.cos(a) * base * wob;
      const y = cy + Math.sin(a) * base * squash * wob;
      if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.globalAlpha = 0.16 + (i % 3) * 0.12;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function gridLines(ctx, w, h, step, color, alpha = 0.12) {
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1;
  for (let x = step; x < w; x += step) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function paintScene(ctx, w, h, project, opts = {}) {
  const rand = rng(project.seed);
  const { a, b, c } = project.colors;
  const dim = opts.muted ? 0.55 : 1;
  bg(ctx, w, h, opts.background || '#080c12');

  switch (project.id) {
    case 'nightjar': {
      gridLines(ctx, w, h, Math.max(28, w / 16), '#94a3b8', 0.08);
      contour(ctx, w, h, rand, a, w * 0.42, h * 0.52, 7, 0.66, 1.1);
      ctx.strokeStyle = b;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(w * 0.08, h * 0.82);
      ctx.bezierCurveTo(w * 0.3, h * 0.58, w * 0.46, h * 0.76, w * 0.62, h * 0.42);
      ctx.bezierCurveTo(w * 0.72, h * 0.22, w * 0.86, h * 0.34, w * 0.93, h * 0.18);
      ctx.stroke();
      ctx.setLineDash([]);
      [[0.08, 0.82], [0.62, 0.42], [0.93, 0.18]].forEach(([x, y], i) => {
        ctx.fillStyle = i === 2 ? b : a;
        ctx.beginPath(); ctx.arc(w * x, h * y, 3.4, 0, 7); ctx.fill();
        ctx.globalAlpha = 0.28;
        ctx.beginPath(); ctx.arc(w * x, h * y, 11, 0, 7); ctx.fill();
        ctx.globalAlpha = 1;
      });
      ctx.strokeStyle = c; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(w * 0.08, h * 0.2); ctx.lineTo(w * 0.24, h * 0.2); ctx.stroke();
      break;
    }
    case 'tidewater': {
      const bands = 7;
      for (let i = 0; i < bands; i++) {
        ctx.fillStyle = i % 2 ? '#0e1c26' : '#122530';
        ctx.fillRect(0, h * (0.34 + i * 0.085), w, h * 0.085 + 1);
      }
      ctx.fillStyle = b;
      ctx.beginPath(); ctx.arc(w * 0.76, h * 0.18, Math.min(w, h) * 0.045, 0, 7); ctx.fill();
      for (let i = 0; i < 9; i++) {
        const y = h * (0.36 + i * 0.064);
        ctx.strokeStyle = i % 3 === 0 ? a : 'rgba(148,163,184,0.34)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const yy = y + Math.sin(x / 42 + i * 1.4) * (5 + i);
          if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }
      ctx.fillStyle = c;
      for (let i = 0; i < 14; i++) ctx.fillRect(w * (0.06 + i * 0.065), h * 0.9 - (i % 4) * 7, 2, 14);
      break;
    }
    case 'ledgerline': {
      gridLines(ctx, w, h, Math.max(26, w / 14), '#94a3b8', 0.07);
      const bars = 15;
      const bw = (w * 0.82) / bars;
      for (let i = 0; i < bars; i++) {
        const val = 0.18 + rand() * 0.64;
        const x = w * 0.09 + i * bw;
        ctx.fillStyle = i === 9 ? b : i % 4 === 0 ? a : 'rgba(148,163,184,0.26)';
        const bh = h * val;
        ctx.fillRect(x, h * 0.82 - bh, bw * 0.62, bh);
      }
      ctx.strokeStyle = a;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(w * 0.06, h * 0.82); ctx.lineTo(w * 0.94, h * 0.82); ctx.stroke();
      ctx.fillStyle = c;
      ctx.fillRect(w * 0.06, h * 0.15, w * 0.22, 2);
      break;
    }
    case 'orchard': {
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = i % 2 ? a : b;
        ctx.globalAlpha = 0.75 - i * 0.11;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(w * 0.36, h * 0.5, Math.min(w, h) * (0.08 + i * 0.075), 0, 7);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      const cols = 22;
      for (let i = 0; i < cols; i++) {
        const bh = (0.12 + rand() * 0.6) * h;
        ctx.fillStyle = i % 5 === 0 ? c : i % 2 ? a : 'rgba(148,163,184,0.3)';
        ctx.fillRect(w * (0.64 + (i % 11) * 0.026), h * 0.5 - bh / 2, 3.5, bh);
      }
      ctx.fillStyle = b;
      ctx.beginPath(); ctx.arc(w * 0.36, h * 0.5, 5, 0, 7); ctx.fill();
      break;
    }
    case 'fathom': {
      const cx = w * 0.5, cy = h * 0.5;
      for (let i = 20; i >= 1; i--) {
        ctx.strokeStyle = i % 4 === 0 ? a : 'rgba(130,207,255,0.3)';
        ctx.lineWidth = i % 4 === 0 ? 1.2 : 0.8;
        ctx.beginPath();
        ctx.arc(cx, cy, (i / 20) * Math.min(w, h) * 0.46, 0, 7);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(45,212,191,0.12)';
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, Math.min(w, h) * 0.46, -0.5, 0.42);
      ctx.closePath(); ctx.fill();
      for (let i = 0; i < 26; i++) {
        const ang = rand() * Math.PI * 2;
        const rad = Math.sqrt(rand()) * Math.min(w, h) * 0.44;
        ctx.fillStyle = i % 6 === 0 ? b : 'rgba(238,242,246,0.6)';
        ctx.fillRect(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, 2, 2);
      }
      break;
    }
    case 'kestrel': {
      ctx.strokeStyle = 'rgba(148,163,184,0.2)';
      ctx.lineWidth = 1;
      for (let i = -2; i < 12; i++) {
        ctx.beginPath(); ctx.moveTo(i * w * 0.1, 0); ctx.lineTo(i * w * 0.1 + w * 0.35, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(i * w * 0.1, h); ctx.lineTo(i * w * 0.1 + w * 0.35, 0); ctx.stroke();
      }
      const nodes = [[0.2, 0.34], [0.44, 0.6], [0.68, 0.3], [0.82, 0.66], [0.56, 0.16]];
      ctx.strokeStyle = a; ctx.lineWidth = 1.6;
      for (let i = 0; i < nodes.length - 1; i++) {
        ctx.beginPath();
        ctx.moveTo(w * nodes[i][0], h * nodes[i][1]);
        ctx.lineTo(w * nodes[i + 1][0], h * nodes[i + 1][1]);
        ctx.stroke();
      }
      nodes.forEach(([x, y], i) => {
        ctx.fillStyle = i === 1 ? b : i === 3 ? c : 'rgba(238,242,246,0.8)';
        ctx.beginPath(); ctx.arc(w * x, h * y, i === 1 ? 7 : 4.5, 0, 7); ctx.fill();
        ctx.strokeStyle = a; ctx.globalAlpha = 0.35;
        ctx.beginPath(); ctx.arc(w * x, h * y, 15, 0, 7); ctx.stroke();
        ctx.globalAlpha = 1;
      });
      break;
    }
    case 'saltmarsh': {
      for (let i = 0; i < 9; i++) {
        ctx.strokeStyle = i % 3 === 0 ? a : 'rgba(163,230,53,0.4)';
        ctx.lineWidth = i % 3 === 0 ? 1.4 : 0.9;
        ctx.beginPath();
        const baseY = h * (0.2 + i * 0.085);
        for (let x = 0; x <= w; x += 6) {
          const yy = baseY + Math.sin(x / 60 + i * 0.7) * 9 + Math.sin(x / 19 + i) * 3;
          if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(45,212,191,0.12)';
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 8) {
        ctx.lineTo(x, h * 0.62 + Math.sin(x / 52) * 14);
      }
      ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 30; i++) {
        ctx.fillStyle = i % 4 === 0 ? b : 'rgba(238,242,246,0.35)';
        ctx.fillRect(rand() * w, h * 0.66 + rand() * h * 0.3, 1.5, 6 + rand() * 6);
      }
      break;
    }
    default: {
      const spines = 12;
      const sw = (w * 0.78) / spines;
      for (let i = 0; i < spines; i++) {
        const sh = (0.4 + rand() * 0.34) * h;
        ctx.fillStyle = i % 4 === 0 ? b : i % 3 === 0 ? c : 'rgba(148,163,184,0.32)';
        ctx.fillRect(w * 0.11 + i * sw, h * 0.78 - sh, sw * 0.72, sh);
        ctx.fillStyle = 'rgba(8,12,18,0.55)';
        ctx.fillRect(w * 0.11 + i * sw, h * 0.78 - sh + 10, sw * 0.72, 2);
      }
      ctx.strokeStyle = a;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(w * 0.08, h * 0.78); ctx.lineTo(w * 0.92, h * 0.78); ctx.stroke();
      ctx.fillStyle = b;
      ctx.beginPath(); ctx.arc(w * 0.82, h * 0.2, Math.min(w, h) * 0.035, 0, 7); ctx.fill();
      break;
    }
  }

  grain(ctx, w, h, rand, 'rgba(238,242,246,0.16)', 70);
  ctx.globalAlpha = dim;
  ctx.globalAlpha = 1;
}

/* A wide night sky used by the tear effect: posterised bands, stars, a moon. */
export function paintSky(ctx, w, h, opts = {}) {
  const rand = rng(opts.seed || 5);
  const bands = [
    ['#0a1526', 0.0],
    ['#0e1d33', 0.22],
    ['#122741', 0.42],
    ['#16324f', 0.6],
    ['#0d1a2b', 0.78]
  ];
  bands.forEach(([col, from]) => {
    ctx.fillStyle = col;
    ctx.fillRect(0, h * from, w, h * 0.34 + 2);
  });

  for (let i = 0; i < 230; i++) {
    const x = rand() * w;
    const y = rand() * h * 0.8;
    const s = rand() < 0.82 ? 1 : 2;
    ctx.globalAlpha = 0.22 + rand() * 0.72;
    ctx.fillStyle = '#e9f4ff';
    ctx.fillRect(x, y, s, s);
  }
  ctx.globalAlpha = 1;

  if (!opts.noMoon) {
    const mx = w * 0.21, my = h * 0.23, mr = Math.min(w, h) * 0.085;
    ctx.fillStyle = '#e8f3f4';
    ctx.beginPath(); ctx.arc(mx, my, mr, 0, 7); ctx.fill();
    ctx.fillStyle = '#c8d8de';
    ctx.beginPath(); ctx.arc(mx - mr * 0.28, my - mr * 0.2, mr * 0.2, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(mx + mr * 0.3, my + mr * 0.26, mr * 0.13, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(mx + mr * 0.05, my - mr * 0.45, mr * 0.09, 0, 7); ctx.fill();
  }

  // thin cloud cuts, kept flat rather than glowy
  ctx.strokeStyle = 'rgba(218,236,247,0.22)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 5; i++) {
    const y = h * (0.3 + i * 0.11);
    ctx.beginPath();
    for (let x = 0; x <= w; x += 10) {
      const yy = y + Math.sin(x / 80 + i * 2) * 4;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  // ground silhouette
  ctx.fillStyle = '#070d16';
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 12) {
    ctx.lineTo(x, h * 0.88 + Math.sin(x / 90) * 8 + Math.sin(x / 31) * 3);
  }
  ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
}
