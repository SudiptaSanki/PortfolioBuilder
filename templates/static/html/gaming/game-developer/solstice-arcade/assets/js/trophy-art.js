/* Solstice Arcade — transparent cutout trophy art.
   Every trophy is vector-only, no plate behind it, on a 120 × 140 field. */

const TONES = {
  standard: { L: '#EDF2FA', M: '#BCC9DC', D: '#7F8EA9', ac: '#EC4899', line: 'rgba(10,16,38,.34)' },
  rare: { L: '#F1FDD3', M: '#A3E635', D: '#6C9B12', ac: '#EC4899', line: 'rgba(10,16,38,.24)' },
  epic: { L: '#FCD4E8', M: '#EC4899', D: '#A21960', ac: '#A3E635', line: 'rgba(10,16,38,.2)' },
  mythic: { L: '#FFFFFF', M: '#E6EDFF', D: '#98ADD9', ac: '#A3E635', line: 'rgba(10,16,38,.24)' }
};

const body = (id, t) => `
  <linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${t.L}"/><stop offset=".52" stop-color="${t.M}"/><stop offset="1" stop-color="${t.D}"/>
  </linearGradient>
  <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${t.L}"/><stop offset="1" stop-color="${t.M}"/>
  </linearGradient>
  <linearGradient id="${id}c" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="${t.D}"/><stop offset="1" stop-color="${t.M}"/>
  </linearGradient>`;

export function trophySVG(kind, rarity = 'standard', uid = 'x', opts = {}) {
  const t = TONES[rarity] || TONES.standard;
  const id = `t${uid}`;
  const A = `url(#${id}a)`, B = `url(#${id}b)`, C = `url(#${id}c)`;
  const stroke = t.line;
  const glint = opts.locked ? '' : `
    <g fill="#F1F5F9" opacity=".85">
      <path d="M96 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" opacity=".9"/>
      <path d="M20 96l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" opacity=".55"/>
    </g>`;

  let art = '';

  switch (kind) {
    case 'cartridge':
      art = `
        <path d="M34 22h52v104H34z" fill="${A}" stroke="${stroke}" stroke-width="1.4"/>
        <path d="M34 22l6-6h46l6 6z" fill="${t.L}" stroke="${stroke}" stroke-width="1.2"/>
        <path d="M86 22v8h6l-6-8z" fill="${t.D}"/>
        <rect x="41" y="34" width="38" height="34" fill="#0A1026"/>
        <rect x="41" y="34" width="38" height="6" fill="${t.ac}"/>
        <text x="60" y="57" text-anchor="middle" font-family="'Commit Mono',monospace" font-size="7.4" letter-spacing=".6" fill="#F1F5F9">TS·2026</text>
        <rect x="41" y="76" width="38" height="2.5" fill="${t.D}" opacity=".7"/>
        <rect x="41" y="84" width="26" height="2.5" fill="${t.D}" opacity=".5"/>
        <g fill="${t.D}" opacity=".8">
          <rect x="41" y="104" width="3" height="10"/><rect x="48" y="104" width="3" height="10"/>
          <rect x="55" y="104" width="3" height="10"/><rect x="62" y="104" width="3" height="10"/>
          <rect x="69" y="104" width="3" height="10"/><rect x="76" y="104" width="3" height="10"/>
        </g>
        <path d="M34 22h52l-4 6H38z" fill="#fff" opacity=".28"/>`;
      break;
    case 'floppy':
      art = `
        <path d="M34 26h40l16 16v76H34z" fill="${A}" stroke="${stroke}" stroke-width="1.4"/>
        <path d="M74 26l16 16H76z" fill="${t.D}" opacity=".7"/>
        <rect x="46" y="30" width="30" height="24" fill="${t.D}" opacity=".85"/>
        <rect x="52" y="34" width="18" height="10" fill="${t.L}" opacity=".55"/>
        <rect x="42" y="66" width="48" height="34" fill="#F1F5F9" opacity=".92"/>
        <rect x="42" y="66" width="48" height="7" fill="${t.ac}"/>
        <g fill="${t.D}">
          <rect x="47" y="80" width="34" height="2.4"/><rect x="47" y="86" width="26" height="2.4"/><rect x="47" y="92" width="31" height="2.4"/>
        </g>`;
      break;
    case 'cup':
      art = `
        <ellipse cx="60" cy="120" rx="26" ry="7" fill="${t.D}"/>
        <path d="M46 112h28v6c0 4-28 4-28 0z" fill="${C}" stroke="${stroke}" stroke-width="1.2"/>
        <rect x="56" y="96" width="8" height="18" fill="${B}" stroke="${stroke}" stroke-width="1"/>
        <path d="M36 32h48v30c0 20-11 32-24 32S36 82 36 62z" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M36 32h48v8H36z" fill="${t.D}" opacity=".35"/>
        <ellipse cx="60" cy="32" rx="24" ry="7" fill="${t.L}" stroke="${stroke}" stroke-width="1.2"/>
        <ellipse cx="60" cy="33" rx="17" ry="4" fill="${t.D}" opacity=".35"/>
        <path d="M36 40c-12 0-14 26 2 30" fill="none" stroke="${t.M}" stroke-width="7" stroke-linecap="round"/>
        <path d="M84 40c12 0 14 26-2 30" fill="none" stroke="${t.M}" stroke-width="7" stroke-linecap="round"/>
        <path d="M43 44c0 18 6 30 14 34" fill="none" stroke="#fff" stroke-width="2.4" opacity=".5"/>
        <rect x="52" y="84" width="16" height="4" fill="${t.ac}"/>`;
      break;
    case 'hourglass':
      art = `
        <ellipse cx="60" cy="122" rx="24" ry="6" fill="${t.D}"/>
        <rect x="38" y="20" width="44" height="7" rx="2" fill="${B}" stroke="${stroke}" stroke-width="1.2"/>
        <rect x="38" y="112" width="44" height="7" rx="2" fill="${C}" stroke="${stroke}" stroke-width="1.2"/>
        <path d="M44 27h32l-14 42z" fill="${t.L}" opacity=".5" stroke="${stroke}" stroke-width="1.3"/>
        <path d="M44 112h32L62 70z" fill="${t.L}" opacity=".5" stroke="${stroke}" stroke-width="1.3"/>
        <path d="M48 106h24l-12-30z" fill="${t.ac}" opacity=".85"/>
        <path d="M52 34h16l-8 24z" fill="${t.ac}" opacity=".5"/>
        <rect x="56" y="66" width="8" height="10" fill="${t.ac}" opacity=".9"/>
        <path d="M40 24h6v88h-6" fill="none" stroke="${t.D}" stroke-width="2" opacity=".45"/>`;
      break;
    case 'cassette':
      art = `
        <path d="M30 40h60v62H30z" fill="${A}" stroke="${stroke}" stroke-width="1.4"/>
        <path d="M24 34h72l-6 10H30z" fill="${t.D}" opacity=".55"/>
        <rect x="40" y="50" width="40" height="26" rx="3" fill="${t.D}" opacity=".4"/>
        <circle cx="49" cy="63" r="7" fill="${t.L}"/><circle cx="49" cy="63" r="2.6" fill="${t.D}"/>
        <circle cx="71" cy="63" r="7" fill="${t.L}"/><circle cx="71" cy="63" r="2.6" fill="${t.D}"/>
        <rect x="56" y="60" width="8" height="6" fill="${t.ac}" opacity=".9"/>
        <path d="M34 88h52v8H34z" fill="${t.D}" opacity=".5"/>
        <rect x="30" y="40" width="60" height="5" fill="${t.ac}"/>
        <path d="M30 40h60v6H30z" fill="#fff" opacity=".25"/>`;
      break;
    case 'joystick':
      art = `
        <ellipse cx="60" cy="112" rx="34" ry="12" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <ellipse cx="60" cy="108" rx="34" ry="12" fill="${B}" stroke="${stroke}" stroke-width="1.2"/>
        <ellipse cx="60" cy="106" rx="26" ry="8" fill="${t.L}" opacity=".35"/>
        <rect x="56" y="60" width="8" height="48" fill="${C}" stroke="${stroke}" stroke-width="1.2"/>
        <path d="M56 60h8l6 6v46h-8V66z" fill="#fff" opacity=".16"/>
        <circle cx="60" cy="52" r="15" fill="${A}" stroke="${stroke}" stroke-width="1.4"/>
        <circle cx="55" cy="47" r="6" fill="#fff" opacity=".45"/>
        <circle cx="86" cy="104" r="7.5" fill="${t.ac}" stroke="${stroke}" stroke-width="1"/>
        <circle cx="72" cy="112" r="5.5" fill="${t.D}" stroke="${stroke}" stroke-width="1"/>
        <path d="M28 108h18" stroke="${t.D}" stroke-width="2" opacity=".5"/>`;
      break;
    case 'flame':
      art = `
        <ellipse cx="60" cy="122" rx="20" ry="5" fill="${t.D}" opacity=".4"/>
        <path d="M60 16c14 22 24 34 24 52 0 20-11 34-24 34S36 88 36 68c0-14 6-22 12-32 2 10 6 14 10 16 4-10 2-22 2-36z"
              fill="${A}" stroke="${stroke}" stroke-width="1.4"/>
        <path d="M60 52c7 12 11 18 11 28 0 11-5 18-11 18s-11-7-11-18c0-8 4-14 11-28z" fill="${t.ac}" opacity=".9"/>
        <path d="M60 76c3 6 4 9 4 13 0 5-2 8-4 8s-4-3-4-8c0-4 1-7 4-13z" fill="#FFF7D6" opacity=".85"/>
        <path d="M50 44c-3 10-7 16-7 26" stroke="#fff" stroke-width="2" opacity=".4" fill="none"/>`;
      break;
    case 'skull':
      art = `
        <ellipse cx="60" cy="122" rx="22" ry="5" fill="${t.D}" opacity=".4"/>
        <path d="M60 18c22 0 34 16 34 36 0 14-6 22-12 28l-2 20H40l-2-20c-6-6-12-14-12-28 0-20 12-36 34-36z"
              fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <ellipse cx="46" cy="58" rx="10" ry="11" fill="${t.D}"/>
        <ellipse cx="74" cy="58" rx="10" ry="11" fill="${t.D}"/>
        <ellipse cx="46" cy="56" rx="4" ry="4.5" fill="${t.ac}" opacity=".9"/>
        <ellipse cx="74" cy="56" rx="4" ry="4.5" fill="${t.ac}" opacity=".9"/>
        <path d="M57 66h6l-3 12z" fill="${t.D}"/>
        <path d="M42 102h36v8H42z" fill="${t.L}" opacity=".6"/>
        <g stroke="${t.D}" stroke-width="2">
          <path d="M48 100v10M56 100v10M64 100v10M72 100v10"/>
        </g>
        <path d="M40 36c6-8 14-12 22-13" stroke="#fff" stroke-width="2.4" opacity=".45" fill="none"/>`;
      break;
    case 'shield':
      art = `
        <path d="M60 16l38 14v28c0 30-18 46-38 56-20-10-38-26-38-56V30z" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M60 16l38 14v10L60 26 22 40V30z" fill="${t.D}" opacity=".5"/>
        <path d="M60 26v88c-12-9-22-22-24-40" fill="none" stroke="#fff" stroke-width="2" opacity=".3"/>
        <path d="M60 40l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" fill="${t.ac}" opacity=".95"/>
        <rect x="22" y="30" width="76" height="4" fill="${t.L}" opacity=".35"/>`;
      break;
    case 'medal':
      art = `
        <path d="M40 18l16 34-12 8L30 26z" fill="${t.ac}" opacity=".9"/>
        <path d="M80 18L64 52l12 8 14-34z" fill="${t.ac}" opacity=".55"/>
        <circle cx="60" cy="82" r="32" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <circle cx="60" cy="82" r="25" fill="none" stroke="${t.D}" stroke-width="1.6"/>
        <path d="M60 62l6.5 13 14 2-10.5 10 3 14.5L60 95l-13 6.5 3-14.5-10.5-10 14-2z" fill="${t.ac}"/>
        <path d="M44 66a32 32 0 0 1 22-13" stroke="#fff" stroke-width="2.6" opacity=".45" fill="none"/>`;
      break;
    case 'star':
      art = `
        <ellipse cx="60" cy="122" rx="18" ry="4.5" fill="${t.D}" opacity=".4"/>
        <path d="M60 18l12 30 32 3-24 22 7 32-27-17-27 17 7-32-24-22 32-3z" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M60 18l12 30 32 3-24 22-20-55z" fill="${t.L}" opacity=".45"/>
        <path d="M60 40l6.5 16 17 1.6-13 11.8 3.8 17.4L60 78l-14.3 8.8 3.8-17.4-13-11.8 17-1.6z" fill="${t.ac}" opacity=".85"/>
        <path d="M48 34l6 16" stroke="#fff" stroke-width="2" opacity=".45"/>`;
      break;
    case 'stack':
      art = `
        <ellipse cx="60" cy="118" rx="30" ry="8" fill="${t.D}" opacity=".45"/>
        <g stroke="${stroke}" stroke-width="1.2">
          <path d="M30 100c0-5 13-9 30-9s30 4 30 9v12c0 5-13 9-30 9s-30-4-30-9z" fill="${C}"/>
          <ellipse cx="60" cy="100" rx="30" ry="9" fill="${A}"/>
          <path d="M30 82c0-5 13-9 30-9s30 4 30 9v12c0 5-13 9-30 9s-30-4-30-9z" fill="${C}"/>
          <ellipse cx="60" cy="82" rx="30" ry="9" fill="${A}"/>
          <path d="M30 64c0-5 13-9 30-9s30 4 30 9v12c0 5-13 9-30 9s-30-4-30-9z" fill="${B}"/>
          <ellipse cx="60" cy="64" rx="30" ry="9" fill="${t.L}"/>
        </g>
        <ellipse cx="60" cy="64" rx="20" ry="5.4" fill="none" stroke="${t.D}" stroke-width="1.4"/>
        <text x="60" y="67" text-anchor="middle" font-family="'Commit Mono',monospace" font-size="7" fill="${t.D}">26</text>
        <path d="M34 78c4 3 12 5 20 5" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>`;
      break;
    case 'heart':
      art = `
        <ellipse cx="60" cy="122" rx="16" ry="4" fill="${t.D}" opacity=".4"/>
        <path d="M60 116C34 96 22 80 22 62c0-14 10-24 23-24 9 0 13 5 15 11 2-6 6-11 15-11 13 0 23 10 23 24 0 18-12 34-38 54z"
              fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M44 46c-8 0-14 6-14 14 0 8 5 15 12 23" fill="none" stroke="#fff" stroke-width="2.6" opacity=".45"/>
        <path d="M30 72h14l6-12 8 26 8-18 4 4h18" fill="none" stroke="${t.ac}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
      break;
    case 'handheld':
      art = `
        <path d="M34 28h52c6 0 10 4 10 10v62c0 6-4 10-10 10H34c-6 0-10-4-10-10V38c0-6 4-10 10-10z" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <rect x="34" y="40" width="52" height="38" fill="${t.D}" opacity=".8"/>
        <rect x="38" y="44" width="44" height="30" fill="${t.L}" opacity=".22"/>
        <rect x="40" y="47" width="30" height="3" fill="${t.ac}"/>
        <rect x="40" y="54" width="20" height="3" fill="${t.ac}" opacity=".5"/>
        <path d="M40 88h10v10H40zM44 84h3v18h-3zM37 91h14v4H37z" fill="${t.D}"/>
        <circle cx="72" cy="92" r="5" fill="${t.ac}"/>
        <circle cx="82" cy="86" r="4" fill="${t.D}"/>
        <path d="M34 28h52c4 0 8 2 9 6H31c1-4 3-6 3-6z" fill="#fff" opacity=".2"/>`;
      break;
    case 'die':
      art = `
        <path d="M60 20l34 18v44L60 118 26 82V38z" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M60 20l34 18-34 18-34-18z" fill="${t.L}" opacity=".85"/>
        <path d="M60 56v62L26 82V38z" fill="${t.D}" opacity=".45"/>
        <g fill="${t.ac}">
          <circle cx="60" cy="38" r="4"/>
          <circle cx="48" cy="52" r="3.4"/><circle cx="72" cy="52" r="3.4"/>
          <circle cx="43" cy="72" r="3.4"/><circle cx="60" cy="84" r="3.4"/><circle cx="43" cy="94" r="3.4"/>
        </g>
        <path d="M60 20l34 18-10 5-30-16z" fill="#fff" opacity=".4"/>`;
      break;
    case 'rocket':
      art = `
        <path d="M60 12c14 14 20 32 20 50v28H40V62c0-18 6-36 20-50z" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M60 12c8 8 13 18 16 28H44c3-10 8-20 16-28z" fill="#fff" opacity=".25"/>
        <circle cx="60" cy="58" r="10" fill="${t.D}" stroke="${t.L}" stroke-width="2"/>
        <circle cx="57" cy="55" r="3" fill="#fff" opacity=".5"/>
        <path d="M40 76L26 100l14-4z" fill="${t.ac}"/>
        <path d="M80 76l14 24-14-4z" fill="${t.ac}" opacity=".7"/>
        <path d="M52 96h16l-8 26z" fill="${t.ac}" opacity=".9"/>
        <path d="M56 102h8l-4 14z" fill="#FFF7D6"/>`;
      break;
    case 'crown':
      art = `
        <ellipse cx="60" cy="120" rx="26" ry="6" fill="${t.D}" opacity=".4"/>
        <path d="M28 40l8 44h48l8-44-18 18-12-30-12 30z" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M36 84h48v14H36z" fill="${C}" stroke="${stroke}" stroke-width="1.3"/>
        <circle cx="34" cy="36" r="5" fill="${t.ac}"/>
        <circle cx="60" cy="22" r="6" fill="${t.ac}"/>
        <circle cx="86" cy="36" r="5" fill="${t.ac}"/>
        <circle cx="60" cy="91" r="4" fill="${t.ac}"/>
        <circle cx="46" cy="91" r="3" fill="${t.L}" opacity=".7"/>
        <circle cx="74" cy="91" r="3" fill="${t.L}" opacity=".7"/>
        <path d="M28 40l8 44" stroke="#fff" stroke-width="2" opacity=".3"/>`;
      break;
    case 'gem':
      art = `
        <ellipse cx="60" cy="122" rx="18" ry="4" fill="${t.D}" opacity=".35"/>
        <path d="M60 16l30 20 12 24-42 56L18 60l12-24z" fill="${A}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M60 16l30 20-30 20-30-20z" fill="${t.L}" opacity=".9"/>
        <path d="M60 56v60L18 60l12-24z" fill="${t.D}" opacity=".4"/>
        <path d="M60 56l30-20 12 24z" fill="${t.M}" opacity=".55"/>
        <path d="M42 36h36M30 60h60M60 56l-14 60M60 56l14 60" stroke="${t.ac}" stroke-width="1.3" opacity=".65" fill="none"/>
        <path d="M60 16l18 12" stroke="#fff" stroke-width="2.4" opacity=".7"/>`;
      break;
    default:
      art = `<rect x="34" y="34" width="52" height="76" fill="${A}" stroke="${stroke}"/>`;
  }

  return `<svg viewBox="0 0 120 140" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>${body(id, t)}</defs>
    ${opts.locked ? `<g opacity=".55">${art}</g>` : art}
    ${glint}
  </svg>`;
}
