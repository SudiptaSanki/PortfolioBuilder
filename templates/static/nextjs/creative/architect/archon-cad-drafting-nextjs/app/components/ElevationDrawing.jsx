/* South elevation — Vektor Archive pavilion. Hand-authored line drawing (1200×620). */

const GROUND_HATCH = [];
for (let x = 98; x <= 1100; x += 21) GROUND_HATCH.push(x);

const CROSSES = [
  [160, 74],
  [1044, 74],
  [160, 578],
  [1044, 578],
];

const STEPS = 'M140 540 L140 526 L162 526 L162 512 L184 512 L184 498 L206 498 L206 484 L228 484 L228 470 L238 470 L238 540 Z';

export default function ElevationDrawing() {
  return (
    <svg
      className="elev"
      viewBox="0 0 1200 620"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Drafting-sheet elevation of the Vektor Archive pavilion: three bays between concrete fins, a louvred lantern over double-height glazing, entry steps at left and a cantilevered balcony at right."
    >
      <defs>
        <pattern id="el-stipple" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.3" cy="1.3" r="0.55" fill="#282828" opacity="0.5" />
          <circle cx="4.3" cy="4.3" r="0.55" fill="#282828" opacity="0.32" />
        </pattern>
        <pattern id="el-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#282828" strokeWidth="0.75" opacity="0.5" />
        </pattern>
        <pattern id="el-hatch-fine" width="4.6" height="4.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4.6" stroke="#282828" strokeWidth="0.55" opacity="0.34" />
        </pattern>
        <pattern id="el-glass" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="#282828" strokeWidth="0.35" opacity="0.14" />
        </pattern>
      </defs>

      <g fill="none" stroke="#282828" strokeLinecap="square" strokeLinejoin="miter">
        {/* registration crosses */}
        {CROSSES.map(([x, y]) => (
          <g key={`${x}-${y}`} strokeWidth="0.7" opacity="0.6">
            <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
            <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
          </g>
        ))}

        {/* ground line, hatch and datum */}
        <line x1="60" y1="540" x2="1140" y2="540" strokeWidth="1.2" />
        {GROUND_HATCH.map((x) => (
          <line key={x} x1={x} y1={552} x2={x + 9} y2={543} strokeWidth="0.6" opacity="0.5" />
        ))}
        <path d="M100 540 L93 528 L107 528 Z" strokeWidth="0.9" fill="#F4F2EC" />
        <text x="114" y="536" className="el-text el-text--8">±0.00</text>

        {/* trees */}
        <g strokeLinecap="round" opacity="0.86">
          <path d="M88 540 C86 506 92 478 88 446 C86 424 82 408 76 384" strokeWidth="1.8" />
          <path d="M88 486 C74 466 60 452 46 430" strokeWidth="1.2" />
          <path d="M88 474 C102 456 114 444 128 420" strokeWidth="1.2" />
          <path d="M86 446 C74 430 64 416 58 396" strokeWidth="1" />
          <path d="M88 440 C98 420 108 408 114 384" strokeWidth="1" />
          <path d="M76 384 C68 370 60 362 54 344" strokeWidth="0.9" />
          <path d="M76 384 C84 366 92 356 96 334" strokeWidth="0.9" />
          <path d="M46 430 C38 420 32 414 28 400" strokeWidth="0.8" />
          <path d="M46 430 C44 414 44 404 40 392" strokeWidth="0.8" />
          <path d="M128 420 C136 408 140 398 142 384" strokeWidth="0.8" />
          <path d="M128 420 C124 404 122 394 124 380" strokeWidth="0.8" />
          <path d="M58 396 C50 384 48 374 44 362" strokeWidth="0.7" />
          <path d="M114 384 C122 372 126 364 128 350" strokeWidth="0.7" />
          <path d="M96 334 C92 322 90 316 92 304" strokeWidth="0.7" />
          <path d="M54 344 C52 332 50 326 52 316" strokeWidth="0.7" />
          <path d="M100 470 C112 462 120 456 130 446" strokeWidth="0.7" />

          <path d="M1062 540 C1060 512 1064 488 1062 460 C1061 440 1058 426 1052 404" strokeWidth="1.5" />
          <path d="M1062 492 C1050 474 1040 462 1028 442" strokeWidth="1" />
          <path d="M1062 482 C1074 466 1084 456 1092 436" strokeWidth="1" />
          <path d="M1060 460 C1050 446 1042 434 1038 416" strokeWidth="0.9" />
          <path d="M1062 456 C1070 440 1078 430 1080 410" strokeWidth="0.9" />
          <path d="M1052 404 C1046 392 1040 384 1036 370" strokeWidth="0.8" />
          <path d="M1052 404 C1058 390 1064 380 1064 362" strokeWidth="0.8" />
          <path d="M1028 442 C1022 432 1020 424 1018 414" strokeWidth="0.7" />
          <path d="M1092 436 C1098 426 1100 420 1100 408" strokeWidth="0.7" />
          <path d="M1080 410 C1086 398 1088 392 1086 380" strokeWidth="0.7" />
          <path d="M1036 370 C1034 360 1034 354 1036 346" strokeWidth="0.6" />
        </g>

        {/* dimensions — top width, right height, guard height */}
        <g strokeWidth="0.9">
          <line x1="300" y1="44" x2="980" y2="44" />
          <line x1="300" y1="44" x2="300" y2="94" strokeDasharray="3 4" opacity="0.55" />
          <line x1="980" y1="44" x2="980" y2="94" strokeDasharray="3 4" opacity="0.55" />
          <path d="M295 49 L305 39 M975 49 L985 39" strokeWidth="1.3" />
          <text x="640" y="36" textAnchor="middle" className="el-text el-text--12">13 600</text>

          <line x1="1104" y1="118" x2="1104" y2="540" />
          <line x1="980" y1="118" x2="1108" y2="118" strokeDasharray="3 4" opacity="0.55" />
          <line x1="990" y1="540" x2="1108" y2="540" strokeDasharray="3 4" opacity="0.55" />
          <path d="M1099 123 L1109 113 M1099 545 L1109 535" strokeWidth="1.3" />
          <text x="1120" y="329" textAnchor="middle" transform="rotate(-90 1120 329)" className="el-text el-text--12">8 440</text>

          <line x1="1030" y1="281" x2="1030" y2="330" />
          <line x1="1000" y1="281" x2="1034" y2="281" strokeDasharray="2 3" opacity="0.6" />
          <line x1="1002" y1="330" x2="1034" y2="330" strokeDasharray="2 3" opacity="0.6" />
          <path d="M1025 286 L1035 276 M1025 335 L1035 325" strokeWidth="1.1" />
          <text x="1044" y="306" textAnchor="middle" transform="rotate(-90 1044 306)" className="el-text el-text--10">980</text>
        </g>

        {/* entry steps + landing + plinth */}
        <path d={STEPS} fill="url(#el-stipple)" strokeWidth="1.1" />
        <rect x="238" y="470" width="52" height="70" fill="url(#el-stipple)" strokeWidth="1.1" />
        <rect x="290" y="500" width="700" height="40" fill="url(#el-stipple)" strokeWidth="1.1" />

        {/* parapet + roof slab */}
        <rect x="300" y="118" width="680" height="20" fill="url(#el-stipple)" strokeWidth="1" />
        <rect x="266" y="138" width="752" height="22" fill="url(#el-hatch)" strokeWidth="1.3" />

        {/* ---- left bay ---- */}
        <rect x="318" y="160" width="182" height="340" fill="url(#el-stipple)" strokeWidth="1.1" />
        <rect x="318" y="160" width="182" height="26" fill="url(#el-hatch-fine)" stroke="none" />
        <line x1="318" y1="266" x2="500" y2="266" strokeWidth="0.8" opacity="0.7" />
        <line x1="318" y1="410" x2="500" y2="410" strokeWidth="0.8" opacity="0.7" />
        <line x1="409" y1="160" x2="409" y2="292" strokeWidth="0.8" opacity="0.7" />
        <line x1="409" y1="366" x2="409" y2="500" strokeWidth="0.8" opacity="0.7" />
        {/* window */}
        <rect x="350" y="292" width="82" height="74" fill="#F7F5EF" strokeWidth="1.4" />
        <rect x="355" y="297" width="72" height="64" fill="url(#el-glass)" strokeWidth="0.8" />
        <path d="M361 355 L392 301 M375 361 L412 301 M405 348 L424 314" strokeWidth="0.55" opacity="0.5" />
        <line x1="344" y1="366" x2="438" y2="366" strokeWidth="2.2" />

        {/* ---- center bay ---- */}
        <rect x="522" y="160" width="238" height="340" fill="#F4F2EC" fillOpacity="0.6" strokeWidth="1.1" />
        <rect x="522" y="160" width="238" height="26" fill="url(#el-hatch-fine)" stroke="none" />
        <g strokeWidth="0.9">
          <line x1="562" y1="160" x2="562" y2="500" />
          <line x1="602" y1="160" x2="602" y2="410" />
          <line x1="642" y1="160" x2="642" y2="410" />
          <line x1="682" y1="160" x2="682" y2="410" />
          <line x1="722" y1="160" x2="722" y2="500" />
          <line x1="522" y1="246" x2="760" y2="246" />
          <line x1="522" y1="332" x2="760" y2="332" />
          <line x1="522" y1="410" x2="760" y2="410" />
        </g>
        <path d="M566 240 L598 170 M646 240 L678 170 M686 326 L718 256 M606 326 L638 256" strokeWidth="0.55" opacity="0.45" />
        <rect x="522" y="410" width="238" height="90" fill="url(#el-stipple)" stroke="none" />
        {/* entry doors + canopy */}
        <rect x="590" y="410" width="104" height="11" fill="url(#el-hatch)" strokeWidth="1.3" />
        <rect x="602" y="421" width="80" height="79" fill="#F4F2EC" strokeWidth="1.5" />
        <rect x="602" y="421" width="80" height="16" fill="url(#el-hatch-fine)" stroke="none" />
        <line x1="642" y1="421" x2="642" y2="500" strokeWidth="1.3" />
        <line x1="635" y1="452" x2="635" y2="468" strokeWidth="1.8" />
        <line x1="649" y1="452" x2="649" y2="468" strokeWidth="1.8" />

        {/* ---- right bay ---- */}
        <rect x="782" y="168" width="180" height="162" fill="#F4F2EC" fillOpacity="0.6" strokeWidth="1.1" />
        <rect x="782" y="160" width="180" height="18" fill="url(#el-hatch-fine)" stroke="none" />
        <g strokeWidth="0.9">
          <line x1="827" y1="168" x2="827" y2="330" />
          <line x1="872" y1="168" x2="872" y2="330" />
          <line x1="917" y1="168" x2="917" y2="330" />
          <line x1="782" y1="248" x2="962" y2="248" />
        </g>
        <path d="M786 240 L818 176 M876 322 L906 258 M922 240 L948 186" strokeWidth="0.55" opacity="0.45" />
        {/* balcony slab + shadow */}
        <rect x="782" y="346" width="220" height="22" fill="url(#el-hatch-fine)" stroke="none" />
        <rect x="782" y="330" width="220" height="16" fill="url(#el-hatch)" strokeWidth="1.3" />
        {/* lower wall */}
        <rect x="782" y="346" width="180" height="154" fill="url(#el-stipple)" strokeWidth="1" />
        <line x1="782" y1="420" x2="962" y2="420" strokeWidth="0.8" opacity="0.7" />
        <line x1="872" y1="368" x2="872" y2="396" strokeWidth="0.8" opacity="0.7" />
        <line x1="872" y1="436" x2="872" y2="500" strokeWidth="0.8" opacity="0.7" />
        <rect x="800" y="444" width="47" height="56" fill="#F4F2EC" strokeWidth="1.4" />
        <line x1="800" y1="458" x2="847" y2="458" strokeWidth="0.8" />
        <line x1="810" y1="474" x2="810" y2="488" strokeWidth="1.7" />
        <rect x="886" y="396" width="48" height="40" fill="#F7F5EF" strokeWidth="1.3" />
        <rect x="890" y="400" width="40" height="32" fill="url(#el-glass)" strokeWidth="0.7" />
        <path d="M894 430 L912 402 M908 432 L924 408" strokeWidth="0.5" opacity="0.5" />
        <line x1="880" y1="436" x2="940" y2="436" strokeWidth="1.8" />
        {/* balcony guard — 980 mm (issue 01) */}
        <line x1="786" y1="281" x2="1000" y2="281" strokeWidth="2.4" />
        <line x1="786" y1="305" x2="1000" y2="305" strokeWidth="1" />
        <line x1="786" y1="330" x2="1000" y2="330" strokeWidth="1.2" />
        <g strokeWidth="1.4">
          <line x1="787" y1="281" x2="787" y2="330" />
          <line x1="839" y1="281" x2="839" y2="330" />
          <line x1="892" y1="281" x2="892" y2="330" />
          <line x1="945" y1="281" x2="945" y2="330" />
          <line x1="998" y1="281" x2="998" y2="330" />
        </g>

        {/* ---- lantern ---- */}
        <rect x="522" y="84" width="238" height="54" fill="#F4F2EC" strokeWidth="1.2" />
        <rect x="508" y="76" width="266" height="9" fill="url(#el-hatch)" strokeWidth="1.2" />
        <g strokeWidth="1">
          {[94, 101, 108, 115, 122, 129, 136].map((y) => (
            <line key={y} x1="526" y1={y} x2="756" y2={y} />
          ))}
        </g>
        <g strokeWidth="0.7" opacity="0.8">
          {[560, 600, 640, 680, 720, 746].map((x) => (
            <line key={x} x1={x} y1="84" x2={x} y2="138" />
          ))}
        </g>

        {/* ---- vertical fins (in front) ---- */}
        <g fill="#F4F2EC" strokeWidth="1.3">
          <rect x="300" y="100" width="18" height="440" />
          <rect x="500" y="76" width="22" height="464" />
          <rect x="760" y="76" width="22" height="464" />
          <rect x="962" y="100" width="18" height="440" />
        </g>
        <g strokeWidth="0.6" opacity="0.45">
          <line x1="309" y1="106" x2="309" y2="534" />
          <line x1="511" y1="82" x2="511" y2="534" />
          <line x1="771" y1="82" x2="771" y2="534" />
          <line x1="971" y1="106" x2="971" y2="534" />
        </g>

        {/* level notes */}
        <path d="M980 118 L988 118 L984 111 Z" fill="#282828" stroke="none" />
        <text x="992" y="114" className="el-text el-text--9">+8.44</text>
        <text x="196" y="464" className="el-text el-text--9">+0.60</text>
      </g>
    </svg>
  );
}
