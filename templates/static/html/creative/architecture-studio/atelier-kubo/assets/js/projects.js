/* Atelier Kubo — project data and the procedural drawing plates.
   Every plate is an inline SVG drawing of the building: plans, sections,
   elevations and axonometrics, generated from the project's own seed so the
   same project always returns the same drawing. No images, no network. */

export const PROJECTS = [
  {
    id: 'nakagawa-bathhouse',
    name: 'Nakagawa Bathhouse',
    place: 'Yokohama',
    year: 2025,
    program: 'Civic',
    area: '640 m²',
    status: 'In construction',
    summary: 'A neighbourhood bath rebuilt around the boiler it already had.',
    drawing: 'plan',
    seed: 1173,
    highlight: 'The bath pool is kept where it was; everything else is new.'
  },
  {
    id: 'harbor-steps',
    name: 'Harbor Steps',
    place: 'Yokohama',
    year: 2024,
    program: 'Housing',
    area: '3,900 m²',
    status: 'Built',
    summary: 'Forty-six homes stepped down a slope that used to be a warehouse yard.',
    drawing: 'section',
    seed: 2411,
    highlight: 'Each home has a 1.8 m deep veranda facing the water.'
  },
  {
    id: 'kogane-library',
    name: 'Kogane Library',
    place: 'Kawasaki',
    year: 2024,
    program: 'Civic',
    area: '2,150 m²',
    status: 'Built',
    summary: 'Reading rooms arranged around a single chestnut tree kept on site.',
    drawing: 'plan',
    seed: 3319,
    highlight: 'The tree sits in a 7 m courtyard cut out of the middle floor.'
  },
  {
    id: 'tessen-annex',
    name: 'Tessen School Annex',
    place: 'Yokohama',
    year: 2023,
    program: 'Education',
    area: '1,480 m²',
    status: 'Built',
    summary: 'Six classrooms added without closing the playground for a day.',
    drawing: 'elevation',
    seed: 4118,
    highlight: 'The annex is built over the existing bicycle shed.'
  },
  {
    id: 'kanazawa-kiln',
    name: 'Kanazawa Kiln Rooms',
    place: 'Kanazawa',
    year: 2023,
    program: 'Culture',
    area: '320 m²',
    status: 'Built',
    summary: 'Three disused climbing kilns roofed and brought back into use.',
    drawing: 'section',
    seed: 5207,
    highlight: 'The new roof touches the old brick in eleven places only.'
  },
  {
    id: 'miroku-market',
    name: 'Miroku Market Hall',
    place: 'Kawasaki',
    year: 2022,
    program: 'Civic',
    area: '1,760 m²',
    status: 'Built',
    summary: 'A covered market where the timber roof spans the block without columns.',
    drawing: 'axon',
    seed: 6311,
    highlight: 'The 24 m span is made from 62 mm laminated pine in three layers.'
  },
  {
    id: 'slope-house',
    name: 'Slope House 07',
    place: 'Kamakura',
    year: 2022,
    program: 'Housing',
    area: '148 m²',
    status: 'Built',
    summary: 'A narrow house that borrows light from the lane on both sides.',
    drawing: 'section',
    seed: 7412,
    highlight: 'The stair sits in a 1.4 m slot open to the sky.'
  },
  {
    id: 'sumida-workshop',
    name: 'Sumida Workshop',
    place: 'Tokyo',
    year: 2021,
    program: 'Reuse',
    area: '890 m²',
    status: 'Built',
    summary: "A printer's workshop converted into shared benches and a mezzanine.",
    drawing: 'axon',
    seed: 8103,
    highlight: 'The original gantry crane stays and now lifts paper stock.'
  },
  {
    id: 'miura-ferry',
    name: 'Ferry Waiting Room',
    place: 'Miura',
    year: 2021,
    program: 'Civic',
    area: '210 m²',
    status: 'Built',
    summary: 'A windbreak of concrete fins for people waiting on the 6:40 ferry.',
    drawing: 'elevation',
    seed: 9219,
    highlight: 'Twenty-two fins, each turned 8 degrees from the one before it.'
  },
  {
    id: 'north-field',
    name: 'North Field Observatory',
    place: 'Nagano',
    year: 2020,
    program: 'Culture',
    area: '460 m²',
    status: 'Built',
    summary: 'A cold-weather observatory with a heated reading room at its centre.',
    drawing: 'plan',
    seed: 10233,
    highlight: 'The instrument room is kept at 4 °C all winter.'
  },
  {
    id: 'kanda-clinic',
    name: 'Kanda Clinic Lane',
    place: 'Tokyo',
    year: 2019,
    program: 'Civic',
    area: '540 m²',
    status: 'Built',
    summary: 'Four clinics opening onto one covered lane.',
    drawing: 'plan',
    seed: 11401,
    highlight: 'The lane is 3.2 m wide and open at both ends to the street.'
  },
  {
    id: 'warehouse-archive',
    name: 'Old Warehouse Archive',
    place: 'Yokohama',
    year: 2018,
    program: 'Reuse',
    area: '1,240 m²',
    status: 'Built',
    summary: "A brick warehouse reinforced from inside to hold the city's drawing archive.",
    drawing: 'axon',
    seed: 12517,
    highlight: 'Nine steel frames were threaded in without touching the brick skin.'
  }
];

export const PROGRAMS = ['All', 'Civic', 'Housing', 'Reuse', 'Culture', 'Education'];

const TONES = {
  line: '#1E40AF',
  mass: '#161B22',
  light: '#C9D1DA',
  mid: '#9AA6B2',
  accent: '#E63B2E'
};

let uid = 0;

function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v) => Math.round(v * 10) / 10;

function line(x1, y1, x2, y2, cls = 'p-line', extra = '') {
  return `<line class="${cls}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" ${extra}/>`;
}
function rect(x, y, w, h, cls = 'p-line', extra = '') {
  return `<rect class="${cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" ${extra}/>`;
}
function poly(points, cls = 'p-line', extra = '') {
  return `<polyline class="${cls}" points="${points.map((p) => n(p[0]) + ',' + n(p[1])).join(' ')}" ${extra}/>`;
}
function circle(cx, cy, r, cls = 'p-line', extra = '') {
  return `<circle class="${cls}" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" ${extra}/>`;
}
function path(d, cls = 'p-line', extra = '') {
  return `<path class="${cls}" d="${d}" ${extra}/>`;
}

/* A door: a gap in a wall plus its swing arc. */
function door(x, y, dir, len, up = true) {
  const a = up ? 1 : -1;
  return path(`M ${n(x)} ${n(y)} v ${n(dir * len * a)} a ${n(len)} ${n(len)} 0 0 1 ${n(dir * len)} ${n(-dir * len * a)}`, 'p-thin');
}

function hatch(id, x, y, w, h, gap = 9) {
  return `<rect class="p-hatch-fill" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="url(#${id})"/>`;
}

function plan(rand, i) {
  const g = [];
  const pat = `h${uid++}`;
  const L = 34, R = 366, T = 40, B = 244;
  const inset = 7;

  // ground plane tick marks, drawn like a survey drawing
  for (let x = L; x <= R; x += 19) g.push(line(x, B + 16, x, B + 21, 'p-thin'));

  // outer wall, double line
  g.push(rect(L, T, R - L, B - T, 'p-line'));
  g.push(rect(L + inset, T + inset, R - L - inset * 2, B - T - inset * 2, 'p-line'));

  // structural grid
  const cols = 4;
  for (let c = 1; c < cols; c++) {
    const x = L + ((R - L) / cols) * c;
    g.push(line(x, T, x, B, 'p-thin'));
    g.push(rect(x - 3, T + 12, 6, 6, 'p-fill'));
    g.push(rect(x - 3, B - 18, 6, 6, 'p-fill'));
  }

  // main internal wall with doors
  const split = L + (R - L) * (0.34 + rand() * 0.1);
  g.push(line(split, T + inset, split, T + 58, 'p-wall'));
  g.push(line(split, T + 88, split, B - 72, 'p-wall'));
  g.push(line(split, B - 44, split, B - inset, 'p-wall'));
  g.push(door(split, T + 58, 1, 30, true));
  g.push(door(split, B - 44, 1, 28, false));

  // back rooms
  const ySplit = T + 60 + rand() * 40;
  g.push(line(split, ySplit, R - inset, ySplit, 'p-wall'));
  for (let k = 0; k < 2; k++) {
    const x = split + ((R - inset - split) / 2) * (k + 1);
    if (k < 1) g.push(line(x, ySplit, x, T + inset, 'p-nwall'));
  }
  // door in the back wall
  g.push(door(split + 60, ySplit, 1, 24, true));

  // stair: solid core with vermilion treads
  const sx = R - inset - 92, sy = B - inset - 96;
  g.push(rect(sx, sy, 72, 76, 'p-fill'));
  for (let s = 0; s < 8; s++) {
    g.push(line(sx + 6, sy + 8 + s * 8, sx + 40 + (s % 2) * 22, sy + 8 + s * 8, 'p-accent-thin'));
  }
  g.push(line(sx + 6, sy + 70, sx + 66, sy + 70, 'p-accent'));

  // hatch one small room
  const hx = L + inset + 10, hy = T + inset + 10;
  const hw = split - hx - 14, hh = 62;
  g.push(hatch(pat, hx, hy, hw, hh));
  g.push(rect(hx, hy, hw, hh, 'p-nwall'));
  g.push(`<defs><pattern id="${pat}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="p-hatch-line" x1="0" y1="0" x2="0" y2="8"/></pattern></defs>`);

  // pool / large room outline in the west bay
  const pw = (split - L) * 0.42, ph = 66;
  g.push(rect(L + 18, B - inset - ph - 14, pw, ph, 'p-nwall'));
  g.push(rect(L + 26, B - inset - ph - 6, pw - 16, ph - 16, 'p-thin'));

  // dimension line
  g.push(line(L, B + 30, R, B + 30, 'p-thin'));
  g.push(line(L, B + 26, L, B + 34, 'p-thin'));
  g.push(line(R, B + 26, R, B + 34, 'p-thin'));
  const mid = (L + R) / 2;
  g.push(line(mid - 3, B + 27, mid + 3, B + 33, 'p-thin'));

  return g.join('');
}

function section(rand) {
  const g = [];
  const pat = `h${uid++}`;
  const L = 40, R = 360, ground = 232;
  const floors = 3;
  const floorH = 52;
  const top = ground - floors * floorH;

  // earth
  g.push(`<defs><pattern id="${pat}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="p-hatch-line" x1="0" y1="0" x2="0" y2="7"/></pattern></defs>`);
  g.push(rect(L - 6, ground, R - L + 12, 34, 'p-earth'));
  for (let x = L - 2; x < R; x += 8) g.push(line(x, ground, x + 6, ground + 30, 'p-thin'));
  g.push(line(L - 10, ground, R + 10, ground, 'p-strong'));

  // slabs
  for (let f = 0; f <= floors; f++) {
    const y = ground - f * floorH;
    g.push(rect(L, y - 5, R - L, 6, 'p-fill'));
  }

  // columns and walls
  for (let c = 0; c <= 4; c++) {
    const x = L + ((R - L) / 4) * c;
    g.push(rect(x - 2, top, 4, ground - top, 'p-col'));
  }

  // a projecting stair core
  const coreX = L + (R - L) * 0.62;
  g.push(rect(coreX, top, 58, ground - top, 'p-fill'));
  for (let f = 0; f < floors; f++) {
    const y = ground - f * floorH;
    for (let s = 1; s < 5; s++) g.push(line(coreX + 4, y - s * 10, coreX + 30 + (s % 2) * 22, y - s * 10, 'p-accent-thin'));
  }

  // roof slope
  g.push(poly([[L - 6, top + 12], [L + (R - L) * 0.42, top - 26], [R + 6, top + 4]], 'p-strong'));

  // interior room volumes, light fill
  g.push(rect(L + 4, ground - floorH + 1, (R - L) * 0.5, floorH - 7, 'p-light'));
  g.push(rect(L + 4, ground - floorH * 3 + 1, (R - L) * 0.34, floorH - 7, 'p-light'));

  // scale figures
  for (let i = 0; i < 3; i++) {
    const x = L + 54 + i * 96 + rand() * 20;
    const h = 21;
    g.push(circle(x, ground - h, 2.6, 'p-thin'));
    g.push(line(x, ground - h + 3, x, ground, 'p-thin'));
  }

  // window opening
  g.push(rect(coreX - 74, ground - floorH * 2 + 8, 46, 34, 'p-light'));
  g.push(rect(coreX - 74, ground - floorH * 2 + 8, 46, 34, 'p-thin'));

  // level ticks at right
  for (let f = 0; f <= floors; f++) {
    const y = ground - f * floorH;
    g.push(line(R + 14, y - 5, R + 26, y - 5, 'p-thin'));
    g.push(line(R + 20, y - 10, R + 20, y, 'p-thin'));
  }
  return g.join('');
}

function elevation(rand) {
  const g = [];
  const pat = `h${uid++}`;
  const L = 46, R = 354, T = 44, B = 238;
  const bays = 7;
  const bw = (R - L) / bays;

  g.push(`<defs><pattern id="${pat}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="p-hatch-line" x1="0" y1="0" x2="0" y2="6"/></pattern></defs>`);
  g.push(line(L - 16, B, R + 16, B, 'p-strong'));
  for (let x = L - 12; x < R + 12; x += 14) g.push(line(x, B, x, B + 6, 'p-thin'));

  // solid party wall
  g.push(rect(L - 14, T + 8, 26, B - T - 8, 'p-fill'));

  // facade field
  g.push(rect(L, T, R - L, B - T, 'p-line'));

  // floor bands
  const floors = 3;
  for (let f = 1; f < floors; f++) {
    const y = T + ((B - T) / floors) * f;
    g.push(line(L, y, R, y, 'p-wall'));
  }

  // window rhythm
  for (let b = 0; b < bays; b++) {
    const x = L + bw * b + 5;
    const w = bw - 10;
    for (let f = 0; f < floors; f++) {
      const y = T + ((B - T) / floors) * f + 10;
      const h = (B - T) / floors - 22;
      if (rand() > 0.22) {
        g.push(rect(x, y, w, h, 'p-thin'));
        g.push(rect(x + 2, y + 2, w - 4, h - 4, rand() > 0.5 ? 'p-light' : 'p-nfill'));
      }
      if (b === 4 && f === 0) {
        g.push(line(x + 2, y, x + w - 2, y + h, 'p-thin'));
        g.push(line(x + w - 2, y, x + 2, y + h, 'p-thin'));
      }
    }
  }

  // entrance: vermilion door and a canopy
  const dx = L + bw * 2 + 8, dw = bw - 16;
  g.push(rect(dx, B - 40, dw, 40, 'p-accent-fill'));
  g.push(line(dx + dw / 2, B - 40, dx + dw / 2, B, 'p-thin'));
  g.push(line(dx - 14, B - 46, dx + dw + 14, B - 46, 'p-strong'));

  // louvres over the upper right bay
  for (let s = 0; s < 12; s++) {
    g.push(line(L + bw * 6 + 6, T + 14 + s * 9, R - 6, T + 14 + s * 9, 'p-thin'));
  }

  // roof line and parapet
  g.push(line(L - 14, T - 10, R + 10, T - 10, 'p-strong'));
  g.push(rect(L, T - 10, R - L, 10, 'p-fill'));

  // scale bar
  g.push(line(L, B + 24, L + 80, B + 24, 'p-thin'));
  g.push(line(L, B + 20, L, B + 28, 'p-thin'));
  g.push(line(L + 80, B + 20, L + 80, B + 28, 'p-thin'));
  return g.join('');
}

function axon(rand) {
  const g = [];
  const cx = 200, cy = 168;
  const s = 46;
  const k = 0.5;
  const iso = (x, y, z) => [cx + (x - y) * s * 0.87, cy + (x + y) * s * k - z * s];

  // ground grid
  for (let i = -3; i <= 3; i++) {
    const a = iso(i, -3, 0), b = iso(i, 3, 0);
    g.push(line(a[0], a[1], b[0], b[1], 'p-grid'));
    const c = iso(-3, i, 0), d = iso(3, i, 0);
    g.push(line(c[0], c[1], d[0], d[1], 'p-grid'));
  }

  const box = (x, y, w, d, h, tone) => {
    const p = [iso(x, y, h), iso(x + w, y, h), iso(x + w, y + d, h), iso(x, y + d, h)];
    const bl = [iso(x, y + d, h), iso(x + w, y + d, h), iso(x + w, y + d, 0), iso(x, y + d, 0)];
    const br = [iso(x + w, y, h), iso(x + w, y + d, h), iso(x + w, y + d, 0), iso(x + w, y, 0)];
    const pts = (arr) => arr.map((q) => n(q[0]) + ',' + n(q[1])).join(' ');
    g.push(`<polygon class="p-face-${tone}" points="${pts(p)}"/>`);
    g.push(`<polygon class="p-face-mid" points="${pts(bl)}"/>`);
    g.push(`<polygon class="p-face-dark" points="${pts(br)}"/>`);
    g.push(`<polygon class="p-line" points="${pts(p)}" fill="none"/>`);
    g.push(`<polygon class="p-line" points="${pts(bl)}" fill="none"/>`);
    g.push(`<polygon class="p-line" points="${pts(br)}" fill="none"/>`);
  };

  // a low podium, a taller bar, a small tower, a vermilion roof
  box(-1.6, -0.4, 2.6, 1.9, 0.55, 'light');
  box(0.4, -0.2, 1.1, 1.4, 1.55, 'mid');
  box(-1.4, 0.6, 1.4, 0.9, 0.95, 'dark');
  box(0.55, 0.25, 0.8, 0.75, 1.95, 'accent');

  // thin canopy lines
  const a = iso(-1.7, 1.6, 0.7), b = iso(1.6, 1.6, 0.7);
  g.push(line(a[0], a[1], b[0], b[1], 'p-strong'));
  for (let t = 0; t <= 1; t += 0.2) {
    const q = iso(-1.7 + t * 3.3, 1.6, 0.7);
    g.push(line(q[0], q[1], q[0], q[1] + 18, 'p-thin'));
  }
  return g.join('');
}

const DRAWERS = { plan, section, elevation, axon };

/** Returns an SVG string for one plate. */
export function plateSVG(project, variant = 0, opts = {}) {
  const rand = rng(project.seed + variant * 733);
  const kind = DRAWERS[project.drawing] ? project.drawing : 'plan';
  const body = DRAWERS[kind](rand, variant);
  const frame = opts.frame === false ? '' : `
    <path class="p-corner" d="M12 12h18M12 12v18M388 288h-18M388 288v-18" />
  `;
  const label = opts.label
    ? `<text class="p-label" x="16" y="283">${opts.label}</text>`
    : '';
  return `<svg class="plate-svg" viewBox="0 0 400 300" role="img" aria-label="${project.name} ${kind} drawing" preserveAspectRatio="xMidYMid meet">
    <g class="plate-ink">${body}</g>
    ${frame}
    ${label}
  </svg>`;
}

export function projectById(id) {
  return PROJECTS.find((p) => p.id === id) || null;
}
