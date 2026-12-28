export default function FinishArt({ edition, className = '' }) {
  const e = edition;
  const uid = e.id;
  const OUTLINE =
    'M160 34 C196 22 236 24 262 38 C286 50 298 44 302 62 C306 86 302 108 292 128 C284 150 270 168 250 168 C234 168 228 150 222 132 C216 116 204 104 184 108 C166 112 148 112 128 108 C106 104 94 118 88 136 C82 156 74 170 56 170 C38 168 26 150 20 128 C12 108 12 84 18 62 C24 42 42 48 62 38 C88 24 124 22 160 34 Z';

  return (
    <svg
      className={`finish-art ${className}`}
      viewBox="0 0 320 200"
      role="img"
      aria-label={`${e.name} finish, top view of the Vexor R1 controller`}
    >
      <defs>
        <linearGradient id={`shell-${uid}`} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor={e.shell} />
          <stop offset="1" stopColor={e.shellDark} />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="50%" cy="42%" r="60%">
          <stop offset="0" stopColor={e.accent} stopOpacity="0.22" />
          <stop offset="1" stopColor={e.accent} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`clip-${uid}`}>
          <path d={OUTLINE} />
        </clipPath>
      </defs>

      {/* soft radial bloom behind the pad */}
      <ellipse cx="160" cy="102" rx="148" ry="86" fill={`url(#glow-${uid})`} />

      {/* hairline drafting ticks */}
      <g stroke={e.accent} strokeOpacity="0.28" strokeWidth="1">
        <line x1="10" y1="100" x2="24" y2="100" />
        <line x1="296" y1="100" x2="310" y2="100" />
        <line x1="160" y1="8" x2="160" y2="18" />
      </g>

      <g transform="translate(0 12)">
        {/* shoulder bumpers */}
        <rect x="42" y="34" width="62" height="15" rx="7.5" fill={e.shellDark} stroke={e.accent} strokeOpacity="0.55" strokeWidth="1.2" />
        <rect x="216" y="34" width="62" height="15" rx="7.5" fill={e.shellDark} stroke={e.accent} strokeOpacity="0.55" strokeWidth="1.2" />

        {/* main shell */}
        <path d={OUTLINE} fill={`url(#shell-${uid})`} stroke={e.accent} strokeOpacity="0.85" strokeWidth="1.6" />

        {/* grip wraps */}
        <g clipPath={`url(#clip-${uid})`}>
          <ellipse cx="52" cy="140" rx="34" ry="34" fill={e.grip} opacity="0.72" />
          <ellipse cx="268" cy="140" rx="34" ry="34" fill={e.grip} opacity="0.72" />
          {uid === 'circuit' && (
            <g stroke={e.accent} strokeOpacity="0.38" strokeWidth="1.1" fill="none">
              <path d="M92 60 C120 42 150 46 160 58 C170 46 200 42 228 60" />
              <path d="M70 84 C96 78 110 88 128 104" />
              <path d="M250 84 C224 78 210 88 192 104" />
              <path d="M64 132 C74 152 86 158 96 150" />
              <path d="M256 132 C246 152 234 158 224 150" />
              <path d="M150 118 L170 118" />
            </g>
          )}
          {uid === 'ceramic' && (
            <path d="M20 74 C72 58 248 58 300 74 L300 56 C240 40 80 40 20 56 Z" fill="#ffffff" opacity="0.08" />
          )}
        </g>

        {/* MCU window */}
        <rect x="140" y="50" width="40" height="22" rx="6" fill={e.boardShow} stroke={e.accent} strokeWidth="1.4" />
        <g stroke="#D9A441" strokeOpacity="0.8" strokeWidth="0.9" fill="none">
          <path d="M147 56 L158 56 L162 60 L172 60" />
          <path d="M147 66 L157 66 L161 62" />
        </g>
        <rect x="155" y="57" width="12" height="8" rx="1" fill="#15171b" stroke="#8a909b" strokeWidth="0.6" />

        {/* home pill */}
        <rect x="150" y="80" width="20" height="8" rx="4" fill={e.cap} stroke={e.accent} strokeWidth="1" />
        <circle cx="160" cy="84" r="1.6" fill={e.accent} />

        {/* thumbsticks */}
        {[
          [110, 112],
          [210, 112]
        ].map(([sx, sy]) => (
          <g key={sx}>
            <circle cx={sx} cy={sy} r="26" fill={e.cap} stroke={e.accent} strokeWidth="1.4" />
            <circle cx={sx} cy={sy} r="21" fill="#14161a" stroke="#3a4049" strokeWidth="1" />
            <circle cx={sx} cy={sy} r="14" fill="none" stroke="#2c3138" strokeWidth="1.2" />
            <circle cx={sx} cy={sy} r="7" fill="none" stroke="#2c3138" strokeWidth="1.2" />
            <circle cx={sx} cy={sy} r="2.2" fill={e.accent} opacity="0.8" />
          </g>
        ))}

        {/* D-pad */}
        <g>
          <rect x="44" y="76" width="44" height="44" rx="10" fill="#14171b" stroke="#3a4049" strokeWidth="1" />
          <path d="M62 82 h8 v10 h10 v8 h-10 v10 h-8 v-10 h-10 v-8 h10 z" fill={e.cap} stroke="#4b525c" strokeWidth="1" />
          <circle cx="66" cy="98" r="3.4" fill={e.accent} />
        </g>

        {/* face buttons */}
        <g>
          <circle cx="238" cy="98" r="24" fill="#14171b" stroke="#3a4049" strokeWidth="1" />
          {[
            ['Y', 238, 83],
            ['X', 223, 98],
            ['B', 253, 98],
            ['A', 238, 113]
          ].map(([letter, bx, by]) => (
            <g key={letter}>
              <circle cx={bx} cy={by} r="8.4" fill={e.cap} stroke={e.accent} strokeOpacity="0.75" strokeWidth="1.1" />
              <text x={bx} y={by + 3.2} textAnchor="middle" fontSize="9" fontFamily="Archivo, Arial, sans-serif" fontWeight="700" fill="#e8ecf1">
                {letter}
              </text>
            </g>
          ))}
        </g>

        {/* copper seam glints along the grip edges */}
        <path d="M30 118 C34 140 44 160 56 168" fill="none" stroke={e.accent} strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M290 118 C286 140 276 160 264 168" fill="none" stroke={e.accent} strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
