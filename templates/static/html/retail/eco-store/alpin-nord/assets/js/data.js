/* Alpin Nord — catalogue, stories and pass data
   Illustrations are authored SVG, no external assets. */

const A = {
  ink: "currentColor",
  frost: "#E2ECF4",
  light: "#F0F6FA",
  white: "#FFFFFF",
  cobalt: "#2563EB",
  emerald: "#10B981",
  rose: "#F43F5E",
  navy: "#0F1E33"
};

const stroke = (d, w = 1.7) =>
  `<path d="${d}" fill="none" stroke="${A.ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const wrap = (inner, label) =>
  `<svg class="gear" viewBox="0 0 200 160" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

export const art = {
  pack: (accent = A.cobalt) => wrap(`
    <path d="M66 58c0-14 11-22 34-22s34 8 34 22v58c0 14-10 22-34 22s-34-8-34-22z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M66 58c0-16 11-25 34-25s34 9 34 25" fill="${A.light}" stroke="${A.ink}" stroke-width="1.7"/>
    <path d="M78 38c2-10 9-15 22-15s20 5 22 15" fill="none" stroke="${A.ink}" stroke-width="1.7"/>
    ${stroke("M92 23c0-6 4-9 8-9s8 3 8 9", 1.5)}
    <path d="M76 90h48v28c0 8-6 12-24 12s-24-4-24-12z" fill="${A.light}" stroke="${A.ink}" stroke-width="1.5"/>
    ${stroke("M100 92v34", 1.2)}
    <path d="M72 78h56M72 116h56" stroke="${A.ink}" stroke-width="1.6"/>
    <rect x="94" y="73" width="12" height="9" rx="1.5" fill="${accent}"/>
    <rect x="94" y="111" width="12" height="9" rx="1.5" fill="${A.white}" stroke="${A.ink}" stroke-width="1.3"/>
    <path d="M66 66c-12 7-15 27-9 44M134 66c12 7 15 27 9 44" fill="none" stroke="${A.ink}" stroke-width="1.7"/>
    <path d="M84 104l-4 14M116 104l4 14" stroke="${A.ink}" stroke-width="1.3"/>
    <path d="M82 132h36" stroke="${A.emerald}" stroke-width="2.4" stroke-linecap="round"/>
  `, "Alpine pack"),

  duffel: () => wrap(`
    <path d="M38 66h124c8 0 12 6 12 14v18c0 10-5 16-14 16H40c-9 0-14-6-14-16V80c0-8 4-14 12-14z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M26 90h148" stroke="${A.ink}" stroke-width="1.4"/>
    ${stroke("M62 66c0-16 76-16 76 0", 1.6)}
    ${stroke("M70 50c8-10 52-10 60 0", 1.6)}
    <rect x="84" y="44" width="32" height="9" rx="4.5" fill="${A.light}" stroke="${A.ink}" stroke-width="1.4"/>
    ${stroke("M52 66v48M148 66v48", 1.2)}
    <rect x="90" y="82" width="20" height="14" rx="2" fill="${A.light}" stroke="${A.ink}" stroke-width="1.4"/>
    <circle cx="100" cy="89" r="3" fill="${A.cobalt}"/>
    <path d="M30 112h38" stroke="${A.emerald}" stroke-width="2.4" stroke-linecap="round"/>
  `, "Haul duffel"),

  down: () => wrap(`
    <path d="M64 52c0-12 8-18 20-18h34c12 0 20 6 20 18v26l-6 8v38c0 9-6 14-16 14H86c-10 0-16-5-16-14V86l-6-8z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M78 34c0-9 7-14 22-14s22 5 22 14c-5 6-39 6-44 0z" fill="${A.light}" stroke="${A.ink}" stroke-width="1.6"/>
    ${stroke("M84 52h34M82 68h38M82 92h36M82 108h36M82 124h36", 1.2)}
    <path d="M64 78l-8 4M138 78l8 4" stroke="${A.ink}" stroke-width="1.3"/>
    <rect x="94" y="60" width="12" height="7" rx="3" fill="${A.cobalt}"/>
    <path d="M86 132h28" stroke="${A.emerald}" stroke-width="2.4" stroke-linecap="round"/>
  `, "Down sleeping bag"),

  bivy: () => wrap(`
    <path d="M24 116c0-34 26-58 76-58s76 24 76 58z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M42 116c0-26 20-46 58-46s58 20 58 46" fill="none" stroke="${A.ink}" stroke-width="1.4"/>
    <path d="M68 116c0-16 11-28 32-28s32 12 32 28" fill="${A.light}" stroke="${A.ink}" stroke-width="1.4"/>
    ${stroke("M100 88v28", 1.2)}
    ${stroke("M30 116h140", 2)}
    <path d="M136 74l6 8-6 8" stroke="${A.cobalt}" stroke-width="2" fill="none" stroke-linecap="round"/>
  `, "Bivy shelter"),

  axe: () => wrap(`
    <path d="M99 42l15 8-44 88-15-7z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M99 42c9-7 20-9 32-7l26 5c5 1 6 7 2 9l-23 9c-11 4-21 1-26-6l-6-8z" fill="${A.light}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M157 40l-6 12" stroke="${A.ink}" stroke-width="1.3"/>
    <path d="M92 48l-16 5 2 8 16-5" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.4"/>
    <rect x="99" y="46" width="9" height="15" rx="2.5" transform="rotate(-32 103 53)" fill="${A.cobalt}"/>
    <path d="M56 122l-14 5 3 12 14-5" fill="${A.ink}"/>
    <path d="M72 112l-10 22M66 104l-10 22" stroke="${A.navy}" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
    <path d="M44 136l16-4" stroke="${A.ink}" stroke-width="1.4"/>
    <path d="M112 76l-18 38" stroke="${A.emerald}" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>
  `, "Ice axe"),

  crampon: () => wrap(`
    <path d="M40 76h120v13H40z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M40 76l-10-12h20l7 12M160 76l10-12h-20l-7 12" fill="${A.light}" stroke="${A.ink}" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M56 89l-6 12 6 4 6-12zM80 89l-5 14 6 4 5-14zM104 89l-5 14 6 4 5-14zM128 89l-5 14 6 4 5-14zM148 89l-4 12 6 4 5-12z" fill="${A.ink}"/>
    <path d="M44 76l-16 2 2 9 14-3zM156 76l16 2-2 9-14-3z" fill="${A.ink}"/>
    <path d="M54 70l26-12M146 70l-26-12" stroke="${A.ink}" stroke-width="2"/>
    <rect x="76" y="54" width="13" height="9" rx="2" fill="${A.cobalt}"/>
    <rect x="112" y="54" width="13" height="9" rx="2" fill="${A.light}" stroke="${A.ink}" stroke-width="1.2"/>
    <path d="M162 82c12 1 16 8 12 16" fill="none" stroke="${A.ink}" stroke-width="1.7"/>
    <path d="M52 120h36" stroke="${A.emerald}" stroke-width="2.4" stroke-linecap="round"/>
  `, "Crampons"),

  rope: () => wrap(`
    <ellipse cx="100" cy="86" rx="62" ry="42" fill="none" stroke="${A.ink}" stroke-width="9"/>
    <ellipse cx="100" cy="86" rx="48" ry="30" fill="none" stroke="${A.frost}" stroke-width="6"/>
    <ellipse cx="100" cy="86" rx="48" ry="30" fill="none" stroke="${A.ink}" stroke-width="1.3" stroke-dasharray="3 5"/>
    <path d="M62 58c14 8 62 8 76 0" fill="none" stroke="${A.ink}" stroke-width="1.4"/>
    <rect x="92" y="52" width="16" height="16" rx="4" fill="${A.cobalt}"/>
    <path d="M100 68c0 10-10 12-16 8" stroke="${A.cobalt}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M40 122c18 6 40 8 60 8s42-2 60-8" stroke="${A.emerald}" stroke-width="1.8" fill="none" stroke-dasharray="2 6" stroke-linecap="round"/>
  `, "Climbing rope coil"),

  shell: () => wrap(`
    <path d="M78 34c0-8 8-12 22-12s22 4 22 12l14 8c6 3 8 8 7 15l-6 30-12-2v49H66V87l-12 2-6-30c-1-7 1-12 7-15z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M78 34c0-12 10-18 22-18s22 6 22 18c-6 8-38 8-44 0z" fill="${A.light}" stroke="${A.ink}" stroke-width="1.6"/>
    ${stroke("M100 44v88", 1.4)}
    ${stroke("M70 96h-8M138 96h8", 1.2)}
    <path d="M66 87v49" stroke="${A.ink}" stroke-width="1.4"/>
    <rect x="94" y="58" width="12" height="7" rx="3" fill="${A.cobalt}"/>
    ${stroke("M84 106h10M116 106h10", 1.2)}
    <path d="M52 122h30" stroke="${A.emerald}" stroke-width="2.4" stroke-linecap="round"/>
  `, "Hardshell jacket"),

  vest: () => wrap(`
    <path d="M74 40c0-9 10-14 26-14s26 5 26 14l20 14c4 3 5 7 4 12l-9 28-13-5v44H72v-44l-13 5-9-28c-1-5 0-9 4-12z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M74 40c2-9 12-14 26-14s24 5 26 14c-6 7-46 7-52 0z" fill="${A.light}" stroke="${A.ink}" stroke-width="1.5"/>
    ${stroke("M72 64h56M70 80h60M72 96h56M72 112h56M72 128h56", 1.2)}
    ${stroke("M100 54v88", 1.3)}
    <rect x="94" y="56" width="12" height="7" rx="3" fill="${A.cobalt}"/>
    <path d="M60 96l-8 26M140 96l8 26" stroke="${A.ink}" stroke-width="1.4"/>
    <path d="M62 138h30" stroke="${A.emerald}" stroke-width="2.4" stroke-linecap="round"/>
  `, "Down vest"),

  gaiter: () => wrap(`
    <path d="M78 44h36l5 30v26c0 12-7 18-18 18h-10c-11 0-18-6-18-18V74z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M78 44c0-6 8-10 18-10s18 4 18 10" fill="${A.light}" stroke="${A.ink}" stroke-width="1.5"/>
    ${stroke("M101 44v74", 1.2)}
    <path d="M80 60h18M102 60h18" stroke="${A.ink}" stroke-width="1" stroke-dasharray="2 3"/>
    <path d="M69 88h54v12H69z" fill="${A.navy}"/>
    <rect x="78" y="90" width="12" height="8" rx="1.5" fill="${A.light}"/>
    <path d="M69 104c0 18 10 24 26 24h12" fill="none" stroke="${A.ink}" stroke-width="1.4"/>
    <path d="M96 132l8 8M104 128l8 8" stroke="${A.ink}" stroke-width="1.4"/>
    <path d="M77 40c0-8 7-12 19-12s19 4 19 12" fill="none" stroke="${A.cobalt}" stroke-width="2"/>
    <path d="M62 140h24" stroke="${A.emerald}" stroke-width="2.4" stroke-linecap="round"/>
  `, "Boot gaiter"),

  beacon: () => wrap(`
    <rect x="60" y="38" width="80" height="86" rx="12" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <rect x="72" y="54" width="56" height="34" rx="3" fill="${A.navy}"/>
    <path d="M78 74l8-8 6 10 7-14 8 12 6-6 5 6" stroke="${A.emerald}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="100" cy="104" r="6" fill="${A.cobalt}"/>
    ${stroke("M60 88c-8 6-8 14 0 18", 1.2)}
    ${stroke("M140 88c8 6 8 14 0 18", 1.2)}
    <path d="M60 124c0 12 80 12 80 0" stroke="${A.ink}" stroke-width="1.4" fill="none"/>
    <path d="M100 38V28M100 22v-4" stroke="${A.cobalt}" stroke-width="2" stroke-linecap="round"/>
  `, "Avalanche beacon"),

  probe: () => wrap(`
    <g transform="rotate(-16 100 80)">
      <rect x="34" y="60" width="118" height="10" rx="5" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.6"/>
      <rect x="58" y="60" width="3" height="10" fill="${A.ink}"/>
      <rect x="94" y="60" width="3" height="10" fill="${A.ink}"/>
      <rect x="128" y="60" width="3" height="10" fill="${A.ink}"/>
      <rect x="26" y="56" width="12" height="18" rx="3" fill="${A.navy}"/>
      <path d="M150 60h16l6 5-6 5h-16z" fill="${A.light}" stroke="${A.ink}" stroke-width="1.5"/>
    </g>
    ${stroke("M44 108c22 10 90 10 112 0", 1.2)}
    <path d="M52 118h34" stroke="${A.emerald}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="150" cy="44" r="3.4" fill="${A.cobalt}"/>
  `, "Avalanche probe"),

  shovel: () => wrap(`
    <path d="M54 82l24-16 28 40-24 16z" fill="${A.frost}" stroke="${A.ink}" stroke-width="1.8"/>
    <path d="M78 66l10-8 32 44-10 10" fill="${A.light}" stroke="${A.ink}" stroke-width="1.6"/>
    ${stroke("M92 84l18 26", 1.2)}
    <path d="M112 50l38 50" stroke="${A.ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M140 32l18 26" stroke="${A.navy}" stroke-width="9" stroke-linecap="round"/>
    <path d="M142 30l-4 8M152 44l-4 8" stroke="${A.light}" stroke-width="2"/>
    <path d="M60 124h36" stroke="${A.emerald}" stroke-width="2.4" stroke-linecap="round"/>
  `, "Avalanche shovel")
};

/* ---------- catalogue ---------- */

export const gear = [
  {
    id: "aurland-45", name: "Aurland 45", cat: "Packs", kind: "pack", accent: A.cobalt,
    price: 2690, weight: 1180, vol: 45,
    blurb: "Half-frame haul bag for three-day traverses. The lid comes off, the hip belt stays on.",
    badges: [{ t: "New", k: "new" }, { t: "Repairable", k: "eco" }],
    specs: [["Volume", "45 + 8 L"], ["Weight", "1,180 g"], ["Fabric", "X-Pac VX21"], ["Back", "Half frame, alloy"]],
    verdict: "Carries 16 kg without the shoulder roll you get from frameless packs."
  },
  {
    id: "romsdal-28", name: "Romsdal 28", cat: "Packs", kind: "pack", accent: A.emerald,
    price: 1640, weight: 720,
    blurb: "Day pack with a lid pocket you can reach without taking it off. Built for rope and crampons.",
    badges: [{ t: "Best seller", k: "ink" }],
    specs: [["Volume", "28 L"], ["Weight", "720 g"], ["Fabric", "Robic 210D"], ["Back", "Foam panel"]],
    verdict: "The side compression holds a rope and axe quiet on steep ground."
  },
  {
    id: "voss-haul", name: "Voss Haul 70", cat: "Packs", kind: "duffel",
    price: 1920, weight: 1340,
    blurb: "Airport-to-hut duffel. Removable harness, roll-top closure, one honest pocket.",
    badges: [{ t: "Repairable", k: "eco" }],
    specs: [["Volume", "70 L"], ["Weight", "1,340 g"], ["Fabric", "TPU 420D"], ["Carry", "Removable straps"]],
    verdict: "Holds two weeks of winter kit and still closes with cold hands."
  },
  {
    id: "nordkapp-0", name: "Nordkapp 0°", cat: "Sleep", kind: "down",
    price: 3890, weight: 940,
    blurb: "Down bag rated to 0 °C for hut nights and summer snow. Quilted to stop cold seams.",
    badges: [{ t: "New", k: "new" }, { t: "RDS down", k: "eco" }],
    specs: [["Comfort", "0 °C"], ["Weight", "940 g"], ["Fill", "850 fp down"], ["Shell", "10D nylon"]],
    verdict: "Warm at 0 °C with a liner. Below that, wear the vest."
  },
  {
    id: "sogne-bivy", name: "Sogne Bivy", cat: "Sleep", kind: "bivy",
    price: 2280, weight: 610,
    blurb: "One-person bivy with a single pole and a door you can sit up in. For fast and light.",
    badges: [],
    specs: [["Capacity", "1 person"], ["Weight", "610 g"], ["Fabric", "Silnylon 15D"], ["Packed", "22 × 11 cm"]],
    verdict: "Condensation is manageable if you leave the door cracked."
  },
  {
    id: "skarv-58", name: "Skarv Axe 58", cat: "Climbing", kind: "axe",
    price: 1860, weight: 468,
    blurb: "Steel head, aluminium shaft, 58 cm. A walking axe that will take a self-arrest.",
    badges: [{ t: "Rescue tested", k: "rescue" }],
    specs: [["Length", "58 cm"], ["Weight", "468 g"], ["Head", "Chromoly steel"], ["Cert", "EN 13089"]],
    verdict: "The pick bites on old neve. The adze clears a ledge in a minute."
  },
  {
    id: "tind-12", name: "Tind Crampon 12", cat: "Climbing", kind: "crampon",
    price: 2140, weight: 892,
    blurb: "Twelve points, steel frame, strap binding that fits a mountaineering boot without tools.",
    badges: [{ t: "Rescue tested", k: "rescue" }],
    specs: [["Points", "12"], ["Weight", "892 g / pair"], ["Binding", "Strap"], ["Boot", "EU 38–48"]],
    verdict: "Flat walking is stable. The front points are short, which suits glacier work."
  },
  {
    id: "fjell-92", name: "Fjell Rope 9.2", cat: "Climbing", kind: "rope",
    price: 2860, weight: 3360,
    blurb: "60 m of 9.2 mm dry-treated rope for glacier travel and easy rock.",
    badges: [{ t: "Rescue tested", k: "rescue" }, { t: "Dry", k: "eco" }],
    specs: [["Length", "60 m"], ["Diameter", "9.2 mm"], ["Weight", "56 g/m"], ["Treatment", "Dry core + sheath"]],
    verdict: "Handles well wet. It is not a sport-climbing rope and we do not sell it as one."
  },
  {
    id: "hardanger-shell", name: "Hardanger Shell", cat: "Apparel", kind: "shell",
    price: 3420, weight: 380,
    blurb: "Three-layer hardshell with a helmet hood and pockets above the harness.",
    badges: [{ t: "New", k: "new" }],
    specs: [["Sizes", "XS–XXL"], ["Weight", "380 g (M)"], ["Membrane", "3L, 20k/20k"], ["Hood", "Helmet compatible"]],
    verdict: "Pit zips are long enough to dump heat on the climb without opening the front."
  },
  {
    id: "ulvik-vest", name: "Ulvik Down Vest", cat: "Apparel", kind: "vest",
    price: 2150, weight: 290,
    blurb: "Sleeveless down layer for the temperature drop after the sun leaves the ridge.",
    badges: [{ t: "Low stock", k: "stock" }],
    specs: [["Sizes", "XS–XL"], ["Weight", "290 g (M)"], ["Fill", "700 fp down"], ["Packed", "Own pocket"]],
    verdict: "Adds about 4 °C for 290 g. Our most-used layer in the shop."
  },
  {
    id: "gaiter-20", name: "Gaiter 2.0", cat: "Apparel", kind: "gaiter",
    price: 940, weight: 210,
    blurb: "Ankle gaiter with a replaceable strap. Keeps snow out of a three-season boot.",
    badges: [],
    specs: [["Sizes", "S/M, L/XL"], ["Weight", "210 g / pair"], ["Fabric", "Cordura 500D"], ["Strap", "Replaceable"]],
    verdict: "The strap is the part that fails, so we made it a spare part."
  },
  {
    id: "beacon-pro", name: "Beacon Pro 3", cat: "Safety", kind: "beacon",
    price: 3290, weight: 168,
    blurb: "Three-antenna transceiver with a clear screen and a harness that does not open.",
    badges: [{ t: "Rescue tested", k: "rescue" }],
    specs: [["Frequency", "457 kHz"], ["Weight", "168 g"], ["Range", "60 m"], ["Battery", "3 × AAA"]],
    verdict: "The screen is readable in flat light, which is the whole point."
  },
  {
    id: "probe-280", name: "Probe 280", cat: "Safety", kind: "probe",
    price: 980, weight: 262,
    blurb: "280 cm probe with a tension cord that stays tight when it is cold.",
    badges: [],
    specs: [["Length", "280 cm"], ["Weight", "262 g"], ["Segments", "5"], ["Cord", "Kevlar"]],
    verdict: "Long enough for a Norwegian snowpack. Packs to 58 cm."
  },
  {
    id: "shovel-d2", name: "Shovel D2", cat: "Safety", kind: "shovel",
    price: 1120, weight: 640,
    blurb: "Aluminium shovel with a D-grip and a blade that moves snow, not air.",
    badges: [],
    specs: [["Length", "78 cm"], ["Weight", "640 g"], ["Blade", "Alu 2.0 mm"], ["Grip", "D-handle"]],
    verdict: "Clears a burial pit in the time the drill says it should."
  }
];

export const categories = ["All", "Packs", "Climbing", "Apparel", "Sleep", "Safety"];

/* ---------- expedition stories ---------- */

const storyScene = (sky1, sky2, ridge1, ridge2, ridge3, sun, snow) => `
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="sg-${sky1.slice(1)}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${sky1}"/><stop offset="1" stop-color="${sky2}"/>
    </linearGradient></defs>
    <rect width="400" height="250" fill="url(#sg-${sky1.slice(1)})"/>
    <circle cx="316" cy="62" r="22" fill="${sun}" opacity="0.9"/>
    <path d="M0 152l58-52 34 38 40-62 44 60 34-30 48 46 44-24 56 34 42-18v76H0z" fill="${ridge1}"/>
    <path d="M0 186l56-44 42 34 52-48 46 52 44-26 50 36 60-22 50 26v52H0z" fill="${ridge2}"/>
    <path d="M100 136l32-46 30 46zM236 148l34-50 34 50z" fill="${snow}" opacity="0.9"/>
    <path d="M0 218l70-30 60 22 62-30 60 30 58-20 60 24 30-10v38H0z" fill="${ridge3}"/>
    <g fill="${ridge3}" opacity="0.9">
      <path d="M52 220l10-26 10 26zM76 224l12-30 12 30zM330 220l10-24 10 24z"/>
    </g>
    <g stroke="#0F1E33" stroke-opacity="0.18" stroke-width="1">
      <path d="M0 60h400M0 96h400M0 132h400M0 168h400M0 204h400"/>
    </g>
  </svg>`;

export const stories = [
  {
    kicker: "Field note 041", read: "6 min", season: "Winter",
    title: "Nine hours on the Romsdal ridge, in weather that kept changing its mind",
    text: "We carried the 28 and the shell. Wind went from 4 to 19 m/s in under an hour, then the cloud lifted.",
    scene: storyScene("#C7DFF2", "#F3F8FB", "#A5BED3", "#6E8DA8", "#2F4A63", "#FFF4D8", "#FFFFFF")
  },
  {
    kicker: "Workshop 012", read: "4 min", season: "Spring",
    title: "Why the lid comes off the Aurland, and why the belt does not",
    text: "A repairable pack is one where the parts that wear are the parts you can replace with a screwdriver.",
    scene: storyScene("#CDE6EC", "#F5FBF4", "#A8C2C1", "#789A8D", "#31584F", "#FFF7DE", "#F4FBF7")
  },
  {
    kicker: "Test 118", read: "5 min", season: "Autumn",
    title: "Four shovels, one burial pit, and a stopwatch",
    text: "We timed the pit, not the marketing. The D-grip won because gloves fit through it.",
    scene: storyScene("#D6E1E6", "#FAF2E2", "#B6BCB8", "#8B8B78", "#4A4B3C", "#FFE3B8", "#FBF6EA")
  },
  {
    kicker: "Route 007", read: "7 min", season: "Summer",
    title: "The long way to Skarv: a glacier crossing with two first-timers",
    text: "Rope, crampons, and a route we had walked in winter. The snow bridges were the part we watched.",
    scene: storyScene("#BBD9EC", "#F1FBF4", "#9FBEB7", "#65928A", "#2A554C", "#FFF0C6", "#F7FCF6")
  }
];

/* ---------- passes ---------- */

export const routes = [
  { id: "aurland", name: "Aurland Traverse", meta: "3 days / 42 km", grade: "Grade II" },
  { id: "romsdal", name: "Romsdalen Ridge", meta: "2 days / 26 km", grade: "Grade II+" },
  { id: "lyngen", name: "Lyngen Haul", meta: "4 days / 58 km", grade: "Grade III" }
];

export const tiers = [
  { id: "day", name: "Day pass", price: 490, unit: "person", note: "Hut, maps, weather desk. No guide.", tag: "Most common" },
  { id: "season", name: "Season pass", price: 3900, unit: "person", note: "All season, all three routes, hut discount.", tag: "Best value" },
  { id: "guided", name: "Guided traverse", price: 2450, unit: "person", note: "Certified guide, rope and safety gear included.", tag: "Small group" }
];

export const addons = [
  { id: "avy", name: "Avalanche kit", price: 350, note: "Beacon, probe, shovel. Fits two people." },
  { id: "beacon", name: "Extra beacon", price: 250, note: "For a third member of the party." },
  { id: "split", name: "Splitboard hire", price: 690, note: "Board, skins, poles. Sizes 148–164." },
  { id: "guide", name: "Guide day", price: 1800, note: "One guide for the whole party, per day." }
];

export const fees = [
  { label: "Hut fee", value: 120, unit: "per person / night" },
  { label: "Rescue levy", value: 45, unit: "per person" },
  { label: "Booking", value: 2.5, unit: "% of pass total" }
];

export const weather = {
  station: "Voss-3",
  now: -8.4,
  wind: 12,
  snow: 148,
  humidity: 78,
  pressure: 1009,
  visibility: 6.4,
  series: [-9.4, -9.8, -10.1, -9.9, -9.2, -8.6, -8.1, -7.4, -6.8, -6.1, -5.6, -5.2, -4.9, -5.1, -5.8, -6.4, -7.1, -7.8, -8.2, -8.6, -9.0, -9.2, -9.1, -8.8],
  hours: ["00", "03", "06", "09", "12", "15", "18", "21", "24"]
};
