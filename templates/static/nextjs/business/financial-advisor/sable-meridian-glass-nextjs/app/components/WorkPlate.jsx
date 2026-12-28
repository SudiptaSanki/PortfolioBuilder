// Abstract product stills for the six fictional case studies.
// Pure SVG, no text and no external assets, so every plate stays crisp and
// self-contained on static hosting. Decorative: hidden from assistive tech.

export default function WorkPlate({ variant }) {
  const id = `p-${variant}`;

  if (variant === 'timeline') {
    return (
      <svg className="plate-svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0B1B17" />
            <stop offset="1" stopColor="#113229" />
          </linearGradient>
          <linearGradient id={`${id}-hi`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2DD4BF" />
            <stop offset="1" stopColor="#E2C78E" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#${id}-bg)`} />
        <circle cx="560" cy="40" r="150" fill="#2DD4BF" opacity="0.08" />
        <rect x="40" y="36" width="150" height="14" rx="7" fill="#F2F6F4" opacity="0.55" />
        <rect x="40" y="60" width="84" height="8" rx="4" fill="#94A8A2" opacity="0.6" />
        <line x1="64" y1="126" x2="64" y2="338" stroke="#F2F6F4" strokeOpacity="0.18" strokeWidth="1.5" />
        {/* row 1 */}
        <circle cx="64" cy="126" r="7" fill="#2DD4BF" />
        <rect x="96" y="112" width="200" height="13" rx="6.5" fill="#F2F6F4" opacity="0.82" />
        <rect x="96" y="134" width="120" height="8" rx="4" fill="#94A8A2" opacity="0.55" />
        <rect x="486" y="112" width="114" height="30" rx="15" fill="#2DD4BF" opacity="0.2" stroke="#2DD4BF" strokeOpacity="0.65" />
        <circle cx="506" cy="127" r="5" fill="#2DD4BF" />
        {/* highlighted row */}
        <rect x="40" y="184" width="560" height="72" rx="16" fill="#0A1714" stroke={`url(#${id}-hi)`} strokeWidth="1.5" />
        <circle cx="64" cy="220" r="9" fill="none" stroke="#E2C78E" strokeWidth="2.5" />
        <circle cx="64" cy="220" r="3.5" fill="#E2C78E" />
        <rect x="96" y="203" width="240" height="14" rx="7" fill="#F2F6F4" opacity="0.92" />
        <rect x="96" y="226" width="330" height="9" rx="4.5" fill="#94A8A2" opacity="0.65" />
        <rect x="96" y="240" width="90" height="4" rx="2" fill="#2DD4BF" />
        <circle cx="186" cy="242" r="3.5" fill="#2DD4BF" />
        <rect x="486" y="205" width="88" height="30" rx="15" fill="#E2C78E" opacity="0.92" />
        <rect x="504" y="217" width="52" height="6" rx="3" fill="#07110F" />
        {/* row 3 */}
        <circle cx="64" cy="296" r="7" fill="#94A8A2" opacity="0.75" />
        <rect x="96" y="282" width="170" height="13" rx="6.5" fill="#F2F6F4" opacity="0.6" />
        <rect x="96" y="304" width="140" height="8" rx="4" fill="#94A8A2" opacity="0.45" />
        <rect x="486" y="282" width="114" height="30" rx="15" fill="#F2F6F4" opacity="0.07" />
        {/* row 4 */}
        <circle cx="64" cy="356" r="7" fill="#94A8A2" opacity="0.45" />
        <rect x="96" y="346" width="190" height="13" rx="6.5" fill="#F2F6F4" opacity="0.38" />
        <rect x="486" y="342" width="114" height="30" rx="15" fill="#F2F6F4" opacity="0.05" />
      </svg>
    );
  }

  if (variant === 'depth') {
    const rows = [0, 1, 2, 3, 4, 5];
    return (
      <svg className="plate-svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0A1A17" />
            <stop offset="1" stopColor="#0E2A24" />
          </linearGradient>
          <linearGradient id={`${id}-ask`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E2C78E" stopOpacity="0.85" />
            <stop offset="1" stopColor="#E2C78E" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id={`${id}-bid`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2DD4BF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#2DD4BF" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#${id}-bg)`} />
        <rect x="40" y="32" width="130" height="12" rx="6" fill="#F2F6F4" opacity="0.6" />
        <rect x="40" y="54" width="70" height="8" rx="4" fill="#94A8A2" opacity="0.5" />
        <rect x="510" y="34" width="90" height="26" rx="13" fill="#2DD4BF" opacity="0.16" stroke="#2DD4BF" strokeOpacity="0.5" />
        <line x1="320" y1="86" x2="320" y2="368" stroke="#F2F6F4" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="40" y1="86" x2="600" y2="86" stroke="#F2F6F4" strokeOpacity="0.12" />
        {rows.map((r) => {
          const y = 104 + r * 42;
          const askW = [110, 180, 86, 230, 140, 70][r];
          const bidW = [86, 150, 210, 118, 170, 96][r];
          return (
            <g key={r}>
              <rect x="40" y={y} width="560" height="1" fill="#F2F6F4" opacity="0.06" />
              <rect x={312 - askW} y={y + 8} width={askW} height="24" rx="6" fill={`url(#${id}-ask)`} opacity={0.9 - r * 0.08} />
              <rect x="328" y={y + 8} width={bidW} height="24" rx="6" fill={`url(#${id}-bid)`} opacity={0.95 - r * 0.08} />
              <rect x="44" y={y + 16} width="46" height="7" rx="3.5" fill="#F2F6F4" opacity={0.42 - r * 0.04} />
              <rect x="548" y={y + 16} width="46" height="7" rx="3.5" fill="#F2F6F4" opacity={0.42 - r * 0.04} />
            </g>
          );
        })}
        <rect x="232" y="356" width="80" height="28" rx="14" fill="#F2F6F4" />
        <rect x="250" y="367" width="44" height="6" rx="3" fill="#07110F" />
      </svg>
    );
  }

  if (variant === 'swatches') {
    const swatches = [
      { x: 40, y: 96, fill: '#2DD4BF' },
      { x: 180, y: 96, fill: '#E2C78E' },
      { x: 320, y: 96, fill: '#F2F6F4' },
      { x: 460, y: 96, fill: '#0E5C50' },
      { x: 40, y: 236, fill: '#94A8A2' },
      { x: 180, y: 236, fill: '#123B33' },
      { x: 320, y: 236, fill: '#1A7F70' },
      { x: 460, y: 236, fill: '#C9A96B' },
    ];
    return (
      <svg className="plate-svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0B1A18" />
            <stop offset="1" stopColor="#102B26" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#${id}-bg)`} />
        <rect x="40" y="30" width="140" height="12" rx="6" fill="#F2F6F4" opacity="0.6" />
        <rect x="40" y="52" width="76" height="8" rx="4" fill="#94A8A2" opacity="0.5" />
        {swatches.map((s, i) => (
          <g key={i}>
            <rect x={s.x} y={s.y} width="124" height="116" rx="18" fill={s.fill} />
            <rect x={s.x + 14} y={s.y + 86} width="52" height="7" rx="3.5" fill="#07110F" opacity="0.5" />
            <rect x={s.x + 14} y={s.y + 100} width="32" height="6" rx="3" fill="#07110F" opacity="0.32" />
          </g>
        ))}
        <rect x="40" y="370" width="250" height="1" fill="#F2F6F4" opacity="0.14" />
        <rect x="40" y="380" width="170" height="6" rx="3" fill="#94A8A2" opacity="0.45" />
        <rect x="460" y="370" width="140" height="1" fill="#F2F6F4" opacity="0.14" />
        <rect x="548" y="380" width="52" height="6" rx="3" fill="#2DD4BF" opacity="0.8" />
      </svg>
    );
  }

  if (variant === 'invoice') {
    return (
      <svg className="plate-svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0A1916" />
            <stop offset="1" stopColor="#123128" />
          </linearGradient>
          <linearGradient id={`${id}-sheet`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EEF4F1" />
            <stop offset="1" stopColor="#D9E5E0" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#${id}-bg)`} />
        <ellipse cx="320" cy="380" rx="230" ry="26" fill="#020807" opacity="0.55" />
        <g transform="rotate(-3 320 200)">
          <rect x="150" y="44" width="340" height="336" rx="14" fill={`url(#${id}-sheet)`} />
          <rect x="180" y="76" width="104" height="14" rx="7" fill="#07110F" opacity="0.82" />
          <rect x="180" y="100" width="64" height="7" rx="3.5" fill="#07110F" opacity="0.4" />
          <rect x="392" y="76" width="70" height="10" rx="5" fill="#07110F" opacity="0.45" />
          {[138, 166, 194].map((y, i) => (
            <g key={y}>
              <rect x="180" y={y} width={[150, 118, 136][i]} height="9" rx="4.5" fill="#07110F" opacity="0.5" />
              <rect x="416" y={y} width="46" height="9" rx="4.5" fill="#07110F" opacity="0.42" />
            </g>
          ))}
          <rect x="176" y="228" width="288" height="44" rx="10" fill="#E2C78E" opacity="0.9" />
          <rect x="192" y="244" width="96" height="10" rx="5" fill="#07110F" opacity="0.75" />
          <rect x="418" y="242" width="34" height="12" rx="6" fill="#07110F" opacity="0.82" />
          <rect x="180" y="292" width="200" height="6" rx="3" fill="#07110F" opacity="0.28" />
          <rect x="180" y="306" width="150" height="6" rx="3" fill="#07110F" opacity="0.22" />
          <rect x="180" y="334" width="86" height="22" rx="11" fill="#2DD4BF" />
          <circle cx="428" cy="338" r="22" fill="none" stroke="#07110F" strokeOpacity="0.55" strokeWidth="2" />
          <path d="M418 338 l7 7 l14 -15" fill="none" stroke="#07110F" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    );
  }

  if (variant === 'curve') {
    return (
      <svg className="plate-svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0A1A17" />
            <stop offset="1" stopColor="#0F2C25" />
          </linearGradient>
          <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2DD4BF" stopOpacity="0.32" />
            <stop offset="1" stopColor="#2DD4BF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#${id}-bg)`} />
        <rect x="40" y="30" width="140" height="12" rx="6" fill="#F2F6F4" opacity="0.6" />
        <rect x="430" y="30" width="170" height="28" rx="14" fill="#F2F6F4" opacity="0.07" />
        <rect x="446" y="41" width="44" height="6" rx="3" fill="#2DD4BF" />
        <rect x="502" y="41" width="44" height="6" rx="3" fill="#E2C78E" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="48" y1={108 + i * 72} x2="592" y2={108 + i * 72} stroke="#F2F6F4" strokeOpacity="0.09" />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={48 + i * 108.8} y1="96" x2={48 + i * 108.8} y2="344" stroke="#F2F6F4" strokeOpacity="0.06" />
        ))}
        <path d="M48 300 C120 268, 180 246, 252 240 S 420 190, 474 164 S 552 132, 592 128 L592 344 L48 344 Z" fill={`url(#${id}-area)`} />
        <path d="M48 318 C120 292, 192 274, 260 268 S 430 224, 480 208 S 556 186, 592 182" fill="none" stroke="#E2C78E" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" opacity="0.9" />
        <path d="M48 300 C120 268, 180 246, 252 240 S 420 190, 474 164 S 552 132, 592 128" fill="none" stroke="#2DD4BF" strokeWidth="3.5" strokeLinecap="round" />
        {[[48, 300], [160, 262], [270, 240], [380, 212], [474, 164], [592, 128]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="5.5" fill="#07110F" stroke="#2DD4BF" strokeWidth="2.5" />
        ))}
        <rect x="330" y="88" width="104" height="30" rx="10" fill="#F2F6F4" />
        <rect x="346" y="101" width="42" height="5" rx="2.5" fill="#07110F" opacity="0.7" />
        <rect x="394" y="100" width="24" height="7" rx="3.5" fill="#07110F" />
      </svg>
    );
  }

  // flow (Fernpath)
  return (
    <svg className="plate-svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1A17" />
          <stop offset="1" stopColor="#112E27" />
        </linearGradient>
        <linearGradient id={`${id}-path`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2DD4BF" />
          <stop offset="1" stopColor="#E2C78E" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#${id}-bg)`} />
      <rect x="40" y="30" width="150" height="12" rx="6" fill="#F2F6F4" opacity="0.6" />
      <rect x="40" y="52" width="78" height="8" rx="4" fill="#94A8A2" opacity="0.5" />
      <path d="M112 252 H250 C290 252, 290 180, 330 180 H430" fill="none" stroke={`url(#${id}-path)`} strokeWidth="2.5" strokeDasharray="1 9" strokeLinecap="round" />
      {/* step 1 */}
      <rect x="64" y="216" width="150" height="104" rx="16" fill="#0A1714" stroke="#2DD4BF" strokeOpacity="0.65" strokeWidth="1.5" />
      <circle cx="90" cy="246" r="12" fill="#2DD4BF" />
      <path d="M84 246 l4 4 l8 -9" fill="none" stroke="#07110F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="112" y="238" width="72" height="11" rx="5.5" fill="#F2F6F4" opacity="0.85" />
      <rect x="84" y="272" width="104" height="7" rx="3.5" fill="#94A8A2" opacity="0.55" />
      <rect x="84" y="288" width="76" height="7" rx="3.5" fill="#94A8A2" opacity="0.4" />
      {/* step 2 */}
      <rect x="248" y="132" width="160" height="104" rx="16" fill="#0C1D19" stroke="#F2F6F4" strokeOpacity="0.18" strokeWidth="1.5" />
      <circle cx="276" cy="162" r="12" fill="none" stroke="#E2C78E" strokeWidth="2.5" />
      <circle cx="276" cy="162" r="3.5" fill="#E2C78E" />
      <rect x="298" y="155" width="80" height="11" rx="5.5" fill="#F2F6F4" opacity="0.82" />
      <rect x="268" y="190" width="112" height="7" rx="3.5" fill="#94A8A2" opacity="0.55" />
      <rect x="268" y="206" width="84" height="7" rx="3.5" fill="#94A8A2" opacity="0.4" />
      {/* step 3 */}
      <rect x="432" y="96" width="160" height="104" rx="16" fill="#0D211C" stroke="#F2F6F4" strokeOpacity="0.14" strokeWidth="1.5" />
      <circle cx="460" cy="126" r="12" fill="none" stroke="#F2F6F4" strokeOpacity="0.4" strokeWidth="2.5" />
      <rect x="482" y="119" width="80" height="11" rx="5.5" fill="#F2F6F4" opacity="0.62" />
      <rect x="452" y="154" width="112" height="7" rx="3.5" fill="#94A8A2" opacity="0.5" />
      <rect x="452" y="170" width="70" height="7" rx="3.5" fill="#94A8A2" opacity="0.35" />
      <rect x="432" y="332" width="160" height="36" rx="18" fill="#F2F6F4" opacity="0.08" stroke="#F2F6F4" strokeOpacity="0.14" />
      <rect x="454" y="346" width="66" height="8" rx="4" fill="#F2F6F4" opacity="0.55" />
      <circle cx="564" cy="350" r="8" fill="#2DD4BF" opacity="0.85" />
    </svg>
  );
}
