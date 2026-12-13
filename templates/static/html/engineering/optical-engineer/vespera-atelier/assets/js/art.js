/* Vespera Atelier — camera drawing. Hand-built SVG, no raster assets. */
(function () {
  'use strict';

  const NW = 940;
  const NH = 720;
  const B = { x: 190, y: 262, w: 560, h: 232 };
  const L = { x: 404, y: 396 };

  const n = (v) => Math.round(v * 100) / 100;

  function ticks(cx, cy, r1, r2, count, step) {
    let d = '';
    const off = step || 0;
    for (let i = 0; i < count; i++) {
      const a = ((i / count) * 360 + off) * (Math.PI / 180);
      const x1 = cx + Math.cos(a) * r1;
      const y1 = cy + Math.sin(a) * r1;
      const x2 = cx + Math.cos(a) * r2;
      const y2 = cy + Math.sin(a) * r2;
      d += 'M' + n(x1) + ' ' + n(y1) + 'L' + n(x2) + ' ' + n(y2);
    }
    return d;
  }

  function arc(cx, cy, r, a0, a1) {
    const p0 = [cx + Math.cos((a0 * Math.PI) / 180) * r, cy + Math.sin((a0 * Math.PI) / 180) * r];
    const p1 = [cx + Math.cos((a1 * Math.PI) / 180) * r, cy + Math.sin((a1 * Math.PI) / 180) * r];
    const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
    return 'M' + n(p0[0]) + ' ' + n(p0[1]) + 'A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + n(p1[0]) + ' ' + n(p1[1]);
  }

  function knurlRing(cx, cy, r1, r2, count) {
    return '<path d="' + ticks(cx, cy, r1, r2, count) + '" fill="none" stroke="rgba(9,13,18,.7)" stroke-width="1.1"/>';
  }

  /* Paths default to a black fill in SVG; every stroke-only path says so. */
  function sealed(markup) {
    return markup.replace(/<path\b(?![^>]*\bfill=)/g, '<path fill="none"');
  }

  /* ------------------------------------------------------------ defs */
  function defs(p, tech) {
    return (
      '<defs>' +
      '<linearGradient id="' + p + 'ti" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f4f7fb"/><stop offset=".16" stop-color="#d9e0e9"/>' +
      '<stop offset=".52" stop-color="#a9b3c0"/><stop offset=".68" stop-color="#c9d2dc"/>' +
      '<stop offset="1" stop-color="#6f7a88"/></linearGradient>' +
      '<linearGradient id="' + p + 'tiH" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#e8edf4"/><stop offset=".22" stop-color="#c2ccd8"/>' +
      '<stop offset=".5" stop-color="#8e9aa8"/><stop offset=".78" stop-color="#c5cfda"/>' +
      '<stop offset="1" stop-color="#77828f"/></linearGradient>' +
      '<linearGradient id="' + p + 'barrel" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#2b323c"/><stop offset=".18" stop-color="#4b5462"/>' +
      '<stop offset=".42" stop-color="#252d38"/><stop offset=".72" stop-color="#39424f"/>' +
      '<stop offset="1" stop-color="#161c24"/></linearGradient>' +
      '<linearGradient id="' + p + 'leather" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#252d38"/><stop offset=".5" stop-color="#1a212a"/>' +
      '<stop offset="1" stop-color="#11161d"/></linearGradient>' +
      '<radialGradient id="' + p + 'glass" cx=".38" cy=".32" r=".82">' +
      '<stop offset="0" stop-color="#dae8f9" stop-opacity=".92"/>' +
      '<stop offset=".18" stop-color="#7f92b4" stop-opacity=".85"/>' +
      '<stop offset=".46" stop-color="#2a3247"/>' +
      '<stop offset=".74" stop-color="#131a26"/><stop offset="1" stop-color="#080c12"/></radialGradient>' +
      '<radialGradient id="' + p + 'glass2" cx=".62" cy=".7" r=".7">' +
      '<stop offset="0" stop-color="#8b5cf6" stop-opacity=".55"/>' +
      '<stop offset=".5" stop-color="#1d2433" stop-opacity=".9"/>' +
      '<stop offset="1" stop-color="#0a0e14"/></radialGradient>' +
      '<linearGradient id="' + p + 'vf" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#7d8db0"/><stop offset=".35" stop-color="#22304a"/>' +
      '<stop offset=".62" stop-color="#111a29"/><stop offset="1" stop-color="#5a4a8f"/></linearGradient>' +
      '<pattern id="' + p + 'hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<line x1="0" y1="0" x2="0" y2="4" stroke="rgba(238,242,246,.05)" stroke-width="1"/></pattern>' +
      (tech
        ? '<linearGradient id="' + p + 'warm" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0" stop-color="#8b5cf6" stop-opacity=".9"/>' +
          '<stop offset="1" stop-color="#6d3ce8" stop-opacity=".4"/></linearGradient>'
        : '') +
      '</defs>'
    );
  }

  /* ------------------------------------------------------------ lens */
  function lens(p, tech) {
    const cx = L.x;
    const cy = L.y;
    let s = '';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="118" fill="url(#' + p + 'tiH)" stroke="#5d6875" stroke-width="1.2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="112" fill="none" stroke="rgba(13,17,23,.55)" stroke-width="2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="104" fill="url(#' + p + 'barrel)" stroke="#111720" stroke-width="1.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="99" fill="none" stroke="rgba(238,242,246,.22)" stroke-width="1"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="96" fill="#1b222c"/>';
    s += knurlRing(cx, cy, 88, 96, 88);
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="88" fill="none" stroke="rgba(238,242,246,.2)" stroke-width="1"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="84" fill="url(#' + p + 'ti)"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="70" fill="#0f151c" stroke="rgba(238,242,246,.2)" stroke-width="1"/>';
    s += kids(p, cx, cy);
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="63" fill="#151c25" stroke="rgba(238,242,246,.22)" stroke-width="1.2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="61" fill="url(#' + p + 'glass)" stroke="rgba(9,13,18,.8)" stroke-width="2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="61" fill="none" stroke="rgba(139,92,246,.55)" stroke-width="1.4"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="47" fill="url(#' + p + 'glass2)" opacity=".92"/>';
    s += '<path d="' + arc(cx, cy, 52, 196, 286) + '" fill="none" stroke="rgba(238,242,246,.55)" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<path d="' + arc(cx, cy, 52, 12, 70) + '" fill="none" stroke="rgba(163,230,53,.5)" stroke-width="1.5" stroke-linecap="round"/>';
    s += '<path d="' + arc(cx, cy, 42, 150, 208) + '" fill="none" stroke="rgba(139,92,246,.75)" stroke-width="1.6" stroke-linecap="round"/>';
    s += '<ellipse cx="' + (cx - 20) + '" cy="' + (cy - 22) + '" rx="14" ry="8" fill="rgba(255,255,255,.09)" transform="rotate(-32 ' + (cx - 20) + ' ' + (cy - 22) + ')"/>';
    s += '<circle cx="' + (cx + 44) + '" cy="' + (cy - 20) + '" r="2" fill="#a3e635"/>';
    s += '<path id="' + p + 'ringPath" d="M' + (cx - 100) + ' ' + cy + 'a100 100 0 0 1 200 0" fill="none"/>';
    s += '<text font-family="Commit Mono, monospace" font-size="6" letter-spacing="1.6" fill="rgba(238,242,246,.52)">' +
      '<textPath href="#' + p + 'ringPath" startOffset="19%">VESPERA OPTIK 1:2 / 50 · Ø52 · TRIESTE</textPath></text>';
    return s;
  }

  function kids(p, cx, cy) {
    let s = '';
    const labels = ['1.4', '2', '2.8', '4', '5.6', '8', '16'];
    labels.forEach((v, i) => {
      const a = -148 + i * 21.5;
      const x = cx + Math.cos((a * Math.PI) / 180) * 77;
      const y = cy + Math.sin((a * Math.PI) / 180) * 77;
      s += '<text x="' + n(x) + '" y="' + n(y + 2) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="6.2" fill="rgba(26,33,42,.82)">' + v + '</text>';
      if (i < labels.length - 1) {
        const a2 = a + 10.75;
        s += '<line x1="' + n(cx + Math.cos((a2 * Math.PI) / 180) * 71) + '" y1="' + n(cy + Math.sin((a2 * Math.PI) / 180) * 71) + '" x2="' + n(cx + Math.cos((a2 * Math.PI) / 180) * 79) + '" y2="' + n(cy + Math.sin((a2 * Math.PI) / 180) * 79) + '" stroke="rgba(26,33,42,.55)" stroke-width="1"/>';
      }
    });
    s += '<path d="M' + (cx + 30) + ' ' + (cy - 70) + 'l7 4-4 7-7-4z" fill="#8b5cf6"/>';
    return s;
  }

  /* ------------------------------------------------------------ top plate */
  function top(p, tech) {
    let s = '';
    const y = B.y;
    s += '<path d="M' + (B.x + 8) + ' ' + (y + 46) + 'L' + B.x + ' ' + (y + 34) + 'V' + (y + 10) + 'q0-10 10-10H' + (B.x + B.w - 10) + 'q10 0 10 10v24l-8 12z" fill="url(#' + p + 'tiH)" stroke="#6b7684" stroke-width="1.1"/>';
    s += '<rect x="' + (B.x + 10) + '" y="' + (y + 3) + '" width="' + (B.w - 20) + '" height="6" fill="rgba(255,255,255,.5)"/>';
    s += '<text x="' + (B.x + 26) + '" y="' + (y + 30) + '" font-family="Switzer, sans-serif" font-weight="700" font-size="15" letter-spacing="4.2" fill="#4d5764">VESPERA</text>';
    s += '<text x="' + (B.x + 27) + '" y="' + (y + 40) + '" font-family="Commit Mono, monospace" font-size="5.6" letter-spacing="1.8" fill="rgba(38,46,56,.66)">ATELIER · TRIESTE</text>';

    // viewfinder window
    s += '<rect x="596" y="270" width="98" height="32" rx="3" fill="#0b1119" stroke="#7b8593" stroke-width="2"/>';
    s += '<rect x="600" y="274" width="90" height="24" rx="2" fill="url(#' + p + 'vf)"/>';
    s += '<path d="M604 296l20-18" stroke="rgba(255,255,255,.28)" stroke-width="1.4"/>';
    s += '<path d="M622 296l26-22" stroke="rgba(163,230,53,.35)" stroke-width="1"/>';
    // rangefinder + illumination windows
    s += '<rect x="550" y="276" width="30" height="20" rx="2" fill="#0b1119" stroke="#7b8593" stroke-width="1.6"/>';
    s += '<rect x="553" y="279" width="24" height="14" rx="1" fill="url(#' + p + 'vf)" opacity=".85"/>';
    s += '<circle cx="538" cy="287" r="6" fill="#101823" stroke="#8b95a2" stroke-width="1.4"/>';
    s += '<circle cx="538" cy="287" r="2.4" fill="rgba(163,230,53,.75)"/>';
    // frame counter
    s += '<rect x="706" y="286" width="20" height="14" rx="2" fill="#0f151d" stroke="#7b8593" stroke-width="1.2"/>';
    s += '<text x="716" y="296.5" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" fill="#c6f268">12</text>';

    // speed dial
    s += '<rect x="268" y="224" width="100" height="42" rx="7" fill="url(#' + p + 'tiH)" stroke="#6b7684" stroke-width="1.2"/>';
    let dialTicks = '';
    for (let dx = 277; dx <= 359; dx += 5) dialTicks += 'M' + dx + ' 228v7';
    for (let dx = 277; dx <= 359; dx += 5) dialTicks += 'M' + dx + ' 258v5';
    s += '<path d="' + dialTicks + '" stroke="rgba(13,17,23,.42)" stroke-width="1"/>';
    s += '<rect x="276" y="235" width="84" height="22" rx="3" fill="#222a34" stroke="rgba(9,13,18,.6)" stroke-width="1"/>';
    s += '<text x="318" y="250.5" text-anchor="middle" font-family="Commit Mono, monospace" font-size="8" letter-spacing="1" fill="rgba(238,242,246,.78)">1/1000</text>';
    s += '<path d="M313 219l5-7 5 7z" fill="#8b5cf6"/>';
    s += '<circle cx="268" cy="245" r="3" fill="none" stroke="rgba(13,17,23,.4)"/>';
    s += '<circle cx="368" cy="245" r="3" fill="none" stroke="rgba(13,17,23,.4)"/>';

    // shutter button
    s += '<circle cx="408" cy="248" r="20" fill="url(#' + p + 'tiH)" stroke="#6b7684" stroke-width="1.2"/>';
    s += '<circle cx="408" cy="248" r="13" fill="#d6dce5" stroke="#8b95a2" stroke-width="1"/>';
    s += '<circle cx="408" cy="248" r="13" fill="none" stroke="rgba(139,92,246,.6)" stroke-width="1.6"/>';
    s += '<circle cx="408" cy="247" r="6" fill="#eef2f6"/>';

    // hot shoe
    s += '<rect x="436" y="252" width="72" height="11" rx="2" fill="#c3ccd7" stroke="#7b8593" stroke-width="1"/>';
    s += '<rect x="466" y="250" width="12" height="15" rx="1.5" fill="#8e99a6"/>';

    // advance lever
    s += '<path d="M500 274l72-22 20-6" fill="none" stroke="url(#' + p + 'tiH)" stroke-width="9" stroke-linecap="round"/>';
    s += '<path d="M500 274l72-22 20-6" fill="none" stroke="rgba(13,17,23,.35)" stroke-width="1.2" stroke-linecap="round"/>';
    s += '<circle cx="598" cy="244" r="11" fill="url(#' + p + 'tiH)" stroke="#6b7684" stroke-width="1.2"/>';
    s += '<circle cx="598" cy="244" r="4" fill="#2a323c"/>';

    // strap lugs
    s += '<rect x="172" y="296" width="20" height="28" rx="4" fill="url(#' + p + 'tiH)" stroke="#6b7684" stroke-width="1.1"/>';
    s += '<rect x="748" y="296" width="20" height="28" rx="4" fill="url(#' + p + 'tiH)" stroke="#6b7684" stroke-width="1.1"/>';
    return s;
  }

  /* ------------------------------------------------------------ body */
  function body(p, tech) {
    let s = '';
    s += '<rect x="' + B.x + '" y="' + (B.y + 44) + '" width="' + B.w + '" height="' + (B.h - 44) + '" rx="12" fill="url(#' + p + 'leather)" stroke="#2b3440" stroke-width="1.2"/>';
    s += '<rect x="' + (B.x + 6) + '" y="' + (B.y + 50) + '" width="' + (B.w - 12) + '" height="' + (B.h - 62) + '" rx="8" fill="url(#' + p + 'leather)"/>';
    s += '<rect x="' + (B.x + 6) + '" y="' + (B.y + 50) + '" width="' + (B.w - 12) + '" height="' + (B.h - 62) + '" rx="8" fill="url(#' + p + 'hatch)"/>';
    s += '<rect x="' + (B.x + 6) + '" y="' + (B.y + 50) + '" width="' + (B.w - 12) + '" height="' + (B.h - 62) + '" rx="8" fill="none" stroke="rgba(238,242,246,.08)" stroke-width="1"/>';
    // bottom plate
    s += '<path d="M' + (B.x + 2) + ' ' + (B.y + 226) + 'L' + (B.x + 14) + ' ' + (B.y + 232) + 'H' + (B.x + B.w - 14) + 'l12-6v-6H' + (B.x + 2) + 'z" fill="url(#' + p + 'tiH)" stroke="#6b7684" stroke-width="1"/>';
    s += '<circle cx="404" cy="' + (B.y + 232) + '" r="9" fill="#1a222c" stroke="#7b8593" stroke-width="1.2"/>';
    // bayonet mount behind the lens: a machined ring with a dark throat
    s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="128" fill="url(#' + p + 'tiH)" stroke="#5d6875" stroke-width="1.2"/>';
    s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="120" fill="#12181f"/>';
    s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="112" fill="url(#' + p + 'ti)" stroke="rgba(13,17,23,.5)" stroke-width="1"/>';
    s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="99" fill="#141a22" stroke="rgba(238,242,246,.24)" stroke-width="1"/>';
    s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="94" fill="none" stroke="rgba(139,92,246,.32)" stroke-width="1" stroke-dasharray="3 6"/>';
    [0, 120, 240].forEach((a) => {
      const rad = (a * Math.PI) / 180;
      const x = L.x + Math.cos(rad) * 105;
      const y = L.y + Math.sin(rad) * 105;
      s += '<rect x="' + n(x - 8) + '" y="' + n(y - 4) + '" width="16" height="8" rx="2" fill="rgba(238,242,246,.4)" transform="rotate(' + a + ' ' + n(x) + ' ' + n(y) + ')"/>';
    });
    s += '<rect x="' + (L.x - 42) + '" y="' + (L.y - 28) + '" width="84" height="56" rx="3" fill="#05080c" stroke="rgba(163,230,53,.55)" stroke-width="1.4"/>';
    s += '<rect x="' + (L.x - 34) + '" y="' + (L.y - 20) + '" width="68" height="40" rx="1.5" fill="none" stroke="rgba(163,230,53,.22)" stroke-width="1"/>';
    s += '<text x="' + L.x + '" y="' + (L.y + 3) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="10" letter-spacing="1.4" fill="rgba(163,230,53,.85)">36 × 24</text>';
    s += '<text x="' + L.x + '" y="' + (L.y + 16) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="5.6" letter-spacing="1.6" fill="rgba(238,242,246,.4)">FILM GATE</text>';
    // self-timer + small details
    s += '<circle cx="242" cy="438" r="10" fill="#111820" stroke="#5d6875" stroke-width="1.4"/>';
    s += '<path d="M242 432v8" stroke="#8e99a6" stroke-width="1.4"/>';
    s += '<circle cx="272" cy="438" r="2.6" fill="rgba(139,92,246,.8)"/>';
    // badge
    s += '<text x="690" y="452" text-anchor="end" font-family="Commit Mono, monospace" font-size="9" letter-spacing="2.4" fill="rgba(238,242,246,.46)">NO.04</text>';
    return s;
  }

  /* ------------------------------------------------------------ skins */
  function finished(prefix) {
    const p = prefix || 'fv';
    return sealed('<svg viewBox="0 0 940 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Vespera 04 rangefinder camera">' + defs(p) +
      '<g class="cam">' + body(p) + lens(p) + top(p) + '</g></svg>');
  }

  function blueprint(prefix) {
    const p = prefix || 'bp';
    const v = 'rgba(183,156,255,.92)';
    const vd = 'rgba(139,92,246,.55)';
    const lime = 'rgba(163,230,53,.85)';
    const dim = 'rgba(199,214,232,.62)';
    const f = 'font-family="Commit Mono, monospace"';
    let s = '';
    s += '<rect x="' + B.x + '" y="' + B.y + '" width="' + B.w + '" height="' + B.h + '" rx="12" fill="rgba(139,92,246,.045)" stroke="' + v + '" stroke-width="1.6"/>';
    s += '<path d="M' + (B.x + 8) + ' ' + (B.y + 46) + 'L' + B.x + ' ' + (B.y + 34) + 'V' + (B.y + 10) + 'q0-10 10-10H' + (B.x + B.w - 10) + 'q10 0 10 10v24l-8 12" fill="none" stroke="' + v + '" stroke-width="1.6"/>';
    s += '<rect x="' + (B.x + 6) + '" y="' + (B.y + 50) + '" width="' + (B.w - 12) + '" height="' + (B.h - 62) + '" rx="8" fill="none" stroke="' + vd + '" stroke-width="1" stroke-dasharray="3 5"/>';
    // rangefinder optics internal path
    s += '<path d="M550 286L404 396" stroke="' + lime + '" stroke-width="1.1" stroke-dasharray="7 5"/>';
    s += '<path d="M600 286L470 340L404 396" stroke="' + lime + '" stroke-width="1" stroke-dasharray="2 6" opacity=".7"/>';
    s += '<path d="M518 336l18-18 14 14-18 18z" fill="none" stroke="' + lime + '" stroke-width="1.1"/>';
    s += '<circle cx="550" cy="286" r="7" fill="none" stroke="' + lime + '" stroke-width="1"/>';
    s += '<circle cx="600" cy="286" r="7" fill="none" stroke="' + lime + '" stroke-width="1"/>';
    // lens construction
    [118, 112, 104, 94, 86, 70, 61, 47].forEach((r, i) => {
      s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="' + r + '" fill="none" stroke="' + (i % 3 === 0 ? v : vd) + '" stroke-width="' + (i === 0 ? 1.8 : 1) + '"' + (i === 4 ? ' stroke-dasharray="14 6"' : '') + '/>';
    });
    // blades
    for (let i = 0; i < 6; i++) {
      s += '<g transform="rotate(' + i * 60 + ' ' + L.x + ' ' + L.y + ')"><path d="M' + (L.x + 8) + ' ' + (L.y - 58) + 'a58 58 0 0 1 45 22l-30 20a22 22 0 0 0-17-9z" fill="none" stroke="' + vd + '" stroke-width=".9"/></g>';
    }
    // helicoid threads
    for (let i = 0; i < 7; i++) {
      s += '<path d="' + arc(L.x, L.y, 76 + i * 5, 30, 150) + '" fill="none" stroke="' + (i % 2 ? vd : lime) + '" stroke-width=".8" opacity=".55"/>';
    }
    // gears
    [[300, 420, 34], [344, 448, 22], [268, 466, 16]].forEach((g) => {
      s += '<circle cx="' + g[0] + '" cy="' + g[1] + '" r="' + g[2] + '" fill="none" stroke="' + vd + '" stroke-width="1"/>';
      s += '<circle cx="' + g[0] + '" cy="' + g[1] + '" r="' + (g[2] - 6) + '" fill="none" stroke="' + vd + '" stroke-width=".8" stroke-dasharray="2 3"/>';
      s += '<path d="' + ticks(g[0], g[1], g[2] - 2, g[2] + 4, 22) + '" stroke="' + vd + '" stroke-width=".9"/>';
    });
    // top plate internals
    s += '<rect x="268" y="224" width="100" height="42" rx="7" fill="none" stroke="' + v + '" stroke-width="1.4"/>';
    s += '<path d="' + ticks(318, 245, 40, 47, 34) + '" stroke="' + vd + '" stroke-width="1"/>';
    s += '<circle cx="408" cy="248" r="20" fill="none" stroke="' + v + '" stroke-width="1.4"/>';
    s += '<circle cx="408" cy="248" r="13" fill="none" stroke="' + vd + '" stroke-width="1"/>';
    s += '<path d="M500 274l72-22 20-6" fill="none" stroke="' + v + '" stroke-width="1.4"/>';
    s += '<circle cx="598" cy="244" r="11" fill="none" stroke="' + v + '" stroke-width="1.2"/>';
    s += '<rect x="596" y="270" width="98" height="32" rx="3" fill="none" stroke="' + v + '" stroke-width="1.4"/>';
    s += '<rect x="550" y="276" width="30" height="20" rx="2" fill="none" stroke="' + v + '" stroke-width="1.2"/>';
    s += '<circle cx="538" cy="287" r="6" fill="none" stroke="' + lime + '" stroke-width="1"/>';
    // dims
    s += '<path d="M190 196h560M190 190v12M750 190v12" stroke="' + dim + '" stroke-width="1"/>';
    s += '<text x="470" y="186" text-anchor="middle" ' + f + ' font-size="9" letter-spacing="1.4" fill="' + dim + '">142.5</text>';
    s += '<path d="M158 262v232M152 262h12M152 494h12" stroke="' + dim + '" stroke-width="1"/>';
    s += '<text x="146" y="382" text-anchor="middle" transform="rotate(-90 146 382)" ' + f + ' font-size="9" letter-spacing="1.4" fill="' + dim + '">65.0</text>';
    s += '<path d="M404 396l82-82M470 316l16-16M486 300l-6 2 4 6z" stroke="' + dim + '" stroke-width="1" fill="none"/>';
    s += '<text x="492" y="296" ' + f + ' font-size="8.5" fill="' + dim + '">Ø 116</text>';
    s += '<path d="M330 512v-8M330 508h74" stroke="' + dim + '" stroke-width="1"/>';
    s += '<text x="338" y="530" ' + f + ' font-size="8.5" fill="' + dim + '">FLANGE 27.8</text>';
    // centre lines
    s += '<path d="M404 246v300M244 396h320" stroke="' + lime + '" stroke-width=".8" stroke-dasharray="16 4 3 4" opacity=".5"/>';
    // part tags
    const tags = [['01', 236, 286], ['02', 470, 356], ['03', 470, 470], ['04', 340, 340], ['05', 690, 470]];
    tags.forEach((t) => {
      s += '<circle cx="' + t[1] + '" cy="' + t[2] + '" r="12" fill="rgba(13,17,23,.9)" stroke="' + lime + '" stroke-width="1.2"/>';
      s += '<text x="' + t[1] + '" y="' + (t[2] + 3.4) + '" text-anchor="middle" ' + f + ' font-size="8" fill="' + lime + '">' + t[0] + '</text>';
    });
    // annotations
    s += '<text x="' + (B.x + 22) + '" y="' + (B.y + 78) + '" ' + f + ' font-size="7" letter-spacing="1.6" fill="rgba(183,156,255,.5)">SECTION A–A · SCALE 1:1</text>';
    s += '<text x="' + (B.x + 22) + '" y="' + (B.y + 90) + '" ' + f + ' font-size="7" letter-spacing="1.6" fill="rgba(183,156,255,.34)">HELICOID PITCH 0.75 · TORQUE 0.6 Nm</text>';
    // crop marks
    const marks = [[178, 250], [762, 250], [178, 506], [762, 506]];
    marks.forEach((m) => {
      s += '<path d="M' + m[0] + ' ' + m[1] + 'h-10M' + m[0] + ' ' + m[1] + 'v-10" stroke="' + lime + '" stroke-width="1" opacity=".55"/>';
      s += '<path d="M' + m[0] + ' ' + m[1] + 'h10M' + m[0] + ' ' + m[1] + 'v10" stroke="' + lime + '" stroke-width="1" opacity=".55"/>';
    });
    s += '<text x="' + (B.x + B.w - 20) + '" y="530" text-anchor="end" ' + f + ' font-size="8" letter-spacing="1.6" fill="rgba(183,156,255,.45)">SHEET 04 / 09</text>';
    return sealed('<svg viewBox="0 0 940 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Vespera 04 optical blueprint">' + s + '</svg>');
  }

  /* ------------------------------------------------------------ exploded */
  function annular(cx, cy, r0, r1, a0, a1) {
    const pt = (r, a) => [cx + Math.cos((a * Math.PI) / 180) * r, cy + Math.sin((a * Math.PI) / 180) * r];
    const p1 = pt(r1, a0);
    const p2 = pt(r1, a1);
    const p3 = pt(r0, a1);
    const p4 = pt(r0, a0);
    return ('M' + n(p1[0]) + ' ' + n(p1[1]) + 'A' + r1 + ' ' + r1 + ' 0 0 1 ' + n(p2[0]) + ' ' + n(p2[1]) +
      'L' + n(p3[0]) + ' ' + n(p3[1]) + 'A' + r0 + ' ' + r0 + ' 0 0 0 ' + n(p4[0]) + ' ' + n(p4[1]) + 'Z');
  }

  function exploded(prefix) {
    const p = prefix || 'ex';
    let s = '<svg viewBox="0 0 940 720" role="img" aria-label="Exploded view of the Vespera 04: top plate, leaf shutter, helicoid, doublet and body">' + defs(p, true);
    s += '<g class="part part--body" data-part="body">' + body(p, true) + '</g>';

    // leaf shutter: five overlapping steel blades in a machined housing
    s += '<g class="part part--shutter" data-part="shutter">' +
      '<circle cx="' + L.x + '" cy="' + L.y + '" r="92" fill="rgba(9,13,18,.55)"/>' +
      '<circle cx="' + L.x + '" cy="' + L.y + '" r="92" fill="none" stroke="url(#' + p + 'tiH)" stroke-width="3"/>' +
      '<circle cx="' + L.x + '" cy="' + L.y + '" r="86" fill="#0e131a" stroke="rgba(238,242,246,.3)" stroke-width="1"/>' +
      '<path d="' + ticks(L.x, L.y, 80, 88, 54) + '" fill="none" stroke="rgba(238,242,246,.22)" stroke-width="1"/>';
    for (let i = 0; i < 5; i++) {
      const a0 = -90;
      const a1 = -18;
      s += '<g transform="rotate(' + i * 72 + ' ' + L.x + ' ' + L.y + ')">' +
        '<g class="blade" style="--i:' + i + '">' +
        '<path d="' + annular(L.x, L.y, 20, 80, a0, a1) + '" fill="' + (i % 2 ? '#b6c0cd' : '#d3dae3') + '" stroke="#0d1117" stroke-width="1.3"/>' +
        '<path d="' + arc(L.x, L.y, 62, a0 + 6, a0 + 42) + '" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.6"/></g></g>';
    }
    s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="21" fill="#070b10" stroke="rgba(139,92,246,.55)" stroke-width="1.4"/>';
    s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="5" fill="#a3e635"/>';
    s += '<path d="M' + (L.x + 66) + ' ' + (L.y - 60) + 'l22 14-10 16-22-14z" fill="#8d98a5" stroke="#0d1117" stroke-width="1"/>';
    s += '</g>';

    // helicoid barrel: thread stack and machined rings
    s += '<g class="part part--helicoid" data-part="helicoid">';
    s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="106" fill="rgba(9,13,18,.4)"/>';
    [100, 88, 76, 64].forEach((r, i) => {
      s += '<g class="thread" style="--i:' + i + '">' +
        '<circle cx="' + L.x + '" cy="' + L.y + '" r="' + r + '" fill="none" stroke="url(#' + p + 'barrel)" stroke-width="11"/>' +
        '<circle cx="' + L.x + '" cy="' + L.y + '" r="' + (r + 5) + '" fill="none" stroke="rgba(238,242,246,.42)" stroke-width="1"/>' +
        '<circle cx="' + L.x + '" cy="' + L.y + '" r="' + (r - 5) + '" fill="none" stroke="rgba(9,13,18,.7)" stroke-width="1.4"/>' +
        '<path d="' + arc(L.x, L.y, r + 3, 200, 340) + '" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="2"/>' +
        '<path d="' + arc(L.x, L.y, r, 20, 120) + '" fill="none" stroke="rgba(163,230,53,.3)" stroke-width="1.2"/></g>';
    });
    s += '<circle cx="' + L.x + '" cy="' + L.y + '" r="108" fill="none" stroke="rgba(238,242,246,.26)" stroke-width="1" stroke-dasharray="2 8"/>';
    s += '<path id="' + p + 'helixPath" d="M' + (L.x - 56) + ' ' + (L.y + 6) + 'a56 56 0 0 1 112 0" fill="none"/>';
    s += '<text font-family="Commit Mono, monospace" font-size="6" letter-spacing="1.4" fill="rgba(238,242,246,.5)"><textPath href="#' + p + 'helixPath" startOffset="22%">HELICOID · PITCH 0.75</textPath></text>';
    s += '</g>';
    s += '<g class="part part--glass" data-part="glass">' +
      '<circle cx="' + L.x + '" cy="' + L.y + '" r="66" fill="none" stroke="rgba(238,242,246,.35)" stroke-width="1"/>' +
      '<g class="el el--rear"><circle cx="' + (L.x + 6) + '" cy="' + (L.y + 8) + '" r="46" fill="url(#' + p + 'glass2)" stroke="rgba(139,92,246,.6)" stroke-width="1.4"/>' +
      '<path d="' + arc(L.x + 6, L.y + 8, 38, 200, 280) + '" fill="none" stroke="rgba(163,230,53,.5)" stroke-width="1.4"/></g>' +
      '<g class="el el--front"><circle cx="' + (L.x - 2) + '" cy="' + (L.y - 2) + '" r="60" fill="url(#' + p + 'glass)" stroke="rgba(238,242,246,.55)" stroke-width="1.6"/>' +
      '<path d="' + arc(L.x - 2, L.y - 2, 52, 196, 288) + '" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="' + (L.x - 20) + '" cy="' + (L.y - 22) + '" rx="15" ry="9" fill="rgba(255,255,255,.2)" transform="rotate(-32 ' + (L.x - 20) + ' ' + (L.y - 22) + ')"/></g>' +
      '</g>';
    s += '<g class="part part--top" data-part="top">' + top(p, true) + '</g>';
    s += '<g class="axis" aria-hidden="true"><path d="M404 150v470" stroke="rgba(163,230,53,.22)" stroke-width="1" stroke-dasharray="2 10"/></g>';
    s += '</svg>';
    return sealed(s);
  }

  /* ------------------------------------------------------------ series minis */
  function mini(kind) {
    const p = 'mn' + kind;
    const st = 'fill="none" stroke="rgba(238,242,246,.7)" stroke-width="1.5"';
    const v = 'stroke="rgba(139,92,246,.8)"';
    let s = '<svg viewBox="0 0 300 200" aria-hidden="true">';
    s += '<defs><linearGradient id="' + p + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7ecf3"/><stop offset=".5" stop-color="#a9b3c0"/><stop offset="1" stop-color="#6f7a88"/></linearGradient></defs>';
    if (kind === '04') {
      s += '<rect x="52" y="64" width="196" height="86" rx="7" ' + st + '/>';
      s += '<rect x="52" y="64" width="196" height="18" rx="7" fill="url(#' + p + ')" opacity=".8"/>';
      s += '<circle cx="128" cy="112" r="34" fill="none" stroke="rgba(238,242,246,.55)" stroke-width="1.4"/>';
      s += '<circle cx="128" cy="112" r="24" fill="none" ' + v + ' stroke-width="1.2"/>';
      s += '<circle cx="128" cy="112" r="12" fill="rgba(139,92,246,.22)" stroke="rgba(183,156,255,.6)" stroke-width="1"/>';
      s += '<rect x="182" y="70" width="44" height="13" rx="2" fill="none" stroke="rgba(238,242,246,.5)" stroke-width="1"/>';
      s += '<circle cx="196" cy="58" r="9" fill="none" stroke="rgba(238,242,246,.55)" stroke-width="1.4"/>';
      s += '<path d="M216 92h18M216 104h18" stroke="rgba(163,230,53,.6)" stroke-width="1.2"/>';
    } else if (kind === '06') {
      s += '<rect x="44" y="50" width="212" height="106" rx="8" ' + st + '/>';
      s += '<rect x="44" y="50" width="212" height="20" rx="8" fill="url(#' + p + ')" opacity=".75"/>';
      s += '<rect x="60" y="78" width="180" height="66" rx="4" fill="none" stroke="rgba(238,242,246,.3)" stroke-width="1" stroke-dasharray="4 4"/>';
      s += '<circle cx="150" cy="112" r="26" fill="none" stroke="rgba(238,242,246,.6)" stroke-width="1.4"/>';
      s += '<circle cx="150" cy="112" r="17" fill="none" ' + v + ' stroke-width="1.2"/>';
      s += '<path d="M128 32h44l8 18h-60z" fill="none" stroke="rgba(238,242,246,.6)" stroke-width="1.4"/>';
      s += '<path d="M136 38v10M164 38v10" stroke="rgba(163,230,53,.6)" stroke-width="1.2"/>';
    } else {
      s += '<path d="M48 150l14-96h44l10 30h68l10-30h44l14 96z" fill="none" stroke="rgba(238,242,246,.6)" stroke-width="1.4"/>';
      s += '<rect x="78" y="66" width="30" height="84" fill="none" ' + st + '/>';
      s += '<rect x="192" y="66" width="30" height="84" fill="none" ' + st + '/>';
      s += '<path d="M108 82l14 18-14 18 14 18-14 18M192 82l-14 18 14 18-14 18 14 18" stroke="rgba(183,156,255,.7)" stroke-width="1.2" fill="none"/>';
      s += '<circle cx="93" cy="108" r="14" fill="none" stroke="rgba(238,242,246,.6)" stroke-width="1.2"/>';
      s += '<circle cx="93" cy="108" r="7" fill="none" stroke="rgba(139,92,246,.7)" stroke-width="1"/>';
      s += '<path d="M48 150h216" stroke="rgba(238,242,246,.35)" stroke-width="2"/>';
      s += '<path d="M132 150v20M180 150v20" stroke="rgba(163,230,53,.55)" stroke-width="1.2"/>';
    }
    s += '</svg>';
    return sealed(s);
  }

  window.VArt = { finished, blueprint, exploded, mini, lens, top, body };
})();
