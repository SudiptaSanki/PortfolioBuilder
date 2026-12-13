/* ==========================================================================
   NOA ORNAMENTS — art.js
   Inline SVG illustrations of the workshop's figures. One drawing function per
   kind, each built from the object's own turned or cut silhouette.
   No external images.
   ========================================================================== */

export const TONES = {
  snow:    { body: "#E8EEF0", shade: "#BFCFD4", accent: "#9C0F31", trim: "#F2B93A", ink: "#06231D" },
  pine:    { body: "#11543F", shade: "#0A3528", accent: "#F2B93A", trim: "#E8EEF0", ink: "#E8EEF0" },
  ruby:    { body: "#B0123B", shade: "#7C0A28", accent: "#F2B93A", trim: "#E8EEF0", ink: "#FFF3EF" },
  gold:    { body: "#E3A81F", shade: "#B07C0B", accent: "#0A3528", trim: "#F8FAFC", ink: "#06231D" },
  ivory:   { body: "#EDE4CF", shade: "#C9B995", accent: "#9C0F31", trim: "#F2B93A", ink: "#06231D" },
  charcoal:{ body: "#1B2C29", shade: "#0C1917", accent: "#F2B93A", trim: "#E8EEF0", ink: "#E8EEF0" },
  mint:    { body: "#6BCBB0", shade: "#3E9A82", accent: "#9C0F31", trim: "#F8FAFC", ink: "#06231D" },
  copper:  { body: "#B7682F", shade: "#83441A", accent: "#F2B93A", trim: "#E8EEF0", ink: "#FFF3EF" },
  cobalt:  { body: "#1D4E9B", shade: "#123268", accent: "#F2B93A", trim: "#E8EEF0", ink: "#F8FAFC" },
  plum:    { body: "#5B2A63", shade: "#3C1743", accent: "#F2B93A", trim: "#E8EEF0", ink: "#F8FAFC" }
};

const shade = (hex, amount) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (n & 255) + amount));
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
};

const cap = (tone) => `
  <path d="M100 10v24" stroke="${tone.trim}" stroke-width="1.5" stroke-linecap="round" opacity=".75"/>
  <ellipse cx="100" cy="36" rx="6.5" ry="4" fill="none" stroke="${tone.trim}" stroke-width="1.6"/>
  <path d="M95 40h10v6H95z" fill="${tone.trim}" opacity=".85"/>`;

/* -------------------------------------------------------------------------- */

function snowman(t, id) {
  return `
  ${cap(t)}
  <ellipse cx="100" cy="224" rx="52" ry="7" fill="#041a15" opacity=".5"/>
  <circle cx="100" cy="188" r="44" fill="url(#${id}b)"/>
  <circle cx="100" cy="122" r="31" fill="url(#${id}b)"/>
  <path d="M79 122c0-14 9-25 21-25s21 11 21 25" fill="none" stroke="${t.shade}" stroke-width="1" opacity=".6"/>
  <path d="M66 112c8-8 20-10 34-10s26 2 34 10" fill="none" stroke="${t.trim}" stroke-width="2" opacity=".45"/>
  <path d="M58 164h84" stroke="${t.trim}" stroke-width="1.6" opacity=".35"/>
  <path d="M72 196c18 8 38 8 56 0" fill="none" stroke="${t.shade}" stroke-width="1.4" opacity=".5"/>
  <!-- scarf -->
  <path d="M72 137c8 9 48 9 56 0l4 12c-10 11-54 11-64 0z" fill="${t.accent}"/>
  <path d="M106 147l10 44 12-3-6-43z" fill="${t.accent}"/>
  <path d="M108 188h16" stroke="${t.trim}" stroke-width="1.4" opacity=".7"/>
  <!-- face -->
  <circle cx="90" cy="116" r="3.1" fill="#0A1413"/>
  <circle cx="110" cy="116" r="3.1" fill="#0A1413"/>
  <circle cx="91" cy="115" r="1" fill="#fff" opacity=".8"/>
  <circle cx="111" cy="115" r="1" fill="#fff" opacity=".8"/>
  <path d="M100 121l13 5-13 4z" fill="#D9661C"/>
  <path d="M94 133c4 4 8 4 12 0" fill="none" stroke="#0A1413" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="100" cy="166" r="3" fill="#0A1413"/>
  <circle cx="100" cy="182" r="3" fill="#0A1413"/>
  <circle cx="100" cy="198" r="3" fill="#0A1413"/>
  <!-- hat -->
  <path d="M64 92h72" stroke="#0A1413" stroke-width="6" stroke-linecap="round"/>
  <path d="M82 90V60h36v30" fill="#0A1413"/>
  <path d="M82 80h36" stroke="${t.accent}" stroke-width="8"/>
  <!-- arms -->
  <path d="M58 160l-24-18M58 160l-20 8M142 160l24-18M142 160l20 8" stroke="#4A2F17" stroke-width="2.4" stroke-linecap="round"/>`;
}

function nutcracker(t, id) {
  return `
  ${cap(t)}
  <ellipse cx="100" cy="230" rx="46" ry="6" fill="#041a15" opacity=".55"/>
  <rect x="66" y="188" width="16" height="40" rx="3" fill="${t.trim}" opacity=".92"/>
  <rect x="118" y="188" width="16" height="40" rx="3" fill="${t.trim}" opacity=".92"/>
  <rect x="62" y="222" width="26" height="10" rx="4" fill="#0A1413"/>
  <rect x="112" y="222" width="26" height="10" rx="4" fill="#0A1413"/>
  <path d="M74 130h52v62H74z" fill="url(#${id}b)"/>
  <path d="M74 178h52" stroke="${t.trim}" stroke-width="6"/>
  <rect x="92" y="168" width="16" height="12" fill="${t.trim}"/>
  <path d="M96 132h8v44h-8z" fill="${t.trim}" opacity=".85"/>
  <circle cx="86" cy="142" r="2.4" fill="${t.trim}"/>
  <circle cx="86" cy="154" r="2.4" fill="${t.trim}"/>
  <circle cx="114" cy="142" r="2.4" fill="${t.trim}"/>
  <circle cx="114" cy="154" r="2.4" fill="${t.trim}"/>
  <!-- arms -->
  <path d="M74 136c-10 2-14 14-14 28" stroke="${t.body}" stroke-width="13" stroke-linecap="round" fill="none"/>
  <path d="M126 136c10 2 14 14 14 28" stroke="${t.body}" stroke-width="13" stroke-linecap="round" fill="none"/>
  <circle cx="60" cy="168" r="7" fill="${t.trim}"/>
  <circle cx="140" cy="168" r="7" fill="${t.trim}"/>
  <!-- head -->
  <rect x="76" y="86" width="48" height="46" rx="2" fill="${t.trim}"/>
  <rect x="72" y="126" width="56" height="12" rx="2" fill="#EDE4CF"/>
  <path d="M74 130h52" stroke="${t.accent}" stroke-width="2" opacity=".6"/>
  <path d="M86 130v8M100 130v8M114 130v8" stroke="#C9B995" stroke-width="1.4"/>
  <circle cx="90" cy="100" r="6" fill="#F8FAFC"/>
  <circle cx="110" cy="100" r="6" fill="#F8FAFC"/>
  <circle cx="91" cy="101" r="2.6" fill="#0A1413"/>
  <circle cx="111" cy="101" r="2.6" fill="#0A1413"/>
  <path d="M82 91c4-3 10-3 14 0M104 91c4-3 10-3 14 0" stroke="#0A1413" stroke-width="2"/>
  <path d="M100 108v8" stroke="#0A1413" stroke-width="2" opacity=".2"/>
  <circle cx="100" cy="112" r="4" fill="#D9661C"/>
  <path d="M84 118c6-4 10 2 16 1 6 1 10-5 16-1" fill="none" stroke="#F8FAFC" stroke-width="4" stroke-linecap="round"/>
  <!-- hat -->
  <rect x="72" y="78" width="56" height="8" rx="2" fill="#0A1413"/>
  <path d="M80 48h40v32H80z" fill="#0A1413"/>
  <path d="M80 74h40" stroke="${t.accent}" stroke-width="6"/>
  <circle cx="100" cy="62" r="5" fill="${t.trim}"/>`;
}

function gift(t, id) {
  return `
  ${cap(t)}
  <ellipse cx="100" cy="228" rx="56" ry="7" fill="#041a15" opacity=".5"/>
  <rect x="52" y="132" width="96" height="86" rx="2" fill="url(#${id}b)"/>
  <rect x="52" y="132" width="96" height="12" fill="${t.trim}" opacity=".16"/>
  <path d="M92 132h16v86H92z" fill="${t.accent}"/>
  <path d="M52 166h96" stroke="${t.accent}" stroke-width="14"/>
  <path d="M52 166h96" stroke="${t.trim}" stroke-width="1" opacity=".35"/>
  <!-- bow -->
  <path d="M100 126c-14-4-26-14-26-24 0-8 8-12 15-9 7 3 11 15 11 33z" fill="${t.accent}"/>
  <path d="M100 126c14-4 26-14 26-24 0-8-8-12-15-9-7 3-11 15-11 33z" fill="${t.accent}"/>
  <path d="M100 126c-6 12-16 18-24 20l-2-8c8-4 16-8 20-16z" fill="${t.accent}" opacity=".85"/>
  <path d="M100 126c6 12 16 18 24 20l2-8c-8-4-16-8-20-16z" fill="${t.accent}" opacity=".85"/>
  <circle cx="100" cy="120" r="8" fill="${t.trim}"/>
  <!-- tag -->
  <path d="M140 186l16 4-3 14-16-4z" fill="#EDE4CF"/>
  <path d="M141 187l10 2" stroke="#9C8F73" stroke-width="1.6"/>
  <path d="M148 184c4-2 8 2 6 6" fill="none" stroke="${t.trim}" stroke-width="1.4"/>`;
}

function bell(t, id) {
  return `
  ${cap(t)}
  <path d="M100 62c-4 0-7 3-7 7v6c-16 6-26 24-28 52-1 12-5 20-12 26h94c-7-6-11-14-12-26-2-28-12-46-28-52v-6c0-4-3-7-7-7z" fill="url(#${id}b)"/>
  <path d="M55 153h90c-6-6-9-14-10-25" fill="none" stroke="${t.trim}" stroke-width="2"/>
  <path d="M76 96c-8 10-12 26-13 44" stroke="#fff" stroke-width="5" opacity=".16" stroke-linecap="round"/>
  <path d="M58 160h84" stroke="${t.trim}" stroke-width="5"/>
  <circle cx="100" cy="172" r="8" fill="${t.trim}"/>
  <path d="M100 180v10" stroke="${t.trim}" stroke-width="3"/>
  <path d="M100 190c-4 8-2 16 4 22" stroke="#F2B93A" stroke-width="2" opacity=".7" fill="none"/>
  <!-- holly -->
  <path d="M128 120c8-10 20-10 26 0-8 8-18 8-26 0z" fill="#11543F"/>
  <circle cx="132" cy="124" r="3" fill="${t.accent}"/>
  <circle cx="144" cy="119" r="3" fill="${t.accent}"/>`;
}

function bird(t, id) {
  return `
  ${cap(t)}
  <ellipse cx="100" cy="190" rx="44" ry="8" fill="#041a15" opacity=".45"/>
  <path d="M62 150c0-24 18-40 40-40 20 0 34 12 38 28 4-2 8-1 8 4 0 4-4 7-10 7-6 20-22 30-40 30-22 0-36-12-36-29z" fill="url(#${id}b)"/>
  <path d="M96 118c-10 8-18 22-20 38 12 6 26 4 34-4-8-10-12-22-14-34z" fill="${t.shade}" opacity=".55"/>
  <path d="M62 142c-16-6-28-4-34 4 8 8 20 10 34 4z" fill="${t.shade}"/>
  <path d="M140 132l18 6-18 7z" fill="${t.trim}"/>
  <circle cx="130" cy="126" r="3.4" fill="#0A1413"/>
  <path d="M120 84c6 6 6 14 0 20" stroke="${t.trim}" stroke-width="1.6" fill="none" opacity=".6"/>
  <path d="M78 158c10 2 18 8 24 16" stroke="${t.trim}" stroke-width="1.6" fill="none" opacity=".5"/>
  <circle cx="128" cy="160" r="3" fill="${t.accent}"/>`;
}

function tree(t, id) {
  return `
  ${cap(t)}
  <ellipse cx="100" cy="228" rx="44" ry="6" fill="#041a15" opacity=".5"/>
  <rect x="93" y="198" width="14" height="24" fill="#5A3C23"/>
  <path d="M100 56l30 46H70z" fill="url(#${id}b)"/>
  <path d="M100 88l36 52H64z" fill="url(#${id}b)"/>
  <path d="M100 124l42 58H58z" fill="url(#${id}b)"/>
  <path d="M100 160l48 62H52z" fill="url(#${id}b)"/>
  <path d="M70 102h60M64 140h72M58 182h84" stroke="${t.trim}" stroke-width="1.2" opacity=".25"/>
  <path d="M100 56l-2-10 2 2 2-2-2 10" fill="${t.trim}"/>
  <circle cx="86" cy="150" r="3" fill="${t.accent}"/>
  <circle cx="116" cy="132" r="3" fill="${t.trim}"/>
  <circle cx="108" cy="186" r="3" fill="${t.accent}"/>
  <circle cx="78" cy="190" r="3" fill="${t.trim}"/>
  <circle cx="122" cy="204" r="3" fill="${t.trim}"/>
  <path d="M66 214h68" stroke="${t.accent}" stroke-width="2" opacity=".5"/>`;
}

function star(t, id) {
  return `
  ${cap(t)}
  <path d="M100 52l12 34 34 2-26 22 9 34-29-19-29 19 9-34-26-22 34-2z" fill="url(#${id}b)" stroke="${t.trim}" stroke-width="2"/>
  <path d="M100 76l6 18 18 1-14 12 5 18-15-10-15 10 5-18-14-12 18-1z" fill="none" stroke="${t.trim}" stroke-width="1.1" opacity=".55"/>
  <circle cx="100" cy="108" r="5" fill="${t.accent}"/>
  <path d="M84 190l16 10 16-10" stroke="${t.accent}" stroke-width="2" fill="none" opacity=".6"/>`;
}

function reindeer(t, id) {
  return `
  ${cap(t)}
  <g transform="rotate(-8 110 130)">
    <path d="M56 132c0-30 24-52 52-52 22 0 38 12 44 30 2 6 6 10 12 12 5 2 4 9-1 10l-14 3c-4 16-20 27-40 27-32 0-53-12-53-30z" fill="url(#${id}b)"/>
    <ellipse cx="152" cy="128" rx="19" ry="13" fill="${shade(t.body, 52)}"/>
    <circle cx="166" cy="124" r="4.4" fill="#9C0F31"/>
    <circle cx="166" cy="124" r="1.6" fill="#fff" opacity=".6"/>
    <circle cx="130" cy="116" r="3.6" fill="#0A1413"/>
    <circle cx="131" cy="115" r="1.2" fill="#fff" opacity=".85"/>
    <path d="M138 142c5 3 10 3 14 0" stroke="#0A1413" stroke-width="1.6" fill="none" opacity=".5"/>
    <path d="M104 92c-4-14-2-24 6-32 2 10 6 16 12 20" fill="${t.shade}"/>
    <path d="M108 84c-10-6-16-16-18-28M110 80c6-10 8-22 4-34M112 62c10 0 18-4 24-12" stroke="#5A3C23" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M118 66c-2-8 0-14 4-18" stroke="#5A3C23" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M78 146c8 8 22 12 36 10" stroke="${t.accent}" stroke-width="3" fill="none" opacity=".85"/>
    <path d="M70 118c8-6 18-8 26-6" stroke="${t.trim}" stroke-width="2" fill="none" opacity=".45"/>
  </g>`;
}

function lantern(t, id) {
  return `
  ${cap(t)}
  <path d="M100 52c-10 0-18 8-18 18" fill="none" stroke="${t.trim}" stroke-width="2"/>
  <path d="M68 82h64l-10-14H78z" fill="${t.shade}"/>
  <rect x="70" y="82" width="60" height="92" rx="2" fill="url(#${id}b)"/>
  <rect x="82" y="98" width="36" height="46" fill="#FBBF24" opacity=".85"/>
  <path d="M92 98v46M100 98v46M108 98v46M82 112h36M82 130h36" stroke="${t.shade}" stroke-width="1.4" opacity=".6"/>
  <rect x="66" y="172" width="68" height="12" rx="2" fill="${t.shade}"/>
  <path d="M100 184v12" stroke="${t.trim}" stroke-width="2"/>
  <circle cx="100" cy="200" r="4" fill="${t.trim}"/>
  <path d="M100 152c-4-6-3-12 0-16 3 4 4 10 0 16z" fill="#FFF1C9"/>`;
}

function pinecone(t, id) {
  let scales = "";
  for (let row = 0; row < 6; row++) {
    const y = 96 + row * 22;
    const count = 5 - Math.floor(row / 1.6);
    const w = 13 - row * 0.9;
    for (let i = 0; i < count; i++) {
      const x = 100 + (i - (count - 1) / 2) * (22 - row * 1.4);
      scales += `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.72}" fill="${row % 2 ? t.shade : t.body}" stroke="${t.trim}" stroke-width=".7" opacity="${0.92 - row * 0.05}"/>`;
    }
  }
  return `
  ${cap(t)}
  <path d="M100 66c-4 0-7 4-7 8" fill="none" stroke="${t.trim}" stroke-width="2"/>
  ${scales}
  <path d="M92 214h16l-8 12z" fill="${t.shade}"/>`;
}

function angel(t, id) {
  return `
  ${cap(t)}
  <circle cx="100" cy="56" r="17" fill="none" stroke="${t.trim}" stroke-width="2.2" opacity=".9"/>
  <circle cx="100" cy="72" r="15" fill="#EDE4CF"/>
  <path d="M84 70c1-9 8-14 16-14s15 5 16 14c-4-6-10-8-16-8s-12 2-16 8z" fill="${t.body}" opacity=".9"/>
  <circle cx="95" cy="72" r="1.9" fill="#0A1413"/>
  <circle cx="105" cy="72" r="1.9" fill="#0A1413"/>
  <path d="M96 78c3 2 5 2 8 0" stroke="#0A1413" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  <ellipse cx="87" cy="76" rx="4" ry="2.6" fill="${t.accent}" opacity=".35"/>
  <ellipse cx="113" cy="76" rx="4" ry="2.6" fill="${t.accent}" opacity=".35"/>
  <!-- wings -->
  <path d="M88 98C72 88 52 84 36 90c2 14 10 26 22 34 10 6 21 8 30 6l4-32z" fill="${t.shade}" opacity=".55"/>
  <path d="M112 98c16-10 36-14 52-8-2 14-10 26-22 34-10 6-21 8-30 6l-4-32z" fill="${t.shade}" opacity=".55"/>
  <path d="M90 96C76 88 58 86 44 92c4 12 12 22 22 28 8 4 17 6 24 4z" fill="${t.trim}"/>
  <path d="M110 96c14-8 32-10 46-4-4 12-12 22-22 28-8 4-17 6-24 4z" fill="${t.trim}"/>
  <path d="M52 104c8 6 18 10 28 10M148 104c-8 6-18 10-28 10M56 118c8 4 16 6 24 6M144 118c-8 4-16 6-24 6" stroke="${t.shade}" stroke-width="1.3" fill="none" opacity=".6"/>
  <!-- robe -->
  <path d="M88 92h24l12 36 14 92H62l14-92z" fill="url(#${id}b)"/>
  <path d="M88 92c-6 14-8 32-8 50M112 92c6 14 8 32 8 50" stroke="${t.accent}" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9"/>
  <circle cx="77" cy="146" r="5" fill="${t.trim}"/>
  <circle cx="123" cy="146" r="5" fill="${t.trim}"/>
  <path d="M74 176h52" stroke="${t.accent}" stroke-width="3"/>
  <path d="M100 186v24M92 196h16" stroke="${t.trim}" stroke-width="2.2"/>
  <path d="M72 220h56" stroke="${t.accent}" stroke-width="2" />
  <path d="M78 214c8 6 36 6 44 0" fill="none" stroke="${t.shade}" stroke-width="1.2" opacity=".5"/>`;
}

function drum(t, id) {
  return `
  ${cap(t)}
  <ellipse cx="100" cy="226" rx="44" ry="6" fill="#041a15" opacity=".45"/>
  <path d="M62 112v86c0 10 17 18 38 18s38-8 38-18v-86z" fill="url(#${id}b)"/>
  <ellipse cx="100" cy="112" rx="38" ry="16" fill="${t.trim}"/>
  <ellipse cx="100" cy="112" rx="30" ry="12" fill="${t.shade}" opacity=".85"/>
  <path d="M62 132l76 20-76 20 76 20-76 20" stroke="#EDE4CF" stroke-width="2" fill="none" opacity=".8"/>
  <circle cx="66" cy="152" r="3" fill="${t.trim}"/>
  <circle cx="134" cy="172" r="3" fill="${t.trim}"/>
  <circle cx="66" cy="192" r="3" fill="${t.trim}"/>
  <path d="M120 88l24-24M134 92l6-30" stroke="#5A3C23" stroke-width="3" stroke-linecap="round"/>
  <circle cx="144" cy="62" r="4" fill="${t.trim}"/>
  <circle cx="140" cy="92" r="4" fill="${t.trim}"/>`;
}

function skier(t, id) {
  return `
  ${cap(t)}
  <path d="M42 224l112-12" stroke="#5A3C23" stroke-width="5" stroke-linecap="round"/>
  <path d="M52 234l108-12" stroke="#5A3C23" stroke-width="4" stroke-linecap="round" opacity=".8"/>
  <path d="M46 214c26-6 82-10 108-12" stroke="#F2B93A" stroke-width="1.4" opacity=".5"/>
  <!-- boots -->
  <path d="M78 196l14 4-2 10-16-3z" fill="#0A1413"/>
  <path d="M116 190l14 2-1 10-16-2z" fill="#0A1413"/>
  <!-- legs -->
  <path d="M100 150l-14 44M108 150l10 42" stroke="${t.body}" stroke-width="13" stroke-linecap="round"/>
  <path d="M100 150l-14 44M108 150l10 42" stroke="${t.shade}" stroke-width="4" stroke-linecap="round" opacity=".35"/>
  <!-- body -->
  <path d="M88 112h26c6 0 10 5 9 11l-3 26c-1 6-5 9-11 9h-16c-6 0-10-4-10-10l-2-25c-1-7 3-11 7-11z" fill="url(#${id}b)"/>
  <path d="M88 132h34" stroke="${t.accent}" stroke-width="4"/>
  <path d="M100 112v46" stroke="${t.trim}" stroke-width="1.6" opacity=".5"/>
  <!-- arms + poles -->
  <path d="M112 124l26-10M86 126l-22 12" stroke="${t.body}" stroke-width="9" stroke-linecap="round"/>
  <circle cx="139" cy="113" r="5" fill="${t.trim}"/>
  <circle cx="63" cy="139" r="5" fill="${t.trim}"/>
  <path d="M142 108l-6 106M60 136l4 90" stroke="${t.trim}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M130 214l8 2M56 216l10 2" stroke="#5A3C23" stroke-width="3" stroke-linecap="round"/>
  <!-- head -->
  <circle cx="104" cy="96" r="14" fill="${t.trim}"/>
  <path d="M88 92c2-10 8-16 16-16s14 6 16 16z" fill="${t.accent}"/>
  <circle cx="107" cy="98" r="2" fill="#0A1413"/>
  <circle cx="100" cy="101" r="2.2" fill="#E11D48" opacity=".6"/>
  <path d="M92 108c4 4 10 6 16 4" stroke="${t.accent}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
}

function bauble(t, id) {
  return `
  ${cap(t)}
  <path d="M100 58c-8 0-14 6-14 14v8c-22 10-34 34-34 60 0 38 22 62 48 62s48-24 48-62c0-26-12-50-34-60v-8c0-8-6-14-14-14z" fill="url(#${id}b)"/>
  <path d="M60 148h80" stroke="${t.accent}" stroke-width="18"/>
  <path d="M62 120c2 20 2 44 4 62" stroke="#fff" stroke-width="7" opacity=".14" stroke-linecap="round" fill="none"/>
  <path d="M52 166h96" stroke="${t.trim}" stroke-width="1.4" opacity=".45"/>
  <circle cx="100" cy="148" r="10" fill="${t.accent}"/>
  <path d="M92 148l8-8 8 8-8 8z" fill="${t.trim}"/>
  <path d="M100 194l-6 8 6 6 6-6z" fill="${t.trim}" opacity=".8"/>`;
}

const KINDS = { snowman, nutcracker, gift, bell, bird, tree, star, reindeer, lantern, pinecone, angel, drum, skier, bauble };

export function figureSVG(kind, toneName = "snow", uid = "a") {
  const t = TONES[toneName] || TONES.snow;
  const draw = KINDS[kind] || bauble;
  const id = `f${uid}`;
  return `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${id}b" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="${shade(t.body, 34)}"/>
      <stop offset="0.52" stop-color="${t.body}"/>
      <stop offset="1" stop-color="${t.shade}"/>
    </linearGradient>
  </defs>
  ${draw(t, id)}
</svg>`;
}

export function kindFor(kind) {
  return KINDS[kind] ? kind : "bauble";
}
