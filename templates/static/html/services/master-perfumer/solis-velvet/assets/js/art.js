/* Solis Velvet — hand-drawn SVG objects.
   Every bottle, box and plate on the site is drawn here, no raster assets. */
(function () {
  'use strict';

  const MOODS = {
    pine:   { liquid: ['#3B8E68', '#173F30'], spark: '#8FE0B4', label: 'Winter Pine', code: 'No. 01' },
    fig:    { liquid: ['#7A2F56', '#2C0F22'], spark: '#F0AFCB', label: 'Midnight Fig', code: 'No. 02' },
    citrus: { liquid: ['#D0870F', '#6E3C05'], spark: '#FFD58C', label: 'Frosted Citrus', code: 'No. 03' },
    cedar:  { liquid: ['#95502B', '#3F1D10'], spark: '#E8B78B', label: 'Smoked Cedar', code: 'No. 04' }
  };

  let uid = 0;
  const nextId = (p) => `${p}-${++uid}`;

  function bottle(moodKey, opts) {
    const m = MOODS[moodKey] || MOODS.pine;
    const o = Object.assign({ label: m.label, code: m.code, scale: 'edp' }, opts);
    const g = nextId('g');
    const glass = `${g}-glass`;
    const liq = `${g}-liq`;
    const cap = `${g}-cap`;
    const glow = `${g}-glow`;

    // 50 ml eau de parfum is tall, 30 ml extrait is squat, 10 ml is a slim flask.
    const dim = o.scale === 'extrait'
      ? { w: 104, top: 138, h: 172, capTop: 40, capH: 32, neck: 40 }
      : o.scale === 'pocket'
        ? { w: 68, top: 150, h: 162, capTop: 74, capH: 26, neck: 32 }
        : { w: 98, top: 96, h: 216, capTop: 18, capH: 32, neck: 34 };

    const cx = 100;
    const half = dim.w / 2;
    const top = dim.top;
    const bottom = top + dim.h;
    const shoulder = 30;
    const radius = 20;
    const bodyPath = `M${cx - half + 10} ${top} Q${cx - half} ${top + 14} ${cx - half} ${top + shoulder} V${bottom - radius} Q${cx - half} ${bottom} ${cx - half + radius} ${bottom} H${cx + half - radius} Q${cx + half} ${bottom} ${cx + half} ${bottom - radius} V${top + shoulder} Q${cx + half} ${top + 14} ${cx + half - 10} ${top} Z`;
    const labelW = Math.min(dim.w - 26, 70);
    const labelH = Math.min(88, dim.h * 0.38);
    const labelX = cx - labelW / 2;
    const labelY = top + dim.h * 0.46;
    const neckTop = top - dim.neck - 6;

    return `
<svg class="art art-bottle" viewBox="0 0 200 352" role="img" aria-label="${escapeAttr(o.label)} bottle">
  <defs>
    <linearGradient id="${glass}" x1="0" y1="0" x2="1" y2=".4">
      <stop offset="0" stop-color="#FBF4F8" stop-opacity=".94"/>
      <stop offset=".3" stop-color="#E4D3E6" stop-opacity=".55"/>
      <stop offset=".7" stop-color="#A98CB4" stop-opacity=".45"/>
      <stop offset="1" stop-color="#6E5180" stop-opacity=".7"/>
    </linearGradient>
    <linearGradient id="${liq}" x1="0" y1="0" x2=".2" y2="1">
      <stop offset="0" stop-color="${m.liquid[0]}"/>
      <stop offset=".55" stop-color="${m.liquid[0]}" stop-opacity=".92"/>
      <stop offset="1" stop-color="${m.liquid[1]}"/>
    </linearGradient>
    <linearGradient id="${cap}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8C5A28"/>
      <stop offset=".18" stop-color="#E8C088"/>
      <stop offset=".48" stop-color="#F6DFB8"/>
      <stop offset=".74" stop-color="#C08A4A"/>
      <stop offset="1" stop-color="#6E4118"/>
    </linearGradient>
    <radialGradient id="${glow}" cx=".5" cy=".4" r=".6">
      <stop offset="0" stop-color="${m.spark}" stop-opacity=".34"/>
      <stop offset="1" stop-color="${m.spark}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <ellipse cx="100" cy="334" rx="${half + 14}" ry="8" fill="#0E0412" opacity=".5"/>
  <ellipse cx="100" cy="${bottom - 6}" rx="${half - 4}" ry="14" fill="url(#${glow})"/>

  <!-- cap and neck -->
  <rect x="${cx - 13}" y="${dim.capTop}" width="26" height="${dim.capH}" rx="4" fill="url(#${cap})"/>
  <ellipse cx="${cx}" cy="${dim.capTop + 1}" rx="13" ry="3.4" fill="#F6DFB8" opacity=".7"/>
  <g stroke="#5C3512" stroke-opacity=".45" stroke-width="1">
    <path d="M${cx - 13} ${dim.capTop + 9} h26 M${cx - 13} ${dim.capTop + 19} h26"/>
  </g>
  <rect x="${cx - 9}" y="${dim.capTop + dim.capH}" width="18" height="${neckTop - dim.capTop - dim.capH + 8}" fill="url(#${cap})" opacity=".9"/>
  <rect x="${cx - 10}" y="${neckTop}" width="20" height="${top - neckTop + 6}" fill="url(#${glass})"/>
  <rect x="${cx - 10}" y="${neckTop}" width="20" height="${top - neckTop + 6}" fill="#FFFFFF" opacity=".12"/>

  <!-- glass body -->
  <path d="${bodyPath}" fill="url(#${glass})" stroke="#FBF5FC" stroke-opacity=".55" stroke-width="1.2"/>
  <path d="${bodyPath}" fill="none" stroke="#3B1F48" stroke-opacity=".28"/>

  <!-- perfume -->
  <path d="M${cx - half + 9} ${top + dim.h * 0.52} H${cx + half - 9} V${bottom - radius} Q${cx + half - 9} ${bottom - 9} ${cx + half - radius - 2} ${bottom - 9} H${cx - half + radius + 2} Q${cx - half + 9} ${bottom - 9} ${cx - half + 9} ${bottom - radius} Z" fill="url(#${liq})" opacity=".94"/>
  <ellipse cx="${cx}" cy="${top + dim.h * 0.52}" rx="${half - 9}" ry="5" fill="${m.liquid[0]}" opacity=".55"/>
  <ellipse cx="${cx}" cy="${top + dim.h * 0.52 + 1}" rx="${half - 11}" ry="3" fill="#FFFFFF" opacity=".18"/>

  <!-- glass highlights -->
  <rect x="${cx - half + 12}" y="${top + 34}" width="7" height="${dim.h - 74}" rx="3.5" fill="#FFFFFF" opacity=".34"/>
  <rect x="${cx - half + 24}" y="${top + 46}" width="3" height="${dim.h - 104}" rx="1.5" fill="#FFFFFF" opacity=".16"/>
  <rect x="${cx + half - 17}" y="${top + 40}" width="4" height="${dim.h - 90}" rx="2" fill="#FFFFFF" opacity=".1"/>

  <!-- label -->
  <g>
    <rect x="${labelX + 2}" y="${labelY + 3}" width="${labelW}" height="${labelH}" fill="#120716" opacity=".18"/>
    <rect x="${labelX}" y="${labelY}" width="${labelW}" height="${labelH}" fill="#F5F3F7"/>
    <rect x="${labelX}" y="${labelY}" width="${labelW}" height="3" fill="#1E0F24" opacity=".08"/>
    <text x="${cx}" y="${labelY + 19}" text-anchor="middle" font-family="Switzer, sans-serif" font-size="10" letter-spacing="2.6" fill="#1E0F24">SOLIS</text>
    <text x="${cx}" y="${labelY + 31}" text-anchor="middle" font-family="Switzer, sans-serif" font-size="10" letter-spacing="2.6" fill="#1E0F24">VELVET</text>
    <line x1="${labelX + 10}" y1="${labelY + 39}" x2="${labelX + labelW - 10}" y2="${labelY + 39}" stroke="#1E0F24" stroke-opacity=".28"/>
    <text x="${cx}" y="${labelY + 52}" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="6.2" letter-spacing="1" fill="#5A4560">${escapeText(o.label.toUpperCase())}</text>
    <text x="${cx}" y="${labelY + 63}" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="5.4" letter-spacing="1.3" fill="#8A7194">${escapeText(o.code)}</text>
    <text x="${cx}" y="${labelY + labelH - 8}" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="4.8" letter-spacing="1.2" fill="#A08CA8">LISBOA · MMXXVI</text>
  </g>

  <circle cx="${cx + half - 4}" cy="${top + 24}" r="2.6" fill="${m.spark}" opacity=".85"/>
</svg>`;
  }

  function bottleWithEyes(opts) {
    const o = Object.assign({ label: 'Quina', code: 'House bottle' }, opts);
    return `
<svg class="art art-quina" viewBox="0 0 240 380" role="img" aria-label="Quina, the house bottle mascot">
  <defs>
    <linearGradient id="q-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FBF5FC" stop-opacity=".96"/>
      <stop offset=".5" stop-color="#DDC9E4" stop-opacity=".6"/>
      <stop offset="1" stop-color="#7C5B8C" stop-opacity=".8"/>
    </linearGradient>
    <linearGradient id="q-liq" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#C2409A"/>
      <stop offset="1" stop-color="#3E0F2E"/>
    </linearGradient>
    <linearGradient id="q-cap" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#B4783A"/>
      <stop offset=".3" stop-color="#F7DFB6"/>
      <stop offset=".6" stop-color="#C98E4B"/>
      <stop offset="1" stop-color="#74441C"/>
    </linearGradient>
  </defs>
  <ellipse cx="120" cy="356" rx="70" ry="11" fill="#120716" opacity=".4"/>
  <rect x="110" y="74" width="20" height="42" rx="5" fill="url(#q-glass)"/>
  <rect x="102" y="62" width="36" height="26" rx="6" fill="url(#q-cap)"/>
  <rect x="40" y="112" width="160" height="232" rx="30" fill="url(#q-glass)" stroke="#FBF5FC" stroke-opacity=".5"/>
  <rect x="56" y="176" width="128" height="154" rx="22" fill="url(#q-liq)" opacity=".88"/>
  <rect x="62" y="128" width="14" height="200" rx="7" fill="#FFFFFF" opacity=".26"/>
  <g class="quina-face" transform="translate(0 8)">
    <g class="quina-eye" data-eye>
      <ellipse cx="97" cy="214" rx="17" ry="18" fill="#F5F3F7"/>
      <circle cx="97" cy="214" r="8.4" fill="#1E0F24"/>
      <circle cx="100" cy="210" r="2.6" fill="#FAF5FF"/>
    </g>
    <g class="quina-eye" data-eye>
      <ellipse cx="145" cy="214" rx="17" ry="18" fill="#F5F3F7"/>
      <circle cx="145" cy="214" r="8.4" fill="#1E0F24"/>
      <circle cx="148" cy="210" r="2.6" fill="#FAF5FF"/>
    </g>
    <g class="quina-lids" opacity="0">
      <path d="M80 214 q17 -14 34 0" stroke="#1E0F24" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M128 214 q17 -14 34 0" stroke="#1E0F24" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>
    <path d="M106 246 q14 10 28 0" stroke="#F5F3F7" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>
  </g>
  <rect x="72" y="292" width="96" height="40" rx="3" fill="#F5F3F7"/>
  <text x="120" y="308" text-anchor="middle" font-family="Switzer, sans-serif" font-size="11" letter-spacing="3" fill="#1E0F24">SOLIS</text>
  <text x="120" y="322" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="6" letter-spacing="1.6" fill="#5A4560">${escapeText(o.label.toUpperCase())}</text>
</svg>`;
  }

  function box(kind) {
    const palette = {
      petite: { a: '#DB2777', b: '#7D1245', label: 'Petite' },
      grand:  { a: '#6A2E7E', b: '#2B1038', label: 'Grand' },
      atelier:{ a: '#45215C', b: '#170B1D', label: 'Atelier' }
    }[kind] || { a: '#DB2777', b: '#7D1245', label: 'Gift box' };
    return `
<svg class="art art-box" viewBox="0 0 220 260" role="img" aria-label="${escapeAttr(palette.label)} gift box">
  <defs>
    <linearGradient id="bx-${kind}-a" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${palette.a}"/><stop offset="1" stop-color="${palette.b}"/>
    </linearGradient>
    <linearGradient id="bx-${kind}-lid" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".22"/>
      <stop offset=".5" stop-color="#FFFFFF" stop-opacity=".04"/>
      <stop offset="1" stop-color="#000000" stop-opacity=".16"/>
    </linearGradient>
  </defs>
  <ellipse cx="110" cy="238" rx="72" ry="9" fill="#120716" opacity=".38"/>
  <rect x="34" y="106" width="152" height="126" rx="6" fill="url(#bx-${kind}-a)"/>
  <rect x="34" y="106" width="152" height="126" rx="6" fill="url(#bx-${kind}-lid)"/>
  <rect x="26" y="88" width="168" height="30" rx="5" fill="url(#bx-${kind}-a)"/>
  <rect x="26" y="88" width="168" height="30" rx="5" fill="url(#bx-${kind}-lid)"/>
  <rect x="98" y="88" width="24" height="144" fill="#F5F3F7" opacity=".86"/>
  <rect x="34" y="150" width="152" height="8" fill="#F5F3F7" opacity=".86"/>
  <path d="M110 88 q-30 -34 -44 -12 q-10 16 44 12Z" fill="#F5F3F7" opacity=".92"/>
  <path d="M110 88 q30 -34 44 -12 q10 16 -44 12Z" fill="#F5F3F7" opacity=".92"/>
  <circle cx="110" cy="88" r="9" fill="#F59E0B"/>
  <text x="110" y="204" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="2.4" fill="#F5F3F7" opacity=".8">SOLIS VELVET</text>
</svg>`;
  }

  function candle() {
    return `
<svg class="art art-candle" viewBox="0 0 200 260" role="img" aria-label="Scented candle in smoked glass">
  <ellipse cx="100" cy="238" rx="56" ry="8" fill="#120716" opacity=".4"/>
  <rect x="52" y="96" width="96" height="136" rx="10" fill="#2A1433"/>
  <rect x="52" y="96" width="96" height="136" rx="10" fill="url(#cd-g)" opacity=".8"/>
  <defs><linearGradient id="cd-g" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#F5F3F7" stop-opacity=".26"/><stop offset=".4" stop-color="#F5F3F7" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/>
  </linearGradient></defs>
  <ellipse cx="100" cy="98" rx="48" ry="9" fill="#E8DCC0"/>
  <ellipse cx="100" cy="98" rx="48" ry="9" fill="#000" opacity=".12"/>
  <line x1="100" y1="96" x2="100" y2="76" stroke="#3A2A20" stroke-width="2.4"/>
  <path d="M100 74 q10 -16 0 -30 q-10 14 0 30Z" fill="#F59E0B"/>
  <path d="M100 70 q5 -9 0 -17 q-5 8 0 17Z" fill="#FFE9B8"/>
  <rect x="66" y="150" width="68" height="48" rx="2" fill="#F5F3F7"/>
  <text x="100" y="166" text-anchor="middle" font-family="Switzer, sans-serif" font-size="8.5" letter-spacing="2.2" fill="#1E0F24">SOLIS</text>
  <text x="100" y="178" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1" fill="#5A4560">SMOKED CEDAR</text>
  <text x="100" y="190" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1" fill="#8A7194">220 G</text>
</svg>`;
  }

  function balm() {
    return `
<svg class="art art-balm" viewBox="0 0 200 220" role="img" aria-label="Hand balm tube">
  <ellipse cx="100" cy="200" rx="44" ry="7" fill="#120716" opacity=".35"/>
  <rect x="66" y="54" width="68" height="138" rx="12" fill="#F5F3F7"/>
  <rect x="66" y="54" width="68" height="138" rx="12" fill="url(#bl-g)"/>
  <defs><linearGradient id="bl-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".1"/><stop offset=".35" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#7A5F8A" stop-opacity=".28"/></linearGradient></defs>
  <rect x="74" y="40" width="52" height="18" rx="4" fill="#DB2777"/>
  <rect x="74" y="86" width="52" height="62" fill="#1E0F24"/>
  <text x="100" y="104" text-anchor="middle" font-family="Switzer, sans-serif" font-size="8" letter-spacing="2" fill="#FAF5FF">SOLIS</text>
  <text x="100" y="118" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="5" letter-spacing="1" fill="#F0AFCB">FIG LEAF</text>
  <text x="100" y="130" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="5" letter-spacing="1" fill="#C9B8D2">HAND BALM</text>
  <text x="100" y="176" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="6" letter-spacing="1.4" fill="#5A4560">75 ML</text>
</svg>`;
  }

  function flask() {
    return `
<svg class="art art-flask" viewBox="0 0 220 200" role="img" aria-label="Engraved pocket flask">
  <ellipse cx="110" cy="182" rx="66" ry="8" fill="#120716" opacity=".35"/>
  <rect x="34" y="56" width="152" height="112" rx="30" fill="url(#fl-g)" stroke="#E8C79A" stroke-opacity=".7"/>
  <defs><linearGradient id="fl-g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#E9C48F"/><stop offset=".35" stop-color="#B9884A"/><stop offset=".7" stop-color="#E3BB84"/><stop offset="1" stop-color="#8A5C28"/>
  </linearGradient></defs>
  <rect x="96" y="35" width="28" height="26" rx="4" fill="#B9884A"/>
  <rect x="92" y="30" width="36" height="10" rx="3" fill="#E9C48F"/>
  <text x="110" y="104" text-anchor="middle" font-family="Switzer, sans-serif" font-size="13" letter-spacing="4" fill="#4A2E12">SOLIS</text>
  <line x1="66" y1="116" x2="154" y2="116" stroke="#4A2E12" stroke-opacity=".4"/>
  <text x="110" y="134" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="6.4" letter-spacing="2" fill="#5C3B18">10 ML · EXTRAIT</text>
</svg>`;
  }

  function caseArt() {
    return `
<svg class="art art-case" viewBox="0 0 240 210" role="img" aria-label="Brass travel case with two vials">
  <defs>
    <linearGradient id="cs-g" x1="0" y1="0" x2="1" y2=".4">
      <stop offset="0" stop-color="#8A5C28"/><stop offset=".26" stop-color="#EBC894"/><stop offset=".52" stop-color="#B9884A"/><stop offset=".78" stop-color="#F0D3A4"/><stop offset="1" stop-color="#6E4620"/>
    </linearGradient>
    <linearGradient id="cs-lid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F3D9AF" stop-opacity=".55"/><stop offset="1" stop-color="#3A2410" stop-opacity=".35"/>
    </linearGradient>
  </defs>
  <ellipse cx="120" cy="190" rx="88" ry="9" fill="#0E0412" opacity=".45"/>
  <path d="M96 54 q24 -22 48 0" stroke="#C98E4B" stroke-width="7" fill="none" stroke-linecap="round"/>
  <rect x="30" y="52" width="180" height="126" rx="14" fill="url(#cs-g)"/>
  <rect x="30" y="52" width="180" height="126" rx="14" fill="url(#cs-lid)"/>
  <rect x="30" y="104" width="180" height="3" fill="#4A2E12" opacity=".55"/>
  <rect x="38" y="58" width="164" height="8" rx="4" fill="#FFF3D6" opacity=".25"/>
  <g fill="#4A2E12" opacity=".6">
    <circle cx="42" cy="64" r="2"/><circle cx="198" cy="64" r="2"/>
    <circle cx="42" cy="166" r="2"/><circle cx="198" cy="166" r="2"/>
  </g>
  <rect x="52" y="100" width="16" height="12" rx="2" fill="#5C3B18"/>
  <rect x="172" y="100" width="16" height="12" rx="2" fill="#5C3B18"/>
  <rect x="86" y="118" width="68" height="44" rx="3" fill="#F5F3F7"/>
  <rect x="86" y="118" width="68" height="3" fill="#1E0F24" opacity=".12"/>
  <text x="120" y="134" text-anchor="middle" font-family="Switzer, sans-serif" font-size="8.4" letter-spacing="2.4" fill="#1E0F24">SOLIS</text>
  <text x="120" y="144" text-anchor="middle" font-family="Switzer, sans-serif" font-size="8.4" letter-spacing="2.4" fill="#1E0F24">VELVET</text>
  <text x="120" y="155" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="4.8" letter-spacing="1.2" fill="#8A7194">TRAVEL · 2 × 10 ML</text>
  <g>
    <rect x="150" y="30" width="18" height="46" rx="4" fill="#3B2044"/>
    <rect x="153" y="20" width="12" height="12" rx="2" fill="#C98E4B"/>
    <rect x="72" y="36" width="16" height="40" rx="4" fill="#3B2044"/>
    <rect x="75" y="26" width="10" height="11" rx="2" fill="#C98E4B"/>
  </g>
</svg>`;
  }

  function sprig(kind) {
    const paths = {
      fir: `<path d="M32 56V12"/><path d="M32 20 l-12 -8 M32 20 l12 -8 M32 30 l-14 -9 M32 30 l14 -9 M32 40 l-12 -8 M32 40 l12 -8 M32 50 l-9 -6 M32 50 l9 -6"/>`,
      fig: `<path d="M32 56 Q14 40 16 22 Q18 8 32 8 Q46 8 48 22 Q50 40 32 56Z"/><path d="M32 54V14"/><path d="M32 28 l-10 -8 M32 36 l10 -8 M32 24 l9 -7 M32 42 l-9 -7"/>`,
      yuzu: `<circle cx="32" cy="34" r="20"/><circle cx="32" cy="34" r="12"/><path d="M32 14v40 M12 34h40 M18 20l28 28 M18 48l28-28"/><path d="M40 12 q10 -6 14 2 q-8 8 -14 2Z"/>`,
      cedar: `<circle cx="32" cy="34" r="20"/><circle cx="32" cy="34" r="13"/><circle cx="32" cy="34" r="6"/><path d="M4 50 q28 8 56 0"/>`,
      iris: `<path d="M32 56V34"/><path d="M32 34 q-16 -6 -18 -22 q14 2 18 22Z"/><path d="M32 34 q16 -6 18 -22 q-14 2 -18 22Z"/><path d="M32 34 q-6 -18 0 -26 q6 8 0 26Z"/><path d="M28 48 q4 -8 8 0"/>`,
      labdanum: `<path d="M8 52 q4 -22 24 -22 q20 0 24 22"/><path d="M14 52 q6 -14 18 -14 q12 0 18 14"/><path d="M32 30V16"/><circle cx="32" cy="12" r="4"/><path d="M24 44 q8 -6 16 0"/>`
    }[kind] || `<path d="M32 56V12 M32 28 l-12 -8 M32 38 l12 -8"/>`;
    return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">${paths}</svg>`;
  }

  function boxArt(kind) { return box(kind); }

  function plate(shape, mood) {
    // A near-square still-life plate used on the gift shelves. The halftone
    // dots are a separate HTML layer so hover can animate them.
    if (shape === 'box') return box(kindOf(mood));
    if (shape === 'candle') return candle();
    if (shape === 'balm') return balm();
    if (shape === 'flask') return flask();
    if (shape === 'case') return caseArt();
    return bottle(mood);
  }

  function kindOf(mood) {
    return mood === 'petite' || mood === 'grand' || mood === 'atelier' ? mood : 'petite';
  }

  function escapeAttr(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function escapeText(s) { return escapeAttr(s); }

  function monogram() {
    return `
<svg class="monogram" viewBox="0 0 44 44" aria-hidden="true">
  <circle cx="22" cy="22" r="21" fill="none" stroke="currentColor" stroke-opacity=".35"/>
  <path d="M14 30V14h4.6c4 0 5.9 1.6 5.9 4.4 0 2.2-1.3 3.7-3.7 4.1L26 30h-4l-4.2-6.6h-1.3V30H14Zm2.5-8.8h2c2 0 3.1-.8 3.1-2.5 0-1.6-1-2.4-3-2.4h-2.1v4.9Z" fill="currentColor"/>
  <path d="M28 14h3l4 9-4 9h-3l4-9-4-9Z" fill="currentColor" opacity=".55"/>
</svg>`;
  }

  window.SV = { MOODS, bottle, bottleWithEyes, box: boxArt, plate, candle, balm, flask, caseArt, sprig, monogram, escapeAttr };
})();
