/* ==========================================================================
   NORDEN POLAR — cutout art library
   Every craft is drawn inline: transparent SVG silhouettes, no bitmaps.
   ========================================================================== */

const C = {
  deep: '#0B1F33',
  dark: '#12293F',
  mid: '#1E3E57',
  edge: '#87A6BC',
  light: '#DCE8F1',
  ice: '#A9C7D9',
  mint: '#10B981',
  coral: '#F43F5E',
  glass: '#7DD3FC',
};

/* --------------------------------------------------------------- helpers */
const winRow = (x, y, n, gap, w = 5, h = 4, fill = C.glass) => {
  let out = '';
  for (let i = 0; i < n; i++) out += `<rect x="${x + i * gap}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity=".9"/>`;
  return out;
};

function hull(w = 1, opts = {}) {
  const stern = 44;
  const bow = 356;
  const deck = 92;
  const keel = 152;
  const shoulder = opts.shoulder ?? 288;
  return `<path d="M${stern},${deck + 4}
      C${stern - 3},${deck + 14} ${stern - 3},${keel - 14} ${stern + 14},${keel}
      L${bow - 12},${keel}
      C${bow - 2},${keel - 1} ${bow + 2},${keel - 18} ${bow},${keel - 30}
      C${bow - 1},${deck + 22} ${bow - 16},${deck + 2} ${shoulder},${deck}
      L${stern + 8},${deck}
      C${stern + 4},${deck} ${stern},${deck + 1} ${stern},${deck + 4} Z"
      fill="url(#gHull)" stroke="${C.edge}" stroke-width="0.8" stroke-opacity=".55"/>
    <path d="M${stern + 8},${deck + 4} L${shoulder - 2},${deck + 4}" stroke="${C.light}" stroke-width="3.4" opacity=".92"/>
    <path d="M${stern + 8},${deck + 8} L${shoulder - 6},${deck + 8}" stroke="${C.mint}" stroke-width="1" opacity=".75"/>
    <path d="M${bow - 2},${keel - 30} C${bow + 1},${keel - 26} ${bow + 1},${keel - 12} ${bow - 2},${keel - 3}" stroke="${C.ice}" stroke-width="1.2" opacity=".45" fill="none"/>`;
}

function iceStripe() {
  return `<path d="M56,128 L338,128" stroke="${C.coral}" stroke-width="3.2" stroke-linecap="round" opacity=".9"/>
  <path d="M60,122 L334,122" stroke="${C.light}" stroke-width="0.7" opacity=".25"/>`;
}

function deckLine() {
  return ``;
}

function funnel(x, y, w, h, opts = {}) {
  const cap = opts.coral === false ? C.dark : C.coral;
  return `<g>
    <path d="M${x},${y} h${w} l${w * 0.08},${h} h-${w * 1.16} Z" fill="${C.dark}" stroke="${C.edge}" stroke-width="0.7" stroke-opacity=".5"/>
    <rect x="${x - 1}" y="${y + h * 0.34}" width="${w + 2}" height="${h * 0.2}" fill="${cap}" opacity=".92"/>
    <rect x="${x - 2}" y="${y - 3}" width="${w + 4}" height="4" fill="${C.deep}"/>
    <rect x="${x + w * 0.18}" y="${y - 7}" width="${w * 0.64}" height="4" fill="${C.dark}" opacity=".8"/>
  </g>`;
}

function block(x, y, w, h, opts = {}) {
  const fill = opts.fill || C.light;
  const rows = opts.rows ?? 1;
  let wins = '';
  const cols = Math.max(1, Math.floor((w - 10) / 12));
  for (let r = 0; r < rows; r++) {
    wins += winRow(x + 6, y + 7 + r * 9, cols, 12, 5, 4);
  }
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${fill}" stroke="${C.edge}" stroke-width="0.7" stroke-opacity=".45"/>
    ${opts.windows === false ? '' : wins}
    <rect x="${x}" y="${y + h - 2.4}" width="${w}" height="1.4" fill="${C.deep}" opacity=".35"/>
  </g>`;
}

function mast(x, y, h, opts = {}) {
  return `<g stroke="${C.light}" stroke-width="${opts.w || 1.4}" opacity=".8">
    <path d="M${x},${y} V${y - h}"/>
    <path d="M${x - 9},${y - h * 0.62} H${x + 9}" stroke-width="1"/>
    <path d="M${x - 5},${y - h * 0.84} H${x + 5}" stroke-width="1"/>
  </g>
  <circle cx="${x}" cy="${y - h - 2}" r="2.1" fill="${C.coral}"/>`;
}

function helipad(cx, cy, r) {
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.dark}" stroke="${C.ice}" stroke-width="1" opacity=".9"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 6}" fill="none" stroke="${C.mint}" stroke-width="1.6" opacity=".9"/>
    <path d="M${cx - 7},${cy - 8} V${cy + 8} M${cx + 7},${cy - 8} V${cy + 8} M${cx - 7},${cy} H${cx + 7}" stroke="${C.mint}" stroke-width="1.6"/>
  </g>`;
}

function defs(id) {
  return `<defs>
    <linearGradient id="gHull" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.mid}"/>
      <stop offset="0.45" stop-color="${C.dark}"/>
      <stop offset="1" stop-color="${C.deep}"/>
    </linearGradient>
    <linearGradient id="gIce" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#EAF3F8"/>
      <stop offset="1" stop-color="${C.ice}"/>
    </linearGradient>
    <radialGradient id="gLamp">
      <stop offset="0" stop-color="#DFFFF6" stop-opacity=".95"/>
      <stop offset="1" stop-color="${C.mint}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

/* --------------------------------------------------------------- ships */
function artIcebreaker(v) {
  return `${defs()}
  ${hull()}
  ${iceStripe()}
  ${deckLine()}
  ${block(150, 62, 104, 30, { rows: 2 })}
  ${block(170, 44, 66, 19, { fill: '#E8EFF5', rows: 1 })}
  <rect x="168" y="48" width="70" height="7" fill="${C.glass}" opacity=".8"/>
  ${funnel(96, 40, 26, 40)}
  ${mast(206, 44, 34)}
  ${helipad(74, 71, 15)}
  <path d="M262,92 l12,-26 h4 l-10,26 Z" fill="${C.dark}"/>
  <path d="M274,66 l22,-12" stroke="${C.ice}" stroke-width="2"/>
  <rect x="236" y="86" width="20" height="6" rx="1" fill="${C.light}" opacity=".8"/>
  <circle cx="256" cy="88" r="3" fill="${C.coral}"/>
  <g opacity=".9">
    <circle cx="140" cy="100" r="2.4" fill="${C.mint}"/>
    <circle cx="320" cy="114" r="2.2" fill="${C.light}" opacity=".7"/>
  </g>`;
}

function artTanker(v) {
  return `${defs()}
  <path d="M28,96 C26,102 26,132 34,142 L338,142 C348,132 350,108 348,96 Z"
    fill="url(#gHull)" stroke="${C.edge}" stroke-width="0.8" stroke-opacity=".5"/>
  <path d="M28,96 H348" stroke="${C.ice}" stroke-width="1.1" opacity=".5"/>
  ${iceStripe()}
  <path d="M150,96 v-6 h150 v6" fill="${C.mid}" stroke="${C.edge}" stroke-width=".6"/>
  ${[156, 182, 208, 234, 260].map((x) => `<rect x="${x}" y="82" width="14" height="8" rx="1.4" fill="${C.light}" opacity=".85"/>`).join('')}
  <path d="M300,90 h44 M300,78 h44" stroke="${C.ice}" stroke-width="2.4" opacity=".65"/>
  ${block(54, 58, 62, 38, { rows: 3 })}
  <rect x="60" y="52" width="50" height="8" fill="${C.glass}" opacity=".75"/>
  ${funnel(70, 34, 18, 26)}
  ${mast(96, 34, 26)}
  <path d="M118,96 h22" stroke="${C.coral}" stroke-width="2"/>
  <circle cx="322" cy="118" r="2.6" fill="${C.mint}"/>`;
}

function artTug(v) {
  return `${defs()}
  <path d="M96,104 C92,116 92,138 104,146 L304,146 C318,138 322,120 320,104 Z"
    fill="url(#gHull)" stroke="${C.edge}" stroke-width="0.8" stroke-opacity=".55"/>
  <path d="M96,104 H320" stroke="${C.ice}" stroke-width="1.2" opacity=".55"/>
  <path d="M104,128 H316" stroke="${C.coral}" stroke-width="4" opacity=".9"/>
  <rect x="150" y="52" width="78" height="52" rx="2" fill="${C.light}" stroke="${C.edge}" stroke-width=".7"/>
  <rect x="158" y="58" width="62" height="12" fill="${C.glass}" opacity=".85"/>
  ${winRow(158, 76, 5, 13, 8, 7, C.glass)}
  ${funnel(176, 28, 18, 26)}
  ${mast(238, 52, 30)}
  ${[118, 134, 150].map((x) => `<circle cx="${x}" cy="112" r="6" fill="${C.deep}" stroke="${C.ice}" stroke-width="1.3" opacity=".8"/>`).join('')}
  <path d="M300,104 l14,-16" stroke="${C.ice}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="228" cy="146" r="4" fill="${C.mint}" opacity=".8"/>`;
}

function artHovercraft(v) {
  return `${defs()}
  <path d="M118,118 C108,132 116,146 140,148 L286,148 C312,146 320,132 310,118 Z"
    fill="${C.dark}" stroke="${C.edge}" stroke-width="1"/>
  <path d="M118,132 H310" stroke="${C.ice}" stroke-width="1" opacity=".35"/>
  <path d="M126,112 C136,98 176,92 220,92 L290,92 C306,94 314,102 312,112 Z"
    fill="${C.light}" stroke="${C.edge}" stroke-width=".8"/>
  <path d="M146,100 h74 v12 h-74 Z" fill="${C.glass}" opacity=".85"/>
  <path d="M252,96 h44 v16 h-44 Z" fill="${C.mid}" opacity=".7"/>
  <circle cx="300" cy="104" r="13" fill="${C.dark}" stroke="${C.ice}" stroke-width="1"/>
  <path d="M300,104 l8,-7 M300,104 l-9,4 M300,104 l3,10" stroke="${C.ice}" stroke-width="1.6"/>
  <path d="M108,116 h-14 M312,116 h14" stroke="${C.mint}" stroke-width="2.4"/>
  <path d="M140,148 h150" stroke="${C.coral}" stroke-width="2.4" opacity=".85"/>`;
}

function artRIB(v) {
  return `${defs()}
  <path d="M96,128 C110,112 154,104 214,104 L296,104 C316,110 328,122 330,132 C300,146 150,150 108,142 Z"
    fill="${C.dark}" stroke="${C.edge}" stroke-width=".8"/>
  <path d="M104,124 C140,114 240,110 306,116" stroke="${C.light}" stroke-width="1.2" opacity=".45"/>
  <path d="M108,140 C160,148 290,146 326,134" stroke="${C.mint}" stroke-width="2.6" opacity=".85"/>
  <path d="M186,108 h42 v-14 h-34 Z" fill="${C.light}" stroke="${C.edge}" stroke-width=".7"/>
  <rect x="190" y="96" width="32" height="6" fill="${C.glass}" opacity=".85"/>
  ${mast(246, 104, 22)}
  <circle cx="262" cy="106" r="4" fill="${C.coral}"/>
  <path d="M118,118 l18,-8" stroke="${C.ice}" stroke-width="2"/>
  <circle cx="120" cy="134" r="3" fill="${C.light}" opacity=".55"/>`;
}

function artCatamaran(v) {
  return `${defs()}
  <path d="M78,100 L216,100 L216,148 L92,148 C80,148 76,140 76,128 Z"
    fill="url(#gHull)" stroke="${C.edge}" stroke-width=".8"/>
  <path d="M330,100 L252,100 L252,148 L316,148 C328,148 332,140 332,128 Z"
    fill="url(#gHull)" stroke="${C.edge}" stroke-width=".8"/>
  <path d="M252,100 C268,84 300,84 330,100 Z" fill="${C.mid}" stroke="${C.edge}" stroke-width=".7"/>
  <rect x="108" y="78" width="152" height="22" rx="2" fill="${C.light}" stroke="${C.edge}" stroke-width=".7"/>
  <rect x="116" y="83" width="60" height="8" fill="${C.glass}" opacity=".85"/>
  <rect x="188" y="83" width="62" height="8" fill="${C.glass}" opacity=".6"/>
  <rect x="130" y="58" width="70" height="20" rx="2" fill="#E8EFF5" stroke="${C.edge}" stroke-width=".6"/>
  <rect x="138" y="62" width="52" height="6" fill="${C.glass}" opacity=".8"/>
  ${[92, 108, 296, 312].map((x) => `<path d="M${x},100 v36" stroke="${C.coral}" stroke-width="2" opacity=".8"/>`).join('')}
  <path d="M216,100 h36" stroke="${C.mint}" stroke-width="2" opacity=".75"/>
  ${mast(246, 58, 26)}`;
}

function artCraneBarge(v) {
  return `${defs()}
  <path d="M40,116 L346,116 L346,146 L48,146 Z" fill="url(#gHull)" stroke="${C.edge}" stroke-width=".8"/>
  <path d="M40,116 H346" stroke="${C.ice}" stroke-width="1.2" opacity=".5"/>
  <path d="M52,128 H340" stroke="${C.coral}" stroke-width="3" opacity=".8"/>
  ${[70, 118, 166].map((x) => `<rect x="${x}" y="104" width="34" height="12" fill="${C.mid}" stroke="${C.edge}" stroke-width=".5"/>`).join('')}
  <g>
    <path d="M232,116 V54" stroke="${C.light}" stroke-width="5"/>
    <path d="M232,58 L300,44 L300,48 L232,62 Z" fill="${C.light}"/>
    <path d="M232,70 L186,92" stroke="${C.light}" stroke-width="4"/>
    <path d="M186,92 V126" stroke="${C.ice}" stroke-width="1.2" stroke-dasharray="3 3"/>
    <rect x="180" y="126" width="12" height="8" fill="${C.coral}"/>
    <path d="M224,116 h16 v10 h-16 Z" fill="${C.dark}"/>
  </g>
  <rect x="112" y="88" width="46" height="16" rx="1.5" fill="${C.light}" stroke="${C.edge}" stroke-width=".6"/>
  <rect x="118" y="92" width="30" height="6" fill="${C.glass}" opacity=".8"/>
  ${mast(136, 88, 20)}`;
}

function artHelicopter(v) {
  return `${defs()}
  <path d="M126,104 C126,86 156,76 196,76 C248,76 272,90 276,108 C278,120 260,128 230,128 L152,128 C134,128 126,118 126,104 Z"
    fill="${C.light}" stroke="${C.edge}" stroke-width=".9"/>
  <path d="M150,88 C170,82 214,82 244,92" stroke="${C.ice}" stroke-width="1" opacity=".5" fill="none"/>
  <path d="M188,84 C196,74 216,72 230,76 L234,88 C216,84 200,86 188,92 Z" fill="${C.glass}" opacity=".85" stroke="${C.edge}" stroke-width=".6"/>
  <path d="M270,104 L336,96 L338,104 L274,112 Z" fill="${C.light}" stroke="${C.edge}" stroke-width=".7"/>
  <path d="M330,92 l4,-22 h3 l-2,22 Z" fill="${C.light}"/>
  <path d="M312,118 l10,26 h4 l-8,-26 Z" fill="${C.light}"/>
  <path d="M120,78 H286" stroke="${C.dark}" stroke-width="2"/>
  <circle cx="202" cy="78" r="5" fill="${C.mid}"/>
  <path d="M160,128 v14 M244,128 v14 M150,142 H262" stroke="${C.dark}" stroke-width="2.6"/>
  <circle cx="176" cy="120" r="7" fill="${C.coral}" opacity=".9"/>
  <path d="M126,104 l-16,4" stroke="${C.mint}" stroke-width="2.2"/>`;
}

function artDrone(v) {
  return `${defs()}
  <path d="M196,104 C204,92 220,90 228,96 L232,104 C230,110 214,112 200,112 Z" fill="${C.light}" stroke="${C.edge}" stroke-width=".8"/>
  <path d="M228,102 L322,96 L322,101 L232,108 Z" fill="${C.ice}" opacity=".85"/>
  <path d="M196,104 L104,98 L104,103 L194,109 Z" fill="${C.ice}" opacity=".85"/>
  <path d="M128,100 L188,104 L188,107 L128,104 Z" fill="${C.dark}" opacity=".55"/>
  <path d="M300,98 L326,86 L330,89 L306,100 Z" fill="${C.mint}" opacity=".9"/>
  <path d="M186,112 c-4,8 2,14 10,13 c8,-1 12,-8 8,-14 Z" fill="${C.dark}" stroke="${C.edge}" stroke-width=".6"/>
  <circle cx="196" cy="120" r="4.6" fill="${C.glass}" opacity=".8"/>
  <path d="M218,96 l6,-18 h3 l-4,18 Z" fill="${C.light}"/>
  ${mast(224, 78, 12, { w: 1 })}
  <circle cx="196" cy="105" r="2.2" fill="${C.coral}"/>`;
}

/* --------------------------------------------------------------- subsea */
function artAUV(v) {
  return `${defs()}
  <path d="M92,104 C92,88 130,78 196,78 C252,78 296,88 308,100 C316,106 316,114 306,120 C280,134 240,140 196,140 C136,140 96,128 92,112 Z"
    fill="url(#gHull)" stroke="${C.edge}" stroke-width=".9"/>
  <path d="M110,94 C150,84 250,84 292,96" stroke="${C.ice}" stroke-width="1" opacity=".4" fill="none"/>
  <ellipse cx="300" cy="110" rx="14" ry="12" fill="${C.mint}" opacity=".85"/>
  <ellipse cx="303" cy="110" rx="7" ry="6" fill="${C.deep}" opacity=".6"/>
  <rect x="128" y="99" width="112" height="10" rx="5" fill="${C.dark}" opacity=".6"/>
  <path d="M140,100 h60" stroke="${C.glass}" stroke-width="2" opacity=".55"/>
  <path d="M104,108 L82,116 L84,124 L110,118 Z" fill="${C.light}" opacity=".9"/>
  <path d="M150,82 l8,-24 h10 l-4,24 Z" fill="${C.mid}" stroke="${C.edge}" stroke-width=".6"/>
  <path d="M150,136 l8,20 h10 l-4,-20 Z" fill="${C.mid}" stroke="${C.edge}" stroke-width=".6"/>
  <circle cx="112" cy="112" r="3.2" fill="${C.coral}"/>
  <circle cx="112" cy="112" r="9" fill="url(#gLamp)" opacity=".55"/>
  <path d="M196,78 v-6 M196,140 v6" stroke="${C.ice}" stroke-width="1.4"/>`;
}

function artROV(v) {
  return `${defs()}
  <rect x="112" y="74" width="184" height="74" rx="4" fill="none" stroke="${C.light}" stroke-width="3"/>
  <path d="M128,74 V148 M280,74 V148 M112,110 H296" stroke="${C.light}" stroke-width="2" opacity=".8"/>
  <rect x="136" y="84" width="136" height="46" rx="3" fill="${C.mid}" stroke="${C.edge}" stroke-width=".8"/>
  <rect x="148" y="92" width="52" height="26" rx="2" fill="${C.dark}" stroke="${C.ice}" stroke-width=".7"/>
  <circle cx="174" cy="105" r="7" fill="${C.glass}" opacity=".8"/>
  <rect x="212" y="92" width="46" height="30" rx="2" fill="${C.dark}"/>
  <path d="M220,100 h30 M220,110 h30 M220,118 h22" stroke="${C.ice}" stroke-width="1.2" opacity=".6"/>
  ${[124, 268].map((x) => `<g><rect x="${x}" y="66" width="28" height="10" rx="4" fill="${C.mint}" opacity=".9"/><circle cx="${x + 14}" cy="71" r="3" fill="${C.deep}"/></g>`).join('')}
  ${[124, 268].map((x) => `<g><rect x="${x}" y="146" width="28" height="10" rx="4" fill="${C.mint}" opacity=".9"/><circle cx="${x + 14}" cy="151" r="3" fill="${C.deep}"/></g>`).join('')}
  <path d="M112,148 L84,164 L74,150" stroke="${C.light}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="74" cy="150" r="4" fill="none" stroke="${C.light}" stroke-width="2"/>
  <path d="M144,84 v-14 h20" stroke="${C.ice}" stroke-width="1.4" fill="none"/>
  <circle cx="150" cy="94" r="10" fill="url(#gLamp)" opacity=".6"/>
  <circle cx="150" cy="94" r="3" fill="${C.mint}"/>
  <path d="M296,92 l18,-10" stroke="${C.mint}" stroke-width="2.2"/>`;
}

function artSonarPod(v) {
  return `${defs()}
  <path d="M118,104 C118,88 150,80 208,80 C266,80 306,88 314,100 C320,106 314,116 296,122 C260,134 190,136 148,124 C126,118 118,112 118,104 Z"
    fill="${C.dark}" stroke="${C.edge}" stroke-width=".9"/>
  <path d="M140,92 C180,84 260,86 300,96" stroke="${C.ice}" stroke-width="1" opacity=".4" fill="none"/>
  <ellipse cx="124" cy="108" rx="10" ry="14" fill="${C.mid}"/>
  <path d="M198,80 l-10,-22 h12 l8,22 Z" fill="${C.mid}" stroke="${C.edge}" stroke-width=".6"/>
  <path d="M198,134 l-10,20 h12 l8,-20 Z" fill="${C.mid}" stroke="${C.edge}" stroke-width=".6"/>
  <path d="M210,80 v-16 h4 v16" fill="${C.light}" opacity=".7"/>
  <path d="M150,104 h108" stroke="${C.mint}" stroke-width="2.2" opacity=".85"/>
  <circle cx="290" cy="104" r="4" fill="${C.coral}"/>
  <path d="M212,62 C230,40 270,32 306,40" stroke="${C.ice}" stroke-width="1.2" fill="none" stroke-dasharray="4 4" opacity=".55"/>
  <circle cx="168" cy="104" r="3" fill="${C.glass}"/>`;
}

function artBuoy(v) {
  return `${defs()}
  <path d="M162,142 L238,142 L232,172 L168,172 Z" fill="${C.mid}" stroke="${C.edge}" stroke-width=".8"/>
  <path d="M162,142 L238,142 L236,150 L164,150 Z" fill="${C.coral}" opacity=".85"/>
  <path d="M170,110 C170,96 230,96 230,110 L230,142 L170,142 Z" fill="${C.light}" stroke="${C.edge}" stroke-width=".8"/>
  <path d="M178,104 h44 v10 h-44 Z" fill="${C.glass}" opacity=".75"/>
  <path d="M186,96 V72 h28 v24" fill="${C.dark}" stroke="${C.edge}" stroke-width=".7"/>
  <path d="M200,72 V50" stroke="${C.light}" stroke-width="2"/>
  <circle cx="200" cy="47" r="3.4" fill="${C.coral}"/>
  <circle cx="200" cy="47" r="12" fill="url(#gLamp)" opacity=".4"/>
  <path d="M150,120 h12 M238,120 h12" stroke="${C.mint}" stroke-width="2.4"/>
  <path d="M148,150 C130,156 128,176 142,180" stroke="${C.ice}" stroke-width="1.4" fill="none" opacity=".6"/>
  <circle cx="186" cy="164" r="2.2" fill="${C.ice}" opacity=".7"/>`;
}

/* --------------------------------------------------------------- structures */
function artHullFrame(v) {
  return `${defs()}
  <g stroke="${C.ice}" stroke-width="1.4" fill="none" opacity=".9">
    <path d="M84,158 C88,96 140,44 202,44 C264,44 316,96 320,158"/>
    <path d="M104,158 C108,106 150,62 202,62 C254,62 296,106 300,158"/>
    <path d="M124,158 C128,116 160,80 202,80 C244,80 276,116 280,158"/>
  </g>
  <g stroke="${C.light}" stroke-width="2.6" opacity=".55">
    ${[110, 138, 202, 266, 294].map((x) => {
      const h = 44 + Math.abs(202 - x) * 0.28;
      return `<path d="M${x},158 V${158 - h}"/>`;
    }).join('')}
  </g>
  <path d="M84,158 H320" stroke="${C.mint}" stroke-width="3" opacity=".8"/>
  <path d="M84,158 H320" stroke="${C.light}" stroke-width="0.8" opacity=".4"/>
  ${[110, 138, 202, 266, 294].map((x) => `<circle cx="${x}" cy="154" r="2.4" fill="${C.mint}"/>`).join('')}
  <path d="M330,60 H356 M330,68 H356 M330,60 V68 M356,60 V68" stroke="${C.ice}" stroke-width="0.9" opacity=".65"/>
  <text x="343" y="54" font-family="Commit Mono, monospace" font-size="7" fill="${C.ice}" text-anchor="middle" opacity=".8">12 mm</text>
  <text x="202" y="178" font-family="Commit Mono, monospace" font-size="8" fill="${C.ice}" text-anchor="middle" letter-spacing="1.4" opacity=".7">FRAME 42 / SECTION A-A</text>
  <path d="M74,158 H62 M74,44 H62" stroke="${C.ice}" stroke-width="0.9" opacity=".5"/>
  <text x="56" y="105" font-family="Commit Mono, monospace" font-size="7" fill="${C.ice}" text-anchor="middle" transform="rotate(-90 56 105)" opacity=".7">3.4 m</text>`;
}

function artIceBelt(v) {
  return `${defs()}
  <g>
    <rect x="66" y="78" width="268" height="26" rx="1" fill="${C.light}" stroke="${C.edge}" stroke-width="0.8"/>
    <rect x="66" y="106" width="268" height="16" rx="1" fill="${C.mid}" stroke="${C.edge}" stroke-width="0.8"/>
    <rect x="66" y="124" width="268" height="24" rx="1" fill="${C.dark}" stroke="${C.edge}" stroke-width="0.8"/>
    <rect x="66" y="78" width="268" height="4" fill="${C.mint}" opacity=".85"/>
    ${Array.from({ length: 13 }).map((_, i) => `<circle cx="${80 + i * 20}" cy="92" r="2" fill="${C.deep}" opacity=".55"/>`).join('')}
    ${Array.from({ length: 13 }).map((_, i) => `<circle cx="${80 + i * 20}" cy="114" r="2" fill="${C.deep}" opacity=".55"/>`).join('')}
    <path d="M74,134 h40 l8,6 h40 l8,-6 h40 l8,6 h40 l8,-6 h40" stroke="${C.ice}" stroke-width="1.2" fill="none" opacity=".65"/>
    <path d="M100,78 v-14 M300,78 v-14" stroke="${C.ice}" stroke-width="0.9" opacity=".6"/>
    <path d="M100,68 h200" stroke="${C.ice}" stroke-width="0.9" opacity=".4" stroke-dasharray="2 4"/>
    <text x="200" y="64" font-family="Commit Mono, monospace" font-size="7" fill="${C.ice}" text-anchor="middle" opacity=".8">32 mm INSERT / 1A SUPER</text>
    <text x="200" y="166" font-family="Commit Mono, monospace" font-size="8" fill="${C.ice}" text-anchor="middle" letter-spacing="1.4" opacity=".7">ICE BELT — PLATE 09</text>
    <path d="M46,78 v72" stroke="${C.coral}" stroke-width="1.4" opacity=".7"/>
    <path d="M42,78 h8 M42,150 h8" stroke="${C.coral}" stroke-width="1.4" opacity=".7"/>
  </g>`;
}

function artStation(v) {
  return `${defs()}
  <rect x="108" y="96" width="176" height="48" rx="3" fill="${C.light}" stroke="${C.edge}" stroke-width=".8"/>
  <rect x="120" y="104" width="52" height="16" fill="${C.glass}" opacity=".85"/>
  <rect x="184" y="104" width="38" height="16" fill="${C.glass}" opacity=".65"/>
  <rect x="108" y="88" width="176" height="8" fill="${C.ice}" opacity=".9"/>
  <path d="M108,144 h176" stroke="${C.coral}" stroke-width="2.4" opacity=".8"/>
  <path d="M124,144 v14 M268,144 v14 M118,158 h162" stroke="${C.dark}" stroke-width="3"/>
  ${funnel(232, 58, 16, 30)}
  ${mast(150, 88, 30)}
  <path d="M286,104 h22 v10 h-22 Z" fill="${C.dark}"/>
  <path d="M296,104 V84" stroke="${C.ice}" stroke-width="1.4"/>
  <circle cx="296" cy="82" r="2.6" fill="${C.mint}"/>
  <path d="M132,110 h8 M132,120 h8" stroke="${C.deep}" stroke-width="2" opacity=".5"/>
  <rect x="216" y="124" width="24" height="14" fill="${C.dark}" opacity=".6"/>`;
}

/* --------------------------------------------------------------- registry */
export const vessels = [
  {
    id: 'norden', name: 'MV Norden', art: artIcebreaker,
    type: 'Polar icebreaker', tag: 'icebreakers', length: 128, status: 'in service',
    blurb: 'The reference hull. Twenty-nine seasons above 74° north, a 1A Super rating and a bow that has opened every charter lane we run.',
    specs: [['LOA', '128.4 m'], ['Beam', '24.0 m'], ['Draft', '8.4 m'], ['Ice class', '1A Super'], ['Power', '21 MW'], ['Crew', '32'], ['Ice capability', '1.6 m continuous'], ['Built', '1994 / refit 2019']],
  },
  {
    id: 'skarv', name: 'MV Skarv', art: artTanker,
    type: 'Ice-class tanker', tag: 'support', length: 169, status: 'charter',
    blurb: 'Fuel and fresh water for stations that cannot wait for a summer window. Double hull, 1A rating, heated cargo lines.',
    specs: [['LOA', '169.0 m'], ['Beam', '26.4 m'], ['Draft', '9.1 m'], ['Ice class', '1A'], ['Cargo', '9,400 m³'], ['Crew', '24'], ['Ice capability', '0.8 m ramming'], ['Built', '2011']],
  },
  {
    id: 'varp', name: 'MV Varp', art: artTug,
    type: 'Ice-class tug', tag: 'icebreakers', length: 34, status: 'in service',
    blurb: 'Short, heavy and blunt. Harbour breaking, barge handling and the unglamorous work that keeps a winter port open.',
    specs: [['LOA', '34.2 m'], ['Beam', '12.6 m'], ['Draft', '5.2 m'], ['Ice class', '1A'], ['Bollard pull', '82 t'], ['Crew', '12'], ['Ice capability', '0.9 m ramming'], ['Built', '2006']],
  },
  {
    id: 'fonn', name: 'HV Fonn', art: artHovercraft,
    type: 'Hovercraft', tag: 'support', length: 18, status: 'in service',
    blurb: 'For fast water, slush and the last two kilometres of shore that no boat can take. Two crew, nine seats, 40 knots.',
    specs: [['Length', '18.4 m'], ['Beam', '6.2 m'], ['Payload', '9 pax + 1.2 t'], ['Speed', '40 kn'], ['Crew', '2'], ['Range', '310 nm'], ['Ice', 'slush / nilas'], ['Built', '2018']],
  },
  {
    id: 'skua', name: 'RIB Skua', art: artRIB,
    type: 'Expedition RIB', tag: 'support', length: 9.5, status: 'in service',
    blurb: 'Landing craft for scientists and film crews. Twin 250s, self-righting bag, and a console that works in gloves.',
    specs: [['Length', '9.5 m'], ['Beam', '3.2 m'], ['Engines', '2 × 250 hp'], ['Speed', '38 kn'], ['Seats', '12'], ['Crew', '2'], ['Ice', 'brash only'], ['Built', '2021']],
  },
  {
    id: 'katla', name: 'RV Katla', art: artCatamaran,
    type: 'Research catamaran', tag: 'support', length: 46, status: 'refit',
    blurb: 'A stable platform for hydrography and benthic sampling, with a 9 m moon pool bay and a clean wet lab.',
    specs: [['LOA', '46.0 m'], ['Beam', '16.0 m'], ['Draft', '3.4 m'], ['Ice class', '1C'], ['Lab area', '86 m²'], ['Crew', '14 + 12 science'], ['Endurance', '45 days'], ['Built', '2015']],
  },
  {
    id: 'kraken', name: 'BK Kraken', art: artCraneBarge,
    type: 'Crane barge', tag: 'support', length: 78, status: 'charter',
    blurb: 'Heavy lift in thin water. A 180-tonne lattice crane and a flat deck sized for station modules and fuel bladders.',
    specs: [['LOA', '78.0 m'], ['Beam', '24.0 m'], ['Draft', '3.1 m'], ['Crane', '180 t @ 18 m'], ['Deck area', '1,120 m²'], ['Crew', '18'], ['Ice class', 'none — escorted'], ['Built', '2003']],
  },
  {
    id: 'heli', name: 'AS Heli-1', art: artHelicopter,
    type: 'SAR helicopter', tag: 'support', length: 12.4, status: 'charter',
    blurb: 'Ship-based search and rescue cover, medevac and ice reconnaissance, on the helideck of whichever hull is closest.',
    specs: [['Type', 'Twin-engine SAR'], ['Length', '12.4 m'], ['Rotor', '11.0 m'], ['Crew', '2 + 1 winch'], ['Pax', '6'], ['Endurance', '3.6 h'], ['Winch', '90 m'], ['Built', '2016']],
  },
  {
    id: 'make', name: 'UAV Måke', art: artDrone,
    type: 'Survey drone', tag: 'support', length: 4.2, status: 'in service',
    blurb: 'Fixed-wing photogrammetry over the floe edge. Launched by hand, recovered by net, 90 minutes per sortie.',
    specs: [['Span', '4.2 m'], ['MTOW', '9.8 kg'], ['Endurance', '90 min'], ['Sensor', '61 MP + LiDAR'], ['Range', '60 km'], ['Crew', '2'], ['Launch', 'hand / catapult'], ['Built', '2022']],
  },
  {
    id: 'krill', name: 'AUV Krill', art: artAUV,
    type: 'Autonomous underwater vehicle', tag: 'subsea', length: 6.2, status: 'in service',
    blurb: 'Flies a pre-programmed lawnmower pattern under the ice and comes home with multibeam and CTD. No tether, no drama.',
    specs: [['Length', '6.2 m'], ['Diameter', '0.53 m'], ['Depth rating', '3,000 m'], ['Endurance', '14 h'], ['Speed', '4 kn'], ['Sensors', 'MBES, CTD, sidescan'], ['Navigation', 'INS + DVL'], ['Built', '2020']],
  },
  {
    id: 'boreas', name: 'ROV Boreas', art: artROV,
    type: 'Work-class ROV', tag: 'subsea', length: 3.1, status: 'in service',
    blurb: 'Seven-function manipulators, two hydraulic arms and enough light to count rivets on a mooring chain at 1,100 metres.',
    specs: [['Length', '3.1 m'], ['Width', '1.9 m'], ['Depth rating', '3,000 m'], ['Thrusters', '6 × 250 kg'], ['Power', '250 hp'], ['Payload', '180 kg'], ['Tether', '3,000 m'], ['Built', '2019']],
  },
  {
    id: 'tsp', name: 'TSP-4 Sonar pod', art: artSonarPod,
    type: 'Towed sonar body', tag: 'subsea', length: 4.0, status: 'in service',
    blurb: 'A stable tow body that maps the underside of the ice and the seabed in the same pass. Depressor, fins, no moving parts.',
    specs: [['Length', '4.0 m'], ['Weight', '420 kg'], ['Depth rating', '1,500 m'], ['Tow speed', '3–8 kn'], ['Sonar', 'dual-frequency'], ['Cable', '1,800 m'], ['Ice', 'under-ice capable'], ['Built', '2017']],
  },
  {
    id: 'nord7', name: 'Buoy Nord-7', art: artBuoy,
    type: 'Metocean buoy', tag: 'subsea', length: 3.2, status: 'in service',
    blurb: 'Twelve months of ice drift, air temperature and wave data, sent by Iridium every three hours until the pack takes it.',
    specs: [['Height', '3.2 m'], ['Hull', '1.8 m Ø'], ['Sensors', 'CTD, air T, GPS'], ['Iridium', '3 h cadence'], ['Power', 'solar + 90 Ah'], ['Mooring', '3,400 m'], ['Deployment', 'ice / open water'], ['Built', '2021']],
  },
  {
    id: 'frame42', name: 'Hull frame FR-42', art: artHullFrame,
    type: 'Transverse frame section', tag: 'structures', length: 24, status: 'drawing',
    blurb: 'The section that takes the first hit. A 12 mm shell over 3.4 m of frame spacing, drawn from our own 1994 build book.',
    specs: [['Section', 'A–A, frame 42'], ['Shell', '12 mm'], ['Frame', '3.4 m spacing'], ['Web', '420 mm'], ['Steel', 'NV F36'], ['Radius', '3.2 m bilge'], ['Rev', 'C — 2023'], ['Source', 'NB-114 build book']],
  },
  {
    id: 'belt9', name: 'Ice belt IB-9', art: artIceBelt,
    type: 'Ice belt plate', tag: 'structures', length: 16, status: 'drawing',
    blurb: 'The 32 mm insert along the waterline where the pack actually touches steel. Welded, ground flush, painted once.',
    specs: [['Plate', '32 mm insert'], ['Length', '6.0 m'], ['Breadth', '2.4 m'], ['Steel', 'NV F36'], ['Welds', 'full pen'], ['Rivets', '13 × 2 pattern'], ['Coating', 'epoxy 2 × 250 µm'], ['Rev', 'B — 2022']],
  },
  {
    id: 'station2', name: 'Station module S-2', art: artStation,
    type: 'Modular station unit', tag: 'structures', length: 12, status: 'in service',
    blurb: 'A 12-metre insulated unit on skids: four berths, a lab bench, a heater that has never failed, and a door that opens inward.',
    specs: [['Length', '12.0 m'], ['Width', '3.2 m'], ['Height', '3.4 m'], ['Berths', '4'], ['Power', '18 kW diesel'], ['Insulation', '250 mm'], ['Skids', 'towed / heli'], ['Built', '2019']],
  },
];

export const ART_TAGS = [
  { id: 'all', label: 'All units' },
  { id: 'icebreakers', label: 'Icebreakers' },
  { id: 'support', label: 'Support' },
  { id: 'subsea', label: 'Subsea' },
  { id: 'structures', label: 'Structures' },
];

export function artFor(id, opts = {}) {
  const v = vessels.find((x) => x.id === id);
  if (!v) return '';
  const label = opts.label === false ? '' : `<title>${v.name} — ${v.type}</title>`;
  return `<svg viewBox="0 0 400 200" role="img" aria-label="${v.name}, ${v.type}" preserveAspectRatio="xMidYMid meet">${label}${v.art(v)}</svg>`;
}

export function statusLabel(s) {
  return s === 'in service' ? 'In service' : s === 'charter' ? 'On charter' : s === 'refit' ? 'Refit' : 'General arrangement';
}
