import { useId } from 'react';

/* Hand-authored, procedural SVG project plates — one composition per project.
   Zero raster images, zero external requests, 16:10 aspect-ratio enforced by CSS (Zero-CLS). */

function fract(x) {
  return x - Math.floor(x);
}

function hash2(a, b) {
  return fract(Math.sin(a * 12.9898 + b * 78.233) * 43758.5453);
}

export default function ProjectPlate({ project, className = '' }) {
  const rawId = useId();
  const rid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const kind = project.plate.kind;
  const bg = project.plate.bg;
  const scan = `${rid}-scan`;
  const vig = `${rid}-vig`;

  return (
    <div className={`plate ${className}`.trim()} data-plate={project.id}>
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`${project.title} — generative project plate`}
      >
        <defs>
          <pattern id={scan} width="3" height="3" patternUnits="userSpaceOnUse">
            <rect width="3" height="1.15" fill="#000000" opacity="0.42" />
          </pattern>
          <radialGradient id={vig} cx="50%" cy="50%" r="72%">
            <stop offset="55%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.5" />
          </radialGradient>
          {kind === 'chroma' && (
            <>
              <radialGradient id={`${rid}-r`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ff6a58" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#ff5a4a" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#ff5a4a" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${rid}-g`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#9dffc0" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#7dffa8" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#7dffa8" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${rid}-b`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#7fa8ff" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#5b8cff" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
              </radialGradient>
            </>
          )}
          {kind === 'halide' && (
            <radialGradient id={`${rid}-h`} cx="68%" cy="48%" r="62%">
              <stop offset="0%" stopColor="#fff0d2" stopOpacity="0.98" />
              <stop offset="16%" stopColor="#ffcf8a" stopOpacity="0.9" />
              <stop offset="42%" stopColor="#ff9a4d" stopOpacity="0.42" />
              <stop offset="72%" stopColor="#c0521f" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#120b06" stopOpacity="0" />
            </radialGradient>
          )}
          {kind === 'lumen' && (
            <linearGradient id={`${rid}-l`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6cf5c2" />
              <stop offset="52%" stopColor="#d8f3c4" />
              <stop offset="100%" stopColor="#ffb35c" />
            </linearGradient>
          )}
          {kind === 'soft-error' && (
            <linearGradient id={`${rid}-se`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff5a4a" stopOpacity="0" />
              <stop offset="30%" stopColor="#ffb35c" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#5b8cff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
            </linearGradient>
          )}
          {kind === 'kiln' && (
            <radialGradient id={`${rid}-k`} cx="50%" cy="54%" r="58%">
              <stop offset="0%" stopColor="#ffe4ba" stopOpacity="0.98" />
              <stop offset="22%" stopColor="#ffb35c" stopOpacity="0.9" />
              <stop offset="52%" stopColor="#ff7a45" stopOpacity="0.5" />
              <stop offset="82%" stopColor="#7a3117" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#120c08" stopOpacity="0" />
            </radialGradient>
          )}
          {kind === 'night-signal' && (
            <>
              <linearGradient id={`${rid}-moon`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f2f0eb" stopOpacity="0.96" />
                <stop offset="55%" stopColor="#9fb9ff" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#5b8cff" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id={`${rid}-bars`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.25" />
                <stop offset="55%" stopColor="#6cf5c2" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f2f0eb" stopOpacity="0.92" />
              </linearGradient>
            </>
          )}
        </defs>

        <rect width="320" height="200" fill={bg} />

        {kind === 'chroma' && (
          <g>
            <circle cx="106" cy="104" r="98" fill={`url(#${rid}-r)`} style={{ mixBlendMode: 'screen' }} />
            <circle cx="168" cy="90" r="102" fill={`url(#${rid}-g)`} style={{ mixBlendMode: 'screen' }} />
            <circle cx="216" cy="114" r="94" fill={`url(#${rid}-b)`} style={{ mixBlendMode: 'screen' }} />
            <g fill="none" stroke="#f2f0eb" strokeOpacity="0.34" strokeWidth="0.8">
              <circle cx="164" cy="102" r="64" />
              <circle cx="164" cy="102" r="40" strokeDasharray="1.5 4" />
              <path d="M 16 102 H 304" strokeDasharray="1 5" />
              <path d="M 164 8 V 192" strokeDasharray="1 5" />
            </g>
            <rect x="140" y="98" width="48" height="8" fill="#06100e" opacity="0.55" />
            <rect x="140" y="98" width="48" height="8" fill="none" stroke="#f2f0eb" strokeOpacity="0.5" strokeWidth="0.7" />
          </g>
        )}

        {kind === 'halide' && (
          <g>
            <rect width="320" height="200" fill={`url(#${rid}-h)`} />
            <circle cx="218" cy="96" r="12" fill="#fff6e6" opacity="0.96" />
            <circle cx="218" cy="96" r="12" fill="none" stroke="#ffb35c" strokeWidth="1" strokeOpacity="0.8" />
            {[24, 38, 56, 78, 102, 128].map((r, i) => (
              <circle
                key={r}
                cx="218"
                cy="96"
                r={r}
                fill="none"
                stroke="#ffb35c"
                strokeOpacity={0.46 - i * 0.06}
                strokeWidth="0.8"
                strokeDasharray={i % 2 ? '2 4' : undefined}
              />
            ))}
            <g fill="#ffcf8a">
              {Array.from({ length: 26 }).map((_, i) => {
                const x = 24 + hash2(i, 3) * 272;
                const y = 18 + hash2(i, 7) * 164;
                return <circle key={i} cx={x} cy={y} r={0.5 + hash2(i, 11) * 0.8} opacity={0.16 + hash2(i, 13) * 0.4} />;
              })}
            </g>
            <path d="M 20 160 H 300" stroke="#ffb35c" strokeOpacity="0.22" strokeWidth="0.7" strokeDasharray="1 6" />
          </g>
        )}

        {kind === 'lumen' && (
          <g>
            {Array.from({ length: 12 }).map((_, i) => {
              const inset = 26 + Math.round((Math.sin(i * 0.9 + 0.6) + 1) * 14);
              const y = 15 + i * 15;
              const op = 0.32 + 0.55 * (0.5 + 0.5 * Math.sin(i * 0.72 + 0.4));
              return (
                <rect
                  key={i}
                  x={inset}
                  y={y}
                  width={320 - inset * 2}
                  height="8.4"
                  rx="1.4"
                  fill={`url(#${rid}-l)`}
                  opacity={op}
                />
              );
            })}
            <g stroke="#f2f0eb" strokeOpacity="0.24" strokeWidth="0.7">
              <path d="M 16 84 H 304" strokeDasharray="1 5" />
              <path d="M 16 126 H 304" strokeDasharray="1 5" />
            </g>
            <circle cx="260" cy="40" r="2" fill="#6cf5c2" />
            <circle cx="60" cy="160" r="2" fill="#ffb35c" />
          </g>
        )}

        {kind === 'understory' && (
          <g>
            <path d="M 8 144 C 62 104, 104 128, 150 106 S 250 76, 312 118" fill="none" stroke="#7dffa8" strokeOpacity="0.3" strokeWidth="0.8" />
            <path d="M 8 164 C 80 128, 128 152, 186 126 S 262 100, 312 138" fill="none" stroke="#7dffa8" strokeOpacity="0.18" strokeWidth="0.8" />
            <path d="M 8 120 C 54 78, 112 98, 158 80 S 246 52, 312 94" fill="none" stroke="#7dffa8" strokeOpacity="0.14" strokeWidth="0.8" />
            {Array.from({ length: 10 }).map((_, row) =>
              Array.from({ length: 28 }).map((_, col) => {
                const h = hash2(row + 1.3, col + 2.1);
                if (h < 0.22) return null;
                const x = 12 + col * 11 + (row % 2) * 3;
                const baseY = 104 + row * 7.2;
                const ridge = Math.sin(col * 0.34 + row * 0.2) * 16 - Math.cos(col * 0.15 + 0.7) * 12;
                const y = baseY + ridge;
                if (y < 10 || y > 192) return null;
                const r = 0.7 + h * 1.7;
                return (
                  <circle
                    key={`${row}-${col}`}
                    cx={x}
                    cy={y}
                    r={r}
                    fill={h > 0.78 ? '#c8ffe4' : '#7dffa8'}
                    opacity={0.2 + (h - 0.22) * 0.72}
                  />
                );
              })
            )}
            <path d="M 40 184 H 280" stroke="#7dffa8" strokeOpacity="0.35" strokeWidth="0.7" strokeDasharray="2 5" />
          </g>
        )}

        {kind === 'soft-error' && (
          <g>
            {Array.from({ length: 11 }).map((_, i) => {
              const h = hash2(i + 2, 5);
              const y = 14 + i * 16.5;
              const x = 14 + Math.round(hash2(i, 9) * 66);
              const w = 120 + Math.round(h * 150);
              const palette = ['#ff5a4a', '#ffb35c', '#5b8cff', '#f2f0eb'];
              const c = i === 4 ? '#0c0a10' : palette[i % 4];
              return (
                <g key={i} opacity={i === 5 ? 0.9 : 0.44 + h * 0.4}>
                  <rect x={x} y={y} width={w} height={6.5 + (i % 3) * 2} fill={c} />
                  <rect x={x + 3} y={y + 1.5} width={w * 0.42} height="2" fill="#0c0a10" opacity="0.55" />
                </g>
              );
            })}
            <rect x="186" y="78" width="118" height="12" fill="#ffb35c" opacity="0.85" />
            <rect x="192" y="92" width="112" height="12" fill="#ff5a4a" opacity="0.7" />
            <rect x="180" y="106" width="124" height="12" fill="#5b8cff" opacity="0.72" />
            <polyline
              points="12,150 34,142 48,154 66,128 84,158 102,136 122,150 140,132 162,156 182,140 200,154 224,134 246,152 270,138 292,150 308,144"
              fill="none"
              stroke={`url(#${rid}-se)`}
              strokeWidth="1.4"
            />
            <rect x="20" y="26" width="54" height="20" fill="none" stroke="#f2f0eb" strokeOpacity="0.45" strokeWidth="0.7" />
          </g>
        )}

        {kind === 'kiln' && (
          <g>
            <rect width="320" height="200" fill={`url(#${rid}-k)`} />
            <ellipse cx="160" cy="176" rx="118" ry="26" fill="#ff7a45" opacity="0.14" />
            {[14, 28, 44, 62, 82, 104, 126].map((r, i) => (
              <ellipse
                key={r}
                cx="160"
                cy="106"
                rx={r * 1.26}
                ry={r}
                fill="none"
                stroke="#ffd9a3"
                strokeOpacity={0.5 - i * 0.055}
                strokeWidth="0.8"
                strokeDasharray={i % 2 ? '3 4' : undefined}
              />
            ))}
            <g stroke="#ffe9cf" strokeOpacity="0.34" strokeWidth="0.65" fill="none">
              <path d="M 96 64 L 114 88 L 104 110 L 128 130" />
              <path d="M 214 58 L 198 86 L 214 106 L 202 132" />
              <path d="M 160 40 L 156 76 L 170 96 L 158 122 L 172 148" />
              <path d="M 62 122 L 88 116 L 102 132 L 128 128" />
              <path d="M 252 118 L 230 112 L 218 128 L 192 126" />
            </g>
            <circle cx="160" cy="104" r="7" fill="#fff1d8" opacity="0.9" />
          </g>
        )}

        {kind === 'night-signal' && (
          <g>
            <circle cx="238" cy="62" r="34" fill={`url(#${rid}-moon)`} />
            <circle cx="238" cy="62" r="43" fill="none" stroke="#5b8cff" strokeOpacity="0.3" strokeWidth="0.7" strokeDasharray="2 5" />
            {Array.from({ length: 22 }).map((_, i) => {
              const h = hash2(i + 1, 17);
              const barH = 16 + h * 108;
              const x = 16 + i * 13.2;
              return (
                <rect
                  key={i}
                  x={x}
                  y={174 - barH}
                  width="5.6"
                  height={barH}
                  rx="1"
                  fill={`url(#${rid}-bars)`}
                  opacity={0.32 + h * 0.56}
                />
              );
            })}
            <path d="M 12 174 H 308" stroke="#f2f0eb" strokeOpacity="0.35" strokeWidth="0.8" />
            <g fill="#f2f0eb">
              {Array.from({ length: 12 }).map((_, i) => (
                <circle
                  key={i}
                  cx={22 + hash2(i, 23) * 140}
                  cy={16 + hash2(i, 29) * 68}
                  r={0.6 + hash2(i, 31) * 0.8}
                  opacity={0.3 + hash2(i, 37) * 0.5}
                />
              ))}
            </g>
            <rect x="150" y="34" width="34" height="34" fill="none" stroke="#6cf5c2" strokeOpacity="0.5" strokeWidth="0.8" transform="rotate(45 167 51)" />
          </g>
        )}

        <rect width="320" height="200" fill={`url(#${scan})`} opacity="0.42" />
        <rect width="320" height="200" fill={`url(#${vig})`} />
        <rect x="0.5" y="0.5" width="319" height="199" fill="none" stroke="#f2f0eb" strokeOpacity="0.14" strokeWidth="1" />
      </svg>
    </div>
  );
}
