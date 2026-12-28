// Five original schematic plan drawings, one per commission. Inline SVG only — no photos, no
// external assets. Main walls carry `pl-draw` + pathLength=1 so they draw in when a sheet opens.

function Plan01() {
  return (
    <g>
      {/* hall outer wall */}
      <path className="pl-wall pl-draw" pathLength="1" d="M46 84h328v168H46z" />
      {/* service strip + chef pass */}
      <path className="pl-line" d="M46 110h328" />
      <path className="pl-thin" d="M74 84v26M98 84v26M122 84v26M146 84v26M170 84v26M194 84v26M218 84v26M242 84v26M266 84v26M290 84v26M314 84v26M338 84v26M360 84v26" />
      {/* pleated shell along the quay edge */}
      <path className="pl-thin" d="M58 252v11M74 252v11M90 252v11M106 252v11M122 252v11M138 252v11M154 252v11M170 252v11M186 252v11M202 252v11M218 252v11M234 252v11M250 252v11M266 252v11M282 252v11M298 252v11" />
      {/* tasting islands */}
      <circle className="pl-line pl-draw" pathLength="1" cx="112" cy="172" r="22" />
      <circle className="pl-line pl-draw" pathLength="1" cx="198" cy="172" r="22" />
      <circle className="pl-line pl-draw" pathLength="1" cx="284" cy="172" r="22" />
      <path className="pl-thin" d="M112 142v-7M112 209v7M80 172h-7M144 172h7M198 142v-7M198 209v7M166 172h-7M230 172h7M284 142v-7M284 209v7M252 172h-7M316 172h7" />
      <circle className="pl-dot" cx="112" cy="132" r="2.4" />
      <circle className="pl-dot" cx="198" cy="132" r="2.4" />
      <circle className="pl-dot" cx="284" cy="132" r="2.4" />
      {/* tidal stair, bottom right */}
      <path className="pl-line" d="M316 208h58v44h-58z" />
      <path className="pl-thin" d="M316 217h58M316 226h58M316 235h58M316 244h58" />
      <path className="pl-arrow" d="M345 250v-28m-4 6 4-7 4 7" />
      {/* entry + door swing */}
      <path className="pl-line" d="M46 168h-16" />
      <path className="pl-thin" d="M30 168a24 24 0 0 0 24 24" />
      {/* visitor route */}
      <path className="pl-dash pl-draw" pathLength="1" d="M20 210C52 204 84 190 112 172S178 200 198 172 262 138 284 172 330 228 345 242" />
      {/* dimensions */}
      <path className="pl-dim" d="M46 268h328M46 263v10M374 263v10M210 263v10" />
      <text x="192" y="282">13 400</text>
      <text x="12" y="289" className="pl-cap">ATLANTIC QUAY · ENTRANCE WEST</text>
    </g>
  );
}

function Plan02() {
  const plinths = [88, 140, 192, 244, 296];
  return (
    <g>
      <path className="pl-wall pl-draw" pathLength="1" d="M62 62h296v196H62z" />
      {/* two lantern skylights */}
      {[86, 228].map((x) => (
        <g key={x}>
          <path className="pl-line" d={`M${x} 76h104v44H${x}z`} />
          <path className="pl-thin" d={`M${x} 76l104 44M${x + 104} 76L${x} 120`} />
          <path className="pl-thin" d={`M${x + 52} 76v44M${x} 98h104`} />
        </g>
      ))}
      {/* low oak plinth row */}
      {plinths.map((x) => (
        <g key={x}>
          <rect className="pl-line" x={x} y="176" width="30" height="30" />
          <rect className="pl-fill" x={x + 8} y="184" width="14" height="14" />
        </g>
      ))}
      {/* kiln wall */}
      <path className="pl-wall pl-draw" pathLength="1" d="M62 230h296" />
      <path className="pl-thin" d="M74 222l8 8M94 222l8 8M114 222l8 8M134 222l8 8M154 222l8 8M174 222l8 8M194 222l8 8M214 222l8 8M234 222l8 8M254 222l8 8M274 222l8 8M294 222l8 8M314 222l8 8M334 222l8 8" />
      {/* entry */}
      <path className="pl-line" d="M100 258v16" />
      <path className="pl-thin" d="M100 274a26 26 0 0 0 26-26" />
      <path className="pl-dash pl-draw" pathLength="1" d="M84 282C84 250 100 230 112 200S152 192 160 206 210 196 218 196 270 190 276 200 320 214 326 230" />
      <path className="pl-dim" d="M62 280h296M62 275v10M358 275v10M210 275v10" />
      <text x="196" y="292">11 800</text>
      <text x="86" y="56" className="pl-cap">NORTH LIGHT LANTERNS ×2</text>
      <text x="172" y="160" className="pl-cap">14 VITRINES</text>
    </g>
  );
}

function Plan03() {
  return (
    <g>
      {/* crate module grid */}
      <path className="pl-dash" d="M84 66h252v180H84z" />
      <path className="pl-thin pl-dash" d="M147 66v180M210 66v180M273 66v180M84 126h252M84 186h252" />
      {/* hinge walls */}
      <path className="pl-wall pl-draw" pathLength="1" d="M112 82h120v12H112z" />
      <path className="pl-wall pl-draw" pathLength="1" d="M188 82h12v104h-12z" />
      <path className="pl-wall pl-draw" pathLength="1" d="M188 176h116v12H188z" />
      {/* six listening booths */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect className="pl-line" x={207 + i * 25} y="206" width="18" height="24" />
          <circle className="pl-dot" cx={216 + i * 25} cy="218" r="2" />
        </g>
      ))}
      {/* ramp */}
      <path className="pl-line" d="M88 132l58 34M88 144l58 34" />
      <path className="pl-arrow" d="M128 160l18 10m-9-2 9 2-4-8" />
      {/* entry + exit */}
      <path className="pl-arrow" d="M60 108h18m-6-4 6 4-6 4" />
      <path className="pl-arrow" d="M340 230h18m-6-4 6 4-6 4" />
      <path className="pl-line" d="M90 96l10-10M90 86l10 10" />
      {/* audio room furniture (ticks) */}
      <path className="pl-thin" d="M262 148h44M262 156h44M262 164h44" />
      <text x="252" y="140" className="pl-cap">AUDIO ROOM · 48</text>
      <text x="92" y="276" className="pl-cap">KIT 01 — 9 CRATES · 6 H FITS-UP</text>
    </g>
  );
}

function Plan04() {
  const rays = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    rays.push(
      <path
        key={i}
        className={i % 3 === 0 ? 'pl-line' : 'pl-thin'}
        d={`M${210 + Math.cos(a) * 16} ${162 + Math.sin(a) * 16}L${210 + Math.cos(a) * 86} ${162 + Math.sin(a) * 86}`}
      />
    );
  }
  const plinths = [
    [110, 104],
    [290, 104],
    [110, 208],
    [290, 208]
  ];
  return (
    <g>
      <path className="pl-wall pl-draw" pathLength="1" d="M58 74h304v190H58z" />
      {/* sun stair to the roof terrace, top right */}
      <path className="pl-line" d="M286 74h76v40h-76z" />
      <path className="pl-thin" d="M286 84h76M286 94h76M286 104h76" />
      <path className="pl-arrow" d="M324 108v-28m-4 6 4-7 4 7" />
      {/* granite plinth squares */}
      {plinths.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect className="pl-line" x={x - 14} y={y - 14} width="28" height="28" />
          <path className="pl-thin" d={`M${x - 14} ${y - 14}l28 28M${x + 14} ${y - 14}l-28 28`} />
        </g>
      ))}
      {/* sundial */}
      <circle className="pl-line pl-draw" pathLength="1" cx="210" cy="162" r="88" />
      {rays}
      <circle className="pl-fill" cx="210" cy="162" r="9" />
      <path className="pl-line" d="M210 162l34-46" />
      <path className="pl-dot" cx="244" cy="116" r="4" />
      {/* entry */}
      <path className="pl-arrow" d="M210 292v-26m-4 6 4-7 4 7" />
      <text x="186" y="62" className="pl-cap">ROOF TERRACE ↑</text>
      <text x="70" y="56" className="pl-cap">JARDIN DES MESURES · SUNDIAL 1:1</text>
    </g>
  );
}

function Plan05() {
  return (
    <g>
      <path className="pl-wall pl-draw" pathLength="1" d="M50 58h320v196H50z" />
      {/* glazed public boardroom, left */}
      <rect className="pl-line" x="66" y="74" width="84" height="72" />
      <path className="pl-thin" d="M66 110h84M108 74v72" />
      <path className="pl-thin" d="M150 122a22 22 0 0 1-22 22" />
      <circle className="pl-dot" cx="86" cy="92" r="2.4" />
      <circle className="pl-dot" cx="130" cy="92" r="2.4" />
      {/* nine model plinths along the window */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <rect key={i} className="pl-line" x={178 + i * 20} y="76" width="13" height="13" />
      ))}
      {/* cutaway rail car pulled into the wall */}
      <rect className="pl-line pl-draw" pathLength="1" x="96" y="178" width="236" height="48" rx="10" />
      <path className="pl-line" d="M96 202h236" />
      <path className="pl-thin" d="M136 178v48M176 178v24M176 202v24M216 178v48M256 178v24M256 202v24M296 178v48" />
      <circle className="pl-dot" cx="116" cy="190" r="3" />
      <circle className="pl-dot" cx="116" cy="214" r="3" />
      <circle className="pl-dot" cx="316" cy="190" r="3" />
      <circle className="pl-dot" cx="316" cy="214" r="3" />
      {/* track */}
      <path className="pl-line" d="M50 232h320M50 240h320" />
      <path className="pl-thin" d="M64 232v8M84 232v8M104 232v8M124 232v8M144 232v8M164 232v8M184 232v8M204 232v8M224 232v8M244 232v8M264 232v8M284 232v8M304 232v8M324 232v8M344 232v8M356 232v8" />
      {/* platform flow */}
      <path className="pl-dash pl-draw" pathLength="1" d="M60 166h296" />
      <path className="pl-arrow" d="M348 166l14 0m-6-4 6 4-6 4" />
      <text x="178" y="270" className="pl-cap">PLATFORM LEVEL · PLINTHS 01–09</text>
      <text x="64" y="50" className="pl-cap">PORTE 7 · CUTAWAY RAIL CAR 1:1</text>
    </g>
  );
}

const PLANS = { '01': Plan01, '02': Plan02, '03': Plan03, '04': Plan04, '05': Plan05 };

export default function PlanDrawing({ no, title, className = '' }) {
  const Body = PLANS[no] || Plan01;
  return (
    <svg
      className={`plan ${className}`}
      viewBox="0 0 420 300"
      role="img"
      aria-label={`Schematic plan drawing for commission ${no}${title ? ', ' + title : ''}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill="none" stroke="currentColor" strokeLinecap="square" strokeLinejoin="miter">
        {/* drafting frame + corner ticks */}
        <rect className="pl-frame" x="6" y="6" width="408" height="288" />
        <path className="pl-tick" d="M6 20h5M6 32h5M414 20h-5M414 32h-5M22 294v-5M34 294v-5M386 294v-5M398 294v-5" />
        <text x="14" y="20" className="pl-title">SHEET C-{no}</text>
        <text x="366" y="20" className="pl-title">1:200</text>
        <Body />
        {/* north arrow */}
        <g transform="translate(388 258)">
          <circle className="pl-thin" cx="0" cy="8" r="13" />
          <path className="pl-line" d="M0 22V-2M-4 4 0-3 4 4" />
          <text x="-3" y="-8" className="pl-title">N</text>
        </g>
      </g>
    </svg>
  );
}
