/* Meridian Hydrofoil — foil catalogue drawings.
   Sixteen transparent technical cutouts, drawn as SVG from parameters so every
   part is dimensioned rather than decorated. No background rect: the mist of
   the page shows through. */

(function () {
  const INK = '#0B1B2A';
  const INK2 = '#3B5570';
  const TEAL = '#0F766E';
  const CORAL = '#BE123C';

  const f = (n, d = 1) => Number(n).toFixed(d);
  const mm = (n) => n.toLocaleString('en-GB').replace(/,/g, ' ');

  function defs(id, top = '#A6D2DF', bot = '#2F6C86') {
    return `<defs>
      <linearGradient id="w-${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/>
      </linearGradient>
      <linearGradient id="s-${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7FB2C6"/><stop offset="1" stop-color="#1C4053"/>
      </linearGradient>
    </defs>`;
  }

  function arrowHead(x, y, dir) {
    return `<path d="M${f(x)} ${f(y)}l${dir * 5} -2.6v5.2z" fill="${INK2}"/>`;
  }

  function spanDim(x1, x2, y, label) {
    return `<g stroke="${INK2}" stroke-width="0.8">
      <path d="M${f(x1)} ${f(y)}h${f(x2 - x1)}"/>
      <path d="M${f(x1)} ${f(y - 4)}v8M${f(x2)} ${f(y - 4)}v8"/>
      ${arrowHead(x1 + 6, y, 1)}${arrowHead(x2 - 6, y, -1)}
      <text x="${f((x1 + x2) / 2)}" y="${f(y - 5)}" text-anchor="middle" font-family="'Commit Mono',monospace" font-size="7.4" letter-spacing=".06em" fill="${INK2}" stroke="none">${label}</text>
    </g>`;
  }

  function vertDim(x, y1, y2, label, side = 1) {
    return `<g stroke="${INK2}" stroke-width="0.8">
      <path d="M${f(x)} ${f(y1)}v${f(y2 - y1)}"/>
      <path d="M${f(x - 4)} ${f(y1)}h8M${f(x - 4)} ${f(y2)}h8"/>
      <text x="${f(x + side * 6)}" y="${f((y1 + y2) / 2)}" font-family="'Commit Mono',monospace" font-size="7.2" letter-spacing=".06em" fill="${INK2}" stroke="none" text-anchor="${side > 0 ? 'start' : 'end'}">${label}</text>
    </g>`;
  }

  function datum(cx) {
    return `<g>
      <path d="M8 152H312" stroke="${TEAL}" stroke-width="0.9" stroke-dasharray="6 5" opacity=".75"/>
      <text x="10" y="148" font-family="'Commit Mono',monospace" font-size="6.6" letter-spacing=".16em" fill="${TEAL}">WATERLINE</text>
      <path d="M${f(cx)} 24v118" stroke="${INK2}" stroke-width="0.5" stroke-dasharray="2 4" opacity=".35"/>
    </g>`;
  }

  /* ------------------------------------------------------------ T-foils */
  function tfoilSVG(it) {
    const { id, span } = it;
    const cx = 160, wy = 96;
    const hs = 34 + (span / 6200) * 108;
    const p = it.params || {};
    const tipLift = p.tips === 'down' ? 13 : p.tips === 'up' ? -16 : p.tips === 'box' ? -8 : p.tips === 'split' ? -2 : 0;
    const tipY = wy + tipLift;
    const wl = (y) => y;

    let wing = `<path d="M${f(cx - hs)} ${f(tipY)}
      Q${f(cx - hs * 0.55)} ${f(wy - 3)} ${f(cx)} ${f(wy)}
      Q${f(cx + hs * 0.55)} ${f(wy - 3)} ${f(cx + hs)} ${f(tipY)}
      L${f(cx + hs)} ${f(tipY + 9)}
      Q${f(cx + hs * 0.5)} ${f(wy + 11)} ${f(cx)} ${f(wy + 9)}
      Q${f(cx - hs * 0.5)} ${f(wy + 11)} ${f(cx - hs)} ${f(tipY + 9)} Z"
      fill="url(#w-${id})" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/>`;

    wing += `<path d="M${f(cx - hs + 4)} ${f(tipY + 1)}
      Q${f(cx - hs * 0.55)} ${f(wy - 1)} ${f(cx)} ${f(wy + 1)}
      Q${f(cx + hs * 0.55)} ${f(wy - 1)} ${f(cx + hs - 4)} ${f(tipY + 1)}"
      fill="none" stroke="#DFF7F5" stroke-width="1.1" opacity=".55"/>`;

    if (p.tips === 'box') {
      wing += `<path d="M${f(cx - hs)} ${f(tipY)}v-26h13v26M${f(cx + hs)} ${f(tipY)}v-26h-13v26" fill="none" stroke="${INK}" stroke-width="1.1"/>`;
    } else if (p.tips === 'up' || p.tips === 'down') {
      wing += `<path d="M${f(cx - hs)} ${f(tipY)}l-7 ${f(p.tips === 'up' ? -15 : 15)}M${f(cx + hs)} ${f(tipY)}l7 ${f(p.tips === 'up' ? -15 : 15)}" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>`;
    } else if (p.tips === 'split') {
      wing += `<path d="M${f(cx - 7)} ${f(wy - 2)}v10M${f(cx + 7)} ${f(wy - 2)}v10" stroke="${CORAL}" stroke-width="1.4"/>`;
    }

    if (p.flaps) {
      wing += `<path d="M${f(cx - hs * 0.82)} ${f(tipY + 7)}l${f(hs * 0.16)} ${f(-3)}M${f(cx + hs * 0.66)} ${f(tipY + 7)}l${f(hs * 0.16)} ${f(-3)}" stroke="${INK}" stroke-width="0.9" stroke-dasharray="3 2"/>`;
      wing += `<path d="M${f(cx - hs * 0.3)} ${f(wy + 8)}h${f(hs * 0.6)}" stroke="${INK}" stroke-width="0.9" stroke-dasharray="3 2"/>`;
    }

    const strutTop = 30;
    const strut = `<path d="M${f(cx - 13)} ${strutTop} q-3 34 4 62 h18 q7 -28 4 -62 z" fill="url(#s-${id})" stroke="${INK}" stroke-width="1.1"/>
      <rect x="${f(cx - 19)}" y="${f(strutTop - 7)}" width="38" height="9" rx="2" fill="#DCE8EE" stroke="${INK}" stroke-width="1"/>
      <path d="M${f(cx - 5)} 40v48M${f(cx + 5)} 40v48" stroke="#DCF6F4" stroke-width="0.7" opacity=".45"/>`;
    const bulb = `<ellipse cx="${f(cx)}" cy="${f(wy + 10)}" rx="13" ry="6.5" fill="url(#s-${id})" stroke="${INK}" stroke-width="1"/>`;

    return `${defs(id)}${datum(cx)}${wing}${strut}${bulb}
      ${spanDim(cx - hs, cx + hs, 134, mm(span) + ' mm')}
      ${vertDim(cx + hs + 14, strutTop, wy, it.chord + ' ch', 1)}
      <text x="12" y="15" font-family="'Commit Mono',monospace" font-size="7.4" letter-spacing=".16em" fill="${INK2}">${it.code} · ${it.span} × ${it.chord}</text>`;
  }

  /* ------------------------------------------------------- stabilisers */
  function stabSVG(it) {
    const { id, span } = it;
    const cx = 160, wy = 104;
    const hs = 26 + (span / 2500) * 82;
    const p = it.params || {};
    const tipY = wy + (p.tips === 'down' ? 9 : p.tips === 'up' ? -11 : 0);

    let wing = `<path d="M${f(cx - hs)} ${f(tipY)} Q${f(cx - hs * 0.5)} ${f(wy - 4)} ${f(cx)} ${f(wy)}
      Q${f(cx + hs * 0.5)} ${f(wy - 4)} ${f(cx + hs)} ${f(tipY)}
      L${f(cx + hs)} ${f(tipY + 8)} Q${f(cx + hs * 0.5)} ${f(wy + 9)} ${f(cx)} ${f(wy + 8)}
      Q${f(cx - hs * 0.5)} ${f(wy + 9)} ${f(cx - hs)} ${f(tipY + 8)} Z"
      fill="url(#w-${id})" stroke="${INK}" stroke-width="1.1"/>`;

    if (p.surface === 'v') {
      wing = `<path d="M${f(cx - hs)} ${f(wy)} L${f(cx)} ${f(wy - hs * 0.62)} L${f(cx + hs)} ${f(wy)}
        L${f(cx + hs)} ${f(wy + 7)} L${f(cx)} ${f(wy - hs * 0.62 + 10)} L${f(cx - hs)} ${f(wy + 7)} Z"
        fill="url(#w-${id})" stroke="${INK}" stroke-width="1.1"/>`;
    }

    // elevator flaps
    wing += `<path d="M${f(cx - hs * 0.7)} ${f(tipY + 8)}l${f(hs * 0.2)} ${f(-4)}M${f(cx + hs * 0.5)} ${f(tipY + 8)}l${f(hs * 0.2)} ${f(-4)}" stroke="${INK}" stroke-width="0.9" stroke-dasharray="3 2"/>`;

    // vertical fin + collar
    const fin = p.surface === 'v'
      ? `<path d="M${f(cx)} ${f(wy - hs * 0.62)}v-26" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`
      : `<path d="M${f(cx - 5)} ${f(wy - 5)} q6 -40 12 -52 h8 q-4 28 2 52 z" fill="url(#s-${id})" stroke="${INK}" stroke-width="1.05"/>
         <rect x="${f(cx - 12)}" y="${f(wy - 46)}" width="30" height="8" rx="2" fill="#DCE8EE" stroke="${INK}" stroke-width="1"/>`;

    return `${defs(id)}${datum(cx)}${wing}${fin}
      ${spanDim(cx - hs, cx + hs, 136, mm(span) + ' mm')}
      ${vertDim(cx - hs - 12, wy - 40, wy, it.chord + ' ch', -1)}
      <text x="12" y="15" font-family="'Commit Mono',monospace" font-size="7.4" letter-spacing=".16em" fill="${INK2}">${it.code} · ${it.span} × ${it.chord}</text>`;
  }

  /* ----------------------------------------------------------- rudders */
  function rudderSVG(it) {
    const { id, span } = it;
    const cx = 160;
    const h = 46 + (span / 1600) * 74;
    const top = 34;
    const chordPx = 26 + (it.chord / 460) * 16;

    let blade = `<path d="M${f(cx - chordPx / 2)} ${top} h${f(chordPx)} q4 ${f(h * 0.42)} -3 ${f(h * 0.62)} q-4 ${f(h * 0.2)} -${f(chordPx / 2)} ${f(h * 0.24)}
      q-${f(chordPx / 2 - 3)} -${f(h * 0.06)} -${f(chordPx / 2 - 3)} -${f(h * 0.24)} z"
      fill="url(#w-${id})" stroke="${INK}" stroke-width="1.1"/>`;
    blade += `<path d="M${f(cx - chordPx / 2 + 4)} ${top + 4}v${f(h - 18)}" stroke="#DFF7F5" stroke-width="1" opacity=".5"/>`;
    // hinge line + tiller
    blade += `<path d="M${f(cx + chordPx * 0.16)} ${top + 2}v${f(h - 8)}" stroke="${CORAL}" stroke-width="1" stroke-dasharray="4 3"/>
      <rect x="${f(cx - 9)}" y="${f(top - 9)}" width="18" height="9" rx="2" fill="#DCE8EE" stroke="${INK}" stroke-width="1"/>
      <path d="M${f(cx)} ${f(top - 9)}v-12" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${f(cx)}" cy="${f(top - 23)}" r="3.4" fill="none" stroke="${INK}" stroke-width="1.1"/>`;

    if (it.params && it.params.skeg) {
      blade += `<path d="M${f(cx + chordPx / 2 + 2)} ${top + 16} q14 26 4 ${f(h * 0.5)}" fill="none" stroke="${INK2}" stroke-width="1"/>`;
    }
    if (it.params && it.params.twin) {
      blade += `<path d="M${f(cx - chordPx / 2 - 16)} ${top + 14} q-6 34 2 ${f(h * 0.55)} q10 6 8 -6" fill="url(#w-${id})" stroke="${INK}" stroke-width="1" opacity=".9"/>`;
    }

    return `${defs(id)}${datum(cx)}${blade}
      ${vertDim(cx + chordPx / 2 + 22, top, top + h + 6, mm(span) + ' mm', 1)}
      <text x="12" y="15" font-family="'Commit Mono',monospace" font-size="7.4" letter-spacing=".16em" fill="${INK2}">${it.code} · ${it.span} × ${it.chord}</text>`;
  }

  /* ------------------------------------------------------ battery pods */
  function podSVG(it) {
    const { id, span } = it;
    const cx = 160, cy = 84;
    const L = 80 + (span / 2900) * 128;
    const r = 18 + (it.chord / 720) * 12;
    const x0 = cx - L / 2, x1 = cx + L / 2;

    let body = `<path d="M${f(x0 + r)} ${f(cy - r)} H${f(x1 - r)} A${f(r)} ${f(r)} 0 0 1 ${f(x1 - r)} ${f(cy + r)} H${f(x0 + r)} A${f(r)} ${f(r)} 0 0 1 ${f(x0 + r)} ${f(cy - r)} Z"
      fill="url(#w-${id})" stroke="${INK}" stroke-width="1.1"/>`;
    // cell grid
    const cols = Math.max(5, Math.round(L / 22));
    let cells = '';
    for (let i = 0; i < cols; i++) {
      const x = x0 + r + 8 + (i * (L - 2 * r - 16)) / (cols - 1);
      for (let j = -1; j <= 1; j++) {
        cells += `<circle cx="${f(x)}" cy="${f(cy + j * (r * 0.52))}" r="2.1" fill="#0B1B2A" opacity="${j === 0 ? 0.55 : 0.32}"/>`;
      }
    }
    // lugs + gland
    const lugs = `<path d="M${f(x0 + L * 0.22)} ${f(cy - r)}v-9h14v9M${f(x0 + L * 0.62)} ${f(cy - r)}v-9h14v9" fill="none" stroke="${INK}" stroke-width="1.1"/>
      <circle cx="${f(x1 - r * 0.2)}" cy="${f(cy)}" r="4" fill="#DCE8EE" stroke="${INK}" stroke-width="1"/>
      <path d="M${f(x1 - r * 0.2)} ${f(cy)}q10 2 14 -4" fill="none" stroke="${INK2}" stroke-width="1"/>`;
    const seam = `<path d="M${f(cx)} ${f(cy - r + 3)}v${f(2 * r - 6)}" stroke="${TEAL}" stroke-width="1.2" stroke-dasharray="4 3"/>`;

    return `${defs(id)}${datum(cx)}${body}${cells}${seam}${lugs}
      ${spanDim(x0, x1, 140, mm(span) + ' mm')}
      ${vertDim(x1 + 16, cy - r, cy + r, it.chord + ' Ø', 1)}
      <text x="12" y="15" font-family="'Commit Mono',monospace" font-size="7.4" letter-spacing=".16em" fill="${INK2}">${it.code} · ${it.span} × ${it.chord}</text>`;
  }

  const items = [
    { code: 'MF-24', name: 'Anhedral T', family: 'tfoil', span: 3800, chord: 520, mass: 41, lift: 9.6, sea: '0–1', params: { tips: 'down' },
      desc: 'The flat-water front foil. Tips drop 9° so the wing stays wet through a turn without tripping the height sensor.' },
    { code: 'MF-31', name: 'Box T', family: 'tfoil', span: 4600, chord: 560, mass: 52, lift: 12.4, sea: '1–2', params: { tips: 'box' },
      desc: 'Box winglets close the tip vortex early. Four knots faster to lift-off and the loudest part of the wake disappears with it.' },
    { code: 'MF-38', name: 'Dihedral T', family: 'tfoil', span: 5200, chord: 600, mass: 58, lift: 15.2, sea: '1–2', params: { tips: 'up' },
      desc: 'The crossing foil. Nine degrees of dihedral keeps the tips clear of a two-metre chop and the ride flat in a beam sea.' },
    { code: 'MF-46', name: 'Swept cant T', family: 'tfoil', span: 6000, chord: 640, mass: 66, lift: 18.8, sea: '2', params: { tips: 'down' },
      desc: 'Swept leading edge and a canted strut. Built for the open leg to Sotra, where the swell arrives at 40° to the track.' },
    { code: 'MF-52', name: 'Split T', family: 'tfoil', span: 5600, chord: 580, mass: 61, lift: 16.9, sea: '2–3', params: { tips: 'split' },
      desc: 'Two half-wings on a shared cassette. A split lets the servo trim each side independently, which is how the boat holds height in a confused sea.' },
    { code: 'MF-60', name: 'High-lift flap T', family: 'tfoil', span: 6200, chord: 700, mass: 74, lift: 21.4, sea: '2–3', params: { tips: 'up', flaps: true },
      desc: 'Fifteenth-percent flaps on the inboard section. Twelve passengers, full luggage, and lift-off at 12.5 kt instead of 14.' },

    { code: 'RS-12', name: 'Cruciform', family: 'stab', span: 1900, chord: 420, mass: 16, lift: 3.1, sea: '1–2', params: { tips: 'flat' },
      desc: 'Rear stabiliser with a vertical fin through the cassette. The default pairing with MF-31 and MF-38.' },
    { code: 'RS-18', name: 'T-tail', family: 'stab', span: 2300, chord: 460, mass: 21, lift: 4.2, sea: '1–2', params: { tips: 'up' },
      desc: 'Elevator sits above the wake of the front foil, so the trim stays clean at 42 kt where the water is already broken.' },
    { code: 'RS-24', name: 'V-tail', family: 'stab', span: 2500, chord: 480, mass: 24, lift: 4.6, sea: '2', params: { surface: 'v' },
      desc: 'Thirty-eight degree V. Less wetted area than a cruciform and no fin to catch a mooring line at the dock.' },
    { code: 'RS-30', name: 'Canard', family: 'stab', span: 2100, chord: 440, mass: 19, lift: 3.8, sea: '1–3', params: { tips: 'down' },
      desc: 'A lifting canard ahead of the rear strut. It carries 4% of the mass and makes the hump noticeably shorter.' },

    { code: 'RD-08', name: 'Balanced blade', family: 'rudder', span: 1100, chord: 380, mass: 9, lift: 0, sea: '0–2', params: {},
      desc: 'Thirty percent of the blade sits ahead of the stock, so helm load at 28 kt stays under 3 Nm.' },
    { code: 'RD-14', name: 'Skeg rudder', family: 'rudder', span: 1400, chord: 420, mass: 12, lift: 0, sea: '1–3', params: { skeg: true },
      desc: 'The skeg takes the grounding. On the Sotra leg this is the part that gets replaced, not the strut.' },
    { code: 'RD-20', name: 'Twin blade', family: 'rudder', span: 1600, chord: 460, mass: 15, lift: 0, sea: '2–3', params: { twin: true, skeg: true },
      desc: 'Two blades, one stock. Half the helm angle for the same yaw rate, which matters when docking in a crosswind.' },

    { code: 'BP-90', name: 'Pod 96 kWh', family: 'pod', span: 2100, chord: 620, mass: 78, lift: 0, sea: '—', params: {},
      desc: 'Two 48 kWh LFP packs in a flooded torpedo. Runs the line 2 return leg with 22% left in the cold.' },
    { code: 'BP-120', name: 'Pod 120 kWh', family: 'pod', span: 2400, chord: 660, mass: 88, lift: 0, sea: '—', params: {},
      desc: 'The long-leg pod for Os. Same cassette, 240 mm more cell stack, 14 kg more mass.' },
    { code: 'BP-150', name: 'Pod 150 kWh', family: 'pod', span: 2900, chord: 720, mass: 96, lift: 0, sea: '—', params: {} ,
      desc: 'Full-hull pack for the charter boats. Two of these replace the aft bench and stretch range to 68 nm.' },
  ];

  const familyLabel = { tfoil: 'T-foil', stab: 'Stabiliser', rudder: 'Rudder', pod: 'Battery pod' };

  function draw(it) {
    if (it.family === 'tfoil') return tfoilSVG(it);
    if (it.family === 'stab') return stabSVG(it);
    if (it.family === 'rudder') return rudderSVG(it);
    return podSVG(it);
  }

  window.FoilAtlas = {
    items, familyLabel, draw,
    svg(it, cls = '') {
      return `<svg class="foil-art-svg ${cls}" viewBox="0 0 320 180" role="img" aria-label="${it.code} ${it.name}: ${it.span} millimetre span, ${it.chord} millimetre chord, ${it.mass} kilograms">${draw(it)}</svg>`;
    },
    get(code) { return items.find((x) => x.code === code); },
  };
})();
