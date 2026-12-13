/* Vespera Atelier — background-less cutout drawings for the optics shelf */
(function () {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const n = (v) => Math.round(v * 100) / 100;

  function defs(p, glassA, glassB) {
    return (
      '<defs>' +
      '<linearGradient id="' + p + 'ti" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f2f5fa"/><stop offset=".2" stop-color="#d3dbe5"/>' +
      '<stop offset=".52" stop-color="#a3adba"/><stop offset=".74" stop-color="#cbd3dd"/>' +
      '<stop offset="1" stop-color="#707b89"/></linearGradient>' +
      '<linearGradient id="' + p + 'dark" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#333c48"/><stop offset=".5" stop-color="#1a212a"/>' +
      '<stop offset="1" stop-color="#0b0f14"/></linearGradient>' +
      '<radialGradient id="' + p + 'glass" cx=".36" cy=".3" r=".86">' +
      '<stop offset="0" stop-color="#e2ecf9" stop-opacity=".96"/>' +
      '<stop offset=".2" stop-color="' + glassA + '"/>' +
      '<stop offset=".55" stop-color="#232c3e"/><stop offset="1" stop-color="#080c12"/></radialGradient>' +
      '<radialGradient id="' + p + 'coating" cx=".6" cy=".68" r=".7">' +
      '<stop offset="0" stop-color="' + glassB + '" stop-opacity=".75"/>' +
      '<stop offset=".55" stop-color="#1b2230" stop-opacity=".9"/><stop offset="1" stop-color="#0a0e14"/></radialGradient>' +
      '</defs>'
    );
  }

  function arc(cx, cy, r, a0, a1) {
    const p0 = [cx + Math.cos((a0 * Math.PI) / 180) * r, cy + Math.sin((a0 * Math.PI) / 180) * r];
    const p1 = [cx + Math.cos((a1 * Math.PI) / 180) * r, cy + Math.sin((a1 * Math.PI) / 180) * r];
    return 'M' + n(p0[0]) + ' ' + n(p0[1]) + 'A' + r + ' ' + r + ' 0 ' + (Math.abs(a1 - a0) > 180 ? 1 : 0) + ' 1 ' + n(p1[0]) + ' ' + n(p1[1]);
  }

  function ticks(cx, cy, r1, r2, count) {
    let d = '';
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      d += 'M' + n(cx + Math.cos(a) * r1) + ' ' + n(cy + Math.sin(a) * r1) +
        'L' + n(cx + Math.cos(a) * r2) + ' ' + n(cy + Math.sin(a) * r2);
    }
    return d;
  }

  /* ------------------------------------------------------------ front lens */
  function lensFront(p, cfg) {
    const cx = cfg.cx;
    const cy = cfg.cy;
    const R = cfg.R;
    let s = '';
    s += '<ellipse cx="' + cx + '" cy="' + (cy + R + 14) + '" rx="' + (R * 0.52) + '" ry="6" fill="rgba(0,0,0,.35)"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1.2"/>';
    s += '<path d="' + ticks(cx, cy, R - 6, R - 1, cfg.knurl || 84) + '" stroke="rgba(10,14,19,.55)" stroke-width="1.1"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 8) + '" fill="url(#' + p + 'dark)"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 13) + '" fill="none" stroke="rgba(238,242,246,.3)" stroke-width="1"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 18) + '" fill="#151c24"/>';
    s += '<path d="' + ticks(cx, cy, R - 26, R - 18, 72) + '" stroke="rgba(238,242,246,.22)" stroke-width="1"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 25) + '" fill="url(#' + p + 'ti)" opacity=".92"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 30) + '" fill="#0e141b"/>';
    const g = R - 46;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + g + '" fill="url(#' + p + 'glass)" stroke="rgba(139,92,246,.6)" stroke-width="1.4"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (g - 12) + '" fill="url(#' + p + 'coating)"/>';
    s += '<path d="' + arc(cx, cy, g - 6, 198, 286) + '" fill="none" stroke="rgba(255,255,255,.62)" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<path d="' + arc(cx, cy, g - 10, 14, 74) + '" fill="none" stroke="rgba(163,230,53,.5)" stroke-width="1.6" stroke-linecap="round"/>';
    if (cfg.labels !== false) {
      const labels = cfg.fstops || ['1.4', '2', '2.8', '4', '5.6', '8', '16'];
      labels.forEach((v, i) => {
        const a = -146 + i * (112 / (labels.length - 1));
        s += '<text x="' + n(cx + Math.cos((a * Math.PI) / 180) * (R - 32)) + '" y="' + n(cy + Math.sin((a * Math.PI) / 180) * (R - 32) + 2) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="5.4" fill="rgba(20,26,34,.8)">' + v + '</text>';
      });
      s += '<text x="' + cx + '" y="' + (cy + R + 26) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" letter-spacing="1.6" fill="rgba(231,237,244,.42)">' + (cfg.engrave || 'VESPERA') + '</text>';
    }
    if (cfg.hood) {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 7) + '" fill="none" stroke="url(#' + p + 'ti)" stroke-width="5" stroke-dasharray="160 20"/>';
    }
    return s;
  }

  /* ------------------------------------------------------------ profile lens */
  function lensSide(p, cfg) {
    const cy = 110;
    const x0 = 52;
    const x1 = 206;
    const h = cfg.h || 62;
    let s = '';
    s += '<ellipse cx="130" cy="' + (cy + h + 16) + '" rx="78" ry="6" fill="rgba(0,0,0,.35)"/>';
    s += '<rect x="' + x0 + '" y="' + (cy - h) + '" width="' + (x1 - x0) + '" height="' + h * 2 + '" rx="6" fill="url(#' + p + 'dark)" stroke="#4c5663" stroke-width="1.2"/>';
    // front glass, seen at a slight angle
    s += '<ellipse cx="' + (x0 + 6) + '" cy="' + cy + '" rx="16" ry="' + (h - 8) + '" fill="url(#' + p + 'glass)" stroke="rgba(139,92,246,.55)" stroke-width="1.4"/>';
    s += '<ellipse cx="' + (x0 + 4) + '" cy="' + cy + '" rx="9" ry="' + (h - 20) + '" fill="url(#' + p + 'coating)"/>';
    // rings along the barrel
    const rings = cfg.rings || [0.18, 0.34, 0.52, 0.66, 0.82];
    rings.forEach((t, i) => {
      const x = x0 + (x1 - x0) * t;
      s += '<rect x="' + n(x - 4) + '" y="' + (cy - h) + '" width="8" height="' + h * 2 + '" rx="2" fill="url(#' + p + 'ti)" opacity="' + (i % 2 ? '.85' : '.55') + '"/>';
    });
    // knurled focus band
    const kx0 = x0 + (x1 - x0) * 0.34;
    const kx1 = x0 + (x1 - x0) * 0.52;
    let kn = '';
    for (let x = kx0 + 3; x < kx1 - 2; x += 4) kn += 'M' + n(x) + ' ' + (cy + h - 4) + 'v' + (-(h * 2 - 8));
    s += '<rect x="' + n(kx0) + '" y="' + (cy - h) + '" width="' + (kx1 - kx0) + '" height="' + h * 2 + '" fill="#1d242d"/>';
    s += '<path d="' + kn + '" stroke="rgba(238,242,246,.24)" stroke-width="1"/>';
    // aperture text and lime index
    s += '<text x="' + n(x0 + (x1 - x0) * 0.2) + '" y="' + (cy + 3) + '" font-family="Commit Mono, monospace" font-size="6.4" letter-spacing="1.2" fill="rgba(238,242,246,.5)">' + (cfg.engrave || 'OPTIK') + '</text>';
    s += '<path d="M' + n(x0 + (x1 - x0) * 0.62) + ' ' + (cy - h + 3) + 'v10" stroke="#a3e635" stroke-width="2"/>';
    // mount flange
    s += '<rect x="' + (x1 - 12) + '" y="' + (cy - h - 5) + '" width="16" height="' + (h * 2 + 10) + '" rx="4" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1"/>';
    s += '<circle cx="' + (x1 - 2) + '" cy="' + cy + '" r="3" fill="#0d1117"/>';
    s += '<text x="130" y="' + (cy + h + 30) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" letter-spacing="1.6" fill="rgba(231,237,244,.42)">' + (cfg.caption || '') + '</text>';
    return s;
  }

  /* ------------------------------------------------------------ leaf shutter */
  function leafShutter(p, cfg) {
    const cx = 130;
    const cy = 110;
    const R = cfg.R || 76;
    const blades = cfg.blades || 5;
    let s = '';
    s += '<ellipse cx="' + cx + '" cy="' + (cy + R + 16) + '" rx="52" ry="6" fill="rgba(0,0,0,.35)"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 10) + '" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1.2"/>';
    s += '<path d="' + ticks(cx, cy, R + 4, R + 10, 60) + '" stroke="rgba(10,14,19,.5)" stroke-width="1"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 2) + '" fill="#151c24"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="rgba(238,242,246,.3)" stroke-width="1"/>';
    for (let i = 0; i < blades; i++) {
      const a0 = -90;
      const a1 = a0 + 360 / blades + 6;
      const p1 = [cx + Math.cos((a0 * Math.PI) / 180) * R, cy + Math.sin((a0 * Math.PI) / 180) * R];
      const p2 = [cx + Math.cos((a1 * Math.PI) / 180) * R, cy + Math.sin((a1 * Math.PI) / 180) * R];
      const p3 = [cx + Math.cos((a1 * Math.PI) / 180) * 24, cy + Math.sin((a1 * Math.PI) / 180) * 24];
      const p4 = [cx + Math.cos((a0 * Math.PI) / 180) * 24, cy + Math.sin((a0 * Math.PI) / 180) * 24];
      const tone = ['#f4f7fb', '#a9b4c1', '#7c8795', '#d8dfe7', '#939fad'][i % 5];
      s += '<g transform="rotate(' + (i * 360) / blades + ' ' + cx + ' ' + cy + ')">' +
        '<path d="M' + n(p1[0]) + ' ' + n(p1[1]) + 'A' + R + ' ' + R + ' 0 0 1 ' + n(p2[0]) + ' ' + n(p2[1]) + 'L' + n(p3[0]) + ' ' + n(p3[1]) + 'A24 24 0 0 0 ' + n(p4[0]) + ' ' + n(p4[1]) + 'Z" fill="' + tone + '" stroke="#0d1117" stroke-width="1.6"/>' +
        '<path d="' + arc(cx, cy, R - 22, a0 + 8, a0 + 40) + '" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="1.6"/></g>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="24" fill="#070b10" stroke="rgba(139,92,246,.6)" stroke-width="1.2"/>';
    if (cfg.open) {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="16" fill="#0a0f15" stroke="rgba(163,230,53,.5)" stroke-width="1"/>';
      s += '<path d="' + arc(cx, cy, 18, 200, 330) + '" fill="none" stroke="rgba(163,230,53,.6)" stroke-width="1.2"/>';
    } else {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#a3e635"/>';
    }
    // cocking lever
    s += '<path d="M' + (cx + R + 4) + ' ' + (cy - 26) + 'l26 12-8 16-26-12z" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1"/>';
    s += '<circle cx="' + (cx + R + 22) + '" cy="' + (cy - 12) + '" r="5" fill="#1a212a"/>';
    s += '<text x="' + cx + '" y="' + (cy + R + 30) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" letter-spacing="1.6" fill="rgba(231,237,244,.42)">' + (cfg.caption || 'SHUTTER') + '</text>';
    return s;
  }

  /* ------------------------------------------------------------ focal plane shutter */
  function fpShutter(p, cfg) {
    let s = '';
    const x = 62;
    const y = 42;
    const w = 136;
    const h = 136;
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="url(#' + p + 'dark)" stroke="#4c5663" stroke-width="1.4"/>';
    s += '<rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="' + (w - 16) + '" height="' + (h - 16) + '" rx="3" fill="#070a0e" stroke="rgba(139,92,246,.45)" stroke-width="1"/>';
    for (let i = 0; i < 12; i++) {
      s += '<rect x="' + (x + 12) + '" y="' + (y + 14 + i * 9.4) + '" width="' + (w - 24) + '" height="6" rx="1" fill="' + (i < 5 ? 'rgba(214,222,232,.9)' : 'rgba(160,171,186,.85)') + '" stroke="rgba(13,17,23,.6)" stroke-width=".8"/>';
    }
    s += '<rect x="' + (x + 12) + '" y="' + (y + 118) + '" width="' + (w - 24) + '" height="8" rx="1" fill="#8b5cf6" opacity=".85"/>';
    s += '<circle cx="' + (x + w + 2) + '" cy="' + (y + h / 2) + '" r="10" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1.2"/>';
    s += '<circle cx="' + (x + w + 2) + '" cy="' + (y + h / 2) + '" r="4" fill="#0d1117"/>';
    s += '<path d="M' + (x - 10) + ' ' + (y + h / 2) + 'h8" stroke="#a3e635" stroke-width="2"/>';
    s += '<text x="130" y="' + (y + h + 22) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" letter-spacing="1.6" fill="rgba(231,237,244,.42)">' + (cfg.caption || 'FOCAL PLANE') + '</text>';
    return s;
  }

  /* ------------------------------------------------------------ finder */
  function viewfinder(p, cfg) {
    let s = '';
    const x = 66;
    const y = 46;
    const w = 128;
    const h = 104;
    s += '<ellipse cx="130" cy="182" rx="52" ry="6" fill="rgba(0,0,0,.3)"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1.3"/>';
    s += '<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="' + (w - 12) + '" height="' + (h - 12) + '" rx="7" fill="url(#' + p + 'dark)"/>';
    // front window
    s += '<rect x="' + (x + 14) + '" y="' + (y + 22) + '" width="' + (w - 28) + '" height="' + (h - 44) + '" rx="4" fill="url(#' + p + 'glass)" stroke="rgba(139,92,246,.55)" stroke-width="1.2"/>';
    // bright-line frames
    if (cfg.frames !== false) {
      s += '<rect x="' + (x + 24) + '" y="' + (y + 32) + '" width="' + (w - 48) + '" height="' + (h - 64) + '" fill="none" stroke="rgba(163,230,53,.8)" stroke-width="1.4"/>';
      s += '<rect x="' + (x + 34) + '" y="' + (y + 40) + '" width="' + (w - 68) + '" height="' + (h - 80) + '" fill="none" stroke="rgba(231,237,244,.55)" stroke-width="1"/>';
      s += '<path d="M' + (x + 34) + ' ' + (y + 40) + 'h10M' + (x + 34) + ' ' + (y + 40) + 'v10" stroke="rgba(231,237,244,.5)" stroke-width="1"/>';
    }
    // eyepiece
    s += '<circle cx="' + (x + w) + '" cy="' + (y + h / 2) + '" r="17" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1.2"/>';
    s += '<circle cx="' + (x + w) + '" cy="' + (y + h / 2) + '" r="10" fill="#0a0f15" stroke="rgba(139,92,246,.5)" stroke-width="1"/>';
    // shoe
    s += '<rect x="' + (x + w / 2 - 20) + '" y="' + (y + h - 2) + '" width="40" height="14" rx="2" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1"/>';
    s += '<rect x="' + (x + w / 2 - 6) + '" y="' + (y + h - 6) + '" width="12" height="6" fill="#8e99a6"/>';
    if (cfg.shoeClip) {
      s += '<rect x="' + (x + w / 2 - 26) + '" y="' + (y + h + 8) + '" width="52" height="8" rx="2" fill="#1a212a" stroke="rgba(238,242,246,.3)" stroke-width="1"/>';
    }
    s += '<text x="130" y="' + (y + h + (cfg.shoeClip ? 32 : 26)) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" letter-spacing="1.6" fill="rgba(231,237,244,.42)">' + (cfg.caption || 'FINDER') + '</text>';
    return s;
  }

  /* ------------------------------------------------------------ albada */
  function albada(p, cfg) {
    let s = '';
    s += '<path d="M58 54h144v96H58z" fill="url(#' + p + 'dark)" stroke="#4c5663" stroke-width="1.3"/>';
    s += '<path d="M66 62h128v80H66z" fill="none" stroke="url(#' + p + 'ti)" stroke-width="3"/>';
    s += '<path d="M66 62h128l-128 80z" fill="url(#' + p + 'glass)" opacity=".55"/>';
    s += '<path d="M74 70h96M74 134h96" stroke="rgba(163,230,53,.65)" stroke-width="1.2"/>';
    s += '<path d="M74 70v64M170 70v64" stroke="rgba(163,230,53,.65)" stroke-width="1.2"/>';
    s += '<path d="M58 54l-14-8M202 54l14-8" stroke="rgba(238,242,246,.35)" stroke-width="1.4"/>';
    s += '<rect x="112" y="150" width="36" height="12" rx="2" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1"/>';
    s += '<text x="130" y="182" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" letter-spacing="1.6" fill="rgba(231,237,244,.42)">' + (cfg.caption || 'ALBADA') + '</text>';
    return s;
  }

  /* ------------------------------------------------------------ iris unit */
  function irisUnit(p, cfg) {
    const cx = 130;
    const cy = 108;
    let s = '';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="72" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1.2"/>';
    s += '<path d="' + ticks(cx, cy, 62, 71, 54) + '" stroke="rgba(10,14,19,.5)" stroke-width="1"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="62" fill="#12181f"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="55" fill="#0a0f15" stroke="rgba(238,242,246,.24)" stroke-width="1"/>';
    for (let i = 0; i < 9; i++) {
      const a0 = -90 + (i * 360) / 9;
      const a1 = a0 + 40 + 7;
      const p1 = [cx + Math.cos((a0 * Math.PI) / 180) * 55, cy + Math.sin((a0 * Math.PI) / 180) * 55];
      const p2 = [cx + Math.cos((a1 * Math.PI) / 180) * 55, cy + Math.sin((a1 * Math.PI) / 180) * 55];
      const p3 = [cx + Math.cos((a1 * Math.PI) / 180) * 26, cy + Math.sin((a1 * Math.PI) / 180) * 26];
      const p4 = [cx + Math.cos((a0 * Math.PI) / 180) * 26, cy + Math.sin((a0 * Math.PI) / 180) * 26];
      s += '<g transform="rotate(' + (i * 360) / 9 + ' ' + cx + ' ' + cy + ')"><path d="M' + n(p1[0]) + ' ' + n(p1[1]) + 'A55 55 0 0 1 ' + n(p2[0]) + ' ' + n(p2[1]) + 'L' + n(p3[0]) + ' ' + n(p3[1]) + 'A26 26 0 0 0 ' + n(p4[0]) + ' ' + n(p4[1]) + 'Z" fill="' + (i % 2 ? '#aab5c2' : '#cdd5df') + '" stroke="#0d1117" stroke-width="1"/></g>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="26" fill="#06090d" stroke="rgba(139,92,246,.55)" stroke-width="1.2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="url(#' + p + 'glass)"/>';
    s += '<path d="M' + (cx + 66) + ' ' + (cy - 30) + 'l16 9-4 9-16-9z" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1"/>';
    s += '<text x="' + cx + '" y="' + (cy + 94) + '" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" letter-spacing="1.6" fill="rgba(231,237,244,.42)">' + (cfg.caption || 'IRIS') + '</text>';
    return s;
  }

  /* ------------------------------------------------------------ doublet */
  function doublet(p, cfg) {
    let s = '';
    // two cemented elements, shown apart at a cut edge
    s += '<path d="M78 132a52 52 0 0 1 104 0z" fill="url(#' + p + 'glass)" stroke="rgba(139,92,246,.6)" stroke-width="1.4"/>';
    s += '<path d="M70 132h120" stroke="rgba(238,242,246,.55)" stroke-width="2"/>';
    s += '<path d="M78 132a52 52 0 0 1 104 0" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.4"/>';
    s += '<path d="M84 156a46 46 0 0 1 92 0z" fill="url(#' + p + 'coating)" stroke="rgba(163,230,53,.5)" stroke-width="1.2"/>';
    s += '<path d="M84 156h92" stroke="rgba(238,242,246,.4)" stroke-width="1.6"/>';
    s += '<path d="M130 132v-46M126 92h8" stroke="rgba(238,242,246,.35)" stroke-width="1"/>';
    s += '<path d="M186 156a56 56 0 0 1-112 0" fill="none" stroke="rgba(238,242,246,.22)" stroke-width="1" stroke-dasharray="3 5"/>';
    s += '<path d="M60 132h12M188 132h12" stroke="#a3e635" stroke-width="1.4"/>';
    s += '<text x="130" y="186" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" letter-spacing="1.6" fill="rgba(231,237,244,.42)">' + (cfg.caption || 'DOUBLET · 50 MM') + '</text>';
    return s;
  }

  /* ------------------------------------------------------------ helicoid */
  function helicoid(p, cfg) {
    let s = '';
    s += '<ellipse cx="130" cy="176" rx="58" ry="7" fill="rgba(0,0,0,.32)"/>';
    // barrel body: rounded, slightly perspective
    s += '<path d="M70 58h120v96c0 12-26 22-60 22s-60-10-60-22z" fill="url(#' + p + 'dark)" stroke="#4c5663" stroke-width="1.3"/>';
    s += '<ellipse cx="130" cy="58" rx="60" ry="20" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1.2"/>';
    s += '<ellipse cx="130" cy="58" rx="46" ry="14" fill="#0c1117" stroke="rgba(238,242,246,.25)" stroke-width="1"/>';
    s += '<ellipse cx="130" cy="58" rx="28" ry="8" fill="url(#' + p + 'glass)" stroke="rgba(139,92,246,.5)" stroke-width="1"/>';
    // thread rings down the barrel
    [80, 100, 120, 140].forEach((y, i) => {
      s += '<path d="M70 ' + y + 'q60 22 120 0" fill="none" stroke="url(#' + p + 'ti)" stroke-width="6" opacity="' + (i % 2 ? '.55' : '.9') + '"/>';
      s += '<path d="M70 ' + (y + 4) + 'q60 22 120 0" fill="none" stroke="rgba(10,14,19,.55)" stroke-width="2"/>';
    });
    // thread helix hint
    s += '<path d="M76 86c18 10 40 14 54 14s36-4 54-14" fill="none" stroke="rgba(163,230,53,.4)" stroke-width="1.2"/>';
    s += '<circle cx="196" cy="106" r="9" fill="url(#' + p + 'ti)" stroke="#68737f" stroke-width="1"/>';
    s += '<circle cx="196" cy="106" r="3" fill="#0d1117"/>';
    s += '<text x="130" y="196" text-anchor="middle" font-family="Commit Mono, monospace" font-size="7" letter-spacing="1.6" fill="rgba(231,237,244,.42)">' + (cfg.caption || 'HELICOID · 0.75') + '</text>';
    return s;
  }

  /* ------------------------------------------------------------ dispatch */
  const ART = {
    // lenses
    'optik-21': function (p) {
      return lensFront(p, { cx: 130, cy: 106, R: 84, knurl: 96, engrave: '2.1 / 4 · Ø55', fstops: ['4', '5.6', '8', '11', '16'] });
    },
    'optik-28': function (p) {
      return lensSide(p, { h: 56, engrave: 'OPTIK 2.8 / 28', caption: '28 MM · 8 ELEMENTS', rings: [0.16, 0.3, 0.5, 0.62, 0.8] });
    },
    'optik-35': function (p) {
      return lensFront(p, { cx: 130, cy: 106, R: 78, knurl: 88, engrave: '3.5 / 2 · Ø39' });
    },
    'optik-50': function (p) {
      return lensFront(p, { cx: 130, cy: 104, R: 86, knurl: 104, engrave: '5.0 / 1.4 · Ø52', fstops: ['1.4', '2', '2.8', '4', '5.6', '8', '16'] });
    },
    'optik-75': function (p) {
      return lensSide(p, { h: 64, engrave: 'OPTIK 2 / 75', caption: '75 MM · SONNAR', rings: [0.2, 0.36, 0.56, 0.7] });
    },
    'optik-90': function (p) {
      return lensSide(p, { h: 52, engrave: 'OPTIK 2.8 / 90', caption: '90 MM · HOOD OUT', rings: [0.24, 0.4, 0.58, 0.72] });
    },
    // shutters
    'shutter-sh1': function (p) {
      return leafShutter(p, { R: 76, blades: 5, caption: 'SH-1 · FIVE BLADES' });
    },
    'shutter-sh1s': function (p) {
      return leafShutter(p, { R: 72, blades: 5, caption: 'SH-1S · 1/1000', open: true });
    },
    'shutter-fp2': function (p) {
      return fpShutter(p, { caption: 'FP-2 · TITANIUM' });
    },
    'shutter-shm': function (p) {
      return leafShutter(p, { R: 86, blades: 6, caption: 'SH-M · 6 × 7' });
    },
    // finders
    'finder-vf72': function (p) {
      return viewfinder(p, { caption: 'VF-72 · 0.72×' });
    },
    'finder-vf85': function (p) {
      return viewfinder(p, { caption: 'VF-85 · 0.85×', shoeClip: true });
    },
    'finder-alb1': function (p) {
      return albada(p, { caption: 'ALB-1 · CLIP-ON' });
    },
    // modules
    'module-ap6': function (p) {
      return irisUnit(p, { caption: 'AP-6 · NINE BLADES' });
    },
    'module-dl50': function (p) {
      return doublet(p, { caption: 'DL-50 · CEMENTED PAIR' });
    },
    'module-hc75': function (p) {
      return helicoid(p, { caption: 'HC-75 · 42 MM TRAVEL' });
    }
  };

  window.VOpticsArt = function (item) {
    const p = 'o' + item.id.replace(/[^a-z0-9]/gi, '');
    const draw = ART[item.id];
    const body = draw ? draw(p) : '';
    const tint = item.cat === 'shutter' ? ['#8b7bab', '#8b5cf6'] : ['#7d92b8', '#8b5cf6'];
    return '<svg viewBox="0 0 260 220" role="img" aria-label="' + item.name + ' cutout drawing">' +
      defs(p, tint[0], tint[1]) + body + '</svg>';
  };
})();
