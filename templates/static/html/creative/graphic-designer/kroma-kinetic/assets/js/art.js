/* Kroma Kinetic — hand-built generative artworks. Every card image is inline
   SVG drawn in code: no raster assets, and each case gets a distinct system. */
(function () {
  const INK = '#15222e';
  const PAPER = '#f4fafb';
  const SKY = '#81cad6';
  const CITRUS = '#edcd44';
  const VERM = '#dc3e26';
  const VERM2 = '#cf3a22';
  const MUTED = '#9fc9d2';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function t(x, y, str, o) {
    o = o || {};
    const size = o.size || 12;
    const fill = o.fill || PAPER;
    const weight = o.weight || 400;
    const font = o.font || 'JetBrains Mono KK';
    const ls = o.ls === undefined ? 1.4 : o.ls;
    const anchor = o.anchor || 'start';
    const op = o.op === undefined ? 1 : o.op;
    const stretch = o.stretch || 100;
    return '<text x="' + x + '" y="' + y + '" font-family="' + font + '" font-weight="' + weight +
      '" font-size="' + size + '" fill="' + fill + '" opacity="' + op + '" text-anchor="' + anchor +
      '" style="letter-spacing:' + ls + 'px;font-stretch:' + stretch + '%">' + esc(str) + '</text>';
  }

  function big(x, y, str, size, fill, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-family="Archivo KK" font-weight="' + (o.weight || 900) +
      '" font-size="' + size + '" fill="' + fill + '" text-anchor="' + (o.anchor || 'start') +
      '" opacity="' + (o.op === undefined ? 1 : o.op) + '" style="letter-spacing:' + (o.ls === undefined ? -6 : o.ls) +
      'px;font-stretch:' + (o.stretch || 72) + '%"' + (o.extra || '') + '>' + esc(str) + '</text>';
  }

  function svg(label, inner) {
    return '<svg viewBox="0 0 640 480" role="img" aria-label="' + esc(label) +
      '" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  /* 01 — Noordhaven: route plates, live departures, a big ghost N. */
  function noordhaven(uid) {
    let s = '<rect width="640" height="480" fill="' + INK + '"/>';
    s += '<defs><pattern id="dots-' + uid + '" width="9" height="9" patternUnits="userSpaceOnUse">' +
      '<circle cx="1" cy="1" r=".75" fill="' + PAPER + '" opacity=".09"/></pattern></defs>';
    s += '<rect width="640" height="480" fill="url(#dots-' + uid + ')"/>';
    s += big(548, 372, 'N', 400, 'none', { op: 0.13, extra: ' stroke="' + PAPER + '" stroke-width="2"' });
    s += t(32, 48, 'NOORDHAVEN / FERRY TERMINAL', { size: 9, fill: MUTED, ls: 2 });
    s += t(608, 48, 'LIVE 07:42', { size: 9, fill: CITRUS, ls: 2, anchor: 'end' });
    s += '<line x1="32" y1="62" x2="608" y2="62" stroke="' + PAPER + '" stroke-opacity=".26"/>';

    const rows = [
      { y: 148, color: PAPER, label: 'A', name: 'NORTH QUAY' },
      { y: 232, color: CITRUS, label: 'B', name: 'DOVER · 06:40' },
      { y: 316, color: PAPER, label: 'C', name: 'CALLAO · 07:15' }
    ];
    rows.forEach(function (r, i) {
      s += t(32, r.y - 16, r.label, { size: 10, fill: r.color, weight: 700 });
      s += '<line x1="56" y1="' + r.y + '" x2="540" y2="' + r.y + '" stroke="' + r.color + '" stroke-width="' +
        (i === 1 ? 3 : 2) + '" stroke-opacity="' + (i === 2 ? 0.55 : 1) + '" stroke-dasharray="' + (i === 2 ? '4 9' : 'none') + '"/>';
      [120, 296, 470].forEach(function (x) {
        s += '<circle cx="' + x + '" cy="' + r.y + '" r="6" fill="' + INK + '" stroke="' + r.color + '" stroke-width="2"/>';
      });
      s += '<polygon points="540,' + r.y + ' 528,' + (r.y - 7) + ' 528,' + (r.y + 7) + '" fill="' + r.color + '"/>';
      s += t(554, r.y + 4, '→', { size: 13, fill: r.color, weight: 700, ls: 0 });
      s += t(56, r.y - 16, r.name, { size: 8, fill: MUTED, ls: 1.4 });
    });

    const plates = [
      { x: 32, fill: PAPER, ink: INK, a: 'DOVER', b: 'GATE 2 · 06:40' },
      { x: 232, fill: PAPER, ink: INK, a: 'CALLAO', b: 'GATE 5 · 07:15' },
      { x: 432, fill: CITRUS, ink: INK, a: 'BOARDING', b: 'GATE 4 · NOW' }
    ];
    plates.forEach(function (p) {
      s += '<rect x="' + p.x + '" y="372" width="176" height="66" fill="' + p.fill + '" stroke="' + INK + '"/>';
      s += t(p.x + 14, 398, p.a, { size: 13, weight: 700, fill: p.ink, ls: 1 });
      s += t(p.x + 14, 418, p.b, { size: 9, fill: p.ink, ls: 1, op: 0.7 });
      s += '<line x1="' + p.x + '" y1="' + (372 + 44) + '" x2="' + (p.x + 176) + '" y2="' + (372 + 44) + '" stroke="' + p.ink + '" stroke-opacity=".18"/>';
    });
    s += t(32, 466, '4 LANGUAGES / 62 SIGNS / ONE GRID', { size: 8, fill: MUTED, ls: 2 });
    return svg('Noordhaven transit signage: three route lines with gate plates and live departures', s);
  }

  /* 02 — Tessellate: a full-bleed triangle mosaic with a paper specimen card. */
  function tessellate() {
    let s = '<rect width="640" height="480" fill="' + CITRUS + '"/>';
    const pal = [INK, SKY, PAPER, VERM, INK, CITRUS];
    const w = 80, h = 92;
    for (let row = 0; row < 6; row += 1) {
      for (let col = 0; col < 10; col += 1) {
        const x = col * w - (row % 2 ? 40 : 0);
        const y = row * h;
        const c = pal[(row * 3 + col * 2) % pal.length];
        const op = c === CITRUS ? 0.55 : 1;
        s += '<polygon points="' + x + ',' + y + ' ' + (x + w) + ',' + y + ' ' + (x + w / 2) + ',' + (y + h) + '" fill="' + c + '" opacity="' + op + '"/>';
        s += '<polygon points="' + (x + w / 2) + ',' + (y + h) + ' ' + (x + w) + ',' + y + ' ' + (x + w * 1.5) + ',' + (y + h) + '" fill="' + (c === PAPER ? SKY : PAPER) + '" opacity=".08"/>';
      }
    }
    s += '<rect x="36" y="46" width="322" height="388" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.5"/>';
    s += t(56, 76, 'TESSELLATE / 2026', { size: 9, fill: INK, ls: 2 });
    s += big(56, 196, 'TESS', 108, INK, { stretch: 66, ls: -5 });
    s += big(56, 294, 'ELLATE', 108, VERM2, { stretch: 66, ls: -5 });
    s += '<line x1="56" y1="320" x2="338" y2="320" stroke="' + INK + '" stroke-opacity=".22"/>';
    s += t(56, 344, 'VARIABLE WORDMARK', { size: 8, fill: INK, ls: 1.6, op: 0.72 });
    s += '<text x="56" y="386" font-family="Archivo KK" font-weight="900" font-size="38" fill="' + INK + '" style="font-stretch:62%">Aa</text>';
    s += '<text x="112" y="386" font-family="Archivo KK" font-weight="180" font-size="38" fill="' + INK + '" style="font-stretch:120%">Aa</text>';
    s += t(164, 386, 'wght 200 → 900', { size: 8, fill: INK, ls: 1, op: 0.7 });
    s += '<rect x="56" y="402" width="282" height="4" fill="' + INK + '" opacity=".16"/>';
    s += '<rect x="56" y="402" width="196" height="4" fill="' + VERM2 + '"/>';
    s += '<circle cx="520" cy="392" r="58" fill="' + INK + '"/>';
    s += t(520, 386, '3', { size: 30, weight: 700, fill: CITRUS, anchor: 'middle', ls: 0 });
    s += t(520, 406, 'STAGES', { size: 7.5, fill: CITRUS, anchor: 'middle', ls: 1.6 });
    return svg('Tessellate festival identity: triangle mosaic and variable wordmark specimen', s);
  }

  /* 03 — Atrium 7: concentric arcs, ticks and a footfall band. */
  function atrium() {
    let s = '<rect width="640" height="480" fill="' + SKY + '"/>';
    s += t(36, 48, 'DOCK 7 / ATRIUM', { size: 9, fill: INK, ls: 2 });
    s += t(604, 48, 'LIVE FEED', { size: 9, fill: INK, ls: 2, anchor: 'end', op: 0.6 });
    for (let i = 0; i < 6; i += 1) {
      s += '<circle cx="536" cy="488" r="' + (86 + i * 58) + '" fill="none" stroke="' + INK + '" stroke-opacity="' + (0.42 - i * 0.045) + '" stroke-width="1.4"/>';
    }
    for (let i = 0; i <= 40; i += 1) {
      const a = (Math.PI * 1.5) + (i / 40) * Math.PI * 1.05;
      const r1 = 296, r2 = i % 5 === 0 ? 278 : 287;
      const x1 = 536 + Math.cos(a) * r1, y1 = 488 + Math.sin(a) * r1;
      const x2 = 536 + Math.cos(a) * r2, y2 = 488 + Math.sin(a) * r2;
      s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + INK + '" stroke-opacity=".4"/>';
    }
    s += '<circle cx="536" cy="488" r="242" fill="none" stroke="' + VERM2 + '" stroke-width="7" stroke-dasharray="150 1370" transform="rotate(-58 536 488)"/>';
    for (let i = 0; i < 9; i += 1) {
      const a = -2.35 + i * 0.19;
      s += '<circle cx="' + (536 + Math.cos(a) * (158 + (i % 3) * 42)).toFixed(1) + '" cy="' + (488 + Math.sin(a) * (158 + (i % 3) * 42)).toFixed(1) + '" r="' + (3 + (i % 2) * 2) + '" fill="' + CITRUS + '"/>';
    }
    s += '<rect x="34" y="52" width="306" height="372" fill="' + PAPER + '" stroke="' + INK + '"/>';
    s += t(52, 80, 'ATRIUM SEVEN / LOBBY', { size: 8.5, fill: INK, ls: 1.6 });
    s += big(46, 210, '07', 172, INK, { stretch: 68, ls: -8 });
    s += '<line x1="52" y1="234" x2="322" y2="234" stroke="' + INK + '" stroke-opacity=".24"/>';
    s += t(52, 262, '18 000 CROSSINGS / DAY', { size: 9, fill: INK, ls: 1.4, weight: 600 });
    s += t(52, 286, '4 DOOR COUNTERS · NO CAMERAS', { size: 8, fill: INK, ls: 1.2, op: 0.62 });
    const bars = [12, 26, 18, 44, 32, 58, 40, 66, 48, 72];
    bars.forEach(function (b, i) {
      s += '<rect x="' + (52 + i * 27) + '" y="' + (388 - b) + '" width="14" height="' + b + '" fill="' + (i === 9 ? VERM2 : INK) + '" opacity="' + (i === 9 ? 1 : 0.82) + '"/>';
    });
    s += t(52, 406, '06:00', { size: 7, fill: INK, ls: 0.6, op: 0.5 });
    s += t(298, 406, '23:00', { size: 7, fill: INK, ls: 0.6, op: 0.5, anchor: 'end' });
    return svg('Atrium 7 lobby installation: concentric arcs and a live footfall chart', s);
  }

  /* 04 — Bellwether: spines, a giant B, a colophon plate. */
  function bellwether() {
    let s = '<rect width="640" height="480" fill="' + PAPER + '"/>';
    for (let i = 0; i < 11; i += 1) {
      s += '<line x1="' + (32 + i * 56) + '" y1="0" x2="' + (32 + i * 56) + '" y2="480" stroke="' + INK + '" stroke-opacity=".08"/>';
    }
    s += t(40, 46, 'BELLWETHER BOOKS / COLOPHON', { size: 8.5, fill: INK, ls: 1.8, op: 0.7 });
    const bars = [
      { y: 84, h: 22, c: INK },
      { y: 118, h: 34, c: SKY },
      { y: 164, h: 26, c: CITRUS },
      { y: 202, h: 42, c: INK },
      { y: 256, h: 30, c: VERM2 },
      { y: 298, h: 38, c: SKY },
      { y: 348, h: 24, c: INK },
      { y: 384, h: 32, c: CITRUS }
    ];
    bars.forEach(function (b, i) {
      const w = 600 - i * 12;
      s += '<rect x="' + (600 - w) + '" y="' + b.y + '" width="' + w + '" height="' + b.h + '" fill="' + b.c + '"/>';
      s += '<rect x="' + (600 - w) + '" y="' + (b.y + b.h - 3) + '" width="' + w + '" height="3" fill="' + INK + '" opacity=".18"/>';
    });
    s += big(32, 424, 'B', 400, INK, { stretch: 64, ls: -10 });
    s += '<rect x="42" y="404" width="58" height="34" fill="' + CITRUS + '" stroke="' + INK + '"/>';
    s += t(71, 425, 'B¶', { size: 12, weight: 700, fill: INK, anchor: 'middle', ls: 0 });
    s += t(112, 426, 'OPEN 1 200 MS', { size: 8, fill: INK, ls: 1.2, op: 0.7 });
    s += '<line x1="32" y1="446" x2="608" y2="446" stroke="' + INK + '" stroke-opacity=".3"/>';
    s += t(32, 464, 'FOUR IMPRINTS / ONE MARK / 112 TITLES A YEAR', { size: 8, fill: INK, ls: 1.4, op: 0.62 });
    return svg('Bellwether Books colophon: stacked book spines and a large B mark', s);
  }

  /* 05 — Meridian: soft sky ribbons, room plates, a calm route line. */
  function meridian() {
    let s = '<rect width="640" height="480" fill="' + PAPER + '"/>';
    s += '<path d="M-60 176 H700 V306 H-60 Z" fill="' + SKY + '"/>';
    s += '<path d="M-60 176 H700 V306" fill="none" stroke="' + INK + '" stroke-opacity=".25"/>';
    s += t(34, 46, 'SINT-LUCAS / MERIDIAN WING', { size: 8.5, fill: INK, ls: 1.8 });
    s += t(606, 46, 'CALM MODE', { size: 8.5, fill: INK, ls: 1.8, anchor: 'end', op: 0.62 });
    s += '<rect x="52" y="198" width="196" height="76" fill="' + PAPER + '" stroke="' + INK + '"/>';
    s += t(66, 224, 'WARD 3A', { size: 11, fill: INK, weight: 700, ls: 1.2 });
    s += t(66, 246, 'ROOMS 301–348', { size: 7.5, fill: INK, ls: 1, op: 0.6 });
    s += '<rect x="262" y="198" width="104" height="76" fill="' + PAPER + '" stroke="' + INK + '"/>';
    s += big(281, 258, '214', 46, INK, { stretch: 76, ls: -2 });
    s += '<rect x="380" y="198" width="150" height="76" fill="' + CITRUS + '" stroke="' + INK + '"/>';
    s += t(394, 224, 'LIFT / STAIRS', { size: 10, fill: INK, weight: 700, ls: 1 });
    s += t(394, 246, '→ 4 MIN', { size: 8, fill: INK, ls: 1.2, op: 0.7 });
    s += '<path d="M34 352 C120 322 196 386 284 352 S452 318 606 344" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
    s += '<circle cx="34" cy="352" r="5" fill="' + INK + '"/>';
    s += '<circle cx="606" cy="344" r="8" fill="' + VERM2 + '"/>';
    s += '<circle cx="284" cy="352" r="5" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2"/>';
    s += big(454, 448, 'M', 150, INK, { stretch: 84, ls: -8, op: 0.12 });
    s += t(34, 448, '6 FLOORS / 3 LANGUAGES / 0 PARALLAX', { size: 8, fill: INK, ls: 1.4, op: 0.62 });
    s += '<rect x="34" y="80" width="120" height="3" fill="' + INK + '"/>';
    s += t(34, 104, 'CALM-MOTION SYSTEM', { size: 8, fill: INK, ls: 1.5, op: 0.66 });
    return svg('Meridian Wing wayfinding: sky ribbon with ward plates and a calm route line', s);
  }

  /* 06 — Small Weather: sun, cloud, rain, a week of small bars. */
  function weather() {
    let s = '<rect width="640" height="480" fill="' + INK + '"/>';
    s += '<defs><pattern id="wx-dots" width="12" height="12" patternUnits="userSpaceOnUse">' +
      '<circle cx="1" cy="1" r=".7" fill="' + PAPER + '" opacity=".1"/></pattern></defs>';
    s += '<rect width="640" height="480" fill="url(#wx-dots)"/>';
    s += t(32, 46, 'MUSEUM VOOR KLEIN WEER / DELFT', { size: 8.5, fill: MUTED, ls: 1.8 });
    s += t(608, 46, '10 MIN AGO', { size: 8.5, fill: CITRUS, ls: 1.6, anchor: 'end' });
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      s += '<line x1="' + (470 + Math.cos(a) * 66) + '" y1="' + (140 + Math.sin(a) * 66) + '" x2="' + (470 + Math.cos(a) * 86) + '" y2="' + (140 + Math.sin(a) * 86) + '" stroke="' + CITRUS + '" stroke-width="2.4"/>';
    }
    s += '<circle cx="470" cy="140" r="46" fill="' + CITRUS + '"/>';
    s += '<path d="M258 246 h136 a30 30 0 0 0 -10 -58 a44 44 0 0 0 -84 -6 a34 34 0 0 0 -42 64 z" fill="' + PAPER + '"/>';
    for (let i = 0; i < 5; i += 1) {
      s += '<line x1="' + (274 + i * 24) + '" y1="268" x2="' + (266 + i * 24) + '" y2="' + (304 + (i % 2) * 14) + '" stroke="' + SKY + '" stroke-width="3" stroke-linecap="round"/>';
    }
    s += big(30, 268, '12', 176, PAPER, { stretch: 66, ls: -8 });
    s += big(200, 268, '°', 176, CITRUS, { stretch: 100, ls: -4 });
    s += t(36, 298, 'LIGHT RAIN / WIND SW 3', { size: 8.5, fill: MUTED, ls: 1.4 });
    const heights = [86, 58, 118, 74, 140, 96, 66];
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    heights.forEach(function (h, i) {
      const x = 44 + i * 84;
      s += '<rect x="' + x + '" y="' + (428 - h) + '" width="46" height="' + h + '" fill="' + (i === 4 ? CITRUS : PAPER) + '" opacity="' + (i === 4 ? 1 : 0.16) + '"/>';
      s += t(x + 23, 452, days[i], { size: 9, fill: MUTED, anchor: 'middle', ls: 1 });
    });
    s += '<line x1="32" y1="428" x2="608" y2="428" stroke="' + PAPER + '" stroke-opacity=".26"/>';
    s += t(608, 298, 'SUN → RAIN / 900 MS', { size: 8, fill: MUTED, ls: 1.3, anchor: 'end' });
    return svg('Museum of Small Weather facade: sun, rain cloud and a week of temperature bars', s);
  }

  /* 07 — Salt & Steel: riveted plates, stencil letter, hazard band. */
  function saltsteel() {
    let s = '<rect width="640" height="480" fill="' + VERM2 + '"/>';
    s += '<defs><pattern id="haz" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="17" height="34" fill="' + CITRUS + '"/><rect x="17" width="17" height="34" fill="' + INK + '"/></pattern></defs>';
    function plate(x, y, w, h, op) {
      let p = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + VERM2 + '" stroke="' + PAPER + '" stroke-opacity="' + (op || 0.45) + '" stroke-width="1.2"/>';
      [[x + 10, y + 10], [x + w - 10, y + 10], [x + 10, y + h - 10], [x + w - 10, y + h - 10]].forEach(function (c) {
        p += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="2.6" fill="' + PAPER + '" opacity=".8"/>';
      });
      return p;
    }
    s += plate(214, 64, 396, 132, 0.4);
    s += plate(214, 208, 186, 150, 0.4);
    s += plate(412, 208, 198, 150, 0.4);
    s += t(232, 92, 'HALL 02 / BAY 14', { size: 8, fill: PAPER, ls: 1.6, op: 0.72 });
    s += big(232, 176, 'S&S', 92, PAPER, { stretch: 70, ls: -4 });
    s += t(232, 236, 'STENCIL CUT', { size: 8, fill: CITRUS, ls: 1.4 });
    s += t(432, 236, 'NO 42 / SAFETY', { size: 8, fill: CITRUS, ls: 1.4 });
    s += big(36, 336, 'S', 300, PAPER, { stretch: 62, ls: -6 });
    s += '<rect x="0" y="404" width="640" height="52" fill="url(#haz)"/>';
    s += '<rect x="0" y="404" width="640" height="52" fill="' + INK + '" opacity=".12"/>';
    s += '<rect x="32" y="56" width="152" height="86" fill="' + PAPER + '" stroke="' + INK + '"/>';
    s += t(46, 82, 'ZOUT', { size: 15, weight: 700, fill: INK, ls: 0.6 });
    s += t(46, 104, '& STAAL', { size: 15, weight: 700, fill: INK, ls: 0.6 });
    s += t(46, 126, 'MAKERIJ / 1994', { size: 7, fill: INK, ls: 1.2, op: 0.6 });
    s += t(32, 392, 'MOTION STOPS AT THE WORKSHOP DOOR', { size: 8, fill: PAPER, ls: 1.3, op: 0.82 });
    return svg('Salt and Steel maker space identity: riveted plates, stencil S and hazard stripes', s);
  }

  /* 08 — Kalder: perspective floor, columns of letters, visitors. */
  function kalder() {
    let s = '<rect width="640" height="480" fill="' + INK + '"/>';
    s += t(32, 46, 'KALDER / TOURING PAVILION 340 M²', { size: 8.5, fill: MUTED, ls: 1.7 });
    s += t(608, 46, 'FLOOR 30 HZ', { size: 8.5, fill: CITRUS, ls: 1.5, anchor: 'end' });
    for (let i = 0; i <= 8; i += 1) {
      s += '<line x1="' + (i * 80) + '" y1="480" x2="320" y2="150" stroke="' + PAPER + '" stroke-opacity=".14"/>';
    }
    [180, 214, 258, 314, 384, 470].forEach(function (y, i) {
      s += '<line x1="0" y1="' + y + '" x2="640" y2="' + y + '" stroke="' + PAPER + '" stroke-opacity="' + (0.08 + i * 0.02) + '"/>';
    });
    const letters = ['K', 'A', 'L', 'D', 'E', 'R'];
    letters.forEach(function (l, i) {
      const x = 92 + i * 92;
      s += '<rect x="' + (x - 1) + '" y="196" width="2" height="212" fill="' + PAPER + '" opacity=".22"/>';
      s += t(x, 366, l, { font: 'Archivo KK', size: 58, weight: 800, fill: i % 2 ? CITRUS : PAPER, anchor: 'middle', ls: 0 });
      s += t(x, 388, '0' + (i + 1), { size: 7, fill: MUTED, anchor: 'middle', ls: 1 });
    });
    [[150, 428, 7], [250, 446, 9], [344, 420, 6], [452, 444, 10], [536, 424, 8]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + PAPER + '" opacity=".9"/>';
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] + 7) + '" fill="none" stroke="' + PAPER + '" stroke-opacity=".22"/>';
    });
    s += big(486, 150, '↗', 128, 'none', { stretch: 100, extra: ' stroke="' + CITRUS + '" stroke-width="2"', op: 0.9 });
    s += '<rect x="32" y="424" width="150" height="2" fill="' + CITRUS + '"/>';
    s += t(32, 444, 'WALL LOOP 9 S / FLOOR LIVE', { size: 8, fill: MUTED, ls: 1.2 });
    return svg('Kalder Pavilion: perspective floor with columns of letters and visitor dots', s);
  }

  const ARTS = {
    noordhaven: noordhaven,
    tessellate: tessellate,
    atrium: atrium,
    bellwether: bellwether,
    meridian: meridian,
    weather: weather,
    saltsteel: saltsteel,
    kalder: kalder
  };

  window.KKArt = {
    render: function (key, uid) {
      const fn = ARTS[key];
      return fn ? fn(uid || 'x') : '';
    }
  };
})();
