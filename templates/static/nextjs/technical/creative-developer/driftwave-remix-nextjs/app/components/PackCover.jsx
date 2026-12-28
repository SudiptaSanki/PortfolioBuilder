'use client';

// Original generative SVG cover art for the six archive releases.
// Each release gets its own composition (ridges, orbits, bloom, grid, bars, steps).

function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

function Ridges({ uid, a, b }) {
  const lines = [];
  for (let i = 0; i < 13; i++) {
    const baseY = 44 + i * 13.5;
    const amp = 7 + i * 1.5;
    let d = '';
    for (let x = 0; x <= 400; x += 8) {
      const env = Math.sin((x / 400) * Math.PI);
      const y =
        baseY +
        Math.sin(x * 0.022 + i * 0.62) * amp * (0.35 + env) +
        Math.sin(x * 0.053 - i * 0.31) * amp * 0.35 * env;
      d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)} `;
    }
    lines.push(
      <path
        key={i}
        d={d}
        fill="none"
        stroke={i % 3 === 0 ? b : a}
        strokeWidth={i === 6 ? 3.2 : 1.4}
        strokeLinecap="round"
        opacity={0.25 + (i / 12) * 0.65}
      />
    );
  }
  return (
    <g>
      <circle cx="270" cy="112" r="125" fill={`url(#${uid}-glow)`} />
      {lines}
      <rect x="24" y="30" width="52" height="4" rx="2" fill={a} opacity="0.9" />
    </g>
  );
}

function Orbits({ uid, a, b }) {
  return (
    <g>
      <circle cx="200" cy="125" r="135" fill={`url(#${uid}-glow)`} />
      {[
        [160, 56, -0.42, a, 2.2],
        [124, 42, 0.36, b, 1.8],
        [88, 28, -0.2, a, 1.4],
        [56, 18, 0.6, b, 1.4],
      ].map(([rx, ry, rot, col, w], i) => (
        <ellipse
          key={i}
          cx="200"
          cy="125"
          rx={rx}
          ry={ry}
          transform={`rotate(${(rot * 180) / Math.PI} 200 125)`}
          fill="none"
          stroke={col}
          strokeWidth={w}
          opacity={0.55 + i * 0.1}
        />
      ))}
      <circle cx="200" cy="125" r="30" fill={a} opacity="0.92" />
      <circle cx="200" cy="125" r="30" fill="none" stroke="#0d1016" strokeWidth="2" opacity="0.35" />
      <circle cx="112" cy="86" r="6" fill={b} />
      <circle cx="300" cy="150" r="4.5" fill={a} />
      <circle cx="252" cy="66" r="3.2" fill="#F0F2F5" opacity="0.9" />
    </g>
  );
}

function Bloom({ uid, a, b }) {
  return (
    <g>
      <circle cx="200" cy="125" r="120" fill={`url(#${uid}-glow)`} />
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse
          key={i}
          cx="200"
          cy="125"
          rx={20 + (i % 3) * 5}
          ry={92 - (i % 4) * 9}
          transform={`rotate(${(i * 360) / 14} 200 125)`}
          fill="none"
          stroke={i % 2 ? b : a}
          strokeWidth={i % 2 ? 1.6 : 2.3}
          opacity={0.34 + (i % 4) * 0.12}
        />
      ))}
      <circle cx="200" cy="125" r="24" fill={a} opacity="0.95" />
      <circle cx="200" cy="125" r="10" fill="#0e1117" />
      <circle cx="200" cy="125" r="5" fill={b} />
    </g>
  );
}

function Grid({ uid, a, b }) {
  const rnd = seeded(4404);
  const dots = Array.from({ length: 46 }).map((_, i) => (
    <circle key={i} cx={24 + rnd() * 352} cy={22 + rnd() * 206} r={1 + rnd() * 1.6} fill={i % 4 === 0 ? b : a} opacity={0.3 + rnd() * 0.5} />
  ));
  return (
    <g>
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 26 + 14} y1="0" x2={i * 26 + 14} y2="250" stroke="#F0F2F5" strokeWidth="0.6" opacity="0.08" />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 27 + 12} x2="400" y2={i * 27 + 12} stroke="#F0F2F5" strokeWidth="0.6" opacity="0.08" />
      ))}
      {dots}
      <polyline
        points="30,206 92,172 132,184 186,128 236,110 292,76 366,42"
        fill="none"
        stroke={`url(#${uid}-a)`}
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {[[30, 206], [132, 184], [236, 110], [366, 42]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6.5" fill="#0e1117" stroke={i % 2 ? b : a} strokeWidth="3" />
      ))}
    </g>
  );
}

function Bars({ uid, a, b }) {
  const rnd = seeded(5505);
  const bars = Array.from({ length: 30 }).map((_, i) => {
    const env = Math.sin((i / 29) * Math.PI);
    const h = 14 + env * (60 + rnd() * 82);
    return (
      <rect
        key={i}
        x={22 + i * 12.1}
        y={214 - h}
        width="6.4"
        height={h}
        rx="2.2"
        fill={i % 5 === 0 ? b : a}
        opacity={0.35 + env * 0.6}
      />
    );
  });
  return (
    <g>
      <circle cx="200" cy="140" r="128" fill={`url(#${uid}-glow)`} />
      {bars}
      <line x1="20" y1="215" x2="380" y2="215" stroke="#F0F2F5" strokeWidth="1.2" opacity="0.3" />
    </g>
  );
}

function Steps({ uid, a, b }) {
  const steps = Array.from({ length: 8 }).map((_, i) => {
    const h = 34 + i * 22;
    return (
      <g key={i}>
        <rect
          x={30 + i * 43}
          y={216 - h}
          width="33"
          height={h}
          rx="3"
          fill={i % 2 ? "none" : a}
          fillOpacity={i % 2 ? 0 : 0.28 + i * 0.06}
          stroke={i % 2 ? b : a}
          strokeWidth="1.8"
          opacity="0.9"
        />
      </g>
    );
  });
  return (
    <g>
      <circle cx="240" cy="110" r="120" fill={`url(#${uid}-glow)`} />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1="0" y1={54 + i * 32} x2="400" y2={54 + i * 32} stroke="#F0F2F5" strokeWidth="0.6" opacity="0.06" />
      ))}
      {steps}
      <line x1="30" y1="217" x2="378" y2="217" stroke="#F0F2F5" strokeWidth="1.2" opacity="0.3" />
      <circle cx="344" cy="58" r="9" fill={b} />
    </g>
  );
}

export default function PackCover({ pack, className = '' }) {
  const [a, b] = pack.accent;
  const uid = `pk-${pack.id}`;
  const art = pack.art;
  return (
    <div className={`pack-cover ${className}`} style={{ '--pk-a': a, '--pk-b': b }}>
      <svg
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`${pack.title} cover art`}
      >
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#161b25" />
            <stop offset="1" stopColor="#0c0f15" />
          </linearGradient>
          <linearGradient id={`${uid}-a`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={a} stopOpacity="0.42" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="250" fill={`url(#${uid}-bg)`} />
        {art === 'ridges' && <Ridges uid={uid} a={a} b={b} />}
        {art === 'orbits' && <Orbits uid={uid} a={a} b={b} />}
        {art === 'bloom' && <Bloom uid={uid} a={a} b={b} />}
        {art === 'grid' && <Grid uid={uid} a={a} b={b} />}
        {art === 'bars' && <Bars uid={uid} a={a} b={b} />}
        {art === 'steps' && <Steps uid={uid} a={a} b={b} />}
      </svg>
    </div>
  );
}
