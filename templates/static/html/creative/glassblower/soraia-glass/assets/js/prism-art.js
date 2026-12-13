/* Soraia Glass — the sixteen sections, and the transparent cutout artwork
   drawn for each. Every piece is inline SVG with no background: the sheet's
   hairlines show straight through the glass. */

export const PIECES = [
  {
    id: 'spine', idx: '01', name: 'Spine prism', family: 'prism', kind: 'array',
    ior: 1.52, thickness: 12, dims: '40 × 40 × 120', finish: 'Irideo cyan',
    application: 'Spine walls, corridors', year: 2025,
    note: 'The section that started the studio. Six in a row, on a 40 mm pitch, so the west sun walks a spectrum down the corridor from two until six.'
  },
  {
    id: 'court', idx: '02', name: 'Court prism', family: 'prism', kind: 'tri',
    ior: 1.52, thickness: 12, dims: '40 × 40 × 120', finish: 'Amber shift',
    application: 'Courtyards, light wells', year: 2024,
    note: 'Same section as the spine prism, coated for the other end of the spectrum. At noon the courtyard floor goes gold; by four it is clean white again.'
  },
  {
    id: 'fan', idx: '03', name: 'Fan prism', family: 'prism', kind: 'tri',
    ior: 1.49, thickness: 10, dims: '32 × 32 × 90', finish: 'Clear',
    application: 'Balustrade infill, partitions', year: 2023,
    note: 'A smaller section, uncoated. It does almost nothing until you stand beside it, and then every edge in the room has a cyan thread on it.'
  },
  {
    id: 'ridge', idx: '04', name: 'Ridge prism', family: 'prism', kind: 'wedge',
    ior: 1.54, thickness: 16, dims: '46 × 46 × 140', finish: 'Irideo rose',
    application: 'Feature screens', year: 2025,
    note: 'Cut on the ridge rather than the face, so the top edge is a knife. We only make this one in batches of nine; the saw needs a full day to set up.'
  },
  {
    id: 'fin-flat', idx: '05', name: 'Flat fin', family: 'fin', kind: 'fin',
    ior: 1.48, thickness: 18, dims: '18 × 72 × 1,200', finish: 'Cyan edge',
    application: 'Facade shading', year: 2024,
    note: 'The workhorse. A 1,200 mm cast fin in a stainless shoe, one face catching cyan, the other holding amber until sunset.'
  },
  {
    id: 'fin-raked', idx: '06', name: 'Raked fin', family: 'fin', kind: 'fin-raked',
    ior: 1.48, thickness: 22, dims: '22 × 88 × 1,600', finish: 'Amber edge',
    application: 'Deep solar shading', year: 2024,
    note: 'Raked eleven degrees off the facade line. Bolted, not glued — the whole run can be taken down and re-set if the client changes the elevation.'
  },
  {
    id: 'fin-shadow', idx: '07', name: 'Shadow fin', family: 'fin', kind: 'fin',
    ior: 1.47, thickness: 8, dims: '16 × 60 × 900', finish: 'Clear',
    application: 'Interior screens', year: 2022,
    note: 'Thin enough to read as a shadow on the wall rather than a object in the room. We edge-polish all six faces, which is most of the cost.'
  },
  {
    id: 'fin-deep', idx: '08', name: 'Deep fin', family: 'fin', kind: 'fin-raked',
    ior: 1.50, thickness: 28, dims: '28 × 104 × 2,100', finish: 'Smoke dichroic',
    application: 'Atrium shading', year: 2025,
    note: 'Two point one metres tall, cast in one pour. Anything longer and the mould sags in the middle, so the fins get a step and a joint.'
  },
  {
    id: 'lam-cyan', idx: '09', name: 'Laminate cyan', family: 'laminate', kind: 'lam',
    ior: 1.56, thickness: 12, dims: '6 + 6 mm', finish: 'Irideo cyan',
    application: 'Balustrades, glazing', year: 2023,
    note: 'Two six-millimetre sheets with the film between them, autoclaved at thirteen bar. The colour is inside the laminate, so it cannot be scratched off.'
  },
  {
    id: 'lam-amber', idx: '10', name: 'Laminate amber', family: 'laminate', kind: 'lam',
    ior: 1.57, thickness: 16, dims: '8 + 8 mm', finish: 'Amber shift',
    application: 'Lobbies, canopies', year: 2024,
    note: 'The eight-plus-eight build for anything you can lean on. Same film, twice the glass, and a green edge that surprises everyone who specifies it.'
  },
  {
    id: 'lam-safety', idx: '11', name: 'Laminate safety', family: 'laminate', kind: 'lam',
    ior: 1.55, thickness: 10, dims: '5 + 5 mm', finish: 'Clear / UV',
    application: 'Guard rails, roofs', year: 2022,
    note: 'Clear glass, clear interlayer, UV filter built in. No colour story at all — sometimes the drawing only wants the safety, not the spectrum.'
  },
  {
    id: 'lam-rose', idx: '12', name: 'Laminate rose', family: 'laminate', kind: 'lam',
    ior: 1.58, thickness: 12, dims: '6 + 6 mm', finish: 'Rose dichroic',
    application: 'Interior partitions', year: 2025,
    note: 'A film we only use indoors. In direct sun it goes flat and pink, which is not what the samples promise, so we say so in writing.'
  },
  {
    id: 'slumped', idx: '13', name: 'Slumped panel', family: 'kiln', kind: 'slab',
    ior: 1.61, thickness: 26, dims: '900 × 2,400', finish: 'Smoke dichroic',
    application: 'Atrium baffles', year: 2024,
    note: 'Nineteen hours over a steel mould. Each panel sags a few millimetres differently, and we number them so the installer can keep the run even.'
  },
  {
    id: 'wedge-cast', idx: '14', name: 'Cast wedge', family: 'kiln', kind: 'wedge',
    ior: 1.60, thickness: 34, dims: '600 × 1,200', finish: 'Amber cast',
    application: 'Sculptural benches, art', year: 2023,
    note: 'Poured at 34 mm and annealed for two days. It rings when you tap it, which is how we know the anneal went right.'
  },
  {
    id: 'ripple', idx: '15', name: 'Ripple panel', family: 'kiln', kind: 'slab',
    ior: 1.62, thickness: 19, dims: '800 × 2,000', finish: 'Cyan ripple',
    application: 'Screens, backdrops', year: 2025,
    note: 'Slumped over a corrugated bed so the surface reads as water at an angle and as glass straight on. Light behind it does the rest.'
  },
  {
    id: 'offcut', idx: '16', name: 'Bench offcut', family: 'custom', kind: 'tri',
    ior: 1.53, thickness: 6, dims: '220 × 140', finish: 'Mixed',
    application: 'Samples, awards', year: 2026,
    note: 'Whatever was on the bench that week, cut to 220 × 140 and polished. We keep a drawer of them for architects who need to hold the colour.'
  }
];

export const FAMILIES = [
  { key: 'all', label: 'All sections' },
  { key: 'prism', label: 'Prisms' },
  { key: 'fin', label: 'Fins' },
  { key: 'laminate', label: 'Laminates' },
  { key: 'kiln', label: 'Kiln-formed' },
  { key: 'custom', label: 'Custom' }
];

/* ---------- cutout artwork ---------- */
/* Every piece gets a unique gradient id so cards never bleed into each other. */

const PALETTES = {
  cyan:  ['#D9FBFF', '#5FD9EE', '#0891B2', '#0B4C63'],
  amber: ['#FFF1D0', '#FFC96B', '#E08B14', '#7A4A08'],
  rose:  ['#FFE6F1', '#F7A8C8', '#C2407A', '#5C1B3A'],
  smoke: ['#E8F1F8', '#9DB6C9', '#476A85', '#122A3E'],
  clear: ['#F4FCFF', '#CFEBF4', '#8FBCCB', '#33596A'],
  mixed: ['#EAFBFF', '#9FE3F2', '#F6B95E', '#3B5B72']
};

function grad(id, p) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${p[0]}"/><stop offset="0.42" stop-color="${p[1]}"/>
    <stop offset="0.72" stop-color="${p[2]}"/><stop offset="1" stop-color="${p[3]}"/>
  </linearGradient>`;
}
function edge(id, p) {
  return `<linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="${p[2]}"/><stop offset="0.5" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[2]}"/>
  </linearGradient>`;
}

export function art(kind, tone, uid) {
  const p = PALETTES[tone] || PALETTES.cyan;
  const g = `g-${uid}`;
  const e = `e-${uid}`;
  const defs = `<defs>${grad(g, p)}${edge(e, p)}</defs>`;

  const beam = (x, y, w) => `<g opacity="0.85">
      <rect x="${x}" y="${y}" width="${w}" height="26" fill="url(#${e})" opacity="0.9"/>
      <rect x="${x}" y="${y + 30}" width="${w}" height="10" fill="url(#${e})" opacity="0.5"/>
      <rect x="${x}" y="${y + 44}" width="${w}" height="4" fill="url(#${e})" opacity="0.32"/>
    </g>`;

  if (kind === 'tri') {
    return `<svg viewBox="0 0 240 200" role="img" aria-hidden="true" class="piece-art" ${defs}>
      <path d="M78 26 150 26 196 168 124 168Z" fill="url(#${g})" fill-opacity="0.62" stroke="url(#${e})" stroke-width="1.2"/>
      <path d="M78 26 124 168 96 176Z" fill="url(#${g})" fill-opacity="0.42" stroke="url(#${e})" stroke-width="1"/>
      <path d="M150 26 196 168 124 168Z" fill="url(#${g})" fill-opacity="0.3"/>
      <path d="M96 60 138 160" stroke="url(#${e})" stroke-width="0.8" opacity="0.6" fill="none"/>
      ${beam(168, 92, 46)}
    </svg>`;
  }

  if (kind === 'array') {
    let out = '';
    [0, 1, 2, 3].forEach((i) => {
      const x = 42 + i * 34;
      const op = 0.34 + i * 0.1;
      out += `<path d="M${x} 34 ${x + 22} 34 ${x + 36} 162 ${x + 14} 162Z" fill="url(#${g})" fill-opacity="${op.toFixed(2)}" stroke="url(#${e})" stroke-width="1"/>`;
      out += `<path d="M${x} 34 ${x + 14} 162 ${x + 4} 162Z" fill="url(#${g})" fill-opacity="0.28"/>`;
    });
    return `<svg viewBox="0 0 240 200" role="img" aria-hidden="true" class="piece-art" ${defs}>${out}${beam(180, 96, 34)}</svg>`;
  }

  if (kind === 'wedge') {
    return `<svg viewBox="0 0 240 200" role="img" aria-hidden="true" class="piece-art" ${defs}>
      <path d="M52 62 158 38 196 128 90 168Z" fill="url(#${g})" fill-opacity="0.55" stroke="url(#${e})" stroke-width="1.2"/>
      <path d="M52 62 90 168 72 172Z" fill="url(#${g})" fill-opacity="0.34"/>
      <path d="M158 38 196 128 168 132Z" fill="url(#${g})" fill-opacity="0.24"/>
      <path d="M78 118 160 96" stroke="url(#${e})" stroke-width="0.9" opacity="0.7" fill="none"/>
      ${beam(170, 60, 38)}
    </svg>`;
  }

  if (kind === 'fin') {
    return `<svg viewBox="0 0 240 200" role="img" aria-hidden="true" class="piece-art" ${defs}>
      <path d="M96 14h34v172H96z" fill="url(#${g})" fill-opacity="0.58" stroke="url(#${e})" stroke-width="1.2"/>
      <path d="M130 14l26 14v158h-26z" fill="url(#${g})" fill-opacity="0.36" stroke="url(#${e})" stroke-width="1"/>
      <path d="M96 14l26 14" stroke="url(#${e})" stroke-width="1"/>
      <path d="M96 40h34M96 96h34M96 152h34" stroke="url(#${e})" stroke-width="0.7" opacity="0.5"/>
      <rect x="92" y="176" width="70" height="9" fill="url(#${e})" opacity="0.55"/>
      ${beam(40, 84, 40)}
    </svg>`;
  }

  if (kind === 'fin-raked') {
    return `<svg viewBox="0 0 240 200" role="img" aria-hidden="true" class="piece-art" ${defs}>
      <path d="M74 18 106 30 86 182 54 170Z" fill="url(#${g})" fill-opacity="0.52" stroke="url(#${e})" stroke-width="1.2"/>
      <path d="M106 30 132 24 112 176 86 182Z" fill="url(#${g})" fill-opacity="0.34" stroke="url(#${e})" stroke-width="1"/>
      <path d="M140 44 172 56 152 186 120 174Z" fill="url(#${g})" fill-opacity="0.4" stroke="url(#${e})" stroke-width="1"/>
      <path d="M54 170 86 182M120 174 152 186" stroke="url(#${e})" stroke-width="0.8" opacity="0.6"/>
      ${beam(176, 92, 34)}
    </svg>`;
  }

  if (kind === 'lam') {
    return `<svg viewBox="0 0 240 200" role="img" aria-hidden="true" class="piece-art" ${defs}>
      <g transform="rotate(-4 120 100)">
        <path d="M44 52h152v22H44z" fill="url(#${g})" fill-opacity="0.5" stroke="url(#${e})" stroke-width="1"/>
        <path d="M44 78h152v4H44z" fill="url(#${e})" opacity="0.55"/>
        <path d="M44 86h152v22H44z" fill="url(#${g})" fill-opacity="0.34" stroke="url(#${e})" stroke-width="1"/>
        <path d="M44 112h152v4H44z" fill="url(#${e})" opacity="0.35"/>
        <path d="M44 120h152v22H44z" fill="url(#${g})" fill-opacity="0.44" stroke="url(#${e})" stroke-width="1"/>
      </g>
      ${beam(186, 60, 26)}
    </svg>`;
  }

  /* slab — kiln-formed */
  return `<svg viewBox="0 0 240 200" role="img" aria-hidden="true" class="piece-art" ${defs}>
    <path d="M40 74c26-24 56-34 82-30s54 20 78 40c-22 34-52 52-84 54s-54-16-76-36Z"
      fill="url(#${g})" fill-opacity="0.52" stroke="url(#${e})" stroke-width="1.2"/>
    <path d="M56 96c22 12 44 16 68 12s32-8 50-14" fill="none" stroke="url(#${e})" stroke-width="1" opacity="0.6"/>
    <path d="M64 118c20 10 40 13 62 10s34-8 48-13" fill="none" stroke="url(#${e})" stroke-width="0.8" opacity="0.4"/>
    <path d="M40 74c18 4 34 10 50 20" fill="none" stroke="url(#${e})" stroke-width="0.9" opacity="0.45"/>
    ${beam(150, 40, 34)}
  </svg>`;
}
