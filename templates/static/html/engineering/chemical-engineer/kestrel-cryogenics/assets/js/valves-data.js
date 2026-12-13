/* ==========================================================================
   KESTREL CRYOGENICS — valve register artwork + unit data
   16 transparent SVG cutouts, drawn as line art with no backing plate.
   ========================================================================== */

const L = 'rgba(207,227,239,0.92)';
const LT = 'rgba(207,227,239,0.4)';
const F = 'rgba(233,242,249,0.05)';
const C = '#06B6D4';
const A = '#F59E0B';

const svg = (inner) => `<svg viewBox="0 0 260 230" fill="none" aria-hidden="true" focusable="false">${inner}</svg>`;

/* shared fragments */
const centerline = (y = 118) =>
  `<line x1="6" y1="${y}" x2="254" y2="${y}" stroke="${LT}" stroke-width="0.8" stroke-dasharray="14 6 3 6"/>`;

const boltRing = (cx, cy, r, n = 6, color = LT) => {
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    out += `<circle cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}" r="2.1" stroke="${color}" stroke-width="1"/>`;
  }
  return out;
};

/* ------------------------------------------------------------------ globe */
function globe({ dn = 50, angle = false, bonnet = 'long', wheel = 'spoke' }) {
  const s = 0.44 + Math.min(dn, 300) / 300 * 1.18; // body scale
  const bh = 34 * s;
  const bw = 34 * s;
  const cy = 122;

  const wheelArt = (cx, cyw, rx) => (wheel === 'solid'
    ? `<ellipse cx="${cx}" cy="${cyw}" rx="${rx}" ry="${rx * 0.21}" fill="${F}" stroke="${A}" stroke-width="1.8"/>
       <ellipse cx="${cx}" cy="${cyw}" rx="${rx * 0.55}" ry="${rx * 0.11}" stroke="${A}" stroke-width="1.1" opacity="0.7"/>`
    : `<ellipse cx="${cx}" cy="${cyw}" rx="${rx}" ry="${rx * 0.22}" fill="none" stroke="${A}" stroke-width="1.9"/>
       <line x1="${cx - rx}" y1="${cyw}" x2="${cx + rx}" y2="${cyw}" stroke="${A}" stroke-width="1.6"/>
       <line x1="${cx}" y1="${cyw - rx * 0.22}" x2="${cx}" y2="${cyw + rx * 0.22}" stroke="${A}" stroke-width="1.6"/>
       <circle cx="${cx}" cy="${cyw}" r="3.4" fill="${F}" stroke="${A}" stroke-width="1.3"/>`);

  if (angle) {
    // inlet horizontal from the left, outlet vertical upward, bonnet at 45° to the body
    const outletX = 138;
    return svg(`
      <line x1="6" y1="${cy}" x2="254" y2="${cy}" stroke="${LT}" stroke-width="0.8" stroke-dasharray="14 6 3 6"/>
      <rect x="10" y="${cy - 7}" width="${outletX - 10 - bw + 6}" height="14" fill="${F}" stroke="${L}" stroke-width="1.6"/>
      <rect x="8" y="${cy - 15}" width="10" height="30" fill="${F}" stroke="${L}" stroke-width="1.4"/>
      ${boltRing(13, cy, 13, 4)}
      <circle cx="${outletX}" cy="${cy}" r="${bh + 14}" fill="${F}" stroke="${L}" stroke-width="2"/>
      <path d="M${outletX} ${cy - bh - 14} V${cy - 74}" stroke="${L}" stroke-width="9"/>
      <path d="M${outletX} ${cy - bh - 14} V${cy - 74}" stroke="${F}" stroke-width="5"/>
      <rect x="${outletX - 11}" y="${cy - 86}" width="22" height="7" fill="${F}" stroke="${L}" stroke-width="1.3"/>
      <rect x="${outletX - 18}" y="${cy - 100}" width="36" height="14" fill="${F}" stroke="${L}" stroke-width="1.4"/>
      ${boltRing(outletX, cy - 93, 12, 4)}
      <path d="M${outletX} ${cy + bh + 6} a${bh} ${bh} 0 0 1 ${-bh * 0.9} ${-bh * 0.55}" stroke="${C}" stroke-width="2" opacity="0.9"/>
      <line x1="${outletX}" y1="${cy}" x2="92" y2="${cy - 40}" stroke="${L}" stroke-width="4"/>
      <line x1="92" y1="${cy - 40}" x2="92" y2="${cy - 50}" stroke="${L}" stroke-width="3"/>
      <g transform="rotate(-45 92 ${cy - 54})">${wheelArt(92, cy - 54, 26)}</g>
    `);
  }

  const leftEdge = 140 - bw - 4;
  const rightEdge = 140 + bw + 4;
  const pipeH = 12 + 6 * s;
  return svg(`
    ${centerline(cy)}
    <rect x="8" y="${cy - pipeH / 2}" width="${leftEdge - 8}" height="${pipeH}" fill="${F}" stroke="${L}" stroke-width="1.6"/>
    <rect x="${rightEdge}" y="${cy - pipeH / 2}" width="${252 - rightEdge}" height="${pipeH}" fill="${F}" stroke="${L}" stroke-width="1.6"/>
    <rect x="10" y="${cy - pipeH / 2 - 5}" width="10" height="${pipeH + 10}" fill="${F}" stroke="${L}" stroke-width="1.4"/>
    <rect x="240" y="${cy - pipeH / 2 - 5}" width="10" height="${pipeH + 10}" fill="${F}" stroke="${L}" stroke-width="1.4"/>
    ${boltRing(15, cy, pipeH / 2 + 6, 6)}
    ${boltRing(245, cy, pipeH / 2 + 6, 6)}
    <path d="M${140 - bw} ${cy - bh + 6} C${140 - bw + 4} ${cy - bh - 16} ${140 + bw - 4} ${cy - bh - 16} ${140 + bw} ${cy - bh + 6}
             L${140 + bw} ${cy + bh - 6} C${140 + bw - 4} ${cy + bh + 16} ${140 - bw + 4} ${cy + bh + 16} ${140 - bw} ${cy + bh - 6}Z"
          fill="${F}" stroke="${L}" stroke-width="2"/>
    <path d="M${140 - bw + 10} ${cy + bh - 2} h${bw * 2 - 20}" stroke="${C}" stroke-width="2" opacity="0.9"/>
    <rect x="${140 - bw * 0.42}" y="${cy - bh - 20}" width="${bw * 0.84}" height="22" fill="${F}" stroke="${L}" stroke-width="1.6"/>
    <rect x="${140 - bw * 0.56}" y="${cy - bh - 26}" width="${bw * 1.12}" height="7" fill="${F}" stroke="${L}" stroke-width="1.3"/>
    <line x1="140" y1="${cy - bh - 26}" x2="140" y2="${bonnet === 'long' ? 48 : 66}" stroke="${L}" stroke-width="4"/>
    <line x1="140" y1="${cy - bh - 26}" x2="140" y2="${bonnet === 'long' ? 48 : 66}" stroke="${LT}" stroke-width="1.3"/>
    ${bonnet === 'long' ? `<line x1="128" y1="${cy - bh - 24}" x2="128" y2="62" stroke="${LT}" stroke-width="0.9" stroke-dasharray="3 3"/><line x1="152" y1="${cy - bh - 24}" x2="152" y2="62" stroke="${LT}" stroke-width="0.9" stroke-dasharray="3 3"/>` : ''}
    ${wheelArt(140, bonnet === 'long' ? 44 : 62, bonnet === 'long' ? 22 + 10 * s : 18 + 8 * s)}
  `);
}

/* ------------------------------------------------------------------ butterfly */
function butterfly({ dn = 150, actuator = 'lever' }) {
  const r = 30 + Math.min(dn, 300) / 300 * 30;
  const cy = 122;
  const act = actuator === 'lever'
    ? `<line x1="130" y1="${cy - r - 14}" x2="130" y2="${cy - r + 6}" stroke="${L}" stroke-width="4"/>
       <line x1="130" y1="${cy - r - 12}" x2="196" y2="${cy - r - 30}" stroke="${A}" stroke-width="4"/>
       <rect x="192" y="${cy - r - 38}" width="18" height="16" rx="2" fill="${F}" stroke="${A}" stroke-width="1.6"/>`
    : `<rect x="100" y="${cy - r - 62}" width="60" height="48" rx="2" fill="${F}" stroke="${L}" stroke-width="1.8"/>
       <rect x="108" y="${cy - r - 54}" width="44" height="20" fill="none" stroke="${LT}" stroke-width="1"/>
       <circle cx="116" cy="${cy - r - 44}" r="3" fill="${C}"/>
       <circle cx="116" cy="${cy - r - 26}" r="3" fill="${A}"/>
       <line x1="140" y1="${cy - r - 44}" x2="148" y2="${cy - r - 44}" stroke="${LT}" stroke-width="1"/>
       <line x1="140" y1="${cy - r - 26}" x2="148" y2="${cy - r - 26}" stroke="${LT}" stroke-width="1"/>
       <line x1="130" y1="${cy - r - 14}" x2="130" y2="${cy - r + 4}" stroke="${L}" stroke-width="5"/>`;
  const ears = [0, 1, 2, 3].map((i) => {
    const a = Math.PI / 4 + i * Math.PI / 2;
    const cx = 130 + Math.cos(a) * (r + 9);
    const cyy = cy + Math.sin(a) * (r + 9);
    return `<circle cx="${cx.toFixed(1)}" cy="${cyy.toFixed(1)}" r="6.5" fill="${F}" stroke="${L}" stroke-width="1.4"/>`;
  }).join('');
  return svg(`
    ${centerline(cy)}
    <rect x="28" y="${cy - r - 20}" width="14" height="${r * 2 + 40}" fill="${F}" stroke="${L}" stroke-width="1.6"/>
    <rect x="218" y="${cy - r - 20}" width="14" height="${r * 2 + 40}" fill="${F}" stroke="${L}" stroke-width="1.6"/>
    ${boltRing(35, cy, r + 8, 8)}
    ${boltRing(225, cy, r + 8, 8)}
    <circle cx="130" cy="${cy}" r="${r + 12}" fill="${F}" stroke="${L}" stroke-width="2"/>
    ${ears}
    <circle cx="130" cy="${cy}" r="${r - 2}" fill="none" stroke="${LT}" stroke-width="1"/>
    <path d="M${130 - r * 0.74} ${cy - r * 0.67} A${r} ${r} 0 0 1 ${130 + r * 0.74} ${cy - r * 0.67}" stroke="${C}" stroke-width="2" opacity="0.85"/>
    <ellipse cx="130" cy="${cy}" rx="${r * 0.26}" ry="${r * 0.94}" fill="${F}" stroke="${L}" stroke-width="1.6" transform="rotate(24 130 ${cy})"/>
    <line x1="112" y1="${cy - r * 0.84}" x2="148" y2="${cy + r * 0.84}" stroke="${A}" stroke-width="1.5" opacity="0.85"/>
    <line x1="130" y1="${cy - r - 6}" x2="130" y2="${cy + r + 4}" stroke="${L}" stroke-width="2.2"/>
    ${act}
  `);
}

/* ------------------------------------------------------------------ bellows */
function bellows({ dn = 40, strokes = 7, travel = 18 }) {
  const cy = 118;
  const top = 44;
  const bot = 194;
  const h = bot - top;
  const step = h / (strokes + 1);
  let arcs = '';
  for (let i = 0; i < strokes; i++) {
    const y = top + step * (i + 0.6);
    arcs += `<path d="M112 ${y} q18 ${step * 0.62} 36 0" stroke="${L}" stroke-width="1.6"/>`;
    arcs += `<path d="M112 ${y + step * 0.3} q18 ${step * 0.62} 36 0" stroke="${LT}" stroke-width="0.9" opacity="0.7"/>`;
  }
  return svg(`
    <line x1="130" y1="10" x2="130" y2="220" stroke="${LT}" stroke-width="0.8" stroke-dasharray="14 6 3 6"/>
    <rect x="96" y="${top - 12}" width="68" height="12" fill="${F}" stroke="${L}" stroke-width="1.6"/>
    <rect x="96" y="${bot}" width="68" height="12" fill="${F}" stroke="${L}" stroke-width="1.6"/>
    <rect x="118" y="${top - 30}" width="24" height="18" fill="${F}" stroke="${L}" stroke-width="1.4"/>
    <rect x="118" y="${bot + 12}" width="24" height="20" fill="${F}" stroke="${L}" stroke-width="1.4"/>
    ${arcs}
    <line x1="112" y1="${top}" x2="112" y2="${bot}" stroke="${L}" stroke-width="1.2"/>
    <line x1="148" y1="${top}" x2="148" y2="${bot}" stroke="${L}" stroke-width="1.2"/>
    <line x1="104" y1="${top + 9}" x2="156" y2="${top + 9}" stroke="${C}" stroke-width="1.6" opacity="0.9"/>
    <line x1="104" y1="${bot - 9}" x2="156" y2="${bot - 9}" stroke="${C}" stroke-width="1.6" opacity="0.9"/>
    <path d="M160 ${top + 6} h14 v${h - 12} h-14" stroke="${LT}" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="170" y="${cy}" fill="${LT}" font-family="monospace" font-size="9" transform="rotate(90 170 ${cy})">±${travel} mm</text>
  `);
}

/* ------------------------------------------------------------------ dewar */
function dewar({ litres = 35, horizontal = false }) {
  if (horizontal) {
    return svg(`
      ${centerline(120)}
      <rect x="34" y="84" width="170" height="72" rx="34" fill="${F}" stroke="${L}" stroke-width="2"/>
      <rect x="18" y="96" width="22" height="48" fill="${F}" stroke="${L}" stroke-width="1.4"/>
      <rect x="196" y="96" width="30" height="48" fill="${F}" stroke="${L}" stroke-width="1.4"/>
      <line x1="60" y1="88" x2="60" y2="152" stroke="${LT}" stroke-width="1"/>
      <line x1="178" y1="88" x2="178" y2="152" stroke="${LT}" stroke-width="1"/>
      <rect x="112" y="58" width="26" height="28" fill="${F}" stroke="${L}" stroke-width="1.4"/>
      <ellipse cx="125" cy="56" rx="19" ry="4.5" fill="${F}" stroke="${A}" stroke-width="1.6"/>
      <path d="M70 156 v18 M186 156 v18" stroke="${L}" stroke-width="3"/>
      <rect x="60" y="172" width="130" height="7" fill="${F}" stroke="${L}" stroke-width="1.4"/>
      <line x1="46" y1="138" x2="192" y2="138" stroke="${C}" stroke-width="1.8" opacity="0.9"/>
      <rect x="80" y="100" width="66" height="26" fill="none" stroke="${LT}" stroke-width="0.9"/>
      <text x="88" y="117" fill="${LT}" font-family="monospace" font-size="10">${litres} L</text>
    `);
  }
  return svg(`
    <line x1="130" y1="8" x2="130" y2="222" stroke="${LT}" stroke-width="0.8" stroke-dasharray="14 6 3 6"/>
    <rect x="82" y="66" width="96" height="120" rx="26" fill="${F}" stroke="${L}" stroke-width="2"/>
    <rect x="114" y="38" width="32" height="30" fill="${F}" stroke="${L}" stroke-width="1.4"/>
    <rect x="108" y="30" width="44" height="10" fill="${F}" stroke="${A}" stroke-width="1.6"/>
    <ellipse cx="130" cy="30" rx="22" ry="4" fill="none" stroke="${A}" stroke-width="1.2" opacity="0.8"/>
    <line x1="86" y1="96" x2="174" y2="96" stroke="${C}" stroke-width="1.7" opacity="0.85"/>
    <line x1="86" y1="156" x2="174" y2="156" stroke="${C}" stroke-width="1.7" opacity="0.85"/>
    <path d="M86 118 h88" stroke="${LT}" stroke-width="1"/>
    <rect x="96" y="106" width="68" height="30" fill="none" stroke="${LT}" stroke-width="0.9"/>
    <text x="102" y="126" fill="${LT}" font-family="monospace" font-size="11">${litres} L</text>
    <path d="M96 186 v14 M164 186 v14" stroke="${L}" stroke-width="3"/>
    <rect x="88" y="200" width="84" height="7" fill="${F}" stroke="${L}" stroke-width="1.4"/>
    <path d="M130 30 c-4 -12 6 -14 2 -24" stroke="${C}" stroke-width="1.3" opacity="0.7" stroke-dasharray="4 4"/>
  `);
}

/* ------------------------------------------------------------------ instrument */
function instrument({ kind = 'level' }) {
  if (kind === 'dual') {
    return svg(`
      ${centerline(126)}
      <circle cx="84" cy="96" r="46" fill="${F}" stroke="${L}" stroke-width="2"/>
      <circle cx="176" cy="96" r="46" fill="${F}" stroke="${L}" stroke-width="2"/>
      ${[84, 176].map((cx) => {
        let ticks = '';
        for (let i = 0; i <= 12; i++) {
          const a = (Math.PI * 0.75) + (Math.PI * 1.5) * (i / 12);
          const x1 = cx + Math.cos(a) * 36, y1 = 96 + Math.sin(a) * 36;
          const x2 = cx + Math.cos(a) * 42, y2 = 96 + Math.sin(a) * 42;
          ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${LT}" stroke-width="1.2"/>`;
        }
        return ticks;
      }).join('')}
      <line x1="84" y1="96" x2="106" y2="72" stroke="${A}" stroke-width="2"/>
      <line x1="176" y1="96" x2="200" y2="88" stroke="${A}" stroke-width="2"/>
      <circle cx="84" cy="96" r="4" fill="${A}"/>
      <circle cx="176" cy="96" r="4" fill="${A}"/>
      <path d="M84 142 v34 M176 142 v34" stroke="${L}" stroke-width="3"/>
      <rect x="52" y="176" width="160" height="10" fill="${F}" stroke="${L}" stroke-width="1.4"/>
      <rect x="60" y="186" width="16" height="26" fill="${F}" stroke="${L}" stroke-width="1.4"/>
      <rect x="188" y="186" width="16" height="26" fill="${F}" stroke="${L}" stroke-width="1.4"/>
      <path d="M64 152 q16 12 32 0 M156 152 q16 12 32 0" stroke="${C}" stroke-width="1.4" opacity="0.8"/>
    `);
  }
  return svg(`
    <line x1="130" y1="8" x2="130" y2="222" stroke="${LT}" stroke-width="0.8" stroke-dasharray="14 6 3 6"/>
    <circle cx="130" cy="88" r="58" fill="${F}" stroke="${L}" stroke-width="2"/>
    <circle cx="130" cy="88" r="50" fill="none" stroke="${LT}" stroke-width="1"/>
    ${(() => { let t = ''; for (let i = 0; i <= 20; i++) { const a = Math.PI * 0.75 + Math.PI * 1.5 * (i / 20); const m = i % 5 === 0; t += `<line x1="${(130 + Math.cos(a) * (m ? 38 : 44)).toFixed(1)}" y1="${(88 + Math.sin(a) * (m ? 38 : 44)).toFixed(1)}" x2="${(130 + Math.cos(a) * 50).toFixed(1)}" y2="${(88 + Math.sin(a) * 50).toFixed(1)}" stroke="${m ? L : LT}" stroke-width="${m ? 1.6 : 1}"/>`; } return t; })()}
    <line x1="130" y1="88" x2="164" y2="58" stroke="${A}" stroke-width="2.2"/>
    <circle cx="130" cy="88" r="4.5" fill="${A}"/>
    <path d="M108 76 a26 26 0 0 1 30 -10" stroke="${C}" stroke-width="2.4" opacity="0.75"/>
    <rect x="122" y="146" width="16" height="28" fill="${F}" stroke="${L}" stroke-width="1.5"/>
    <path d="M130 174 v24" stroke="${L}" stroke-width="2.4"/>
    <rect x="122" y="198" width="16" height="12" fill="${F}" stroke="${L}" stroke-width="1.4"/>
  `);
}

/* ------------------------------------------------------------------ units */
export const UNITS = [
  {
    id: 'gn-15', name: 'Globe valve · GN-15', type: 'globe', dn: 15, bar: 40, temp: -196, weight: 6.4,
    art: globe({ dn: 15, bonnet: 'short', wheel: 'solid' }),
    note: 'Panel-mount globe for instrument impulse lines and sample take-off. Extended bonnet keeps the stuffing box out of the cold zone.',
    specs: [['Bore', 'DN 15'], ['Body', 'CF8M / 316'], ['Seat', 'PCTFE, soft'], ['Pressure', '40 bar'], ['Design temp.', '−196 °C'], ['Ends', 'SW ½″'], ['Cv', '2.4'], ['Weight', '6.4 kg']],
  },
  {
    id: 'gn-50', name: 'Globe valve · GN-50', type: 'globe', dn: 50, bar: 19.6, temp: -196, weight: 18.2,
    art: globe({ dn: 50, bonnet: 'long', wheel: 'spoke' }),
    note: 'The battery workhorse. Long bonnet of 240 mm, live-loaded packing, and a back-seat that lets the packing be renewed in service.',
    specs: [['Bore', 'DN 50'], ['Body', 'CF8M / 316'], ['Seat', 'Stellite, lapped'], ['Pressure', '19.6 bar'], ['Design temp.', '−196 °C'], ['Ends', 'BW Sch 10'], ['Cv', '38'], ['Weight', '18.2 kg']],
  },
  {
    id: 'gn-100', name: 'Globe valve · GN-100', type: 'globe', dn: 100, bar: 19.6, temp: -196, weight: 46,
    art: globe({ dn: 100, bonnet: 'long', wheel: 'spoke' }),
    note: 'Main isolation on the liquid header. Cryogenic extension of 320 mm and a welded bonnet joint, so there is no gasketed path to atmosphere.',
    specs: [['Bore', 'DN 100'], ['Body', 'CF8M / 316'], ['Seat', 'Stellite, lapped'], ['Pressure', '19.6 bar'], ['Design temp.', '−196 °C'], ['Ends', 'BW Sch 40'], ['Cv', '145'], ['Weight', '46 kg']],
  },
  {
    id: 'gn-200', name: 'Globe valve · GN-200', type: 'globe', dn: 200, bar: 19.6, temp: -196, weight: 132,
    art: globe({ dn: 200, bonnet: 'long', wheel: 'spoke' }),
    note: 'Battery limit isolation, gear-operated with a bypass. The body is a single casting, radiographed at the seat pocket before machining.',
    specs: [['Bore', 'DN 200'], ['Body', 'CF8M / 316'], ['Seat', 'Stellite, lapped'], ['Pressure', '19.6 bar'], ['Design temp.', '−196 °C'], ['Ends', 'BW Sch 20'], ['Cv', '520'], ['Weight', '132 kg']],
  },
  {
    id: 'ga-80', name: 'Angle globe · GA-80', type: 'globe', dn: 80, bar: 25, temp: -196, weight: 31,
    art: globe({ dn: 80, angle: true, bonnet: 'long', wheel: 'solid' }),
    note: 'Ninety-degree pattern for the cold-box corner where a straight globe would need an elbow. One weld fewer, one leak path fewer.',
    specs: [['Bore', 'DN 80'], ['Body', 'CF8M / 316'], ['Seat', 'PCTFE, soft'], ['Pressure', '25 bar'], ['Design temp.', '−196 °C'], ['Ends', 'BW Sch 40'], ['Cv', '86'], ['Weight', '31 kg']],
  },
  {
    id: 'bv-50', name: 'Butterfly · BV-50', type: 'butterfly', dn: 50, bar: 16, temp: -196, weight: 9.8,
    art: butterfly({ dn: 50, actuator: 'lever' }),
    note: 'Wafer butterfly for cool-down bypass. Metal seat with a flexible graphite seal; the disc is relieved so it cannot wedge at 77 K.',
    specs: [['Bore', 'DN 50'], ['Body', '316 / CF8M'], ['Disc', '316, relieved'], ['Pressure', '16 bar'], ['Design temp.', '−196 °C'], ['Ends', 'Wafer PN16'], ['Cv', '210'], ['Weight', '9.8 kg']],
  },
  {
    id: 'bv-150', name: 'Butterfly · BV-150', type: 'butterfly', dn: 150, bar: 16, temp: -196, weight: 34,
    art: butterfly({ dn: 150, actuator: 'actuator' }),
    note: 'Pneumatic double-acting wafer for the vapour return. Fail-last position, with a manual override on the actuator top.',
    specs: [['Bore', 'DN 150'], ['Body', '316 / CF8M'], ['Disc', '316, relieved'], ['Pressure', '16 bar'], ['Design temp.', '−196 °C'], ['Ends', 'Wafer PN16'], ['Cv', '1,480'], ['Weight', '34 kg']],
  },
  {
    id: 'bv-300', name: 'Butterfly · BV-300', type: 'butterfly', dn: 300, bar: 10, temp: -196, weight: 88,
    art: butterfly({ dn: 300, actuator: 'actuator' }),
    note: 'Lug-type body for dead-end isolation on the send-out line. Long pattern, so the disc swings clear of the flange face.',
    specs: [['Bore', 'DN 300'], ['Body', '316 / CF8M'], ['Disc', '316, relieved'], ['Pressure', '10 bar'], ['Design temp.', '−196 °C'], ['Ends', 'Lug PN10'], ['Cv', '5,900'], ['Weight', '88 kg']],
  },
  {
    id: 'bl-25', name: 'Bellows seal · BL-25', type: 'bellows', dn: 25, bar: 40, temp: -196, weight: 7.2,
    art: bellows({ dn: 25, strokes: 6, travel: 12 }),
    note: 'Formed bellows with a secondary graphite packing. Zero stem emission by design; the bellows is helium-tested as a sub-assembly.',
    specs: [['Bore', 'DN 25'], ['Bellows', '321, formed'], ['Travel', '±12 mm'], ['Pressure', '40 bar'], ['Cycle life', '50,000'], ['Ends', 'SW 1″'], ['Leak class', 'ISO 15848 A'], ['Weight', '7.2 kg']],
  },
  {
    id: 'bl-80', name: 'Bellows seal · BL-80', type: 'bellows', dn: 80, bar: 25, temp: -196, weight: 24,
    art: bellows({ dn: 80, strokes: 9, travel: 24 }),
    note: 'Nine-convolution bellows for the thermal movement between header and vessel. Rated for the full 24 mm of axial travel without yield.',
    specs: [['Bore', 'DN 80'], ['Bellows', '321, formed'], ['Travel', '±24 mm'], ['Pressure', '25 bar'], ['Cycle life', '35,000'], ['Ends', 'BW Sch 40'], ['Leak class', 'ISO 15848 A'], ['Weight', '24 kg']],
  },
  {
    id: 'bl-40', name: 'Bellows seal · BL-40', type: 'bellows', dn: 40, bar: 40, temp: -196, weight: 11.5,
    art: bellows({ dn: 40, strokes: 12, travel: 32 }),
    note: 'Long-stroke bellows for the pump suction spool, where the cold train moves 30 mm between ambient and operating condition.',
    specs: [['Bore', 'DN 40'], ['Bellows', '321, formed'], ['Travel', '±32 mm'], ['Pressure', '40 bar'], ['Cycle life', '25,000'], ['Ends', 'BW Sch 80'], ['Leak class', 'ISO 15848 A'], ['Weight', '11.5 kg']],
  },
  {
    id: 'dw-10', name: 'Dewar · DW-10', type: 'dewar', dn: 15, bar: 3, temp: -196, weight: 8.6,
    art: dewar({ litres: 10 }),
    note: 'Ten-litre sample dewar for the lab bench. Borosilicate neck, super-insulated wrap, and a loose lid so it vents rather than builds pressure.',
    specs: [['Volume', '10 L'], ['Evaporation', '0.18 L/day'], ['Neck', 'Borosilicate'], ['Pressure', '3 bar'], ['Design temp.', '−196 °C'], ['Static hold', '55 days'], ['Weight empty', '8.6 kg'], ['Standard', 'EN 13458']],
  },
  {
    id: 'dw-35', name: 'Dewar · DW-35', type: 'dewar', dn: 20, bar: 3, temp: -196, weight: 21,
    art: dewar({ litres: 35 }),
    note: 'Thirty-five litre transport dewar with a lockable lid and a foam bumper. The vacuum port is piped to the shoulder so it can be re-evacuated in place.',
    specs: [['Volume', '35 L'], ['Evaporation', '0.42 L/day'], ['Neck', 'Stainless'], ['Pressure', '3 bar'], ['Design temp.', '−196 °C'], ['Static hold', '83 days'], ['Weight empty', '21 kg'], ['Standard', 'EN 13458']],
  },
  {
    id: 'dw-200', name: 'Dewar · DW-200', type: 'dewar', dn: 50, bar: 6, temp: -196, weight: 168,
    art: dewar({ litres: 200, horizontal: true }),
    note: 'Horizontal 200-litre receiver for the vaporiser feed. Twin relief valves, a contents gauge, and a saddle set that allows the shell to contract freely.',
    specs: [['Volume', '200 L'], ['Evaporation', '1.6 L/day'], ['Neck', 'Stainless'], ['Pressure', '6 bar'], ['Design temp.', '−196 °C'], ['Static hold', '125 days'], ['Weight empty', '168 kg'], ['Standard', 'EN 13458']],
  },
  {
    id: 'lg-7', name: 'Level gauge · LG-7', type: 'instrument', dn: 25, bar: 25, temp: -196, weight: 4.8,
    art: instrument({ kind: 'dual' }),
    note: 'Two sapphire-window optical sensors on a single probe. Redundant level signals, ±2 mm, with the lenses purged so frost cannot blind them.',
    specs: [['Function', 'Level, dual'], ['Range', '0–2,400 mm'], ['Accuracy', '±2 mm'], ['Output', '4–20 mA ×2'], ['Pressure', '25 bar'], ['Design temp.', '−196 °C'], ['Window', 'Sapphire'], ['Weight', '4.8 kg']],
  },
  {
    id: 'pg-20', name: 'Pressure gauge · PG-20', type: 'instrument', dn: 15, bar: 40, temp: -196, weight: 2.1,
    art: instrument({ kind: 'dial' }),
    note: 'Glycerine-free cryogenic dial with a stainless Bourdon tube. The window is doubled and the case is vented, so a tube failure does not pressurise the glass.',
    specs: [['Function', 'Pressure'], ['Range', '0–40 bar'], ['Accuracy', '±1.0 %'], ['Dial', '100 mm'], ['Pressure', '40 bar (static)'], ['Design temp.', '−196 °C'], ['Connection', '½″ NPT'], ['Weight', '2.1 kg']],
  },
];

export const TYPES = [
  { key: 'all', label: 'All units' },
  { key: 'globe', label: 'Globe' },
  { key: 'butterfly', label: 'Butterfly' },
  { key: 'bellows', label: 'Bellows' },
  { key: 'dewar', label: 'Dewar' },
  { key: 'instrument', label: 'Instrument' },
];
