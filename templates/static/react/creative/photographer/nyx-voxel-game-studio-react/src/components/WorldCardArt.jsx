// Procedural animated SVG key art for the four Nyx & Voxel worlds.
// Pure inline SVG + CSS keyframes — no raster images, scales crisply everywhere.
export default function WorldCardArt({ art, title, compact = false }) {
  if (art === 'tide') {
    return (
      <svg className={`world-art-svg art-tide${compact ? ' is-compact' : ''}`} viewBox="0 0 600 420" preserveAspectRatio={compact ? 'xMidYMid meet' : 'xMidYMid slice'} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="tide-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#041f2a" />
            <stop offset="52%" stopColor="#072a3a" />
            <stop offset="100%" stopColor="#0b1626" />
          </linearGradient>
          <radialGradient id="tide-moon" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="42%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tide-cliff" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="tide-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0ea5a0" />
            <stop offset="50%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <rect width="600" height="420" fill="url(#tide-bg)" />
        {/* stars */}
        <g fill="#d1fae5" opacity="0.75">
          <circle cx="78" cy="58" r="1.6" />
          <circle cx="150" cy="34" r="1.1" />
          <circle cx="252" cy="72" r="1.3" />
          <circle cx="470" cy="42" r="1.7" />
          <circle cx="534" cy="96" r="1.2" />
          <circle cx="392" cy="28" r="1" />
          <circle cx="44" cy="128" r="1.2" />
        </g>
        {/* moon + lighthouse beam */}
        <circle cx="300" cy="128" r="128" fill="url(#tide-moon)" opacity="0.55" />
        <circle cx="300" cy="128" r="54" fill="#a7f3d0" opacity="0.92" />
        <circle cx="284" cy="112" r="46" fill="#072a3a" opacity="0.55" />
        <g className="tide-beam">
          <polygon points="352,176 580,88 580,222" fill="#34d399" opacity="0.14" />
          <polygon points="352,176 574,128 574,196" fill="#a7f3d0" opacity="0.1" />
        </g>
        {/* floating voxel islands */}
        <g className="tide-isle-a">
          <path d="M172 230 300 190 430 230 404 256 300 286 196 256Z" fill="#134e4a" />
          <path d="M196 256 300 286 404 256 384 296 300 326 216 296Z" fill="url(#tide-cliff)" />
          <path d="M228 306 300 330 372 306 344 346 300 362 256 346Z" fill="#171436" />
          {/* lighthouse */}
          <rect x="290" y="168" width="22" height="46" rx="3" fill="#0f172a" />
          <rect x="288" y="152" width="26" height="18" rx="3" fill="#fb7185" />
          <rect x="294" y="156" width="14" height="10" fill="#fef3c7" className="tide-lamp" />
          {/* voxel pines */}
          <rect x="244" y="204" width="14" height="16" fill="#0f766e" />
          <rect x="240" y="190" width="22" height="16" fill="#10b981" />
          <rect x="358" y="208" width="13" height="16" fill="#0f766e" />
          <rect x="354" y="194" width="21" height="16" fill="#34d399" />
        </g>
        <g className="tide-isle-b">
          <path d="M446 272 500 254 552 272 532 292 500 306 468 292Z" fill="#115e59" />
          <path d="M468 292 500 306 532 292 518 320 500 332 482 320Z" fill="#141235" />
        </g>
        {/* waves */}
        <g stroke="url(#tide-wave)" fill="none" strokeWidth="2.4" opacity="0.85">
          <path className="tide-wave-1" d="M-40 342 C 60 318, 140 362, 240 342 S 420 316, 520 342 S 680 360, 760 338" />
          <path className="tide-wave-2" d="M-40 370 C 70 348, 160 390, 260 370 S 440 346, 540 370 S 690 386, 760 366" opacity="0.65" />
          <path className="tide-wave-3" d="M-40 398 C 80 378, 180 416, 280 398 S 460 374, 560 398 S 700 412, 760 394" opacity="0.45" />
        </g>
        {/* lantern boat */}
        <g className="tide-boat">
          <path d="M142 352 186 352 176 366 152 366Z" fill="#0f172a" />
          <circle cx="164" cy="336" r="5" fill="#fbbf24" />
          <circle cx="164" cy="336" r="16" fill="#fbbf24" opacity="0.2" />
        </g>
        <text x="64" y="372" className="art-hud" fill="#a7f3d0">TIDEWALKER // CO-OP LIGHTHOUSE</text>
        <text x="536" y="54" textAnchor="end" className="art-hud" fill="#fb7185">WORLD 01</text>
      </svg>
    );
  }

  if (art === 'circuit') {
    return (
      <svg className={`world-art-svg art-circuit${compact ? ' is-compact' : ''}`} viewBox="0 0 600 420" preserveAspectRatio={compact ? 'xMidYMid meet' : 'xMidYMid slice'} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="circ-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#12081a" />
            <stop offset="55%" stopColor="#1b0b26" />
            <stop offset="100%" stopColor="#0a0614" />
          </linearGradient>
          <radialGradient id="circ-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="420" fill="url(#circ-bg)" />
        {/* grid */}
        <g stroke="#fb7185" strokeOpacity="0.08" strokeWidth="1">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 60} y1="0" x2={i * 60} y2="420" />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 60} x2="600" y2={i * 60} />
          ))}
        </g>
        <circle cx="300" cy="210" r="170" fill="url(#circ-glow)" />
        {/* circuit traces */}
        <g fill="none" strokeWidth="4" strokeLinecap="square" strokeLinejoin="miter">
          <path d="M84 96 H196 V152 H262" stroke="#34d399" strokeOpacity="0.32" />
          <path d="M84 96 H196 V152 H262" stroke="#34d399" strokeWidth="4" strokeDasharray="14 90" className="circ-pulse circ-p1" />
          <path d="M516 104 H414 V168 H342" stroke="#fb7185" strokeOpacity="0.35" />
          <path d="M516 104 H414 V168 H342" stroke="#fda4af" strokeDasharray="12 84" className="circ-pulse circ-p2" />
          <path d="M72 286 H188 V244 H246" stroke="#fb7185" strokeOpacity="0.34" />
          <path d="M72 286 H188 V244 H246" stroke="#fecdd3" strokeDasharray="14 88" className="circ-pulse circ-p3" />
          <path d="M528 310 H418 V262 H358" stroke="#34d399" strokeOpacity="0.34" />
          <path d="M528 310 H418 V262 H358" stroke="#6ee7b7" strokeDasharray="12 86" className="circ-pulse circ-p4" />
          <path d="M300 64 V140" stroke="#a78bfa" strokeOpacity="0.55" />
          <path d="M300 280 V356" stroke="#a78bfa" strokeOpacity="0.55" />
        </g>
        {/* nodes */}
        <g>
          <rect x="252" y="164" width="96" height="92" rx="12" fill="#180a24" stroke="#fb7185" strokeWidth="2.5" />
          <rect x="270" y="182" width="60" height="56" rx="6" fill="none" stroke="#34d399" strokeWidth="1.6" strokeDasharray="6 5" className="circ-dash" />
          <path d="M284 214 296 200 308 214 320 200" fill="none" stroke="#fecdd3" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="262" cy="170" r="5" fill="#34d399" className="circ-node n1" />
          <circle cx="338" cy="170" r="5" fill="#fb7185" className="circ-node n2" />
          <circle cx="262" cy="250" r="5" fill="#fb7185" className="circ-node n3" />
          <circle cx="338" cy="250" r="5" fill="#34d399" className="circ-node n4" />
        </g>
        <g fill="#0f0718" strokeWidth="2.4">
          <circle cx="84" cy="96" r="11" stroke="#34d399" />
          <circle cx="516" cy="104" r="11" stroke="#fb7185" />
          <circle cx="72" cy="286" r="11" stroke="#fb7185" />
          <circle cx="528" cy="310" r="11" stroke="#34d399" />
          <circle cx="300" cy="64" r="8" stroke="#a78bfa" />
          <circle cx="300" cy="356" r="8" stroke="#a78bfa" />
        </g>
        {/* cards fan */}
        <g className="circ-cards">
          <rect x="196" y="336" width="54" height="72" rx="6" fill="#22102f" stroke="#34d399" strokeWidth="1.8" transform="rotate(-8 223 372)" />
          <rect x="274" y="330" width="54" height="76" rx="6" fill="#2a1130" stroke="#fb7185" strokeWidth="1.8" />
          <rect x="352" y="336" width="54" height="72" rx="6" fill="#22102f" stroke="#34d399" strokeWidth="1.8" transform="rotate(8 379 372)" />
        </g>
        <text x="64" y="54" className="art-hud" fill="#fda4af">HOLLOW CIRCUIT // TRACE SIM</text>
        <text x="536" y="372" textAnchor="end" className="art-hud" fill="#6ee7b7">WORLD 02</text>
      </svg>
    );
  }

  if (art === 'moss') {
    return (
      <svg className={`world-art-svg art-moss${compact ? ' is-compact' : ''}`} viewBox="0 0 600 420" preserveAspectRatio={compact ? 'xMidYMid meet' : 'xMidYMid slice'} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="moss-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b0720" />
            <stop offset="55%" stopColor="#141033" />
            <stop offset="100%" stopColor="#07101a" />
          </linearGradient>
          <linearGradient id="moss-soil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b2f6e" />
            <stop offset="100%" stopColor="#141235" />
          </linearGradient>
          <radialGradient id="moss-dome" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.12" />
          </radialGradient>
        </defs>
        <rect width="600" height="420" fill="url(#moss-bg)" />
        <g fill="#e0e7ff" opacity="0.62">
          <circle cx="60" cy="52" r="1.6" />
          <circle cx="512" cy="48" r="1.4" />
          <circle cx="436" cy="92" r="1.1" />
          <circle cx="130" cy="112" r="1.2" />
          <circle cx="554" cy="146" r="1.3" />
          <circle cx="246" cy="42" r="1.1" />
        </g>
        {/* orbiting ring */}
        <ellipse cx="300" cy="230" rx="218" ry="62" fill="none" stroke="#34d399" strokeOpacity="0.25" strokeWidth="1.6" strokeDasharray="4 9" className="moss-ring" />
        {/* meteors */}
        <g className="moss-meteor m1">
          <line x1="470" y1="40" x2="526" y2="88" stroke="#fb7185" strokeWidth="2.4" opacity="0.7" />
          <circle cx="466" cy="36" r="7" fill="#fdba74" />
          <circle cx="466" cy="36" r="15" fill="#fb7185" opacity="0.28" />
        </g>
        <g className="moss-meteor m2">
          <line x1="112" y1="88" x2="160" y2="128" stroke="#fb7185" strokeWidth="2" opacity="0.55" />
          <circle cx="108" cy="84" r="5" fill="#fda4af" />
        </g>
        <g className="moss-meteor m3">
          <line x1="548" y1="206" x2="592" y2="244" stroke="#34d399" strokeWidth="2" opacity="0.55" />
          <circle cx="544" cy="202" r="4.6" fill="#6ee7b7" />
        </g>
        {/* floating moss planetoid */}
        <g className="moss-island">
          <path d="M170 208 230 176 372 176 432 208 402 252 300 276 198 252Z" fill="#34d399" />
          <path d="M198 252 300 276 402 252 380 312 300 352 220 312Z" fill="url(#moss-soil)" />
          <path d="M244 318 300 348 356 318 326 360 300 374 274 360Z" fill="#18143c" />
          {/* grass blocks */}
          <path d="M170 208 230 176 372 176 432 208 404 224 300 244 196 224Z" fill="#6ee7b7" opacity="0.75" />
          {/* greenhouse dome */}
          <path d="M270 188 A30 30 0 0 1 330 188 Z" fill="url(#moss-dome)" stroke="#a7f3d0" strokeWidth="2" />
          <rect x="268" y="188" width="64" height="8" rx="2" fill="#0f766e" />
          <circle cx="300" cy="176" r="6" fill="#fef3c7" className="moss-glow" />
          {/* sprouts */}
          <g className="moss-sprout s1">
            <path d="M228 204 v-24" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            <path d="M228 190 c-12 -4 -16 -14 -4 -16 8 -1 8 10 4 16Z" fill="#34d399" />
            <path d="M228 186 c10 -5 16 -13 5 -16 -7 -2 -8 9 -5 16Z" fill="#a7f3d0" />
          </g>
          <g className="moss-sprout s2">
            <path d="M378 202 v-20" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            <path d="M378 190 c-10 -3 -13 -12 -3 -13 6 -1 6 8 3 13Z" fill="#6ee7b7" />
            <circle cx="378" cy="178" r="5" fill="#fb7185" />
          </g>
          <g className="moss-sprout s3">
            <path d="M336 240 v-16" stroke="#10b981" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="336" cy="220" r="5" fill="#fde68a" />
          </g>
          {/* craters */}
          <ellipse cx="270" cy="232" rx="16" ry="6" fill="#0f172a" opacity="0.35" />
          <ellipse cx="356" cy="222" rx="12" ry="5" fill="#0f172a" opacity="0.3" />
        </g>
        <text x="64" y="372" className="art-hud" fill="#a7f3d0">MOSS &amp; METEOR // SOIL SIM</text>
        <text x="536" y="54" textAnchor="end" className="art-hud" fill="#fb7185">WORLD 03</text>
      </svg>
    );
  }

  // paper moon
  return (
    <svg className={`world-art-svg art-paper${compact ? ' is-compact' : ''}`} viewBox="0 0 600 420" preserveAspectRatio={compact ? 'xMidYMid meet' : 'xMidYMid slice'} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="paper-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e0d29" />
          <stop offset="55%" stopColor="#2a1033" />
          <stop offset="100%" stopColor="#110a24" />
        </linearGradient>
        <linearGradient id="paper-moon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fda4af" />
        </linearGradient>
        <linearGradient id="paper-hill-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
        <linearGradient id="paper-hill-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>
      <rect width="600" height="420" fill="url(#paper-bg)" />
      {/* constellation */}
      <g stroke="#fef3c7" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 6" fill="none">
        <path d="M84 74 142 52 196 90 252 68" />
        <path d="M462 88 514 58 552 104" />
      </g>
      <g fill="#fde68a">
        <path d="M84 68 90 76 84 84 78 76Z" />
        <path d="M142 46 148 54 142 62 136 54Z" />
        <path d="M196 84 202 92 196 100 190 92Z" />
        <path d="M514 52 520 60 514 68 508 60Z" />
      </g>
      {/* folded crescent moon */}
      <g className="paper-moon">
        <path d="M318 58 404 122 372 210 292 244 228 198 262 118Z" fill="url(#paper-moon)" />
        <path d="M318 58 372 210 292 244 318 152Z" fill="#fb7185" opacity="0.4" />
        <path d="M228 198 262 118 318 152 292 244Z" fill="#fff7ed" opacity="0.24" />
        <path d="M318 58 404 122 356 132 318 108Z" fill="#ffffff" opacity="0.26" />
      </g>
      {/* origami bird */}
      <g className="paper-bird">
        <path d="M90 172 136 146 154 174 116 186Z" fill="#fda4af" />
        <path d="M136 146 170 128 154 174Z" fill="#fef3c7" />
        <path d="M116 186 134 206 154 174Z" fill="#fb7185" />
      </g>
      {/* paper hills */}
      <path d="M0 330 130 248 250 322 360 264 480 330 600 274 600 420 0 420Z" fill="url(#paper-hill-b)" opacity="0.85" />
      <path d="M0 364 118 308 240 358 356 300 492 362 600 320 600 420 0 420Z" fill="url(#paper-hill-a)" />
      <path d="M0 388 156 350 300 388 448 344 600 384 600 420 0 420Z" fill="#1e0d29" />
      {/* crease lines */}
      <g stroke="#fff7ed" strokeOpacity="0.3" strokeWidth="1.4">
        <line x1="130" y1="248" x2="170" y2="330" />
        <line x1="360" y1="264" x2="326" y2="344" />
        <line x1="118" y1="308" x2="152" y2="374" />
      </g>
      {/* paper fox on hill */}
      <g className="paper-fox">
        <path d="M284 330 306 304 332 316 348 300 358 322 344 342 306 346Z" fill="#fef3c7" />
        <path d="M348 300 364 286 358 322Z" fill="#fb7185" />
        <path d="M332 316 358 322 344 342Z" fill="#fda4af" />
        <circle cx="354" cy="304" r="2.2" fill="#1e0d29" />
        <path d="M284 330 300 316 304 340Z" fill="#fb7185" />
        <circle cx="306" cy="346" r="12" fill="#fde68a" opacity="0.28" />
        <circle cx="306" cy="346" r="4.5" fill="#fde68a" className="paper-ember" />
      </g>
      <text x="64" y="54" className="art-hud" fill="#fecdd3">PAPER MOON // SEVEN TABLEAUX</text>
      <text x="536" y="372" textAnchor="end" className="art-hud" fill="#fde68a">WORLD 04</text>
    </svg>
  );
}
