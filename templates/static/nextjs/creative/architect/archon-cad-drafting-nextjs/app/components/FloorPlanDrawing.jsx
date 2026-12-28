/* Ground-floor plan — Vektor Archive. Hand-authored SVG (900×600).
   Three live fixes: corridor wall shift (01), door rehang (02), stair guard (03). */

const TREADS = [392, 408, 424, 440, 456, 472, 488, 504, 520, 536];
const TOP_DIM = [
  [60, 330, '5 400'],
  [330, 660, '6 600'],
  [660, 840, '3 600'],
];
const GRID_X = [[60, 'A'], [330, 'B'], [660, 'C'], [840, 'D']];
const GRID_Y = [[60, '1'], [300, '2'], [540, '3']];

export default function FloorPlanDrawing({ applied, preview }) {
  const corridorFixed = !!applied.corridor;
  const doorFixed = !!applied.door;
  const guardFixed = !!applied.guard;
  const atriumTop = corridorFixed ? 396 : 372;
  const midY = (300 + atriumTop) / 2;

  return (
    <svg
      className="plan-svg"
      viewBox="0 0 900 600"
      preserveAspectRatio="xMidYMid meet"
      data-testid="plan-svg"
      data-corridor={corridorFixed ? 'fixed' : 'open'}
      data-door={doorFixed ? 'fixed' : 'open'}
      data-guard={guardFixed ? 'fixed' : 'open'}
      role="img"
      aria-label="Ground-floor plan of the Vektor Archive: studio, gallery, archive, lobby, corridor, atrium and stair, with three numbered check markers."
    >
      <defs>
        <pattern id="pl-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.7" fill="#282828" opacity="0.32" />
        </pattern>
        <pattern id="pl-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke="#282828" strokeWidth="0.4" opacity="0.16" />
        </pattern>
        <pattern id="pl-hatch-fine" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#282828" strokeWidth="0.5" opacity="0.26" />
        </pattern>
        <pattern id="pl-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#282828" strokeWidth="0.7" opacity="0.34" />
        </pattern>
        <pattern id="pl-court" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 14 L14 0 M-3 3 L3 -3 M11 17 L17 11" fill="none" stroke="#282828" strokeWidth="0.45" opacity="0.2" />
        </pattern>
      </defs>

      {/* ---------- floor fills ---------- */}
      <g stroke="none">
        <rect x="64" y="64" width="262" height="232" fill="url(#pl-dots)" />
        <rect x="334" y="64" width="322" height="232" fill="url(#pl-grid)" />
        <rect x="664" y="64" width="172" height="232" fill="url(#pl-dots)" />
        <rect x="64" y="304" width="192" height="232" fill="url(#pl-hatch-fine)" />
        {/* corridor: widening band when fix 01 is applied */}
        <g data-fix-part="corridor" data-state={corridorFixed ? 'fixed' : 'open'}>
          <rect x="264" y="304" width="436" height={atriumTop - 308} fill="#ECE9E0" />
          <rect x="264" y="304" width="436" height={atriumTop - 308} fill="url(#pl-dots)" />
          <rect x="700" y="304" width="136" height="64" fill="#ECE9E0" />
          <rect x="700" y="304" width="136" height="64" fill="url(#pl-dots)" />
        </g>
        <rect x="264" y={atriumTop + 4} width="432" height={536 - atriumTop - 4} fill="url(#pl-court)" />
        <rect x="704" y="376" width="132" height="160" fill="#F1EFE8" />
      </g>

      {/* ---------- furniture / context (light) ---------- */}
      <g fill="none" stroke="#282828" strokeWidth="0.8" opacity="0.55">
        <rect x="110" y="112" width="86" height="42" />
        <circle cx="153" cy="186" r="10" />
        <rect x="112" y="236" width="42" height="26" />
        <rect x="420" y="196" width="54" height="34" />
        <rect x="548" y="196" width="54" height="34" />
        <circle cx="447" cy="128" r="9" />
        <line x1="690" y1="86" x2="690" y2="270" />
        <line x1="708" y1="86" x2="708" y2="270" />
        <line x1="726" y1="86" x2="726" y2="270" />
        <line x1="744" y1="86" x2="744" y2="270" />
        <line x1="762" y1="86" x2="762" y2="270" />
        <line x1="780" y1="86" x2="780" y2="270" />
        <rect x="96" y="330" width="128" height="26" />
        {/* atrium planters */}
        <circle cx="340" cy="450" r="22" />
        <circle cx="340" cy="450" r="13" opacity="0.7" />
        <circle cx="600" cy="468" r="17" />
        <circle cx="600" cy="468" r="9" opacity="0.7" />
        <rect x="430" y="430" width="90" height="16" />
      </g>

      {/* ---------- stair treads + direction ---------- */}
      <g fill="none" stroke="#282828" strokeWidth="0.9">
        {TREADS.map((y) => <line key={y} x1="704" y1={y} x2="836" y2={y} />)}
        <line x1="816" y1="526" x2="816" y2="386" strokeWidth="1.1" />
        <path d="M811 394 L816 384 L821 394" strokeWidth="1.1" />
        <path d="M704 462 L748 462 L756 452 L764 472 L772 462 L836 462" strokeWidth="1.2" />
      </g>
      <rect x="738" y="506" width="64" height="18" fill="#F1EFE8" stroke="none" />
      <text x="770" y="519" textAnchor="middle" className="plan-text plan-text--9">STAIR</text>

      {/* ---------- walls ---------- */}
      <g fill="none" stroke="#282828" strokeWidth="9" strokeLinecap="butt">
        {/* top outer wall (window gaps thin) */}
        <line x1="64" y1="60" x2="128" y2="60" />
        <line x1="252" y1="60" x2="396" y2="60" />
        <line x1="564" y1="60" x2="696" y2="60" />
        <line x1="794" y1="60" x2="836" y2="60" />
        {/* left outer wall */}
        <line x1="60" y1="64" x2="60" y2="376" />
        <line x1="60" y1="484" x2="60" y2="536" />
        {/* right outer wall */}
        <line x1="840" y1="64" x2="840" y2="116" />
        <line x1="840" y1="234" x2="840" y2="406" />
        <line x1="840" y1="474" x2="840" y2="536" />
        {/* bottom outer wall */}
        <line x1="64" y1="540" x2="118" y2="540" />
        <line x1="192" y1="540" x2="316" y2="540" />
        <line x1="524" y1="540" x2="836" y2="540" />

        {/* studio / gallery */}
        <line x1="330" y1="64" x2="330" y2="180" />
        <line x1="330" y1="240" x2="330" y2="296" />
        {/* gallery / archive */}
        <line x1="660" y1="64" x2="660" y2="150" />
        <line x1="660" y1="210" x2="660" y2="296" />
        {/* corridor north wall — door 02 gap 460..530, archive door gap 730..790 */}
        <line x1="260" y1="300" x2="460" y2="300" />
        <line x1="530" y1="300" x2="730" y2="300" />
        <line x1="790" y1="300" x2="836" y2="300" />

        {/* lobby / atrium partition */}
        <line x1="260" y1={atriumTop} x2="260" y2="420" />
        <line x1="260" y1="480" x2="260" y2="536" />

        {/* atrium / stair wall */}
        <line x1="700" y1={atriumTop} x2="700" y2="536" />

        {/* atrium north wall — moves 24 units south with fix 01 */}
        <g data-fix-part="corridor-wall" data-state={corridorFixed ? 'fixed' : 'open'}>
          <line x1="260" y1={atriumTop} x2="700" y2={atriumTop} strokeWidth="8" />
        </g>
      </g>

      {/* ---------- windows + static doors ---------- */}
      <g fill="none" stroke="#282828" strokeWidth="1.1">
        {[[128, 252, 60], [396, 564, 60], [696, 794, 60], [316, 524, 540]].map(([a, b, y]) => (
          <g key={`${a}-${y}`}>
            <rect x={a} y={y - 5} width={b - a} height="10" fill="#F4F2EC" strokeWidth="1.2" />
            <line x1={a} y1={y} x2={b} y2={y} strokeWidth="0.8" />
          </g>
        ))}
        {[[60, 376, 484], [840, 116, 234], [840, 406, 474]].map(([x, a, b]) => (
          <g key={`${x}-${a}`}>
            <rect x={x - 5} y={a} width="10" height={b - a} fill="#F4F2EC" strokeWidth="1.2" />
            <line x1={x} y1={a} x2={x} y2={b} strokeWidth="0.8" />
          </g>
        ))}

        {/* entry door (static) */}
        <line x1="118" y1="540" x2="118" y2="468" strokeWidth="2.6" strokeLinecap="square" />
        <path d="M118 468 A72 72 0 0 1 190 540" strokeWidth="0.9" opacity="0.75" />
        {/* studio door */}
        <line x1="330" y1="180" x2="274" y2="180" strokeWidth="2.2" />
        <path d="M274 180 A56 56 0 0 0 330 236" strokeWidth="0.8" opacity="0.7" />
        {/* archive door */}
        <line x1="660" y1="150" x2="604" y2="150" strokeWidth="2.2" />
        <path d="M604 150 A56 56 0 0 1 660 206" strokeWidth="0.8" opacity="0.7" />
        <line x1="790" y1="300" x2="790" y2="242" strokeWidth="2.2" />
        <path d="M790 242 A58 58 0 0 1 732 300" strokeWidth="0.8" opacity="0.7" />
      </g>

      {/* ---------- issue 01 · corridor dimension ---------- */}
      <g data-fix-part="corridor-dim" data-state={corridorFixed ? 'fixed' : 'open'}>
        <g fill="none" stroke="#282828" strokeWidth="0.9">
          <line x1="264" y1="300" x2="298" y2="300" strokeDasharray="3 3" opacity="0.6" />
          <line x1="264" y1={atriumTop} x2="298" y2={atriumTop} strokeDasharray="3 3" opacity="0.6" />
          <line x1="290" y1="300" x2="290" y2={atriumTop} />
          <path d={`M285 ${305} L295 ${295} M285 ${atriumTop + 5} L295 ${atriumTop - 5}`} strokeWidth="1.2" />
        </g>
        <text
          x="280"
          y={midY}
          textAnchor="middle"
          transform={`rotate(-90 280 ${midY})`}
          className={`plan-dim${corridorFixed ? ' is-fixed' : ''}`}
          data-testid="corridor-dim"
          data-value={corridorFixed ? '1200' : '900'}
        >
          {corridorFixed ? '1 200' : '900'}
        </text>
      </g>

      {/* ---------- issue 02 · door swing ---------- */}
      <g data-fix-part="door" data-state={doorFixed ? 'fixed' : 'open'}>
        {!doorFixed && (
          <g fill="none" stroke="#282828">
            <line x1="530" y1="300" x2="530" y2="370" strokeWidth="2.6" strokeLinecap="square" />
            <path d="M460 300 A70 70 0 0 0 530 370" strokeWidth="1" opacity="0.8" />
            <path d="M516 342 L530 370 L502 356" strokeWidth="0.8" opacity="0.65" />
          </g>
        )}
        {doorFixed && (
          <g fill="none" stroke="#282828">
            <line x1="460" y1="300" x2="460" y2="230" strokeWidth="2.6" strokeLinecap="square" />
            <path d="M530 300 A70 70 0 0 1 460 230" strokeWidth="1" opacity="0.8" />
            <circle cx="585" cy={midY} r="48" strokeWidth="1" strokeDasharray="5 4" opacity="0.6" data-testid="door-clearance" />
          </g>
        )}
      </g>

      {/* ---------- issue 03 · stair opening guard ---------- */}
      <g data-fix-part="guard" data-state={guardFixed ? 'fixed' : 'open'}>
        <line x1="700" y1="372" x2="790" y2="372" strokeWidth="0.8" opacity="0.45" />
        {guardFixed && (
          <g fill="none" stroke="#282828">
            <line x1="700" y1="372" x2="790" y2="372" strokeWidth="2.8" />
            <path d="M700 364 V380 M730 365 V379 M760 365 V379 M790 364 V380" strokeWidth="1.4" />
            <circle cx="700" cy="372" r="2.4" fill="#282828" />
            <circle cx="790" cy="372" r="2.4" fill="#282828" />
          </g>
        )}
      </g>

      {/* ---------- preview ghosts (dashed vermilion) ---------- */}
      <g fill="none" stroke="#FA3600" strokeLinecap="square">
        {preview.corridor && !corridorFixed && (
          <g data-preview="corridor">
            <rect x="264" y="372" width="436" height="24" fill="rgba(250,54,0,0.09)" stroke="none" />
            <line x1="260" y1="396" x2="700" y2="396" strokeWidth="1.6" strokeDasharray="7 5" />
            <text x="482" y="389" textAnchor="middle" className="plan-preview-text">PREVIEW · 1 200</text>
          </g>
        )}
        {preview.door && !doorFixed && (
          <g data-preview="door">
            <line x1="460" y1="300" x2="460" y2="230" strokeWidth="2.4" strokeDasharray="6 4" />
            <path d="M530 300 A70 70 0 0 1 460 230" strokeWidth="1.2" strokeDasharray="5 4" />
          </g>
        )}
        {preview.guard && !guardFixed && (
          <g data-preview="guard">
            <line x1="700" y1="372" x2="790" y2="372" strokeWidth="2.6" strokeDasharray="6 4" />
            <path d="M700 364 V380 M730 365 V379 M760 365 V379 M790 364 V380" strokeWidth="1.3" strokeDasharray="3 3" />
          </g>
        )}
      </g>

      {/* ---------- dimensions, grid bubbles, north arrow ---------- */}
      <g fill="none" stroke="#282828" strokeWidth="0.8">
        <line x1="60" y1="42" x2="840" y2="42" />
        {TOP_DIM.map(([a, b]) => (
          <g key={a}>
            <line x1={a} y1="34" x2={a} y2="52" strokeDasharray="2 3" opacity="0.6" />
            <line x1={b} y1="34" x2={b} y2="52" strokeDasharray="2 3" opacity="0.6" />
            <path d={`M${a - 4} 46 L${a + 4} 38 M${b - 4} 46 L${b + 4} 38`} strokeWidth="1.1" />
          </g>
        ))}
        {GRID_X.map(([x, t]) => (
          <g key={`x-${x}`}>
            <circle cx={x} cy="12" r="9" fill="#F4F2EC" strokeWidth="0.9" />
            <text x={x} y="15.5" textAnchor="middle" className="plan-text plan-text--9">{t}</text>
          </g>
        ))}
        {GRID_Y.map(([y, t]) => (
          <g key={`y-${y}`}>
            <circle cx="16" cy={y} r="9" fill="#F4F2EC" strokeWidth="0.9" />
            <text x="16" y={y + 3.5} textAnchor="middle" className="plan-text plan-text--9">{t}</text>
          </g>
        ))}
        <g transform="translate(872 52)">
          <circle cx="0" cy="0" r="13" strokeWidth="0.9" />
          <path d="M0 -10 L5 7 L0 3 L-5 7 Z" fill="#282828" stroke="none" />
          <text x="0" y="-18" textAnchor="middle" className="plan-text plan-text--9">N</text>
        </g>
      </g>
      {TOP_DIM.map(([a, b, label]) => (
        <text key={`d-${a}`} x={(a + b) / 2} y="34" textAnchor="middle" className="plan-text plan-text--8">{label}</text>
      ))}

      {/* ---------- room labels ---------- */}
      <g className="plan-labels">
        <text x="195" y="146" textAnchor="middle" className="plan-text">STUDIO</text>
        <text x="195" y="160" textAnchor="middle" className="plan-text plan-text--area">18.2 M²</text>
        <text x="495" y="146" textAnchor="middle" className="plan-text">GALLERY</text>
        <text x="495" y="160" textAnchor="middle" className="plan-text plan-text--area">24.0 M²</text>
        <text x="750" y="108" textAnchor="middle" className="plan-text">ARCHIVE</text>
        <text x="750" y="122" textAnchor="middle" className="plan-text plan-text--area">12.6 M²</text>
        <text x="160" y="452" textAnchor="middle" className="plan-text">LOBBY</text>
        <text x="160" y="466" textAnchor="middle" className="plan-text plan-text--area">14.4 M²</text>
        <text x="486" y="500" textAnchor="middle" className="plan-text">ATRIUM</text>
        <text x="486" y="514" textAnchor="middle" className="plan-text plan-text--area">20.8 M²</text>
        <text x="618" y={midY + 3} textAnchor="middle" className="plan-text plan-text--8" opacity="0.7">CORRIDOR</text>
      </g>
    </svg>
  );
}
