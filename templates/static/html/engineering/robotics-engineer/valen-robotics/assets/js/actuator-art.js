/* Valen Robotics — the sixteen actuator cutouts.
   Every drawing is hand-built SVG on a transparent ground: no card, no plate,
   no photograph. Line weights match the arm drawings on the index page. */

(() => {
  const L = 'rgba(241,245,249,.62)';
  const L2 = 'rgba(241,245,249,.3)';
  const FILL = '#121C26';
  const CY = '#22D3EE';
  const AM = '#F59E0B';
  const t = (x, y, s, fill = '#74879C', size = 8, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-family="Commit Mono, monospace" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;

  /* ---------------------------------------------------------- drives */
  function harmonic({ bore = 44, teeth = 48, ratio = '160:1', hollow = false }) {
    const ring = [];
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      const r1 = 57;
      const r2 = 62;
      ring.push(`<path d="M${(100 + Math.cos(a) * r1).toFixed(1)} ${(100 + Math.sin(a) * r1).toFixed(1)}L${(100 + Math.cos(a) * r2).toFixed(1)} ${(100 + Math.sin(a) * r2).toFixed(1)}" stroke="${AM}" stroke-width="1" opacity=".7"/>`);
    }
    const bolts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      bolts.push(`<circle cx="${(100 + Math.cos(a) * 71).toFixed(1)}" cy="${(100 + Math.sin(a) * 71).toFixed(1)}" r="2.6" fill="none" stroke="${L}" stroke-width="1"/>`);
    }
    const hatch = [];
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      hatch.push(`<path d="M${(100 + Math.cos(a) * 66).toFixed(1)} ${(100 + Math.sin(a) * 66).toFixed(1)}L${(100 + Math.cos(a) * 76).toFixed(1)} ${(100 + Math.sin(a) * 76).toFixed(1)}" stroke="${L2}" stroke-width=".7"/>`);
    }
    return `
      <circle cx="100" cy="100" r="76" fill="${FILL}" stroke="${L}" stroke-width="1.6"/>
      ${hatch.join('')}
      <circle cx="100" cy="100" r="66" fill="none" stroke="${L2}" stroke-width="1"/>
      ${bolts.join('')}
      ${ring.join('')}
      <circle cx="100" cy="100" r="54" fill="rgba(245,158,11,.09)" stroke="${AM}" stroke-width="1.5"/>
      <ellipse cx="100" cy="100" rx="46" ry="34" fill="none" stroke="${AM}" stroke-width="1.1" stroke-dasharray="5 4" transform="rotate(-24 100 100)"/>
      <ellipse cx="100" cy="100" rx="36" ry="27" fill="none" stroke="rgba(245,158,11,.55)" stroke-width="1" transform="rotate(-24 100 100)"/>
      <circle cx="100" cy="100" r="${hollow ? 30 : 26}" fill="rgba(11,16,24,.92)" stroke="${L}" stroke-width="1.2"/>
      <circle cx="100" cy="100" r="${bore}" fill="none" stroke="${CY}" stroke-width="1.3"/>
      <path d="M100 24v16M100 160v16M24 100h16M160 100h16" stroke="${L2}" stroke-width=".9"/>
      <path d="M68 62a44 44 0 0 1 20-14" fill="none" stroke="${L}" stroke-width="1.1"/>
      ${t(100, 186, ratio, '#FBBF24')}
      ${t(64, 108, 'Ø' + bore, '#22D3EE', 8, 'end')}
    `;
  }

  /* --------------------------------------------------------- grippers */
  function parallel({ stroke = 60, jaw = 44, force = 'P', body = 96 }) {
    const xL = 100 - stroke / 2 - 16;
    const xR = 100 + stroke / 2 + 16;
    const ticks = [];
    for (let i = 0; i < 5; i++) {
      ticks.push(`<path d="M${xL + 26} ${104 + i * 9}h-6M${xR - 26} ${104 + i * 9}h6" stroke="${L2}" stroke-width="1.1"/>`);
    }
    return `
      <rect x="${100 - body / 2}" y="44" width="${body}" height="20" rx="3" fill="${FILL}" stroke="${L}" stroke-width="1.5"/>
      <path d="M${100 - body / 2 + 8} 52h${body - 16}" stroke="${L2}" stroke-width="1"/>
      <rect x="${100 - body / 2}" y="64" width="${body}" height="30" rx="4" fill="rgba(241,245,249,.08)" stroke="${L}" stroke-width="1.6"/>
      <path d="M${100 - body / 2 + 9} 72v14M${100 + body / 2 - 9} 72v14" stroke="${CY}" stroke-width="1.2"/>
      <path d="M${100 - 18} 79h36" stroke="${L2}" stroke-width="1.1"/>
      <path d="M${xL + 16} 94h12v${jaw}h-12z" fill="${FILL}" stroke="${L}" stroke-width="1.5"/>
      <path d="M${xR - 28} 94h12v${jaw}h-12z" fill="${FILL}" stroke="${L}" stroke-width="1.5"/>
      <path d="M${xL + 28} 94h${stroke / 2 - 12}v10h-${stroke / 2 - 12}z" fill="rgba(34,211,238,.1)" stroke="${CY}" stroke-width="1.3"/>
      <path d="M${xR - 28} 94h-${stroke / 2 - 12}v10h${stroke / 2 - 12}z" fill="rgba(34,211,238,.1)" stroke="${CY}" stroke-width="1.3"/>
      ${ticks.join('')}
      <path d="M${xL + 28} ${104 + jaw} h-6M${xL + 22} ${104 + jaw - 4}v8" stroke="${L2}" stroke-width="1"/>
      <path d="M${100 - stroke / 2 - 16} ${104 + jaw + 16}h${stroke + 32}" stroke="${L2}" stroke-width=".9"/>
      <path d="M${100 - stroke / 2 - 16} ${104 + jaw + 12}v8M${100 + stroke / 2 + 16} ${104 + jaw + 12}v8" stroke="${L2}" stroke-width=".9"/>
      ${t(100, 104 + jaw + 32, stroke + ' mm stroke', '#74879C')}
      <path d="M${100 - body / 2 - 12} 79h8M${100 + body / 2 + 4} 79h8" stroke="${AM}" stroke-width="1.2"/>
      ${t(100, 38, force, '#FBBF24')}
    `;
  }

  function threeJaw({ stroke = 26 }) {
    /* three centric jaws: a radial bar from r=54 to the grip radius, with a pad
       at the inner end and a slot either side of it */
    const jaw = (deg) => {
      const rad = (deg * Math.PI) / 180;
      const nx = Math.cos(rad);
      const ny = Math.sin(rad);
      const px = -ny;
      const py = nx;
      const ir = 20 + Math.max(0, 26 - stroke) * 0.5;
      const at = (r, o) => [100 + nx * r + px * o, 96 + ny * r + py * o];
      const [ax, ay] = at(54, 6.5);
      const [bx, by] = at(54, -6.5);
      const [cx, cy] = at(ir, -6.5);
      const [dx, dy] = at(ir, 6.5);
      const [ex, ey] = at(ir, 9);
      const [fx, fy] = at(ir, -9);
      const [gx, gy] = at(ir - 7, -9);
      const [hx, hy] = at(ir - 7, 9);
      return `<g>
        <path d="M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}L${cx.toFixed(1)} ${cy.toFixed(1)}L${dx.toFixed(1)} ${dy.toFixed(1)}Z" fill="rgba(241,245,249,.09)" stroke="${L}" stroke-width="1.3"/>
        <path d="M${ex.toFixed(1)} ${ey.toFixed(1)}L${fx.toFixed(1)} ${fy.toFixed(1)}L${gx.toFixed(1)} ${gy.toFixed(1)}L${hx.toFixed(1)} ${hy.toFixed(1)}Z" fill="rgba(34,211,238,.16)" stroke="${CY}" stroke-width="1.3"/>
        <path d="M${at(40, 0)[0].toFixed(1)} ${at(40, 0)[1].toFixed(1)}L${at(50, 0)[0].toFixed(1)} ${at(50, 0)[1].toFixed(1)}" stroke="${L2}" stroke-width="1"/>
      </g>`;
    };
    return `
      <circle cx="100" cy="96" r="54" fill="${FILL}" stroke="${L}" stroke-width="1.6"/>
      <circle cx="100" cy="96" r="46" fill="none" stroke="${L2}" stroke-width="1" stroke-dasharray="4 4"/>
      <circle cx="100" cy="96" r="16" fill="rgba(11,16,24,.9)" stroke="${L}" stroke-width="1.2"/>
      <circle cx="100" cy="96" r="6" fill="none" stroke="${AM}" stroke-width="1.2"/>
      ${[0, 120, 240].map((d) => jaw(d)).join('')}
      <path d="M100 20v10M100 162v10M28 96h10M162 96h10" stroke="${L2}" stroke-width=".9"/>
      ${t(100, 186, stroke + ' mm / stroke', '#74879C')}
    `;
  }

  function vacuum() {
    const cups = [];
    const pos = [[68, 78], [100, 72], [132, 78], [68, 118], [100, 124], [132, 118]];
    pos.forEach(([x, y], i) => {
      cups.push(`<path d="M${x - 9} ${y - 6}h18l-3 12h-12z" fill="rgba(34,211,238,.08)" stroke="${L}" stroke-width="1.2"/>
        <ellipse cx="${x}" cy="${y + 8}" rx="9" ry="3.4" fill="none" stroke="${CY}" stroke-width="1.2"/>
        <path d="M${x} ${y - 6}V${y - 16}" stroke="${L2}" stroke-width="1"/>
        <circle cx="${x}" cy="${y - 18}" r="2" fill="none" stroke="${L}"/>`);
    });
    return `
      <rect x="52" y="40" width="96" height="20" rx="3" fill="${FILL}" stroke="${L}" stroke-width="1.5"/>
      <rect x="60" y="60" width="80" height="46" rx="3" fill="rgba(241,245,249,.07)" stroke="${L}" stroke-width="1.4"/>
      <path d="M60 68h80M60 96h80" stroke="${L2}" stroke-width=".8"/>
      ${cups.join('')}
      <path d="M40 50h-12M160 50h12" stroke="${AM}" stroke-width="1.2"/>
      ${t(100, 170, '6 × Ø24 cup', '#74879C')}
      ${t(100, 32, '−62 kPa', '#FBBF24')}
    `;
  }

  function magnetic() {
    return `
      <rect x="56" y="52" width="88" height="24" rx="2" fill="${FILL}" stroke="${L}" stroke-width="1.5"/>
      <path d="M64 76v26h16V76M120 76v26h16V76" fill="rgba(245,158,11,.1)" stroke="${AM}" stroke-width="1.4"/>
      <path d="M80 76v26h40V76" fill="rgba(241,245,249,.07)" stroke="${L}" stroke-width="1.3"/>
      <path d="M64 102h16M120 102h16" stroke="${CY}" stroke-width="2"/>
      <path d="M56 62h-12M144 62h12" stroke="${L2}" stroke-width="1"/>
      <g fill="none" stroke="${CY}" stroke-width="1" stroke-dasharray="3 5" opacity=".8">
        <path d="M88 112a22 22 0 0 0 24 0"/>
        <path d="M80 122a34 34 0 0 0 40 0"/>
        <path d="M72 132a46 46 0 0 0 56 0"/>
      </g>
      ${t(100, 168, 'pole face 140 × 90', '#74879C')}
      ${t(100, 40, 'N / S switch', '#FBBF24')}
    `;
  }

  function soft() {
    const wave = (x, dir) => {
      let d = `M${x} 86`;
      for (let i = 0; i < 5; i++) {
        d += `c${dir * 9} 4 ${dir * 9} 9 0 13`;
      }
      d += `V86`;
      return d;
    };
    return `
      <rect x="56" y="46" width="88" height="26" rx="4" fill="${FILL}" stroke="${L}" stroke-width="1.5"/>
      <rect x="64" y="72" width="72" height="18" rx="3" fill="rgba(241,245,249,.07)" stroke="${L}" stroke-width="1.3"/>
      <path d="M78 90v16" stroke="${CY}" stroke-width="1.4"/>
      <path d="M122 90v16" stroke="${CY}" stroke-width="1.4"/>
      <path d="${wave(78, -1)}" fill="rgba(34,211,238,.1)" stroke="${CY}" stroke-width="1.5"/>
      <path d="${wave(122, 1)}" fill="rgba(34,211,238,.1)" stroke="${CY}" stroke-width="1.5"/>
      <path d="M78 108 122 151M122 108 78 151" stroke="${L2}" stroke-width=".8" stroke-dasharray="4 5"/>
      ${t(100, 176, 'bellows · 4 kg', '#74879C')}
      ${t(100, 38, 'food grade', '#FBBF24')}
    `;
  }

  /* ---------------------------------------------------------- gimbals */
  function gimbal({ rings = 3, size = 62, hollow = false, right = false, flange = false, plate = false }) {
    const ringEls = [];
    for (let i = 0; i < rings; i++) {
      const r = size - i * 13;
      const rot = right ? i * 90 : i * (60 / Math.max(1, rings - 1));
      ringEls.push(`<ellipse cx="100" cy="100" rx="${r}" ry="${(r * (0.42 + i * 0.12)).toFixed(1)}" fill="none" stroke="${i === 0 ? L : 'rgba(241,245,249,.45)'}" stroke-width="${i === 0 ? 1.6 : 1.2}" transform="rotate(${rot} 100 100)"/>`);
      const a = (rot - 90) * Math.PI / 180;
      ringEls.push(`<circle cx="${(100 + Math.cos(a) * r).toFixed(1)}" cy="${(100 + Math.sin(a) * r).toFixed(1)}" r="3.4" fill="rgba(11,16,24,.9)" stroke="${AM}" stroke-width="1.1"/>`);
    }
    const top = 100 - size - 10;
    const bottom = 100 + size + 4;
    const extras = [
      flange ? `<rect x="74" y="${top - 18}" width="52" height="15" rx="2" fill="${FILL}" stroke="${L}" stroke-width="1.4"/>
        <path d="M82 ${top - 14}h6M112 ${top - 14}h6" stroke="${L2}" stroke-width="1.4"/>` : '',
      flange ? `<path d="M100 ${top - 3}v-4" stroke="${L2}" stroke-width="1"/>` : '',
      plate ? `<rect x="70" y="${bottom + 2}" width="60" height="13" rx="2" fill="${FILL}" stroke="${L}" stroke-width="1.3"/>
        <path d="M78 ${bottom + 8}h10M112 ${bottom + 8}h10" stroke="${L2}" stroke-width="1.2"/>` : '',
      size >= 70 ? `<circle cx="100" cy="100" r="${size + 14}" fill="none" stroke="${L2}" stroke-width="9" stroke-dasharray="2 8"/>` : ''
    ].join('');
    return `
      ${rings > 1 ? `<circle cx="100" cy="100" r="${size + 6}" fill="${FILL}" stroke="${L2}" stroke-width="1" stroke-dasharray="3 6"/>` : ''}
      ${extras}
      ${ringEls.join('')}
      <circle cx="100" cy="100" r="${hollow ? 22 : 17}" fill="${hollow ? 'rgba(11,16,24,.95)' : 'rgba(34,211,238,.12)'}" stroke="${hollow ? CY : L}" stroke-width="1.5"/>
      ${hollow ? `<circle cx="100" cy="100" r="12" fill="none" stroke="${CY}" stroke-width="1.1" stroke-dasharray="3 3"/>` : `<circle cx="100" cy="100" r="6" fill="none" stroke="${L}" stroke-width="1"/>`}
      <path d="M100 26v-8M100 174v-8M26 100h-8M174 100h-8" stroke="${L2}" stroke-width=".9"/>
      <path d="M100 ${100 - size - 18}v10" stroke="${AM}" stroke-width="1.1"/>
      ${t(100, size > 58 ? 184 : 178, rings + ' axes · Ø' + (size * 2 + 12), '#74879C')}
      ${hollow ? t(100, 104, 'Ø32', '#22D3EE', 8) : ''}
    `;
  }

  const ART = {
    hd: (o) => harmonic(o),
    'hd-thin': (o) => harmonic({ ...o, teeth: 36 }),
    grip: (o) => parallel(o),
    grip3: (o) => threeJaw(o),
    vac: () => vacuum(),
    mag: () => magnetic(),
    soft: () => soft(),
    gimbal: (o) => gimbal(o),
    'gimbal-h': (o) => gimbal({ ...o, hollow: true }),
    'gimbal-2': (o) => gimbal({ ...o, rings: 2, right: true }),
    'gimbal-t': (o) => gimbal({ ...o, size: 74 })
  };

  window.ActuatorArt = {
    render(kind, opts = {}) {
      const fn = ART[kind] || ART.hd;
      return `<svg class="spec-art" viewBox="0 0 200 200" aria-hidden="true" focusable="false">${fn(opts)}</svg>`;
    }
  };
})();
