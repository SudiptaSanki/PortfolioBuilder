/* Kanso Living — hand-drawn SVG elevations and floorplans for the six residences.
   Pure vector line work: no photography, no image assets. */

export function Elevation({ variant }) {
  const common = (
    <g className="elev__hatch" aria-hidden="true">
      {Array.from({ length: 30 }, (_, i) => (
        <line key={i} x1={i * 22 - 6} y1="306" x2={i * 22 + 10} y2="292" />
      ))}
    </g>
  );

  if (variant === 'ridge') {
    return (
      <svg className="elev" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g className="elev__trees">
          {[[64, 0.8], [100, 1.05], [140, 0.7], [470, 0.9], [512, 1.1], [548, 0.75]].map(([x, s], i) => (
            <g key={i} transform={`translate(${x} ${286}) scale(${s})`}>
              <line x1="0" y1="0" x2="0" y2="-120" />
              <path d="M 0 -122 L -26 -78 L 26 -78 Z M 0 -98 L -34 -42 L 34 -42 Z M 0 -66 L -42 -4 L 42 -4 Z" />
            </g>
          ))}
        </g>
        <line className="elev__ground" x1="0" y1="286" x2="600" y2="268" />
        <path className="elev__roof" d="M 52 118 L 552 104 L 552 118 L 52 132 Z" />
        <line className="elev__bright" x1="52" y1="132" x2="552" y2="118" />
        {[92, 176, 260, 344, 428, 512].map((x) => (
          <line key={x} className="elev__line" x1={x} y1="132" x2={x} y2="278" />
        ))}
        <rect className="elev__glass" x="100" y="146" width="160" height="118" />
        <rect className="elev__glass elev__glass--warm" x="270" y="146" width="72" height="118" />
        <rect className="elev__glass" x="352" y="146" width="148" height="118" />
        <line className="elev__line" x1="100" y1="146" x2="100" y2="276" />
        <line className="elev__line" x1="500" y1="146" x2="500" y2="272" />
        <line className="elev__accent" x1="76" y1="266" x2="524" y2="262" />
        <g className="elev__dim"><text x="300" y="356" textAnchor="middle">16.0 m ROOF — ONE CLEARING</text></g>
        {common}
      </svg>
    );
  }

  if (variant === 'cantilever') {
    return (
      <svg className="elev" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path className="elev__line" d="M 400 358 L 520 192 L 600 152" />
        <path className="elev__mist" d="M 60 236 q 40 -16 80 0 M 330 210 q 46 -18 92 0 M 470 250 q 40 -14 80 0" />
        <path className="elev__roof" d="M 72 128 L 548 128 L 548 142 L 72 142 Z" />
        <line className="elev__bright" x1="72" y1="142" x2="548" y2="142" />
        <rect className="elev__glass" x="96" y="152" width="150" height="122" />
        <rect className="elev__glass elev__glass--warm" x="262" y="152" width="86" height="122" />
        <rect className="elev__glass" x="364" y="152" width="70" height="122" />
        {[96, 144, 192, 262, 300, 364, 400, 434].map((x) => (
          <line key={x} className="elev__line" x1={x} y1="152" x2={x} y2="274" />
        ))}
        <line className="elev__bright" x1="72" y1="274" x2="440" y2="274" />
        <line className="elev__accent" x1="370" y1="150" x2="370" y2="274" />
        <line className="elev__line" x1="418" y1="130" x2="454" y2="232" />
        <circle className="elev__accent-fill" cx="510" cy="70" r="16" />
        <g className="elev__dim"><text x="300" y="331" textAnchor="middle">4.0 m CANTILEVER OVER THE SLOPE</text></g>
      </svg>
    );
  }

  if (variant === 'atrium') {
    return (
      <svg className="elev" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path className="elev__roof" d="M 96 142 L 504 142 L 504 156 L 96 156 Z" />
        <rect className="elev__line" x="112" y="156" width="376" height="130" />
        <rect className="elev__void" x="256" y="156" width="92" height="130" />
        <line className="elev__line" x1="302" y1="286" x2="302" y2="206" />
        <circle className="elev__accent-fill" cx="302" cy="196" r="30" />
        <circle className="elev__accent" cx="302" cy="196" r="19" fill="none" />
        {[[128, 172, 44, 44], [182, 172, 44, 44], [128, 230, 44, 44], [182, 230, 44, 44]].map(([x, y, w, h], i) => (
          <rect key={i} className={`elev__glass${i === 1 ? ' elev__glass--warm' : ''}`} x={x} y={y} width={w} height={h} />
        ))}
        {[[370, 172, 44, 44], [424, 172, 44, 44], [370, 230, 44, 44], [424, 230, 44, 44]].map(([x, y, w, h], i) => (
          <rect key={i} className={`elev__glass${i === 2 ? ' elev__glass--warm' : ''}`} x={x} y={y} width={w} height={h} />
        ))}
        {[124, 138, 378, 392].map((x) => (
          <line key={x} className="elev__line" x1={x} y1="286" x2={x} y2="302" />
        ))}
        <line className="elev__accent" x1="256" y1="286" x2="348" y2="286" />
        <g className="elev__dim"><text x="300" y="331" textAnchor="middle">6 × 5 m OPEN COURTYARD — DAYLIGHT TO EVERY ROOM</text></g>
      </svg>
    );
  }

  if (variant === 'terrace') {
    return (
      <svg className="elev" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <line className="elev__bright" x1="0" y1="252" x2="600" y2="252" />
        <path className="elev__sea" d="M 0 268 q 34 -8 68 0 t 68 0 t 68 0 t 68 0 t 68 0 t 68 0 t 68 0 t 68 0 M 0 284 q 34 -8 68 0 t 68 0 t 68 0 t 68 0 t 68 0 t 68 0 t 68 0 t 68 0" />
        <path className="elev__roof" d="M 56 136 L 510 136 L 510 150 L 56 150 Z" />
        <rect className="elev__glass" x="80" y="160" width="196" height="92" />
        <rect className="elev__glass elev__glass--warm" x="286" y="160" width="82" height="92" />
        <rect className="elev__glass" x="378" y="160" width="110" height="92" />
        {[80, 130, 180, 228, 286, 330, 378, 420, 460].map((x) => (
          <line key={x} className="elev__line" x1={x} y1="160" x2={x} y2="252" />
        ))}
        <line className="elev__bright" x1="40" y1="252" x2="560" y2="252" />
        <line className="elev__accent" x1="40" y1="252" x2="560" y2="252" />
        {[44, 60, 76].map((y) => <line key={y} className="elev__line" x1="510" y1={y + 196} x2="556" y2={y + 196} />)}
        <rect className="elev__glass" x="500" y="176" width="56" height="76" />
        <line className="elev__line" x1="528" y1="176" x2="528" y2="252" />
        <circle className="elev__accent-fill" cx="98" cy="78" r="18" />
        <path className="elev__accent" d="M 455 238 l 0 14 M 455 238 q 14 -10 28 0 l 0 14" fill="none" />
        <g className="elev__dim"><text x="300" y="331" textAnchor="middle">11.0 m SEA GLASS — TERRACE STEPS TO THE BAY</text></g>
        {common}
      </svg>
    );
  }

  if (variant === 'row') {
    return (
      <svg className="elev" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path className="elev__roof" d="M 60 196 L 168 108 L 276 196 Z" />
        <path className="elev__roof" d="M 276 196 L 394 96 L 512 196 Z" />
        <line className="elev__bright" x1="60" y1="196" x2="512" y2="196" />
        <rect className="elev__line" x="86" y="198" width="160" height="94" />
        <rect className="elev__line" x="300" y="198" width="188" height="94" />
        {[102, 116, 130, 144, 158, 172, 186, 200, 214].map((x) => (
          <line key={x} className="elev__line" x1={x} y1="204" x2={x} y2="286" />
        ))}
        <rect className="elev__glass elev__glass--warm" x="318" y="208" width="72" height="52" />
        <rect className="elev__glass" x="404" y="208" width="66" height="84" />
        <line className="elev__line" x1="437" y1="208" x2="437" y2="286" />
        {[246, 274, 302, 330, 358].map((x, i) => (
          <g key={x}>
            <line className="elev__line" x1={x} y1="286" x2={x} y2="222" />
            <circle className={`elev__lantern${i === 1 ? ' is-on' : ''}`} cx={x} cy="214" r="10" />
            <line className="elev__line" x1={x - 12} y1="200" x2={x + 12} y2="200" />
          </g>
        ))}
        <circle className="elev__accent" cx="556" cy="270" r="26" fill="none" strokeDasharray="3 5" />
        <path className="elev__trees" d="M 540 286 q 6 -30 18 -34 q 12 4 16 34" fill="none" />
        <g className="elev__dim"><text x="300" y="331" textAnchor="middle">MACHIYA ROW — LANTERN PASSAGE TO A MOSS GARDEN</text></g>
        {common}
      </svg>
    );
  }

  // default: 'court' — Komaba Court
  return (
    <svg className="elev" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <line className="elev__ground" x1="0" y1="292" x2="600" y2="292" />
      <path className="elev__roof" d="M 62 118 L 538 118 L 538 131 L 62 131 Z" />
      <line className="elev__bright" x1="62" y1="131" x2="538" y2="131" />
      {[64, 86, 108, 130, 152, 174, 196, 218, 240, 262, 284, 306, 328, 350, 372, 394, 416, 438, 460, 482, 504, 526].map((x) => (
        <line key={x} className="elev__soffit" x1={x} y1="131" x2={x} y2="140" />
      ))}
      {[92, 196, 300, 404, 508].map((x) => (
        <line key={x} className="elev__bright" x1={x} y1="142" x2={x} y2="272" />
      ))}
      <rect className="elev__glass" x="100" y="152" width="190" height="112" />
      <rect className="elev__glass elev__glass--warm" x="300" y="152" width="96" height="112" />
      <rect className="elev__glass" x="404" y="152" width="100" height="112" />
      {[100, 148, 196, 244, 300, 348, 404, 452, 504].map((x) => (
        <line key={x} className="elev__line" x1={x} y1="152" x2={x} y2="264" />
      ))}
      <line className="elev__accent" x1="78" y1="266" x2="522" y2="266" />
      <line className="elev__bright" x1="70" y1="272" x2="530" y2="272" />
      <g className="elev__pool">
        <path d="M 118 286 h 92 M 232 286 h 120 M 374 286 h 96" />
        <path d="M 142 300 h 70 M 250 300 h 130 M 402 300 h 60" />
        <path d="M 180 314 h 110 M 310 314 h 96" />
      </g>
      <g className="elev__tree">
        <line x1="44" y1="292" x2="44" y2="228" />
        <circle cx="44" cy="206" r="30" />
        <circle cx="26" cy="222" r="17" />
        <circle cx="62" cy="226" r="15" />
      </g>
      <circle className="elev__accent-fill" cx="512" cy="62" r="15" />
      <g className="elev__dim">
        <line className="elev__dimline" x1="70" y1="340" x2="530" y2="340" />
        <line className="elev__dimline" x1="70" y1="334" x2="70" y2="346" />
        <line className="elev__dimline" x1="530" y1="334" x2="530" y2="346" />
        <text x="300" y="358" textAnchor="middle">12.4 m ENGAWA PAVILION — 7.4 m REFLECTING POOL</text>
      </g>
      {common}
    </svg>
  );
}

export function FloorPlan({ residence }) {
  const x0 = 46;
  const y0 = 44;
  const u = 44;
  const planW = 12 * u;
  const planH = 8.1 * u;
  return (
    <svg className="plan" viewBox="0 0 640 470" role="img" aria-label={`Floorplan of ${residence.name}, ${residence.area} square metres`}>
      <defs>
        <pattern id="plan-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" className="plan__hatchline" />
        </pattern>
      </defs>
      {/* drafting grid */}
      <g className="plan__grid">
        {Array.from({ length: 14 }, (_, i) => (
          <line key={`gx${i}`} x1={x0 + i * u} y1={y0 - 10} x2={x0 + i * u} y2={y0 + planH + 10} />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`gy${i}`} x1={x0 - 10} y1={y0 + i * u} x2={x0 + planW + 10} y2={y0 + i * u} />
        ))}
      </g>
      {/* outer footprint */}
      <rect className="plan__frame" x={x0} y={y0} width={planW} height={planH} />
      {/* rooms */}
      {residence.rooms.filter((r) => r.w > 0 && r.h > 0).map((r, i) => {
        const rx = x0 + r.x * u;
        const ry = y0 + r.y * u;
        const rw = r.w * u;
        const rh = r.h * u;
        const outdoor = /Terrace|Garden|Court|Court|Engawa|Passage/i.test(r.name);
        return (
          <g key={r.name} className={`plan__room${outdoor ? ' is-outdoor' : ''}`}>
            <rect x={rx} y={ry} width={rw} height={rh} fill={outdoor ? 'url(#plan-hatch)' : 'none'} />
            <rect className="plan__room-rect" x={rx} y={ry} width={rw} height={rh} />
            <text className="plan__room-name" x={rx + 8} y={ry + 18}>{r.name.toUpperCase()}</text>
            <text className="plan__room-m2" x={rx + 8} y={ry + 31}>{r.m2} m²</text>
            {i === 0 ? <circle className="plan__door" cx={rx + rw / 2} cy={ry + rh} r="9" /> : null}
          </g>
        );
      })}
      {/* dimension lines */}
      <g className="plan__dim">
        <line x1={x0} y1={y0 + planH + 28} x2={x0 + planW} y2={y0 + planH + 28} />
        <line x1={x0} y1={y0 + planH + 22} x2={x0} y2={y0 + planH + 34} />
        <line x1={x0 + planW} y1={y0 + planH + 22} x2={x0 + planW} y2={y0 + planH + 34} />
        <path d={`M ${x0} ${y0 + planH + 28} l 8 -3 v 6 z M ${x0 + planW} ${y0 + planH + 28} l -8 -3 v 6 z`} />
        <text x={x0 + planW / 2} y={y0 + planH + 44} textAnchor="middle">12.4 m — {residence.code} · GROSS {residence.area} m²</text>
        <line x1={x0 + planW + 30} y1={y0} x2={x0 + planW + 30} y2={y0 + planH} />
        <line x1={x0 + planW + 24} y1={y0} x2={x0 + planW + 36} y2={y0} />
        <line x1={x0 + planW + 24} y1={y0 + planH} x2={x0 + planW + 36} y2={y0 + planH} />
        <text x={x0 + planW + 46} y={y0 + planH / 2} textAnchor="middle" transform={`rotate(90 ${x0 + planW + 46} ${y0 + planH / 2})`}>8.4 m</text>
      </g>
      {/* north arrow */}
      <g className="plan__north" transform="translate(600 46)">
        <circle r="17" />
        <path d="M 0 -11 L 6 8 L 0 4 L -6 8 Z" />
        <text y="-22" textAnchor="middle">N</text>
      </g>
      <text className="plan__scale" x={x0} y={454}>SCALE 1:100 · DRAWN {residence.year} · KANSO LIVING SPATIAL STUDIO</text>
    </svg>
  );
}
