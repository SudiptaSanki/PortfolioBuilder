/* Vellum Watch — caliber data and dial drawings.
   Shared by index, calibers and bench pages. */

(function (global) {
  'use strict';

  const CALIBERS = [
    {
      id: 'v01',
      ref: 'V.01',
      name: 'Meridian',
      type: 'Hand-wound',
      caseMm: 38.5,
      reserve: 72,
      freq: '21,600 vph',
      jewels: 21,
      price: 14800,
      index: 'baton',
      sub: 'small seconds',
      dial: { face: '#0B132B', mark: '#EEF2F6', hand: '#38BDF8', accent: '#E11D48', ring: '#27395F' },
      summary: 'The movement the studio opened with. A single barrel, a free-sprung balance and an escapement regulated on the bench for five days.',
      movement: 'In-house calibre with a 14 mm balance wheel, screwed gold chatons and an in-line power train. Finishing is hand-applied: Côtes de Genève on the bridges, anglaged edges, black-polished screws.',
      finish: 'Côtes de Genève, hand anglage'
    },
    {
      id: 'v02',
      ref: 'V.02',
      name: 'Nocturne',
      type: 'Automatic',
      caseMm: 39,
      reserve: 65,
      freq: '28,800 vph',
      jewels: 27,
      price: 16200,
      index: 'dot',
      sub: 'date',
      dial: { face: '#131F3F', mark: '#EEF2F6', hand: '#EEF2F6', accent: '#38BDF8', ring: '#27395F' },
      summary: 'A micro-rotor automatic that keeps the case at 9.1 mm. Wound by the wrist, quiet enough to wear under a cuff.',
      movement: 'Micro-rotor automatic with a tungsten weight recessed into the main plate. Two barrels in series, 65 hours of reserve, and a date change that snaps at midnight rather than creeping.',
      finish: 'Circular graining, sandblasted plate'
    },
    {
      id: 'v03',
      ref: 'V.03',
      name: 'Halyard',
      type: 'Tourbillon',
      caseMm: 41,
      reserve: 80,
      freq: '18,000 vph',
      jewels: 29,
      price: 68400,
      index: 'roman',
      sub: 'none',
      dial: { face: '#EEF2F6', mark: '#0B132B', hand: '#0B132B', accent: '#E11D48', ring: '#CBD5E1' },
      summary: 'A one-minute flying tourbillon under a sapphire bridge, made in a series of twelve a year.',
      movement: 'Flying tourbillon with a titanium cage of 0.29 g. Two barrels, 80 hours, and a balance running at 2.5 Hz so the cage can be watched without a strobe.',
      finish: 'Frosted plate, hand-bevelled cage'
    },
    {
      id: 'v04',
      ref: 'V.04',
      name: 'Sill',
      type: 'Hand-wound',
      caseMm: 36,
      reserve: 48,
      freq: '21,600 vph',
      jewels: 18,
      price: 11900,
      index: 'dot',
      sub: 'none',
      dial: { face: '#E2E8EF', mark: '#0B132B', hand: '#0B132B', accent: '#38BDF8', ring: '#CBD5E1' },
      summary: 'The smallest movement on the bench. A 36 mm dress watch with a stepped bezel and no date.',
      movement: 'Slim hand-wound calibre, 3.1 mm tall, with a ratchet wheel cut from a single piece of steel. 48 hours from one barrel.',
      finish: 'Geneva stripes, polished steel'
    },
    {
      id: 'v05',
      ref: 'V.05',
      name: 'Tramontane',
      type: 'Automatic',
      caseMm: 40,
      reserve: 56,
      freq: '28,800 vph',
      jewels: 25,
      price: 13400,
      index: 'baton',
      sub: 'date',
      dial: { face: '#0B132B', mark: '#EEF2F6', hand: '#E11D48', accent: '#38BDF8', ring: '#27395F' },
      summary: 'A daily automatic with a hardened steel case and a dial that reads at a glance in low light.',
      movement: 'Automatic with a full rotor and a 56-hour reserve. The date wheel is printed on both faces so the change is the same from either side of midnight.',
      finish: 'Circular Côtes de Genève, rhodium plate'
    },
    {
      id: 'v06',
      ref: 'V.06',
      name: 'Cinder',
      type: 'Chronometer',
      caseMm: 42,
      reserve: 72,
      freq: '21,600 vph',
      jewels: 22,
      price: 18600,
      index: 'roman',
      sub: 'small seconds',
      dial: { face: '#101B38', mark: '#EEF2F6', hand: '#38BDF8', accent: '#E11D48', ring: '#27395F' },
      summary: 'A COSC-certified chronometer with a matte black dial and lume on the hour markers only.',
      movement: 'Certified chronometer calibre, adjusted in six positions and at three temperatures. 72 hours of reserve, a free-sprung balance and a silicon escape wheel.',
      finish: 'Sandblasted bridges, polished anglage'
    },
    {
      id: 'v07',
      ref: 'V.07',
      name: 'Bluff',
      type: 'Automatic',
      caseMm: 44,
      reserve: 60,
      freq: '28,800 vph',
      jewels: 26,
      price: 15100,
      index: 'baton',
      sub: 'date',
      dial: { face: '#1B2947', mark: '#EEF2F6', hand: '#EEF2F6', accent: '#38BDF8', ring: '#27395F' },
      summary: 'A 44 mm field watch with a screw-down crown and a bezel cut for a gloved hand.',
      movement: 'Automatic calibre in an anti-magnetic cage, rated to 1,000 gauss. 60 hours of reserve and a crown that seals on two gaskets.',
      finish: 'Bead-blasted steel, brushed bridges'
    },
    {
      id: 'v08',
      ref: 'V.08',
      name: 'Lumen',
      type: 'Chronometer',
      caseMm: 40.5,
      reserve: 68,
      freq: '28,800 vph',
      jewels: 24,
      price: 17400,
      index: 'dot',
      sub: 'small seconds',
      dial: { face: '#EEF2F6', mark: '#0B132B', hand: '#0B132B', accent: '#E11D48', ring: '#CBD5E1' },
      summary: 'A certified chronometer with a dial charged by daylight and a lume plot that stays readable for eight hours.',
      movement: 'Chronometer-grade automatic, adjusted to −1/+4 seconds a day. The dial carries a full lume layer under a printed minute track.',
      finish: 'Geneva stripes, blued screws'
    },
    {
      id: 'v09',
      ref: 'V.09',
      name: 'Reef',
      type: 'Automatic',
      caseMm: 43.5,
      reserve: 70,
      freq: '21,600 vph',
      jewels: 28,
      price: 19800,
      index: 'baton',
      sub: 'date',
      dial: { face: '#0B132B', mark: '#EEF2F6', hand: '#38BDF8', accent: '#E11D48', ring: '#27395F' },
      summary: 'A dive watch rated to 300 m, with a bezel that turns on 120 clicks and a dial legible at arm’s length underwater.',
      movement: 'Automatic with a soft-iron shield and a helium escape valve. 70 hours of reserve, 300 m water resistance.',
      finish: 'Brushed case, sandblasted movement'
    },
    {
      id: 'v10',
      ref: 'V.10',
      name: 'Atlas',
      type: 'Tourbillon',
      caseMm: 44,
      reserve: 96,
      freq: '21,600 vph',
      jewels: 31,
      price: 92500,
      index: 'roman',
      sub: 'gmt',
      dial: { face: '#0B132B', mark: '#EEF2F6', hand: '#EEF2F6', accent: '#E11D48', ring: '#27395F' },
      summary: 'The studio’s largest movement: a tourbillon with a second time zone and four days of reserve.',
      movement: 'Tourbillon with a GMT module and three barrels in series. 96 hours, a 24-hour ring, and a cage that can be stopped for setting to the second.',
      finish: 'Hand-frosted plate, black-polished steel'
    }
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function marker(index, i, mark) {
    const a = (i * 30) * Math.PI / 180;
    const cx = 200, cy = 200;
    const r1 = 150, r2 = index === 'dot' ? 141 : 136;
    const x1 = cx + Math.sin(a) * r1, y1 = cy - Math.cos(a) * r1;
    const x2 = cx + Math.sin(a) * r2, y2 = cy - Math.cos(a) * r2;
    if (index === 'dot') {
      return `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${i % 3 === 0 ? 4.4 : 3}" fill="${mark}"/>`;
    }
    if (index === 'roman') {
      const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      const label = numerals[i];
      const lr = i % 3 === 0 ? 118 : 122;
      const lx = cx + Math.sin(a) * lr, ly = cy - Math.cos(a) * lr;
      const size = i === 0 ? 15 : 13;
      return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="${mark}" font-family="Commit Mono, monospace" font-size="${size}" text-anchor="middle" dominant-baseline="central">${label}</text>`;
    }
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${mark}" stroke-width="${i % 3 === 0 ? 3 : 1.4}" stroke-linecap="square"/>`;
  }

  function dialSVG(c, opts) {
    opts = opts || {};
    const d = c.dial;
    const uid = 'd' + c.id + (opts.uid || '');
    const minuteTicks = Array.from({ length: 60 }, (_, i) => {
      const a = i * 6 * Math.PI / 180;
      const r1 = 168, r2 = i % 5 === 0 ? 158 : 163;
      const x1 = 200 + Math.sin(a) * r1, y1 = 200 - Math.cos(a) * r1;
      const x2 = 200 + Math.sin(a) * r2, y2 = 200 - Math.cos(a) * r2;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${d.mark}" stroke-width="${i % 5 === 0 ? 1.6 : 0.7}" opacity="${i % 5 === 0 ? 0.95 : 0.55}"/>`;
    }).join('');

    const markers = Array.from({ length: 12 }, (_, i) => marker(c.index, i, d.mark)).join('');

    const sub = c.sub === 'small seconds'
      ? `<g transform="translate(200 262)">
           <circle r="42" fill="none" stroke="${d.ring}" stroke-width="1"/>
           ${Array.from({ length: 12 }, (_, i) => {
             const a = i * 30 * Math.PI / 180;
             return `<line x1="0" y1="-36" x2="0" y2="-31" stroke="${d.mark}" stroke-width="1" transform="rotate(${i * 30})"/>`;
           }).join('')}
           <line class="plate-hand" x1="0" y1="4" x2="0" y2="-30" stroke="${d.hand}" stroke-width="1.6" transform="rotate(104)"/>
           <circle r="2.2" fill="${d.hand}"/>
         </g>`
      : c.sub === 'date'
        ? `<g transform="translate(200 254)">
             <rect x="-16" y="-11" width="32" height="22" rx="1" fill="none" stroke="${d.ring}" stroke-width="1"/>
             <text y="1" fill="${d.hand}" font-family="Commit Mono, monospace" font-size="12" text-anchor="middle" dominant-baseline="central">08</text>
             <rect x="-15" y="-10" width="30" height="20" fill="${d.face}" opacity="0"/>
           </g>`
        : c.sub === 'gmt'
          ? `<g transform="translate(200 200)">
               <circle r="54" fill="none" stroke="${d.ring}" stroke-width="1"/>
               <line x1="0" y1="-12" x2="0" y2="-44" stroke="${d.accent}" stroke-width="1.4" transform="rotate(212)"/>
               <text y="-62" fill="${d.mark}" font-family="Commit Mono, monospace" font-size="9" text-anchor="middle">24</text>
             </g>`
          : '';

    const halftone = opts.halftone
      ? `<defs>
           <pattern id="${uid}ht" width="7" height="7" patternUnits="userSpaceOnUse">
             <circle cx="3.5" cy="3.5" r="1.55" fill="${d.accent}"/>
           </pattern>
           <radialGradient id="${uid}mask" cx="50%" cy="46%" r="52%">
             <stop offset="0%" stop-color="#fff" stop-opacity="0.92"/>
             <stop offset="72%" stop-color="#fff" stop-opacity="0.5"/>
             <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
           </radialGradient>
           <mask id="${uid}m"><rect width="400" height="400" fill="url(#${uid}mask)"/></mask>
         </defs>`
      : '';

    return `<svg viewBox="0 0 400 400" role="img" aria-label="Dial plate for calibre ${esc(c.ref)} ${esc(c.name)}">
      ${halftone}
      <circle cx="200" cy="200" r="186" fill="${d.face}" stroke="${d.ring}" stroke-width="1.5"/>
      <circle cx="200" cy="200" r="176" fill="none" stroke="${d.ring}" stroke-width="0.8"/>
      ${minuteTicks}
      ${markers}
      <text x="200" y="146" fill="${d.mark}" font-family="Switzer, sans-serif" font-size="13" letter-spacing="4" text-anchor="middle">VELLUM</text>
      <text x="200" y="164" fill="${d.mark}" font-family="Commit Mono, monospace" font-size="7.5" letter-spacing="1.6" text-anchor="middle" opacity="0.8">LE SENTIER</text>
      ${sub}
      <g class="plate-hand">
        <line x1="200" y1="206" x2="200" y2="122" stroke="${d.hand}" stroke-width="5" stroke-linecap="round" transform="rotate(-62 200 200)"/>
        <line x1="200" y1="208" x2="200" y2="98" stroke="${d.hand}" stroke-width="3" stroke-linecap="round" transform="rotate(64 200 200)"/>
      </g>
      <line x1="200" y1="222" x2="200" y2="92" stroke="${d.accent}" stroke-width="1.2"/>
      <circle cx="200" cy="200" r="5.5" fill="${d.accent}"/>
      <circle cx="200" cy="200" r="2" fill="${d.face}"/>
      ${opts.halftone ? `<rect width="400" height="400" fill="url(#${uid}ht)" mask="url(#${uid}m)" opacity="0.32" pointer-events="none"/>` : ''}
    </svg>`;
  }

  function plateSVG(c, opts) {
    // movement-style plate for the larger spec rows
    opts = opts || {};
    const d = c.dial;
    return `<svg viewBox="0 0 300 300" role="img" aria-label="Movement plate, calibre ${esc(c.ref)}">
      <circle cx="150" cy="150" r="126" fill="${d.face}" stroke="${d.ring}" stroke-width="1.2"/>
      <circle cx="150" cy="150" r="112" fill="none" stroke="${d.ring}" stroke-width="0.7"/>
      ${Array.from({ length: 8 }, (_, i) => {
        const a = i * 45 * Math.PI / 180;
        return `<line x1="${150 + Math.sin(a) * 40}" y1="${150 - Math.cos(a) * 40}" x2="${150 + Math.sin(a) * 108}" y2="${150 - Math.cos(a) * 108}" stroke="${d.ring}" stroke-width="0.6" opacity="0.6"/>`;
      }).join('')}
      <circle cx="150" cy="150" r="52" fill="none" stroke="${d.mark}" stroke-width="0.9" stroke-dasharray="2 4"/>
      ${Array.from({ length: 6 }, (_, i) => {
        const a = i * 60 * Math.PI / 180;
        return `<circle cx="${150 + Math.sin(a) * 84}" cy="${150 - Math.cos(a) * 84}" r="6.5" fill="none" stroke="${d.mark}" stroke-width="1"/><circle cx="${150 + Math.sin(a) * 84}" cy="${150 - Math.cos(a) * 84}" r="1.6" fill="${d.mark}"/>`;
      }).join('')}
      <circle cx="150" cy="150" r="16" fill="none" stroke="${d.accent}" stroke-width="1.4"/>
      <line x1="150" y1="134" x2="150" y2="108" stroke="${d.accent}" stroke-width="1.4"/>
      <text x="150" y="232" fill="${d.mark}" font-family="Commit Mono, monospace" font-size="8" text-anchor="middle" letter-spacing="2">${esc(c.ref)}</text>
    </svg>`;
  }

  global.VELLUM = { CALIBERS: CALIBERS, dialSVG: dialSVG, plateSVG: plateSVG, esc: esc };
})(window);
