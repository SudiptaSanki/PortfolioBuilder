/* Kuroshio Acoustics — instrument drawings
   Every instrument on mics.html is an inline SVG built here: no images, no
   external files, transparent background so the card ground shows through. */

const INK = '#0B1D23';
const INK_2 = '#12282F';
const NICKEL = '#C7D5DE';
const NICKEL_D = '#93A7B3';
const NICKEL_L = '#E6EEF3';
const BRASS = '#B08A4F';
const BRASS_L = '#D6B37C';
const BRASS_D = '#7E5E33';
const EMERALD = '#10B981';
const CORAL = '#F43F5E';

let counter = 0;
const uid = () => 'ka' + (++counter).toString(36);

const mesh = (id, size = 5, opacity = 0.85) => `
  <pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse">
    <path d="M0 ${size / 2}h${size}M${size / 2} 0v${size}" stroke="${INK}" stroke-width=".6" opacity="${opacity}" fill="none"/>
  </pattern>`;

const screws = (x1, x2, y, r = 2.4) => `
  <circle cx="${x1}" cy="${y}" r="${r}" fill="${NICKEL_D}" stroke="${INK}" stroke-width=".8"/>
  <circle cx="${x2}" cy="${y}" r="${r}" fill="${NICKEL_D}" stroke="${INK}" stroke-width=".8"/>
  <path d="M${x1 - 1.2} ${y}h2.4M${x2 - 1.2} ${y}h2.4" stroke="${INK}" stroke-width=".7"/>`;

const xlr = (cx, y, w = 26) => `
  <path d="M${cx - w / 2} ${y}v10a4 4 0 0 0 3 3.8h${w - 6}a4 4 0 0 0 3-3.8v-10z" fill="${INK_2}" stroke="${INK}" stroke-width="1.1"/>
  <circle cx="${cx - 6}" cy="${y + 7}" r="1.5" fill="${NICKEL}"/>
  <circle cx="${cx}" cy="${y + 8.5}" r="1.5" fill="${NICKEL}"/>
  <circle cx="${cx + 6}" cy="${y + 7}" r="1.5" fill="${NICKEL}"/>`;

/* ------------------------------------------------------------------ ribbon */
/* Five bodies, drawn from the same vertical logic but with different shells,
   grille shapes and mounts so no two cards read alike at 218 px tall. */
function ribbon({ variant, label, finish }) {
  const id = uid();
  const cx = 120;
  const pair = variant === 2;

  const shell = {
    nickel: { body: '#C7D5DE', edge: '#7E949F', lit: '#EFF6F9', grille: '#0B1D23' },
    graphite: { body: '#22343D', edge: '#0B1D23', lit: '#3E565F', grille: '#06161A' },
    brass: { body: '#B08A4F', edge: '#6E5027', lit: '#E4C48C', grille: '#0B1D23' }
  };

  const one = (offsetX, scale, shellKey, shape) => {
    const c = shell[shellKey];
    const w = (variant === 1 ? 62 : variant === 4 ? 86 : 74) * scale;
    const top = (variant === 1 ? 104 : variant === 4 ? 84 : 92) * 1;
    const bottom = (variant === 4 ? 312 : 300);
    const gTop = top + (variant === 1 ? 14 : 18);
    const gBottom = top + (variant === 1 ? 96 : 120);
    const s = scale;
    return `<g transform="translate(${offsetX} 0) scale(${s} ${s}) translate(${(1 - s) * 120} ${(1 - s) * 0})">
      <defs>
        <linearGradient id="${id}s${shape}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${c.edge}"/><stop offset=".2" stop-color="${c.body}"/>
          <stop offset=".46" stop-color="${c.lit}"/><stop offset=".72" stop-color="${c.body}"/>
          <stop offset="1" stop-color="${c.edge}"/>
        </linearGradient>
        <linearGradient id="${id}r${shape}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#93A7B3"/><stop offset=".5" stop-color="#F2F8FA"/><stop offset="1" stop-color="#93A7B3"/>
        </linearGradient>
        <pattern id="${id}m${shape}" width="4.6" height="4.6" patternUnits="userSpaceOnUse">
          <path d="M0 2.3h4.6M2.3 0v4.6" stroke="#9FB3BB" stroke-width=".55" opacity=".6" fill="none"/>
        </pattern>
      </defs>

      ${shape === 'ring' ? `<path d="M${cx - w / 2 - 4} ${top + 62}c-30 34-38 96-12 142" fill="none" stroke="#93A7B3" stroke-width="7" stroke-linecap="round"/>
      <path d="M${cx + w / 2 + 4} ${top + 62}c30 34 38 96 12 142" fill="none" stroke="#93A7B3" stroke-width="7" stroke-linecap="round"/>
      <path d="M${cx - w / 2 - 4} ${top + 62}c-30 34-38 96-12 142M${cx + w / 2 + 4} ${top + 62}c30 34 38 96 12 142" fill="none" stroke="#EFF6F9" stroke-width="1.3" opacity=".6"/>
      <path d="M${cx - w / 2 - 16} ${bottom - 54}h${w + 32}" stroke="#93A7B3" stroke-width="7" stroke-linecap="round"/>
      <circle cx="${cx - w / 2 - 4}" cy="${top + 62}" r="5" fill="#C7D5DE" stroke="#0B1D23" stroke-width="1.2"/>
      <circle cx="${cx + w / 2 + 4}" cy="${top + 62}" r="5" fill="#C7D5DE" stroke="#0B1D23" stroke-width="1.2"/>` : ''}

      <path d="M${cx} ${bottom - 34}v34" stroke="#93A7B3" stroke-width="8" stroke-linecap="round"/>
      <path d="M${cx} ${bottom - 34}v34" stroke="#EFF6F9" stroke-width="1.6" opacity=".6"/>
      <path d="M${cx - 18} ${bottom - 38}h36" stroke="#0B1D23" stroke-width="1.2"/>
      <path d="M${cx - 7} ${bottom + 2}h14" stroke="#0B1D23" stroke-width="2" stroke-linecap="round"/>

      <rect x="${cx - w / 2}" y="${top}" width="${w}" height="${bottom - top}" rx="${shape === 'square' ? 8 : w / 2 - 4}" fill="url(#${id}s${shape})" stroke="#0B1D23" stroke-width="1.5"/>
      <rect x="${cx - w / 2 + 4}" y="${top + 4}" width="${w - 8}" height="${bottom - top - 8}" rx="${shape === 'square' ? 5 : w / 2 - 7}" fill="none" stroke="#0B1D23" stroke-width=".7" opacity=".28"/>

      <rect x="${cx - w / 2 + 1}" y="${gTop - 5}" width="${w - 2}" height="${gBottom - gTop + 10}" rx="${shape === 'square' ? 5 : 11}" fill="${c.grille}" stroke="#0B1D23" stroke-width="1.4"/>
      <rect x="${cx - w / 2 + 5}" y="${gTop}" width="${w - 10}" height="${gBottom - gTop}" rx="${shape === 'square' ? 3 : 7}" fill="url(#${id}m${shape})"/>
      <rect x="${cx - w / 2 + 5}" y="${gTop}" width="${w - 10}" height="${gBottom - gTop}" rx="${shape === 'square' ? 3 : 7}" fill="none" stroke="#EFF6F9" stroke-width=".7" opacity=".4"/>

      <g opacity=".85">
        <rect x="${cx - 4}" y="${gTop + 4}" width="8" height="${gBottom - gTop - 8}" fill="url(#${id}r${shape})"/>
        ${Array.from({ length: variant === 1 ? 12 : 16 }, (_, i) => {
          const y = gTop + 8 + (i * (gBottom - gTop - 16)) / (variant === 1 ? 11 : 15);
          return `<path d="M${cx - 4} ${y}l4-3 4 3" fill="none" stroke="#5F747E" stroke-width=".8"/>`;
        }).join('')}
        <rect x="${cx - 4}" y="${gTop + 4}" width="8" height="${gBottom - gTop - 8}" fill="none" stroke="#F43F5E" stroke-width=".6" opacity=".7"/>
      </g>
      <rect x="${cx - w / 2 + 5}" y="${gTop}" width="${w - 10}" height="${gBottom - gTop}" rx="${shape === 'square' ? 3 : 7}" fill="url(#${id}m${shape})" opacity=".9"/>
      <g stroke="#D9E5EB" stroke-width=".8" opacity=".55">
        <path d="M${cx - w / 2 + 8} ${gTop + 2}v${gBottom - gTop - 4}M${cx + w / 2 - 8} ${gTop + 2}v${gBottom - gTop - 4}"/>
      </g>

      ${shape === 'brassband' ? `<rect x="${cx - w / 2}" y="${gBottom + 10}" width="${w}" height="12" fill="#B08A4F" stroke="#6E5027" stroke-width="1"/>
      <rect x="${cx - w / 2}" y="${gBottom + 10}" width="${w}" height="4" fill="#E4C48C" opacity=".6"/>` : ''}
      ${shape === 'fins' ? `<path d="M${cx - w / 2} ${gBottom + 16}h${w}M${cx - w / 2} ${gBottom + 24}h${w}M${cx - w / 2} ${gBottom + 32}h${w}" stroke="#0B1D23" stroke-width="2" opacity=".45"/>` : ''}

      <circle cx="${cx + w / 2 - 11}" cy="${gBottom + 6}" r="2.6" fill="#10B981"/>
      <rect x="${cx - 17}" y="${gBottom + 20}" width="34" height="14" rx="2" fill="#0B1D23" stroke="#C7D5DE" stroke-width=".6"/>
      <text x="${cx}" y="${gBottom + 30}" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" fill="#E9F1F4" letter-spacing=".5">${label.split(' ')[0]}</text>

      <path d="M${cx - 20} ${bottom - 10}h40" stroke="#0B1D23" stroke-width="1" opacity=".5"/>
      <path d="M${cx - 11} ${bottom + 4}h22v7a3 3 0 0 1-3 3h-16a3 3 0 0 1-3-3z" fill="#12282F" stroke="#0B1D23" stroke-width="1"/>
      <circle cx="${cx - 4}" cy="${bottom + 9}" r="1.3" fill="#C7D5DE"/>
      <circle cx="${cx + 4}" cy="${bottom + 9}" r="1.3" fill="#C7D5DE"/>
    </g>`;
  };

  if (pair) {
    return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
      ${one(-38, 0.8, 'nickel', 'round')}
      ${one(38, 0.8, 'nickel', 'round')}
      <path d="M62 310h116" stroke="#0B1D23" stroke-width="1.1" opacity=".45"/>
      <text x="120" y="328" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7.4" fill="#63767D" letter-spacing="1">MATCHED PAIR</text>
    </svg>`;
  }

  const meta = {
    0: { shell: 'nickel', shape: 'ring' },
    1: { shell: 'graphite', shape: 'square' },
    3: { shell: 'nickel', shape: 'brassband' },
    4: { shell: 'brass', shape: 'fins' }
  }[variant] || { shell: 'nickel', shape: 'round' };

  return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
    ${one(0, 1, finish === 'graphite' && variant === 0 ? 'graphite' : meta.shell, meta.shape)}
  </svg>`;
}

/* --------------------------------------------------------------- condenser */
function condenser({ variant, label }) {
  const id = uid();
  const cx = 120;
  if (variant === 2) {
    /* matched pencil pair */
    const one = (dx, rot) => `
      <g transform="translate(${cx + dx} 0) rotate(${rot} ${cx} 190)">
        <rect x="${cx - 12}" y="104" width="24" height="196" rx="12" fill="url(#${id}b)" stroke="${INK}" stroke-width="1.4"/>
        <path d="M${cx - 12} 128h24M${cx - 12} 268h24" stroke="${NICKEL_D}" stroke-width="1"/>
        <path d="M${cx - 10} 104h20l-3 -18h-14z" fill="${NICKEL}" stroke="${INK}" stroke-width="1.2"/>
        <g opacity=".8">${Array.from({ length: 8 }, (_, i) => `<path d="M${cx - 12} ${92 + i * 1.6}h24" stroke="${INK}" stroke-width=".5" opacity=".55"/>`).join('')}</g>
        <circle cx="${cx}" cy="150" r="2" fill="${EMERALD}"/>
        <rect x="${cx - 9}" y="170" width="18" height="10" rx="1.5" fill="${INK}" stroke="${NICKEL_D}" stroke-width=".7"/>
        <text x="${cx}" y="178" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="5" fill="${NICKEL}" letter-spacing=".4">C-3</text>
        ${xlr(cx, 288, 18)}
      </g>`;
    return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${NICKEL_D}"/><stop offset=".3" stop-color="${NICKEL_L}"/><stop offset=".7" stop-color="${NICKEL}"/><stop offset="1" stop-color="${NICKEL_D}"/>
      </linearGradient></defs>
      ${one(-34, -9)}
      ${one(34, 9)}
      <path d="M52 302h136" stroke="${INK}" stroke-width="1.1"/>
      <rect x="86" y="300" width="68" height="8" rx="2" fill="${INK_2}" stroke="${INK}" stroke-width="1"/>
    </svg>`;
  }

  const wide = variant === 1 || variant === 3;
  const w = wide ? 66 : 44;
  const top = wide ? 92 : 108;
  const bottom = 318;
  const grilleB = top + (wide ? 76 : 60);

  return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${mesh(id + 'm', 4.4, 0.5)}
    <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${INK_2}"/><stop offset=".22" stop-color="${INK_2}"/><stop offset=".5" stop-color="#1D333B"/><stop offset=".85" stop-color="${INK_2}"/><stop offset="1" stop-color="${INK}"/>
    </linearGradient>
    <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${NICKEL_D}"/><stop offset=".3" stop-color="${NICKEL_L}"/><stop offset=".6" stop-color="${NICKEL}"/><stop offset="1" stop-color="${NICKEL_D}"/>
    </linearGradient>
  </defs>

  <path d="M${cx} ${bottom - 34}v34" stroke="${NICKEL_D}" stroke-width="8" stroke-linecap="round"/>
  <path d="M${cx} ${bottom - 34}v34" stroke="${NICKEL_L}" stroke-width="1.6" opacity=".6"/>
  <path d="M${cx - 16} ${bottom - 38}h32M${cx - 7} ${bottom + 4}h14" stroke="${INK}" stroke-width="1.6"/>

  <rect x="${cx - w / 2}" y="${top + 48}" width="${w}" height="${bottom - top - 48}" rx="${w / 2 - 6}" fill="url(#${id}b)" stroke="${INK}" stroke-width="1.4"/>
  <path d="M${cx - w / 2 + 8} ${top + 78}h${w - 16}M${cx - w / 2 + 8} ${top + 108}h${w - 16}" stroke="${NICKEL_D}" stroke-width=".8" opacity=".45"/>

  <path d="M${cx - w / 2} ${grilleB}a${w / 2} ${grilleB - top} 0 0 1 ${w} 0z" fill="url(#${id}g)" stroke="${INK}" stroke-width="1.4"/>
  <path d="M${cx - w / 2 + 4} ${grilleB - 2}a${w / 2 - 4} ${grilleB - top - 4} 0 0 1 ${w - 8} 0z" fill="url(#${id}m)"/>
  <path d="M${cx - w / 2 + 4} ${grilleB - 2}a${w / 2 - 4} ${grilleB - top - 4} 0 0 1 ${w - 8} 0" fill="none" stroke="${NICKEL_L}" stroke-width="1"/>
  <path d="M${cx - w / 2} ${grilleB}h${w}" stroke="${INK}" stroke-width="2"/>
  <path d="M${cx - w / 2} ${grilleB + 4}h${w}" stroke="${NICKEL_D}" stroke-width="1"/>
  ${wide ? `<path d="M${cx - w / 2 + 5} ${top + 34}h${w - 10}" stroke="${NICKEL_L}" stroke-width="1.6" opacity=".75"/>
  <path d="M${cx - w / 2 + 5} ${top + 44}h${w - 10}" stroke="${NICKEL_L}" stroke-width="1.6" opacity=".5"/>` : ''}

  <circle cx="${cx}" cy="${grilleB + 26}" r="8" fill="none" stroke="${NICKEL_D}" stroke-width="1.2"/>
  <path d="M${cx} ${grilleB + 20}v5" stroke="${EMERALD}" stroke-width="2.4"/>
  <circle cx="${cx + w / 2 - 12}" cy="${grilleB + 26}" r="2.4" fill="${EMERALD}"/>

  <rect x="${cx - 13}" y="${bottom - 34}" width="26" height="12" rx="1.5" fill="${NICKEL_D}" stroke="${INK}" stroke-width=".8"/>
  <text x="${cx}" y="${bottom - 25}" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="6.4" fill="${INK}" letter-spacing=".4">${label}</text>
  ${xlr(cx, bottom + 3, 22)}
</svg>`;
}

/* ------------------------------------------------------------------- mount */
function mount({ variant, label }) {
  const id = uid();
  const cx = 120;
  if (variant === 3) {
    return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${NICKEL_L}"/><stop offset=".5" stop-color="${NICKEL}"/><stop offset="1" stop-color="${NICKEL_D}"/>
      </linearGradient></defs>
      <rect x="26" y="176" width="188" height="16" rx="3" fill="url(#${id}g)" stroke="${INK}" stroke-width="1.3"/>
      <path d="M${cx} 192v34" stroke="${NICKEL_D}" stroke-width="10" stroke-linecap="round"/>
      <path d="M72 192v22M168 192v22" stroke="${INK}" stroke-width="1.2" opacity=".5"/>
      ${Array.from({ length: 21 }, (_, i) => `<path d="M${44 + i * 7.4} 176v4" stroke="${INK}" stroke-width=".7" opacity="${i % 5 === 0 ? .9 : .35}"/>`).join('')}
      ${[72, 168].map((x) => `
        <path d="M${x - 14} 150h28v26h-28z" fill="${INK_2}" stroke="${INK}" stroke-width="1.3"/>
        <path d="M${x - 14} 156h28" stroke="${NICKEL_D}" stroke-width="1"/>
        <circle cx="${x}" cy="166" r="6" fill="none" stroke="${NICKEL}" stroke-width="2"/>
        <path d="M${x} 160v12M${x - 6} 166h12" stroke="${NICKEL_D}" stroke-width="1"/>
        <path d="M${x} 150v-22" stroke="${NICKEL_D}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="${x}" cy="124" r="5" fill="${BRASS}" stroke="${INK}" stroke-width="1"/>
      `).join('')}
      <path d="M104 128h32" stroke="${INK}" stroke-width="1" opacity=".4"/>
      <text x="${cx}" y="216" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" fill="${NICKEL}">SM-4 · 240 mm</text>
    </svg>`;
  }

  if (variant === 2) {
    return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${NICKEL_D}"/><stop offset=".35" stop-color="${NICKEL_L}"/><stop offset="1" stop-color="${NICKEL_D}"/>
      </linearGradient></defs>
      <path d="M${cx} 196a44 52 0 1 0 .1 0z" fill="none" stroke="${INK_2}" stroke-width="9"/>
      <path d="M${cx} 196a44 52 0 1 0 .1 0z" fill="none" stroke="${NICKEL_D}" stroke-width="2" opacity=".5"/>
      <path d="M${cx - 44} 200c-18 26-18 62 0 88" fill="none" stroke="${EMERALD}" stroke-width="7" stroke-linecap="round" opacity=".85"/>
      <path d="M${cx + 44} 200c18 26 18 62 0 88" fill="none" stroke="${EMERALD}" stroke-width="7" stroke-linecap="round" opacity=".55"/>
      <path d="M${cx} 300v34" stroke="${NICKEL_D}" stroke-width="9" stroke-linecap="round"/>
      <rect x="${cx - 34}" y="286" width="68" height="12" rx="3" fill="${INK_2}" stroke="${INK}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="292" r="3.4" fill="${BRASS}" stroke="${INK}" stroke-width=".8"/>
      <path d="M${cx - 30} 308h60" stroke="${INK}" stroke-width="1.6"/>
      <text x="${cx}" y="336" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" fill="${NICKEL_D}">SM-3</text>
    </svg>`;
  }

  if (variant === 1) {
    return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8A6A3E"/><stop offset=".5" stop-color="${BRASS_L}"/><stop offset="1" stop-color="${BRASS_D}"/>
      </linearGradient></defs>
      <path d="M58 322c-12-58-6-126 14-160 12-20 26-26 34-20" fill="none" stroke="url(#${id}w)" stroke-width="13" stroke-linecap="round"/>
      <path d="M182 322c12-58 6-126-14-160-12-20-26-26-34-20" fill="none" stroke="url(#${id}w)" stroke-width="13" stroke-linecap="round"/>
      <path d="M58 322c-12-58-6-126 14-160 12-20 26-26 34-20" fill="none" stroke="${BRASS_D}" stroke-width="1.2" opacity=".6"/>
      <path d="M182 322c12-58 6-126-14-160-12-20-26-26-34-20" fill="none" stroke="${BRASS_D}" stroke-width="1.2" opacity=".6"/>
      <circle cx="${cx}" cy="176" r="40" fill="none" stroke="${NICKEL}" stroke-width="5"/>
      <circle cx="${cx}" cy="176" r="40" fill="none" stroke="${INK}" stroke-width="1" opacity=".35"/>
      <path d="M${cx - 40} 176a40 40 0 0 1 80 0" fill="none" stroke="${BRASS_L}" stroke-width="1.6"/>
      <path d="M104 322h32l4 28h-40z" fill="${INK_2}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M104 322h32" stroke="${NICKEL_D}" stroke-width="1.4"/>
      <circle cx="${cx}" cy="336" r="4" fill="${BRASS}" stroke="${INK}" stroke-width=".9"/>
      <path d="M${cx - 10} 348h20" stroke="${INK}" stroke-width="2"/>
      <text x="${cx}" y="124" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" fill="${NICKEL_L}">SM-2 · CRADLE</text>
      <path d="M84 140h72" stroke="${NICKEL_D}" stroke-width=".8" opacity=".5"/>
    </svg>`;
  }

  return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${BRASS_D}"/><stop offset=".35" stop-color="${BRASS_L}"/><stop offset=".7" stop-color="${BRASS}"/><stop offset="1" stop-color="${BRASS_D}"/>
    </linearGradient></defs>
    <path d="M${cx} 118a58 58 0 1 0 .1 0z" fill="none" stroke="url(#${id}g)" stroke-width="9"/>
    <path d="M${cx} 118a58 58 0 1 0 .1 0z" fill="none" stroke="${BRASS_D}" stroke-width="1.1" opacity=".7"/>
    <path d="M${cx - 58} 150v-18M${cx + 58} 150v-18" stroke="${NICKEL_D}" stroke-width="4" stroke-linecap="round"/>
    <rect x="${cx - 6}" y="91" width="12" height="12" rx="2" fill="${NICKEL}" stroke="${INK}" stroke-width="1"/>
    <path d="M${cx - 34} 186h68" stroke="${INK}" stroke-width="1.1" opacity=".5"/>
    <path d="M${cx} 234v34" stroke="${NICKEL_D}" stroke-width="9" stroke-linecap="round"/>
    <path d="M${cx - 8} 234a8 8 0 0 1 16 0" fill="${BRASS}" stroke="${INK}" stroke-width="1"/>
    <rect x="${cx - 20}" y="268" width="40" height="10" rx="2" fill="${INK_2}" stroke="${INK}" stroke-width="1.1"/>
    <path d="M${cx - 14} 278h28M${cx - 10} 288h20" stroke="${INK}" stroke-width="1.6"/>
    <circle cx="${cx}" cy="212" r="6" fill="${BRASS}" stroke="${INK}" stroke-width="1"/>
    <path d="M${cx - 3} 212h6M${cx} 209v6" stroke="${BRASS_D}" stroke-width="1"/>
    <text x="${cx}" y="330" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" fill="${NICKEL_D}">SM-1 · YOKE</text>
  </svg>`;
}

/* ------------------------------------------------------------------ baffle */
function baffle({ variant, label }) {
  const id = uid();
  if (variant === 2) {
    return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4A5C63"/><stop offset="1" stop-color="#2B3B42"/>
      </linearGradient></defs>
      <g transform="translate(120 196)">
        <path d="M-74 -78 -18 -106v150l-56 28z" fill="${INK_2}" stroke="${INK}" stroke-width="1.4"/>
        <path d="M18 -106 74 -78v122l-56 28z" fill="#33454D" stroke="${INK}" stroke-width="1.4"/>
        <path d="M-72 -70 -20 -96v134l-52 26z" fill="none" stroke="${EMERALD}" stroke-width="1" opacity=".45"/>
        <path d="M20 -96 72 -70v112l-52 26z" fill="none" stroke="${EMERALD}" stroke-width="1" opacity=".28"/>
        ${Array.from({ length: 9 }, (_, i) => `<path d="M${-66 + i * 6} ${-64 + i * 3}v128" stroke="${INK}" stroke-width=".5" opacity=".5"/>`).join('')}
        ${Array.from({ length: 9 }, (_, i) => `<path d="M${24 + i * 5.5} ${-88 + i * 3}v116" stroke="${INK}" stroke-width=".5" opacity=".4"/>`).join('')}
        <path d="M-74 -78-18 -106v-8l-56 28z" fill="${NICKEL_D}" stroke="${INK}" stroke-width="1"/>
        <path d="M18 -106 74 -78v-8l-56-28z" fill="${NICKEL_D}" stroke="${INK}" stroke-width="1"/>
      </g>
      <path d="M70 318h100" stroke="${INK}" stroke-width="1.2"/>
      <text x="120" y="340" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" fill="${NICKEL_D}">B-30 · PAIR</text>
    </svg>`;
  }
  const slate = variant === 1;
  const w = slate ? 132 : 124;
  const h = slate ? 236 : 214;
  const top = slate ? 70 : 86;
  return `<svg viewBox="0 0 240 380" role="img" aria-label="${label} drawing" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${slate ? '#54666E' : '#8A6A44'}"/>
        <stop offset=".55" stop-color="${slate ? '#3C4E56' : '#A9855A'}"/>
        <stop offset="1" stop-color="${slate ? '#2A3A41' : '#6E5334'}"/>
      </linearGradient>
      <pattern id="${id}s" width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="3" r=".7" fill="${NICKEL_L}" opacity=".22"/>
        <circle cx="5.5" cy="6" r=".5" fill="${INK}" opacity=".3"/>
      </pattern>
    </defs>
    <path d="M${120 - w / 2} ${top + 10} ${120 + w / 2 - 14} ${top} ${120 + w / 2} ${top + 22}v${h - 22}l-14 10h-${w - 14}z" fill="url(#${id}f)" stroke="${INK}" stroke-width="1.5"/>
    <path d="M${120 - w / 2} ${top + 10} ${120 + w / 2 - 14} ${top} ${120 + w / 2} ${top + 22}v${h - 22}l-14 10h-${w - 14}z" fill="url(#${id}s)"/>
    ${Array.from({ length: slate ? 14 : 11 }, (_, i) => {
      const y = top + 20 + i * ((h - 30) / (slate ? 14 : 11));
      return `<path d="M${120 - w / 2 + 3} ${y} ${120 + w / 2 - 15} ${y - 8}" stroke="${INK}" stroke-width=".7" opacity=".35"/>`;
    }).join('')}
    <path d="M${120 - w / 2 + 8} ${top + 24} ${120 + w / 2 - 18} ${top + 16}" stroke="${NICKEL_L}" stroke-width="1" opacity=".28"/>
    <path d="M${120 - w / 2 + 2} ${top + 4}v${h - 8}" stroke="${NICKEL_D}" stroke-width="3" opacity=".8"/>
    <path d="M${120 + w / 2 - 16} ${top - 4}v${h - 10}" stroke="${NICKEL_D}" stroke-width="3" opacity=".55"/>
    <path d="M${120 - w / 2 + 20} ${top + h + 4}h${w - 52}" stroke="${INK}" stroke-width="1.2"/>
    <path d="M${120 - w / 2 + 28} ${top + h + 4}v28h${w - 76}v-28" fill="${INK_2}" stroke="${INK}" stroke-width="1.3"/>
    <circle cx="${120 - w / 2 + 38}" cy="${top + h + 26}" r="4" fill="${NICKEL_D}" stroke="${INK}" stroke-width=".8"/>
    <circle cx="${120 + w / 2 - 40}" cy="${top + h + 26}" r="4" fill="${NICKEL_D}" stroke="${INK}" stroke-width=".8"/>
    <rect x="${120 - 28}" y="${top + h - 34}" width="56" height="15" rx="2" fill="${INK}" opacity=".85"/>
    <text x="120" y="${top + h - 23}" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" fill="${NICKEL_L}" letter-spacing=".5">${slate ? 'B-90 SLATE' : 'B-60 CEDAR'}</text>
  </svg>`;
}

export function buildArt(item) {
  const label = item.name;
  const opts = { ...item.art, label, finish: item.finish };
  switch (item.art.kind) {
    case 'ribbon':
      return ribbon(opts);
    case 'condenser':
      return condenser(opts);
    case 'mount':
      return mount(opts);
    default:
      return baffle(opts);
  }
}
