/* Tactile Synth — cutout hardware art.
   Every part is hand-built SVG in one shared 1000×560 drawing space, with a
   transparent background so the studio band shows straight through the holes.
   Colours come from CSS custom properties, which lets the custom page recut
   the same instrument in another anodised finish. */

const V = 1000, H = 560;

const rr = (x, y, w, h, r) => {
  const rad = Math.min(r, w / 2, h / 2);
  return `M${x + rad} ${y}H${x + w - rad}A${rad} ${rad} 0 0 1 ${x + w} ${y + rad}` +
    `V${y + h - rad}A${rad} ${rad} 0 0 1 ${x + w - rad} ${y + h}H${x + rad}` +
    `A${rad} ${rad} 0 0 1 ${x} ${y + h - rad}V${y + rad}A${rad} ${rad} 0 0 1 ${x + rad} ${y}Z`;
};
const circle = (cx, cy, r) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

/* ---------- geometry shared by layers ---------- */

const SCREEN = { x: 50, y: 48, w: 292, h: 128, r: 9 };
const KNOBS = [[430, 118], [540, 118], [650, 118]];
const MASTER = { x: 872, y: 132, r: 76 };
const JACKS = [716, 764, 812, 860, 908].map((x) => [x, 262]);
const GRILLE = { x: 690, y: 300, w: 272, h: 120, r: 13 };
const CELL = { x: 690, y: 436, w: 272, h: 58, r: 26 };
const PADS = [];
for (let row = 0; row < 2; row++) {
  for (let col = 0; col < 8; col++) {
    PADS.push({ x: 44 + col * 76, y: 312 + row * 60, i: row * 8 + col });
  }
}
const PAD = { w: 64, h: 48 };
const TRANSPORT = [[62, 516], [114, 516], [166, 516]];
const VOICE_LEDS = [0, 1, 2, 3, 4, 5].map((i) => [266 + i * 18, 462]);

const grilleHoles = (() => {
  let d = '';
  const step = 13.5;
  for (let row = 0; ; row++) {
    const cy = GRILLE.y + 16 + row * step;
    if (cy > GRILLE.y + GRILLE.h - 12) break;
    const off = row % 2 ? step / 2 : 0;
    for (let cx = GRILLE.x + 16 + off; cx < GRILLE.x + GRILLE.w - 12; cx += step) {
      // keep perforations inside the rounded rectangle corners
      const dx = Math.min(cx - GRILLE.x, GRILLE.x + GRILLE.w - cx);
      const dy = Math.min(cy - GRILLE.y, GRILLE.y + GRILLE.h - cy);
      if (dx < 18 && dy < 18 && Math.hypot(18 - dx, 18 - dy) > 11) continue;
      d += circle(cx, cy, 3.1);
    }
  }
  return d;
})();

/* ---------- plate detail helpers ---------- */

function holeEdges(holes) {
  return `<g aria-hidden="true">
    <path d="${holes}" fill="none" stroke="#5f656d" stroke-opacity=".38" stroke-width="2.4"/>
    <path d="${holes}" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="1.1" transform="translate(0 -1.1)"/>
  </g>`;
}

function jackSockets(id) {
  return `<g aria-hidden="true">
    ${JACKS.map(([x, y]) => `
      <circle cx="${x}" cy="${y}" r="15.5" fill="url(#${id}-jack)"/>
      <circle cx="${x}" cy="${y}" r="15.5" fill="none" stroke="#6d737b" stroke-opacity=".55"/>
      <circle cx="${x}" cy="${y}" r="9.4" fill="#0d0f11"/>
      <path d="M${x - 6.5} ${y - 4.5}a9 9 0 0 1 8-2.4" fill="none" stroke="#8f959d" stroke-opacity=".6" stroke-width="1.4"/>`).join('')}
  </g>`;
}

function transportButtons(id) {
  return `<g aria-hidden="true">
    ${TRANSPORT.map(([x, y], i) => `
    <g>
      <circle cx="${x}" cy="${y}" r="18.5" fill="url(#${id}-transport)"/>
      <circle cx="${x}" cy="${y}" r="18.5" fill="none" stroke="#6d737b" stroke-opacity=".5"/>
      <circle cx="${x}" cy="${y - 2}" r="12.5" fill="#26292e"/>
      <circle cx="${x}" cy="${y - 2}" r="12.5" fill="url(#${id}-btngloss)"/>
      ${i === 0
        ? `<path d="M${x - 3.6} ${y - 8.4}l8.4 6.4-8.4 6.4z" fill="#E9EBEE" opacity=".85"/>`
        : i === 1
          ? `<rect x="${x - 4.6}" y="${y - 7.4}" width="9.2" height="9.2" fill="#E9EBEE" opacity=".85"/>`
          : `<circle cx="${x}" cy="${y - 2}" r="4.8" fill="var(--lime)"/>`}
    </g>`).join('')}
  </g>`;
}

function grillePanel(id) {
  return `<g aria-hidden="true">
    <rect x="${GRILLE.x}" y="${GRILLE.y}" width="${GRILLE.w}" height="${GRILLE.h + 0}" rx="${GRILLE.r}" fill="#191c20"/>
    <rect x="${GRILLE.x}" y="${GRILLE.y}" width="${GRILLE.w}" height="${GRILLE.h}" rx="${GRILLE.r}" fill="url(#${id}-grille)" opacity=".9"/>
    <rect x="${GRILLE.x + 1}" y="${GRILLE.y + 1}" width="${GRILLE.w - 2}" height="${GRILLE.h - 2}" rx="${GRILLE.r - 1}" fill="none" stroke="#ffffff" stroke-opacity=".08"/>
  </g>`;
}

function printMarks() {
  const leds = VOICE_LEDS.map(([x, y], i) => `
    <circle cx="${x}" cy="${y}" r="5.4" fill="#767c85"/>
    <circle cx="${x}" cy="${y}" r="4.1" fill="${i === 0 ? 'var(--lime)' : '#33383f'}" opacity="${i === 0 ? 1 : .8}"/>`).join('');
  return `<g font-family="var(--mono)" fill="var(--plate-ink)" aria-hidden="true">
    <text x="950" y="33" font-size="11" text-anchor="end" letter-spacing="1.4" fill-opacity=".6">FIELD SIX</text>
    <circle cx="937" cy="40" r="3" fill="var(--lime)"/>
    <text x="950" y="45" font-size="8.4" text-anchor="end" fill-opacity=".42">PWR</text>
    <text x="44" y="301" font-size="9.5" letter-spacing="1.6" fill-opacity=".48">MULTI PAD · 16</text>
    <text x="676" y="250" font-size="9" letter-spacing="1.4" fill-opacity=".45" text-anchor="end">OUT A–E</text>
    <text x="44" y="501" font-size="9" letter-spacing="1.4" fill-opacity=".42">TRANSPORT</text>
    <text x="44" y="551" font-size="9" letter-spacing="1.2" fill-opacity=".4">MADE IN ROTTERDAM · SN 0042 · 9V 1.5A</text>
    <text x="950" y="484" font-size="8.4" letter-spacing="1.2" fill-opacity=".4" text-anchor="end">CELL 3.7 V</text>
    <text x="248" y="466" font-size="9" letter-spacing="1.4" fill-opacity=".42" text-anchor="end">VOICES</text>
    <text x="440" y="466" font-size="9" letter-spacing="1.4" fill-opacity=".42" text-anchor="middle">GLIDE</text>
    ${leds}
  </g>`;
}

/* ---------- layer 1: anodised top plate ---------- */

export function plate({ id = 'p' } = {}) {
  let holes = rr(SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h, SCREEN.r);
  KNOBS.forEach(([x, y]) => { holes += circle(x, y, 45); });
  holes += circle(MASTER.x, MASTER.y, MASTER.r);
  holes += rr(CELL.x, CELL.y, CELL.w, CELL.h, CELL.r);
  PADS.forEach((p) => { holes += rr(p.x, p.y, PAD.w, PAD.h, 7); });
  [[20, 20], [980, 20], [20, 540], [980, 540]].forEach(([x, y]) => { holes += circle(x, y, 6.5); });

  const screws = [[20, 20], [980, 20], [20, 540], [980, 540]].map(([x, y]) => `
    <circle cx="${x}" cy="${y}" r="9.5" fill="none" stroke="rgba(30,34,40,.20)" stroke-width="1"/>
    <circle cx="${x}" cy="${y}" r="6.5" fill="#b6bcc4"/>
    <circle cx="${x}" cy="${y}" r="6.5" fill="url(#${id}-screw)"/>
    <path d="M${x - 4.2} ${y}h8.4" stroke="#6d737c" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M${x} ${y - 4.2}v8.4" stroke="#6d737c" stroke-width="1.3" stroke-linecap="round"/>`).join('');

  return `<svg class="cutout svg-plate" viewBox="0 0 ${V} ${H}" role="img" aria-label="Anodised aluminium top plate with cut-outs for the screen, encoders, pads, jacks, speaker grille and battery door">
  <defs>
    <linearGradient id="${id}-alu" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="var(--plate-1)"/>
      <stop offset=".33" stop-color="var(--plate-2)"/>
      <stop offset=".52" stop-color="var(--plate-1)"/>
      <stop offset=".78" stop-color="var(--plate-3)"/>
      <stop offset="1" stop-color="var(--plate-2)"/>
    </linearGradient>
    <linearGradient id="${id}-edge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".85"/>
      <stop offset=".16" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset=".86" stop-color="#000000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000000" stop-opacity=".18"/>
    </linearGradient>
    <linearGradient id="${id}-brush" x1="0" y1="0" x2="1" y2="0" gradientTransform="rotate(8)">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".22"/>
      <stop offset=".42" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset=".58" stop-color="#000000" stop-opacity=".05"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity=".16"/>
    </linearGradient>
    <radialGradient id="${id}-screw" cx=".38" cy=".3" r=".8">
      <stop offset="0" stop-color="#f2f4f6"/>
      <stop offset=".6" stop-color="#b3b9c1"/>
      <stop offset="1" stop-color="#8b9199"/>
    </radialGradient>
    <radialGradient id="${id}-transport" cx=".4" cy=".3" r=".9">
      <stop offset="0" stop-color="#c3c9d0"/><stop offset=".7" stop-color="#9aa1a9"/><stop offset="1" stop-color="#6e747c"/>
    </radialGradient>
    <linearGradient id="${id}-btngloss" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${id}-jack" cx=".4" cy=".3" r=".8">
      <stop offset="0" stop-color="#eef0f3"/><stop offset=".55" stop-color="#b4bac2"/><stop offset="1" stop-color="#767c84"/>
    </radialGradient>
    <pattern id="${id}-grille" width="9" height="9" patternUnits="userSpaceOnUse">
      <circle cx="4.5" cy="4.5" r="2.1" fill="#000"/>
      <circle cx="4.5" cy="3.9" r="1.5" fill="#5f666e" fill-opacity=".65"/>
    </pattern>
    <pattern id="${id}-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
      <rect width="4" height="4" fill="none"/>
      <path d="M0 0V4" stroke="#000" stroke-opacity=".045" stroke-width="1"/>
    </pattern>
    <clipPath id="${id}-plate-clip">
      <path d="${rr(0, 0, V, H, 30)}" fill-rule="evenodd"/>
    </clipPath>
  </defs>

  <path d="${rr(0, 0, V, H, 30)}${holes}" fill="url(#${id}-alu)" fill-rule="evenodd"/>
  <g clip-path="url(#${id}-plate-clip)">
    <rect width="${V}" height="${H}" fill="url(#${id}-hatch)"/>
    <rect x="-20" y="0" width="1040" height="86" fill="url(#${id}-brush)"/>
    <path d="M0 1.4H${V}" stroke="#fff" stroke-opacity=".7" stroke-width="2.4"/>
    <path d="M0 ${H - 1.2}H${V}" stroke="#2b3037" stroke-opacity=".35" stroke-width="2.4"/>
  </g>
  <path d="${rr(0.8, 0.8, V - 1.6, H - 1.6, 29)}" fill="none" stroke="var(--plate-edge)" stroke-opacity=".55" stroke-width="1.6"/>

  ${screws}
  ${holeEdges(holes)}
  ${jackSockets(id)}
  ${transportButtons(id)}
  ${grillePanel(id)}
  ${printMarks()}

  <g font-family="var(--mono)" fill="var(--plate-ink)">
    <text x="44" y="39" font-size="17" letter-spacing="2.4" font-weight="700">TACTILE</text>
    <text x="149" y="39" font-size="17" letter-spacing="2.4" fill-opacity=".5">SYNTH</text>
  </g>
</svg>`;
}

/* ---------- layer 2: mechanical keycap matrix ---------- */

export function keycaps({ id = 'k' } = {}) {
  const legend = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16'];
  const accent = [12, 13, 14, 15];
  const caps = PADS.map((p) => {
    const cx = p.x + PAD.w / 2;
    const cy = p.y + PAD.h / 2;
    const hot = accent.includes(p.i);
    const x = p.x + 2, y = p.y + 2, w = PAD.w - 4, h = PAD.h - 4;
    return `
    <g>
      <path d="${rr(x, y + 8, w, h, 7)}" fill="#6d737c" fill-opacity=".55"/>
      <path d="${rr(x, y + 5, w, h, 7)}" fill="${hot ? 'var(--lime-deep)' : '#8b9199'}"/>
      <path d="${rr(x, y, w, h, 7)}" fill="url(#${id}-cap${hot ? '-hot' : ''})"/>
      <path d="M${x + 4} ${y + 4}H${x + w - 4}" stroke="#fff" stroke-opacity=".7" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M${x + 4} ${y + h - 4}H${x + w - 4}" stroke="#000" stroke-opacity=".14" stroke-width="1.2" stroke-linecap="round"/>
      <path d="${rr(x + 0.6, y + 0.6, w - 1.2, h - 1.2, 6.4)}" fill="none" stroke="#fff" stroke-opacity=".22"/>
      <text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-family="var(--mono)" font-size="12.5"
        fill="${hot ? 'var(--cap-accent-ink)' : 'var(--cap-ink)'}" fill-opacity="${hot ? .95 : .82}">${legend[p.i]}</text>
    </g>`;
  }).join('');

  return `<svg class="cutout svg-keys" viewBox="0 0 ${V} ${H}" role="img" aria-label="Sixteen mechanical keycaps in two rows, the lower four in signal lime">
  <defs>
    <linearGradient id="${id}-cap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".28" stop-color="var(--cap-1)"/>
      <stop offset=".78" stop-color="var(--cap-2)"/>
      <stop offset="1" stop-color="#aeb5be"/>
    </linearGradient>
    <linearGradient id="${id}-cap-hot" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d3f58f"/>
      <stop offset=".3" stop-color="var(--lime-bright)"/>
      <stop offset=".8" stop-color="var(--cap-accent)"/>
      <stop offset="1" stop-color="#5f8f0d"/>
    </linearGradient>
  </defs>
  ${caps}
</svg>`;
}

/* ---------- layer 3: OLED screen module ---------- */

export function screen({ id = 's' } = {}) {
  const x = SCREEN.x - 7, y = SCREEN.y - 6;
  const w = SCREEN.w + 14, h = SCREEN.h + 12;
  const wave = (() => {
    let d = '';
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const px = SCREEN.x + 12 + t * (SCREEN.w - 78);
      const amp = Math.sin(t * Math.PI * 2.0) * 15 + Math.sin(t * Math.PI * 6.2) * 6 + Math.sin(t * Math.PI * 13) * 2.2;
      const py = SCREEN.y + 52 + amp;
      d += (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
    }
    return d;
  })();

  return `<svg class="cutout svg-screen" viewBox="0 0 ${V} ${H}" role="img" aria-label="OLED module showing an oscillating waveform, patch name and four active notes">
  <defs>
    <linearGradient id="${id}-bezel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#31353c"/><stop offset="1" stop-color="#14161a"/>
    </linearGradient>
    <linearGradient id="${id}-glass" x1="0" y1="0" x2=".9" y2="1">
      <stop offset="0" stop-color="#0e1417"/><stop offset=".55" stop-color="#080b0d"/><stop offset="1" stop-color="#101a14"/>
    </linearGradient>
    <linearGradient id="${id}-sheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".16"/>
      <stop offset=".42" stop-color="#fff" stop-opacity=".02"/>
      <stop offset=".5" stop-color="#fff" stop-opacity=".09"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="${id}-clip"><rect x="${SCREEN.x}" y="${SCREEN.y}" width="${SCREEN.w}" height="${SCREEN.h}" rx="${SCREEN.r}"/></clipPath>
  </defs>
  <path d="${rr(x, y, w, h, 12)}" fill="url(#${id}-bezel)"/>
  <path d="${rr(x + 1, y + 1, w - 2, h - 2, 11)}" fill="none" stroke="#4a4f57" stroke-opacity=".6"/>
  <rect x="${SCREEN.x}" y="${SCREEN.y}" width="${SCREEN.w}" height="${SCREEN.h}" rx="${SCREEN.r}" fill="url(#${id}-glass)"/>
  <g clip-path="url(#${id}-clip)">
    <path d="${wave}" fill="none" stroke="var(--lime-bright)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>
    <path d="${wave}" fill="none" stroke="var(--lime)" stroke-width="4.4" stroke-opacity=".16" stroke-linecap="round"/>
    <rect x="${SCREEN.x}" y="${SCREEN.y}" width="${SCREEN.w}" height="${SCREEN.h}" fill="url(#${id}-sheen)"/>
  </g>
  <g font-family="var(--mono)" fill="var(--lime)" opacity=".92">
    <text x="${SCREEN.x + 12}" y="${SCREEN.y + 22}" font-size="11" letter-spacing="1.6">F6 · POLY</text>
    <text x="${SCREEN.x + SCREEN.w - 12}" y="${SCREEN.y + 22}" font-size="10" text-anchor="end" fill-opacity=".6">CH 1</text>
    <text x="${SCREEN.x + 12}" y="${SCREEN.y + SCREEN.h - 12}" font-size="10.5" letter-spacing="1.2" fill-opacity=".85">C4 E4 G4 B4</text>
    <text x="${SCREEN.x + SCREEN.w - 12}" y="${SCREEN.y + SCREEN.h - 12}" font-size="10" text-anchor="end" fill-opacity=".6">120 BPM</text>
  </g>
  <g fill="#3b4149">
    <rect x="${x + 18}" y="${y + h - 4}" width="64" height="12" rx="2"/>
    <g stroke="var(--plate-accent)" stroke-opacity=".5" stroke-width="1.1">
      ${Array.from({ length: 8 }, (_, i) => `<path d="M${x + 22 + i * 7.6} ${y + h + 1}v6"/>`).join('')}
    </g>
  </g>
</svg>`;
}

/* ---------- layer 4: encoder knobs ---------- */

export function encoders({ id = 'e' } = {}) {
  const knob = (cx, cy, r, rot) => {
    const ticks = Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      const r1 = r * 0.99, r2 = r * 1.07;
      return `<path d="M${(cx + Math.cos(a) * r1).toFixed(1)} ${(cy + Math.sin(a) * r1).toFixed(1)}L${(cx + Math.cos(a) * r2).toFixed(1)} ${(cy + Math.sin(a) * r2).toFixed(1)}" stroke="#7b828b" stroke-width="1.1" stroke-opacity=".6"/>`;
    }).join('');
    const ind = `
      <g transform="rotate(${rot} ${cx} ${cy})">
        <path d="M${cx} ${cy - r * 0.16}V${cy - r * 0.78}" stroke="var(--lime)" stroke-width="3.4" stroke-linecap="round"/>
      </g>`;
    return `
    <g>
      ${ticks}
      <circle cx="${cx}" cy="${cy}" r="${r * 0.94}" fill="#0f1113" opacity=".22"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.9}" fill="url(#${id}-side)"/>
      <circle cx="${cx}" cy="${cy - r * 0.02}" r="${r * 0.74}" fill="url(#${id}-top)"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.74}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>
      ${ind}
    </g>`;
  };

  const masterTicks = Array.from({ length: 18 }, (_, i) => {
    const a = -Math.PI * 0.86 + (i / 17) * Math.PI * 1.72;
    const r1 = MASTER.r + 5, r2 = MASTER.r + (i % 3 === 0 ? 15 : 9);
    return `<path d="M${(MASTER.x + Math.cos(a) * r1).toFixed(1)} ${(MASTER.y + Math.sin(a) * r1).toFixed(1)}L${(MASTER.x + Math.cos(a) * r2).toFixed(1)} ${(MASTER.y + Math.sin(a) * r2).toFixed(1)}" stroke="#6f757e" stroke-width="${i % 4 === 0 ? 2.2 : 1.3}" stroke-opacity=".8" stroke-linecap="round"/>`;
  }).join('');

  return `<svg class="cutout svg-knobs" viewBox="0 0 ${V} ${H}" role="img" aria-label="Three aluminium encoders and a large master volume knob with printed tick ring">
  <defs>
    <linearGradient id="${id}-side" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9aa1aa"/><stop offset=".55" stop-color="#5c626b"/><stop offset="1" stop-color="#7f858e"/>
    </linearGradient>
    <radialGradient id="${id}-top" cx=".36" cy=".26" r=".85">
      <stop offset="0" stop-color="#f4f6f8"/><stop offset=".55" stop-color="#c8cdd4"/><stop offset="1" stop-color="#a1a8b1"/>
    </radialGradient>
  </defs>
  ${knob(KNOBS[0][0], KNOBS[0][1], 37, -40)}
  ${knob(KNOBS[1][0], KNOBS[1][1], 37, 25)}
  ${knob(KNOBS[2][0], KNOBS[2][1], 37, 118)}

  ${masterTicks}
  ${knob(MASTER.x, MASTER.y, 62, -18)}
  <text x="${MASTER.x}" y="${MASTER.y + MASTER.r + 42}" text-anchor="middle" font-family="var(--mono)" font-size="9.5" letter-spacing="2" fill="var(--plate-ink)" fill-opacity=".5">MASTER</text>
</svg>`;
}

/* ---------- layer 5: main PCB ---------- */

export function pcb({ id = 'b' } = {}) {
  const traces = [
    'M120 120C120 160 150 170 190 176L300 186C340 190 340 214 372 218L520 226',
    'M120 150C160 150 176 128 214 124L330 110C372 106 380 96 420 94',
    'M430 118C430 170 470 190 520 200L660 214C700 218 706 240 748 244',
    'M300 330C340 330 352 300 392 292L520 270C560 264 566 246 606 242',
    'M120 400C160 396 180 420 224 420L420 416C460 416 476 432 520 436',
    'M540 436C580 436 596 470 640 470L880 470',
    'M650 118C650 180 690 214 726 232',
    'M872 208C872 240 840 246 812 258L752 258',
    'M200 120C200 200 230 240 290 300L330 380',
    'M420 500C470 500 486 470 530 462L700 452'
  ].map((d) => `<path d="${d}" fill="none" stroke="var(--plate-accent)" stroke-opacity=".42" stroke-width="1.6"/>`).join('');

  const pads = [];
  const padAt = (x, y) => `<circle cx="${x}" cy="${y}" r="6.4" fill="var(--lime)" fill-opacity=".85"/><circle cx="${x}" cy="${y}" r="2.4" fill="#0d0f11"/>`;
  [[120, 120], [120, 150], [120, 400], [200, 120], [420, 94], [520, 226], [520, 436], [640, 470], [880, 470], [330, 380], [700, 452]].forEach(([x, y]) => pads.push(padAt(x, y)));

  const chips = [
    { x: 560, y: 110, w: 118, h: 74, l: 'DSP', s: 'TS-06 · 380 MHz' },
    { x: 214, y: 200, w: 92, h: 58, l: 'CODEC', s: '24/96' },
    { x: 596, y: 330, w: 70, h: 46, l: 'USB-C', s: '' }
  ].map((c) => `
    <g>
      <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="3" fill="#23262b" stroke="#3d424a" stroke-width="1"/>
      <rect x="${c.x + 3}" y="${c.y + 3}" width="${c.w - 6}" height="${c.h - 6}" rx="2" fill="none" stroke="#4b515a" stroke-opacity=".6"/>
      <text x="${c.x + 9}" y="${c.y + 22}" font-family="var(--mono)" font-size="10.5" fill="var(--on-dark)" fill-opacity=".8" letter-spacing="1">${c.l}</text>
      ${c.s ? `<text x="${c.x + 9}" y="${c.y + 38}" font-family="var(--mono)" font-size="8" fill="var(--on-dark)" fill-opacity=".4">${c.s}</text>` : ''}
      ${Array.from({ length: Math.floor(c.w / 12) }, (_, i) =>
        `<rect x="${c.x + 6 + i * 12}" y="${c.y + c.h}" width="5" height="6" fill="#9aa0a8" opacity=".65"/>
         <rect x="${c.x + 6 + i * 12}" y="${c.y - 6}" width="5" height="6" fill="#9aa0a8" opacity=".65"/>`).join('')}
    </g>`).join('');

  return `<svg class="cutout svg-pcb" viewBox="0 0 ${V} ${H}" role="img" aria-label="Main circuit board with copper traces, DSP and codec chips and solder pads">
  <defs>
    <linearGradient id="${id}-board" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1c2026"/><stop offset=".5" stop-color="#15181c"/><stop offset="1" stop-color="#1f242a"/>
    </linearGradient>
    <clipPath id="${id}-board-clip"><path d="${rr(24, 40, 952, 486, 22)}"/></clipPath>
  </defs>
  <path d="${rr(24, 40, 952, 486, 22)}" fill="url(#${id}-board)"/>
  <g clip-path="url(#${id}-board-clip)">
    <path d="${rr(38, 54, 924, 458, 16)}" fill="none" stroke="#3a4049" stroke-opacity=".7" stroke-width="1.2"/>
    ${traces}
    ${chips}
    <g fill="none" stroke="#2c323a" stroke-width="1">
      ${Array.from({ length: 9 }, (_, i) => `<circle cx="120" cy="${330 + i * 0}" r="0"/>`).join('')}
    </g>
    <text x="944" y="512" text-anchor="end" font-family="var(--mono)" font-size="9" fill="var(--on-dark)" fill-opacity=".3" letter-spacing="1.6">TS-06 · REV C · 2026</text>
    <text x="52" y="78" font-family="var(--mono)" font-size="9" fill="var(--on-dark)" fill-opacity=".32" letter-spacing="1.4">MAIN BOARD</text>
  </g>
  ${pads.join('')}
  <g fill="none" stroke="#4a505a" stroke-width="1.4">
    ${[[20, 20], [980, 20], [20, 540], [980, 540]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join('')}
  </g>
</svg>`;
}

/* ---------- layer 6: cell + speaker ---------- */

export function power({ id = 'w' } = {}) {
  const cx = GRILLE.x + GRILLE.w / 2, cy = GRILLE.y + GRILLE.h / 2;
  return `<svg class="cutout svg-power" viewBox="0 0 ${V} ${H}" role="img" aria-label="Lithium cell and the speaker driver that sit beneath the plate">
  <defs>
    <linearGradient id="${id}-cell" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a5058"/><stop offset=".32" stop-color="#2b3036"/><stop offset=".7" stop-color="#181b1f"/><stop offset="1" stop-color="#343940"/>
    </linearGradient>
    <linearGradient id="${id}-cap" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#b8bec6"/><stop offset=".5" stop-color="#e2e6ea"/><stop offset="1" stop-color="#9aa1a9"/>
    </linearGradient>
    <radialGradient id="${id}-cone" cx=".42" cy=".36" r=".78">
      <stop offset="0" stop-color="#5b626b"/><stop offset=".55" stop-color="#33383e"/><stop offset="1" stop-color="#1b1e22"/>
    </radialGradient>
    <radialGradient id="${id}-dome" cx=".38" cy=".3" r=".8">
      <stop offset="0" stop-color="#cfd5db"/><stop offset=".65" stop-color="#8d949c"/><stop offset="1" stop-color="#5f656d"/>
    </radialGradient>
    <pattern id="${id}-hatch2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <path d="M0 0V6" stroke="#1b2408" stroke-opacity=".35" stroke-width="1"/>
    </pattern>
  </defs>

  <g>
    <rect x="${CELL.x}" y="${CELL.y}" width="${CELL.w}" height="${CELL.h}" rx="${CELL.r}" fill="url(#${id}-cell)"/>
    <rect x="${CELL.x + 6}" y="${CELL.y + 6}" width="${CELL.w - 12}" height="${CELL.h * .64}" rx="${CELL.r - 6}" fill="#fff" fill-opacity=".05"/>
    <rect x="${CELL.x + 74}" y="${CELL.y}" width="86" height="${CELL.h}" fill="var(--lime)" fill-opacity=".9"/>
    <rect x="${CELL.x + 74}" y="${CELL.y}" width="86" height="${CELL.h}" fill="url(#${id}-hatch2)" fill-opacity=".25"/>
    <text x="${CELL.x + 117}" y="${CELL.y + 33}" text-anchor="middle" font-family="var(--mono)" font-size="11" fill="#26340b" letter-spacing="1.4" font-weight="700">2600 mAh</text>
    <text x="${CELL.x + 117}" y="${CELL.y + 46}" text-anchor="middle" font-family="var(--mono)" font-size="7.6" fill="#26340b" fill-opacity=".72" letter-spacing="1">3.7 V · Li-ion</text>
    <rect x="${CELL.x + CELL.w - 12}" y="${CELL.y + 16}" width="16" height="${CELL.h - 32}" rx="6" fill="url(#${id}-cap)"/>
    <path d="M${CELL.x + CELL.w + 2} ${CELL.y + CELL.h / 2 - 5}h12a5 5 0 0 1 0 10h-12" fill="none" stroke="#b9bfc7" stroke-width="3"/>
    <path d="M${CELL.x + CELL.w + 9} ${CELL.y + CELL.h / 2 - 4}v8" stroke="#6d737b" stroke-width="1.6"/>
  </g>

  <g>
    <rect x="${cx - 74}" y="${cy - 30}" width="148" height="78" rx="8" fill="#1b1e23"/>
    <rect x="${cx - 74}" y="${cy - 30}" width="148" height="78" rx="8" fill="none" stroke="#464c55" stroke-opacity=".6"/>
    <circle cx="${cx}" cy="${cy}" r="64" fill="#2a2e34"/>
    <circle cx="${cx}" cy="${cy}" r="64" fill="none" stroke="#a7aeb6" stroke-opacity=".55" stroke-width="2.6"/>
    <circle cx="${cx}" cy="${cy}" r="56" fill="url(#${id}-cone)"/>
    ${Array.from({ length: 60 }, (_, i) => {
      const ring = i < 24 ? 49 : 38;
      const n = i < 24 ? 24 : 20;
      const k = i < 24 ? i : i - 24;
      const a = (k / n) * Math.PI * 2 + (i < 24 ? 0 : 0.16);
      return `<circle cx="${(cx + Math.cos(a) * ring).toFixed(1)}" cy="${(cy + Math.sin(a) * ring).toFixed(1)}" r="1.9" fill="#0f1216" fill-opacity=".55"/>`;
    }).join('')}
    <circle cx="${cx}" cy="${cy}" r="27" fill="url(#${id}-dome)"/>
    <circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="#5c626a" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${cy}" r="8" fill="#31363c"/>
    ${[0, 1, 2, 3].map((i) => {
      const a = Math.PI / 4 + i * Math.PI / 2;
      return `<circle cx="${(cx + Math.cos(a) * 58).toFixed(1)}" cy="${(cy + Math.sin(a) * 58).toFixed(1)}" r="4.4" fill="#b7bdc5"/><circle cx="${(cx + Math.cos(a) * 58).toFixed(1)}" cy="${(cy + Math.sin(a) * 58).toFixed(1)}" r="2.6" fill="#5c626a"/>`;
    }).join('')}
    <text x="${cx}" y="${cy + 82}" text-anchor="middle" font-family="var(--mono)" font-size="8.6" letter-spacing="1.8" fill="var(--on-dark)" fill-opacity=".4">40 mm · 8 Ω</text>
  </g>
</svg>`;
}

/* ---------- stage assembly ---------- */

export const BOX = {
  plate: { x: -6, y: -6, w: 1012, h: 572 },
  keys: { x: 36, y: 302, w: 616, h: 134 },
  screen: { x: 32, y: 30, w: 326, h: 184 },
  encoders: { x: 376, y: 58, w: 592, h: 212 },
  pcb: { x: 12, y: 28, w: 980, h: 514 },
  power: { x: 678, y: 288, w: 300, h: 214 }
};

export const LAYERS = [
  { key: 'pcb', name: 'Main board', note: 'TS-06 rev C', build: pcb, from: { x: 0, y: 112, rz: -0.8, rx: 3, s: 1 }, shadow: .30 },
  { key: 'power', name: 'Cell + driver', note: '2600 mAh · 40 mm', build: power, from: { x: 0, y: 168, rz: 1.2, rx: 4, s: 1 }, shadow: .30 },
  { key: 'encoders', name: 'Encoders', note: '3 + master', build: encoders, from: { x: 0, y: 46, rz: 1.6, rx: 6, s: 1 }, shadow: .26 },
  { key: 'screen', name: 'OLED', note: '2.4 in · 128 × 64', build: screen, from: { x: 0, y: -18, rz: -1.4, rx: 8, s: 1 }, shadow: .26 },
  { key: 'keys', name: 'Keycaps', note: '16 pads · PBT', build: keycaps, from: { x: 0, y: -84, rz: 1, rx: 10, s: 1 }, shadow: .24 },
  { key: 'plate', name: 'Top plate', note: '6063 anodised', build: plate, from: { x: 340, y: -244, rz: -9, rx: 44, s: .52 }, shadow: .40 }
];

export function stageMarkup() {
  // DOM order runs bottom layer to top: the plate paints last, over everything,
  // so the assembled state reads as one closed instrument.
  return LAYERS.map((L) => {
    const b = BOX[L.key];
    const svg = L.build({ id: 'l-' + L.key }).replace('viewBox="0 0 1000 560"', `viewBox="${b.x} ${b.y} ${b.w} ${b.h}"`);
    return `
      <div class="layer" data-layer="${L.key}"
        style="--sh:${L.shadow};left:${(b.x / 10).toFixed(2)}%;top:${(b.y / 5.6).toFixed(2)}%;width:${(b.w / 10).toFixed(2)}%;height:${(b.h / 5.6).toFixed(2)}%">
        <div class="layer-in">${svg}</div>
      </div>`;
  }).join('');
}

export function mountStage(el) {
  if (!el || el.dataset.mounted) return;
  el.innerHTML = `<div class="deck">${stageMarkup()}</div>
    <div class="stage-floor" aria-hidden="true"></div>`;
  el.dataset.mounted = '1';
}
