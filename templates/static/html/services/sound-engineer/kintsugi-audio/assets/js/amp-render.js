/* Kintsugi Audio — background-less cutout valve amplifier renderer.
   Draws a 3/4 front elevation in SVG from a small set of build parameters.
   No images, no background: every part is a shape, a gradient or a line. */
(function () {
  'use strict';

  const FINISH = {
    graphite: {
      bodyA: '#33264A', bodyB: '#150F21', topA: '#3B2D55', topB: '#241936',
      faceA: '#241A35', faceB: '#171022', edge: '#6B6280', hi: 'rgba(244,245,248,0.55)',
      plate: '#4A4260', base: '#0D0814', metal: '#9A93AD', text: '#C9C2DC', shadow: '#05030A'
    },
    aluminium: {
      bodyA: '#EEF0F4', bodyB: '#C3C8D3', topA: '#F6F7FA', topB: '#D6DAE2',
      faceA: '#E9EBF0', faceB: '#C8CCD6', edge: '#7E8496', hi: 'rgba(255,255,255,0.9)',
      plate: '#9BA1AF', base: '#3F3A4C', metal: '#5E6270', text: '#3B3548', shadow: '#3A3550'
    },
    violet: {
      bodyA: '#3B2568', bodyB: '#1B1030', topA: '#4A2E80', topB: '#281747',
      faceA: '#2B1A47', faceB: '#1A0F2C', edge: '#8B72B8', hi: 'rgba(232,222,255,0.6)',
      plate: '#5B4680', base: '#0E0817', metal: '#B1A4C9', text: '#D9CFF0', shadow: '#08030F'
    }
  };

  const TUBES = {
    '300b': { w: 56, h: 124, bulb: true }, kt88: { w: 44, h: 116 }, kt150: { w: 50, h: 124 },
    el34: { w: 38, h: 102 }, '12ax7': { w: 30, h: 80 }, '6sn7': { w: 34, h: 90 },
    '6v6': { w: 36, h: 94 }, '6as7': { w: 42, h: 104 }
  };

  let seq = 0;

  function tubeMarkup(cx, baseY, t, f, uid, idx) {
    const w = t.w, h = t.h, r = w / 2, top = baseY - h;
    const plateW = w * 0.54, plateH = h * 0.4, plateY = top + h * 0.28;
    const glassTop = t.bulb ? `M${cx - r} ${baseY - 18} L${cx - r} ${top + r * 1.1} Q${cx - r} ${top} ${cx} ${top} Q${cx + r} ${top} ${cx + r} ${top + r * 1.1} L${cx + r} ${baseY - 18} Z` : '';
    return `
    <g class="tube" data-tube="${idx}">
      <ellipse cx="${cx}" cy="${baseY - 2}" rx="${r + 7}" ry="6" fill="url(#sh${uid})" opacity="0.55"/>
      ${t.bulb
        ? `<path d="${glassTop}" fill="url(#glass${uid})" stroke="${f.edge}" stroke-width="1.2"/>`
        : `<rect x="${cx - r}" y="${top}" width="${w}" height="${h - 12}" rx="${r}" fill="url(#glass${uid})" stroke="${f.edge}" stroke-width="1.2"/>`}
      <path d="M${cx - r + 4} ${top + h * 0.2} L${cx - r + 4} ${baseY - 26}" stroke="rgba(255,255,255,0.32)" stroke-width="2.4" opacity="0.7"/>
      <ellipse cx="${cx}" cy="${top + h * 0.58}" rx="${r * 0.98}" ry="${h * 0.3}" fill="url(#glow${uid})"/>
      <rect x="${cx - plateW / 2}" y="${plateY}" width="${plateW}" height="${plateH}" rx="2" fill="${f.plate}" opacity="0.9"/>
      <rect x="${cx - plateW / 2 + 3}" y="${plateY + 4}" width="${plateW - 6}" height="2" fill="rgba(255,255,255,0.16)"/>
      <rect x="${cx - plateW / 2 + 3}" y="${plateY + plateH - 7}" width="${plateW - 6}" height="2" fill="rgba(0,0,0,0.35)"/>
      <line x1="${cx}" y1="${plateY + 6}" x2="${cx}" y2="${plateY + plateH - 6}" stroke="#FFC46B" stroke-width="2.6" opacity="0.95"/>
      <line x1="${cx - 5}" y1="${plateY + 8}" x2="${cx - 5}" y2="${plateY + plateH - 8}" stroke="#F59E0B" stroke-width="1" opacity="0.75"/>
      <line x1="${cx + 5}" y1="${plateY + 8}" x2="${cx + 5}" y2="${plateY + plateH - 8}" stroke="#F59E0B" stroke-width="1" opacity="0.75"/>
      <ellipse cx="${cx}" cy="${top + h * 0.16}" rx="${r * 0.62}" ry="3" fill="rgba(255,255,255,0.24)"/>
      <path d="M${cx - r * 0.5} ${top + h * 0.44} Q${cx} ${top + h * 0.36} ${cx + r * 0.5} ${top + h * 0.44}" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.4"/>
      <rect x="${cx - r * 0.86}" y="${baseY - 16}" width="${w * 0.86}" height="16" rx="3" fill="${f.base}"/>
      <rect x="${cx - r * 0.86}" y="${baseY - 16}" width="${w * 0.86}" height="4" rx="2" fill="rgba(255,255,255,0.14)"/>
      <circle cx="${cx - r * 0.4}" cy="${baseY - 8}" r="2" fill="${f.metal}" opacity="0.6"/>
      <circle cx="${cx + r * 0.4}" cy="${baseY - 8}" r="2" fill="${f.metal}" opacity="0.6"/>
    </g>`;
  }

  function transformerMarkup(kind, f, uid) {
    if (kind === 'toroid') {
      return `
      <g class="xfmr">
        <ellipse cx="196" cy="196" rx="47" ry="9" fill="url(#sh${uid})" opacity="0.5"/>
        <circle cx="196" cy="156" r="41" fill="${f.base}"/>
        <circle cx="196" cy="156" r="40" fill="url(#tor${uid})" stroke="${f.edge}" stroke-width="1.2"/>
        <circle cx="196" cy="156" r="23" fill="${f.base}" stroke="${f.edge}" stroke-width="1"/>
        <circle cx="196" cy="156" r="7" fill="${f.metal}"/>
        <circle cx="196" cy="156" r="3" fill="${f.base}"/>
        <path d="M160 143 a38 38 0 0 1 22 -24" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>
        <path d="M232 170 a38 38 0 0 1 -20 24" fill="none" stroke="rgba(0,0,0,0.3)" stroke-width="2"/>
        <rect x="352" y="118" width="66" height="42" rx="2" fill="url(#can${uid})" stroke="${f.edge}" stroke-width="1"/>
        <rect x="358" y="124" width="54" height="3" fill="rgba(255,255,255,0.12)"/>
        <circle cx="385" cy="139" r="5" fill="${f.base}" stroke="${f.metal}" stroke-width="1"/>
      </g>`;
    }
    if (kind === 'twin') {
      return `
      <g class="xfmr">
        <rect x="288" y="112" width="74" height="52" rx="2" fill="url(#can${uid})" stroke="${f.edge}" stroke-width="1.1"/>
        <rect x="368" y="112" width="74" height="52" rx="2" fill="url(#can${uid})" stroke="${f.edge}" stroke-width="1.1"/>
        <rect x="294" y="118" width="62" height="3" fill="rgba(255,255,255,0.12)"/>
        <rect x="374" y="118" width="62" height="3" fill="rgba(255,255,255,0.12)"/>
        <circle cx="315" cy="142" r="4.4" fill="${f.base}" stroke="${f.metal}" stroke-width="1"/>
        <circle cx="395" cy="142" r="4.4" fill="${f.base}" stroke="${f.metal}" stroke-width="1"/>
        <path d="M288 164 h154" stroke="${f.edge}" stroke-width="1" opacity="0.6"/>
        <ellipse cx="365" cy="200" rx="88" ry="9" fill="url(#sh${uid})" opacity="0.45"/>
      </g>`;
    }
    return `
    <g class="xfmr">
      <ellipse cx="330" cy="198" rx="82" ry="10" fill="url(#sh${uid})" opacity="0.45"/>
      <rect x="272" y="108" width="132" height="58" rx="2" fill="url(#can${uid})" stroke="${f.edge}" stroke-width="1.1"/>
      <rect x="279" y="115" width="118" height="3" fill="rgba(255,255,255,0.13)"/>
      <rect x="279" y="157" width="118" height="3" fill="rgba(0,0,0,0.3)"/>
      <circle cx="306" cy="134" r="5" fill="${f.base}" stroke="${f.metal}" stroke-width="1"/>
      <circle cx="370" cy="134" r="5" fill="${f.base}" stroke="${f.metal}" stroke-width="1"/>
      <path d="M338 108 v58" stroke="${f.edge}" stroke-width="0.8" opacity="0.5"/>
      <rect x="282" y="166" width="112" height="6" rx="1" fill="${f.base}" opacity="0.6"/>
    </g>`;
  }

  function busbarsMarkup(f) {
    return `
    <g class="bars" fill="none" stroke="#B87333" stroke-linecap="square">
      <path d="M196 186 q0 12 40 14" stroke-width="3" opacity="0.9"/>
      <path d="M320 168 q-20 12 -46 16" stroke-width="3" opacity="0.9"/>
      <path d="M212 178 q2 20 56 22" stroke-width="1.6" opacity="0.65"/>
      <path d="M356 170 q-30 18 -74 24" stroke-width="1.6" opacity="0.65"/>
      <circle cx="196" cy="200" r="2.6" fill="#D08A46" stroke="none"/>
      <circle cx="284" cy="196" r="2.6" fill="#D08A46" stroke="none"/>
    </g>`;
  }

  function amp(model, opts) {
    opts = opts || {};
    const uid = 'a' + (++seq);
    const f = FINISH[model.finish] || FINISH.graphite;
    const t = TUBES[model.tube] || TUBES.kt88;
    const count = Math.max(1, model.tubes || 4);
    const usable = 336;
    const gap = count > 1 ? Math.min(t.w + 26, usable / count) : 0;
    const startX = 240 - (gap * (count - 1)) / 2;
    const baseY = 212;
    const tubes = Array.from({ length: count }, (_, i) => tubeMarkup(startX + i * gap, baseY, t, f, uid, i)).join('');
    const label = opts.aria || (model.code + ' ' + model.name + ' valve amplifier');

    return `
<svg viewBox="0 0 480 380" role="img" aria-label="${label.replace(/"/g, '&quot;')}" preserveAspectRatio="xMidYMid meet">
  <defs>
    <linearGradient id="body${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${f.bodyA}"/><stop offset="1" stop-color="${f.bodyB}"/>
    </linearGradient>
    <linearGradient id="face${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${f.faceA}"/><stop offset="1" stop-color="${f.faceB}"/>
    </linearGradient>
    <linearGradient id="top${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${f.topA}"/><stop offset="1" stop-color="${f.topB}"/>
    </linearGradient>
    <linearGradient id="glass${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="rgba(244,247,255,0.34)"/><stop offset="0.45" stop-color="rgba(200,208,224,0.12)"/><stop offset="1" stop-color="rgba(244,247,255,0.22)"/>
    </linearGradient>
    <radialGradient id="glow${uid}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="rgba(245,158,11,0.5)"/><stop offset="0.55" stop-color="rgba(245,158,11,0.16)"/><stop offset="1" stop-color="rgba(245,158,11,0)"/>
    </radialGradient>
    <radialGradient id="sh${uid}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${f.shadow}" stop-opacity="0.5"/><stop offset="1" stop-color="${f.shadow}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="tor${uid}" cx="0.35" cy="0.3" r="0.8">
      <stop offset="0" stop-color="${f.bodyA}"/><stop offset="0.7" stop-color="${f.bodyB}"/><stop offset="1" stop-color="${f.base}"/>
    </radialGradient>
    <linearGradient id="can${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${f.bodyA}"/><stop offset="0.55" stop-color="${f.bodyB}"/><stop offset="1" stop-color="${f.base}"/>
    </linearGradient>
    <radialGradient id="knob${uid}" cx="0.38" cy="0.32" r="0.75">
      <stop offset="0" stop-color="${f.metal}"/><stop offset="0.55" stop-color="${f.bodyA}"/><stop offset="1" stop-color="${f.base}"/>
    </radialGradient>
  </defs>

  <!-- feet -->
  <g>
    <rect x="96" y="312" width="30" height="10" rx="2" fill="${f.base}"/>
    <rect x="354" y="312" width="30" height="10" rx="2" fill="${f.base}"/>
  </g>

  <!-- chassis: right side, top, front -->
  <polygon points="408,216 474,164 474,262 408,314" fill="url(#body${uid})" stroke="${f.edge}" stroke-width="1"/>
  <polygon points="72,216 138,164 474,164 408,216" fill="url(#top${uid})" stroke="${f.edge}" stroke-width="1"/>
  <rect x="72" y="216" width="336" height="100" fill="url(#face${uid})" stroke="${f.edge}" stroke-width="1.1"/>
  <line x1="72" y1="216" x2="408" y2="216" stroke="${f.hi}" stroke-width="1" opacity="0.5"/>

  <!-- top plate milled lines -->
  <g stroke="${f.edge}" stroke-width="0.6" opacity="0.35">
    <path d="M152 206 L392 206"/><path d="M164 196 L404 196"/><path d="M176 186 L416 186"/>
  </g>

  <!-- transformers on the top plate -->
  ${transformerMarkup(model.transformer, f, uid)}
  ${busbarsMarkup(f)}

  <!-- valves -->
  ${tubes}

  <!-- front panel inset -->
  <rect x="84" y="226" width="312" height="78" fill="${f.faceB}" opacity="0.35" stroke="${f.edge}" stroke-width="0.8"/>
  <text x="98" y="246" font-family="'Commit Mono', monospace" font-size="7.4" letter-spacing="2.4" fill="${f.text}">KINTSUGI</text>
  <text x="316" y="246" font-family="'Commit Mono', monospace" font-size="7.4" letter-spacing="1.2" fill="${f.text}" text-anchor="end">${model.code}</text>
  <line x1="98" y1="251" x2="382" y2="251" stroke="${f.edge}" stroke-width="0.6" opacity="0.5"/>

  <!-- meter -->
  <rect x="98" y="258" width="62" height="28" rx="1.5" fill="#E8E4D8" stroke="${f.edge}" stroke-width="0.8"/>
  <path d="M106 280 a22 22 0 0 1 44 0" fill="none" stroke="#8B8478" stroke-width="0.9"/>
  <line x1="128" y1="280" x2="117" y2="266" stroke="#231C2C" stroke-width="1"/>
  <circle cx="128" cy="280" r="1.4" fill="#231C2C"/>
  <text x="128" y="272" font-family="'Commit Mono', monospace" font-size="4" fill="#7A7264" text-anchor="middle">VU</text>

  <!-- vents -->
  <g fill="${f.base}" opacity="0.55">
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${182 + i * 9}" y="258" width="3.2" height="26" rx="1"/>`).join('')}
  </g>

  <!-- volume + selector -->
  <circle cx="352" cy="268" r="19" fill="url(#knob${uid})" stroke="${f.edge}" stroke-width="1"/>
  <circle cx="352" cy="268" r="13" fill="none" stroke="${f.hi}" stroke-width="0.7" opacity="0.5"/>
  <line x1="352" y1="268" x2="352" y2="253" stroke="#F59E0B" stroke-width="2"/>
  <circle cx="320" cy="268" r="10.5" fill="url(#knob${uid})" stroke="${f.edge}" stroke-width="0.9"/>
  <line x1="320" y1="268" x2="320" y2="261" stroke="${f.metal}" stroke-width="1.4"/>
  <g stroke="${f.edge}" stroke-width="0.7" opacity="0.7">
    <path d="M333 246 a22 22 0 0 1 38 0" fill="none" stroke-dasharray="1 4"/>
  </g>

  <!-- power indicator + kintsugi seam -->
  <circle cx="352" cy="296" r="2.2" fill="#F59E0B"/>
  <circle cx="352" cy="296" r="5" fill="none" stroke="rgba(245,158,11,0.35)" stroke-width="1"/>
  <path d="M88 298 L126 288 L150 296 L214 283 L238 291 L268 285" fill="none" stroke="#F59E0B" stroke-width="1.5" opacity="0.8" stroke-linecap="square"/>
  <path d="M150 296 L158 306" fill="none" stroke="#F59E0B" stroke-width="0.9" opacity="0.55"/>
  <circle cx="238" cy="291" r="1.3" fill="#FFC46B"/>
</svg>`;
  }

  window.AmpArt = { amp };
})();
