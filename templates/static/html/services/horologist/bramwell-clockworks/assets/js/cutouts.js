/* Bramwell Clockworks — background-less transparent calibre cutouts.
   Every movement is drawn as stroke and translucent fill only, so the SVG
   composites straight onto the charcoal page with no plate behind it.
   Anatomy: plate, perlage, barrel, going train, escapement, balance, cock,
   bridges, jewels, stem. Exposes window.BramwellCutouts.build(spec). */

(function () {
  'use strict';

  var UID = 0;
  var COBALT = '#7FA8FF';
  var ORANGE = '#F08A52';
  var RUBY = '#E0453A';
  var GOLD = 'rgba(200,155,60,.85)';

  function rng(seed) {
    var s = Math.abs(Math.floor(seed)) % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
  }
  function n(v) { return Math.round(v * 10) / 10; }

  function teethPath(cx, cy, r, teeth, skew) {
    var step = (Math.PI * 2) / teeth;
    var inner = r * 0.8;
    var d = '';
    for (var i = 0; i < teeth; i++) {
      var a = i * step + (skew || 0);
      var p = [
        [cx + Math.cos(a) * inner, cy + Math.sin(a) * inner],
        [cx + Math.cos(a + step * 0.18) * r, cy + Math.sin(a + step * 0.18) * r],
        [cx + Math.cos(a + step * 0.44) * r, cy + Math.sin(a + step * 0.44) * r],
        [cx + Math.cos(a + step * 0.6) * inner, cy + Math.sin(a + step * 0.6) * inner]
      ];
      d += (i === 0 ? 'M' : 'L') + n(p[0][0]) + ' ' + n(p[0][1]);
      d += 'L' + n(p[1][0]) + ' ' + n(p[1][1]);
      d += 'A' + n(r) + ' ' + n(r) + ' 0 0 1 ' + n(p[2][0]) + ' ' + n(p[2][1]);
      d += 'L' + n(p[3][0]) + ' ' + n(p[3][1]);
      d += 'A' + n(inner) + ' ' + n(inner) + ' 0 0 1 ' + n(p[0][0]) + ' ' + n(p[0][1]);
    }
    return d + 'Z';
  }

  function spiral(cx, cy, r0, r1, turns, rot) {
    var pts = [];
    var steps = Math.ceil(turns * 40);
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var a = t * turns * Math.PI * 2 + (rot || 0);
      var r = r0 + (r1 - r0) * t;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    var d = 'M' + n(pts[0][0]) + ' ' + n(pts[0][1]);
    for (var j = 1; j < pts.length; j++) d += 'L' + n(pts[j][0]) + ' ' + n(pts[j][1]);
    return d;
  }

  function sector(cx, cy, rOuter, rInner, a0, a1) {
    function pt(r, a) { return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }
    var p0 = pt(rOuter, a0), p1 = pt(rOuter, a1), p2 = pt(rInner, a1), p3 = pt(rInner, a0);
    var large = (a1 - a0) > Math.PI ? 1 : 0;
    return 'M' + n(p0[0]) + ' ' + n(p0[1]) +
      'A' + n(rOuter) + ' ' + n(rOuter) + ' 0 ' + large + ' 1 ' + n(p1[0]) + ' ' + n(p1[1]) +
      'L' + n(p2[0]) + ' ' + n(p2[1]) +
      'A' + n(rInner) + ' ' + n(rInner) + ' 0 ' + large + ' 0 ' + n(p3[0]) + ' ' + n(p3[1]) + 'Z';
  }

  function platePath(shape) {
    if (shape === 'cushion') {
      return 'M62 25 H178 A37 37 0 0 1 215 62 V178 A37 37 0 0 1 178 215 H62 A37 37 0 0 1 25 178 V62 A37 37 0 0 1 62 25 Z';
    }
    if (shape === 'tonneau') {
      return 'M84 23 C104 19 136 19 156 23 C174 45 191 82 191 120 C191 158 174 195 156 217 C136 221 104 221 84 217 C66 195 49 158 49 120 C49 82 66 45 84 23 Z';
    }
    if (shape === 'octagon') {
      return 'M86 26 L154 26 L214 86 L214 154 L154 214 L86 214 L26 154 L26 86 Z';
    }
    return '';
  }

  function jewel(x, y, r) {
    r = r || 3.6;
    return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r + 1.4) + '" fill="none" stroke="' + GOLD + '" stroke-width=".7"/>' +
      '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="rgba(224,69,58,.82)" stroke="rgba(232,236,239,.45)" stroke-width=".5"/>' +
      '<circle cx="' + n(x - r * 0.25) + '" cy="' + n(y - r * 0.3) + '" r="' + n(r * 0.28) + '" fill="rgba(255,255,255,.55)"/>';
  }

  function screw(x, y, r) {
    r = r || 3;
    var a = 0.6;
    return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="rgba(232,236,239,.07)" stroke="rgba(232,236,239,.62)" stroke-width=".65"/>' +
      '<line x1="' + n(x - Math.cos(a) * r * 0.7) + '" y1="' + n(y - Math.sin(a) * r * 0.7) + '" x2="' + n(x + Math.cos(a) * r * 0.7) + '" y2="' + n(y + Math.sin(a) * r * 0.7) + '" stroke="rgba(232,236,239,.62)" stroke-width=".65"/>';
  }

  function gear(cx, cy, r, teeth, opts) {
    opts = opts || {};
    var sp = opts.spokes === undefined ? 4 : opts.spokes;
    var out = '';
    out += '<path d="' + teethPath(cx, cy, r, teeth, opts.skew || 0) + '" fill="rgba(232,236,239,.045)" stroke="rgba(232,236,239,' + (opts.edge || 0.66) + ')" stroke-width=".7"/>';
    out += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r * 0.76) + '" fill="none" stroke="rgba(232,236,239,.3)" stroke-width=".55"/>';
    for (var i = 0; i < sp; i++) {
      var a = (i / sp) * Math.PI * 2 + 0.4;
      out += '<line x1="' + n(cx + Math.cos(a) * r * 0.16) + '" y1="' + n(cy + Math.sin(a) * r * 0.16) + '" x2="' + n(cx + Math.cos(a) * r * 0.74) + '" y2="' + n(cy + Math.sin(a) * r * 0.74) + '" stroke="rgba(232,236,239,.34)" stroke-width=".6"/>';
    }
    out += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r * 0.22) + '" fill="none" stroke="rgba(232,236,239,.55)" stroke-width=".65"/>';
    out += jewel(cx, cy, Math.max(2.2, r * 0.13));
    return out;
  }

  /* a bridge: translucent band, parallel bevelled edges, brushed centreline */
  function bridge(d, w, accent) {
    w = w || 14;
    var half = w / 2 - 0.4;
    return '<path d="' + d + '" fill="none" stroke="rgba(232,236,239,.14)" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" transform="translate(0 ' + (-half) + ')" fill="none" stroke="rgba(232,236,239,.7)" stroke-width=".85" stroke-linecap="round"/>' +
      '<path d="' + d + '" transform="translate(0 ' + half + ')" fill="none" stroke="rgba(232,236,239,.58)" stroke-width=".85" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + (accent || 'rgba(232,236,239,.3)') + '" stroke-width=".5" stroke-dasharray="1 4" opacity=".7"/>';
  }

  function balance(cx, cy, r, accent) {
    var out = '';
    out += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '" fill="rgba(232,236,239,.02)" stroke="rgba(232,236,239,.78)" stroke-width="1.8"/>';
    out += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r * 0.9) + '" fill="none" stroke="rgba(232,236,239,.3)" stroke-width=".5"/>';
    for (var i = 0; i < 3; i++) {
      var a = (i / 3) * Math.PI * 2 - Math.PI / 2 + 0.2;
      out += '<line x1="' + n(cx + Math.cos(a) * r * 0.14) + '" y1="' + n(cy + Math.sin(a) * r * 0.14) + '" x2="' + n(cx + Math.cos(a) * r * 0.9) + '" y2="' + n(cy + Math.sin(a) * r * 0.9) + '" stroke="rgba(232,236,239,.64)" stroke-width="1.15"/>';
    }
    for (var k = 0; k < 6; k++) {
      var ang = (k / 6) * Math.PI * 2 + 0.4;
      out += '<circle cx="' + n(cx + Math.cos(ang) * r * 0.955) + '" cy="' + n(cy + Math.sin(ang) * r * 0.955) + '" r="1.4" fill="none" stroke="rgba(232,236,239,.6)" stroke-width=".55"/>';
    }
    out += '<path d="' + spiral(cx, cy, r * 0.1, r * 0.66, 4.2, 0.3) + '" fill="none" stroke="' + accent + '" stroke-width=".5" opacity=".8"/>';
    out += jewel(cx, cy, 3.2);
    return out;
  }

  function rotor(cx, cy, r, kind, accent) {
    if (kind === 'none') return '';
    var out = '';
    if (kind === 'micro') {
      out += '<path d="' + sector(cx, cy - 32, 40, 12, -2.55, 0.35) + '" fill="rgba(232,236,239,.05)" stroke="rgba(232,236,239,.58)" stroke-width=".8"/>';
      out += '<path d="' + sector(cx, cy - 32, 39, 31, -2.4, 0.2) + '" fill="rgba(232,236,239,.11)" stroke="' + accent + '" stroke-width=".5" opacity=".8"/>';
      out += '<circle cx="' + n(cx) + '" cy="' + n(cy - 32) + '" r="9" fill="none" stroke="rgba(232,236,239,.6)" stroke-width=".8"/>';
      out += jewel(cx, cy - 32, 3);
    } else if (kind === 'ring') {
      out += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r * 0.82) + '" fill="none" stroke="rgba(232,236,239,.5)" stroke-width="7" stroke-dasharray="52 10 18 10"/>';
      out += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r * 0.82 + 3.6) + '" fill="none" stroke="rgba(232,236,239,.28)" stroke-width=".6"/>';
      out += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r * 0.82 - 3.6) + '" fill="none" stroke="rgba(232,236,239,.28)" stroke-width=".6"/>';
      out += '<path d="' + sector(cx, cy, r * 0.55, r * 0.2, 0.3, 2.7) + '" fill="rgba(232,236,239,.05)" stroke="' + accent + '" stroke-width=".6"/>';
      out += screw(cx, cy, 3);
    } else {
      var a0 = -2.85, a1 = -0.28;
      out += '<path d="' + sector(cx, cy, r * 0.86, r * 0.34, a0, a1) + '" fill="rgba(232,236,239,.045)" stroke="rgba(232,236,239,.55)" stroke-width=".85"/>';
      out += '<path d="' + sector(cx, cy, r * 0.855, r * 0.74, a0 + 0.04, a1 - 0.04) + '" fill="rgba(232,236,239,.1)" stroke="' + accent + '" stroke-width=".55" opacity=".85"/>';
      for (var i = 0; i < 3; i++) {
        var a = a0 + 0.5 + i * 0.7;
        out += '<line x1="' + n(cx + Math.cos(a) * r * 0.38) + '" y1="' + n(cy + Math.sin(a) * r * 0.38) + '" x2="' + n(cx + Math.cos(a) * r * 0.8) + '" y2="' + n(cy + Math.sin(a) * r * 0.8) + '" stroke="rgba(232,236,239,.2)" stroke-width=".5"/>';
      }
      out += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r * 0.3) + '" fill="rgba(232,236,239,.05)" stroke="rgba(232,236,239,.5)" stroke-width=".7"/>';
      out += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="6" fill="none" stroke="rgba(232,236,239,.6)" stroke-width=".8"/>';
      out += jewel(cx, cy, 2.8);
    }
    return out;
  }

  /* bridge sets: barrel bridge, balance cock, escape bridge (all roughly horizontal) */
  var SETS = [
    {
      barrel: [13, 'M36 96 C52 72 78 60 104 62 C124 63 142 70 152 80'],
      cock: [12, 'M196 156 C178 178 148 190 124 164'],
      escape: [8, 'M186 104 C170 112 158 122 150 132']
    },
    {
      barrel: [14, 'M34 112 C50 84 78 68 110 70 C132 71 150 80 162 92'],
      cock: [11, 'M196 148 C182 172 154 184 126 160'],
      escape: [7, 'M190 118 C176 124 162 130 152 138']
    },
    {
      barrel: [12, 'M40 90 C58 66 86 56 116 60 C138 63 154 74 164 88'],
      cock: [13, 'M194 160 C176 184 146 190 122 162'],
      escape: [8, 'M182 110 C168 116 156 124 146 134']
    },
    {
      barrel: [15, 'M38 104 C54 76 82 62 112 66 C136 69 152 80 160 90'],
      cock: [12, 'M192 150 C178 176 150 186 125 161'],
      escape: [7, 'M188 112 C174 118 160 128 151 136']
    }
  ];

  function build(spec) {
    spec = spec || {};
    var i = spec.index === undefined ? 0 : spec.index;
    var r = rng(i * 617 + 53);
    var uid = 'bw' + (++UID) + '_' + i;
    var shape = spec.shape || ['round', 'cushion', 'round', 'tonneau'][i % 4];
    var set = SETS[(i + Math.floor(i / 4)) % SETS.length];
    var accent = i % 4 === 0 ? COBALT : (i % 4 === 1 ? ORANGE : 'rgba(232,236,239,.7)');
    var rotorKind = spec.rotor || ['central', 'micro', 'ring', 'none'][i % 4];
    var bal = [120 + (r() - 0.5) * 6, 157 + (r() - 0.5) * 4, 31 + (r() - 0.5) * 2];
    var b = [66 + (r() - 0.5) * 5, 84 + (r() - 0.5) * 5, 25];
    var gears = [
      [104 + (r() - 0.5) * 4, 104 + (r() - 0.5) * 4, 19, 26],
      [138 + (r() - 0.5) * 4, 97 + (r() - 0.5) * 4, 15, 22],
      [159 + (r() - 0.5) * 4, 117 + (r() - 0.5) * 4, 12, 18]
    ];

    var out = '<svg viewBox="0 0 240 240" role="img" aria-label="' + (spec.label || 'Calibre cutout drawing') + '" xmlns="http://www.w3.org/2000/svg">';
    out += '<defs><clipPath id="' + uid + '">';
    if (shape === 'round') out += '<circle cx="120" cy="120" r="97"/>';
    else out += '<path d="' + platePath(shape) + '"/>';
    out += '</clipPath></defs>';

    /* plate */
    if (shape === 'round') {
      out += '<circle cx="120" cy="120" r="97" fill="none" stroke="rgba(232,236,239,.64)" stroke-width="1.15"/>';
      out += '<circle cx="120" cy="120" r="92.5" fill="none" stroke="rgba(232,236,239,.16)" stroke-width=".6" stroke-dasharray="1 4"/>';
    } else {
      out += '<path d="' + platePath(shape) + '" fill="none" stroke="rgba(232,236,239,.64)" stroke-width="1.15"/>';
      out += '<path d="' + platePath(shape) + '" fill="none" stroke="rgba(232,236,239,.16)" stroke-width=".6" stroke-dasharray="1 4" transform="translate(120 120) scale(.955) translate(-120 -120)"/>';
    }

    /* perlage + inner bevel */
    out += '<g clip-path="url(#' + uid + ')">';
    for (var py = 44; py < 204; py += 12) {
      for (var px = 38; px < 208; px += 12) {
        if ((px * 3 + py * 5) % 7 === 0) continue;
        out += '<circle cx="' + (px + (py % 24 === 0 ? 6 : 0)) + '" cy="' + py + '" r="1.05" fill="rgba(232,236,239,.075)"/>';
      }
    }
    out += '<circle cx="120" cy="120" r="88" fill="none" stroke="rgba(232,236,239,.1)" stroke-width="2"/>';
    out += '</g>';

    /* rotor sits under the train */
    out += rotor(120, 118, 96, rotorKind, accent);

    /* barrel */
    out += '<circle cx="' + n(b[0]) + '" cy="' + n(b[1]) + '" r="' + n(b[2]) + '" fill="rgba(232,236,239,.04)" stroke="rgba(232,236,239,.6)" stroke-width=".9"/>';
    out += '<circle cx="' + n(b[0]) + '" cy="' + n(b[1]) + '" r="' + n(b[2] * 0.66) + '" fill="none" stroke="rgba(232,236,239,.26)" stroke-width=".55"/>';
    out += '<path d="' + spiral(b[0], b[1], 2.5, b[2] * 0.62, 3.4, 1) + '" fill="none" stroke="rgba(232,236,239,.38)" stroke-width=".55"/>';
    out += jewel(b[0], b[1], 2.6);

    /* going train */
    for (var g = 0; g < gears.length; g++) {
      out += gear(gears[g][0], gears[g][1], gears[g][2], gears[g][3], { skew: r() * 0.16, spokes: 4 });
    }
    /* escape wheel with more teeth, closer to the balance */
    out += gear(150, 136, 8.5, 15, { spokes: 3, edge: 0.85, skew: 0.1 });

    /* pallet fork bridging the last two */
    out += '<path d="M143 128 L150 122 M143 128 L134 143" fill="none" stroke="rgba(232,236,239,.7)" stroke-width="1.2" stroke-linecap="round"/>';
    out += '<circle cx="143" cy="128" r="2.4" fill="none" stroke="rgba(232,236,239,.7)" stroke-width=".7"/>';
    out += '<rect x="148.6" y="121" width="4" height="6" rx=".8" fill="' + ORANGE + '" opacity=".9" transform="rotate(-24 150 124)"/>';
    out += '<rect x="131.4" y="140" width="4" height="6" rx=".8" fill="' + ORANGE + '" opacity=".9" transform="rotate(30 133 143)"/>';

    /* bridges */
    out += bridge(set.barrel[1], set.barrel[0], accent);
    out += bridge(set.escape[1], set.escape[0], null);

    /* balance + cock (cock sits over the balance) */
    out += balance(bal[0], bal[1], bal[2], accent);
    out += bridge(set.cock[1], set.cock[0], accent);
    out += '<circle cx="' + n(bal[0]) + '" cy="' + n(bal[1]) + '" r="' + n(bal[2] * 0.42) + '" fill="none" stroke="rgba(232,236,239,.4)" stroke-width=".6" stroke-dasharray="2 3"/>';
    out += jewel(bal[0], bal[1], 3.6);

    /* bridge feet, screws and corner jewels */
    out += screw(44, 96, 3);
    out += screw(189, 148, 3.1);
    out += screw(184, 106, 2.6);
    var spots = [[54, 158], [168, 170], [62, 54], [176, 62]];
    for (var s = 0; s < spots.length; s++) {
      if (s % 2 === 0) out += screw(spots[s][0] + (r() - 0.5) * 4, spots[s][1] + (r() - 0.5) * 4, 2.8);
      else out += jewel(spots[s][0] + (r() - 0.5) * 4, spots[s][1] + (r() - 0.5) * 4, 2.8);
    }

    /* winding stem at 3 o'clock */
    out += '<path d="M204 120 h12" stroke="rgba(232,236,239,.55)" stroke-width="1.7"/>';
    out += '<rect x="214" y="114" width="8" height="12" rx="1.8" fill="none" stroke="rgba(232,236,239,.65)" stroke-width=".85"/>';
    out += '<line x1="216.4" y1="115.6" x2="219.6" y2="124.4" stroke="rgba(232,236,239,.4)" stroke-width=".5"/>';

    /* engraving */
    out += '<text x="120" y="203" text-anchor="middle" font-family="Commit Mono, monospace" font-size="6.4" letter-spacing="1.8" fill="rgba(232,236,239,.58)">' + (spec.engrave || 'BRAMWELL') + '</text>';
    out += '<text x="120" y="212" text-anchor="middle" font-family="Commit Mono, monospace" font-size="4.8" letter-spacing="1.2" fill="rgba(232,236,239,.32)">SWISS LEVER · ' + (spec.jewels || 21) + ' JEWELS · ' + (spec.beatLabel || '28,800 A/H') + '</text>';

    out += '</svg>';
    return out;
  }

  window.BramwellCutouts = { build: build };
})();
