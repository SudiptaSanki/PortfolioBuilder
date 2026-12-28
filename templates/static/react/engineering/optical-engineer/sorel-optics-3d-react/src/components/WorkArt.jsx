import { useId } from 'react';

// Six procedural SVG "stills" — one per case, all drawn from gradients, arcs
// and shapes so the site ships with zero raster images.

function makeRand(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
}

const HALIDE_CRYSTALS = (() => {
  const rnd = makeRand(90210);
  const out = [];
  for (let i = 0; i < 54; i++) {
    const t = rnd();
    out.push({
      x: 96 + t * 56 + (rnd() - 0.5) * 14,
      y: 46 + (rnd() - 0.5) * 34 * (1.05 - t),
      s: 0.5 + rnd() * 1.9 * (1 - t * 0.6),
      o: 0.25 + rnd() * 0.6,
    });
  }
  return out;
})();

const SILVER_DOTS = (() => {
  const rnd = makeRand(4242);
  const out = [];
  for (let i = 0; i < 90; i++) {
    out.push({ x: rnd() * 160, y: rnd() * 100, r: 0.25 + rnd() * 0.55, o: 0.05 + rnd() * 0.22 });
  }
  return out;
})();

function Halide({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#161c26" />
          <stop offset="1" stopColor="#0c0f14" />
        </linearGradient>
        <radialGradient id={id('sun')} cx="46%" cy="42%" r="58%">
          <stop offset="0" stopColor="#ffe2b0" />
          <stop offset="0.32" stopColor="#E8A44A" />
          <stop offset="0.72" stopColor="#8a5320" />
          <stop offset="1" stopColor="#3b2712" />
        </radialGradient>
        <radialGradient id={id('halo')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#E8A44A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#E8A44A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="100" fill={`url(#${id('bg')})`} />
      <circle cx="100" cy="46" r="42" fill={`url(#${id('halo')})`} />
      <circle cx="100" cy="46" r="20" fill={`url(#${id('sun')})`} />
      <circle cx="100" cy="46" r="20" fill="none" stroke="#58C4DD" strokeOpacity="0.55" strokeWidth="0.45" />
      <circle cx="100" cy="46" r="27" fill="none" stroke="#E8A44A" strokeOpacity="0.28" strokeWidth="0.4" strokeDasharray="1 3" />
      {HALIDE_CRYSTALS.map((c, i) => (
        <rect
          key={i}
          x={c.x}
          y={c.y}
          width={c.s}
          height={c.s}
          fill={i % 5 === 0 ? '#58C4DD' : '#f3c98a'}
          opacity={c.o}
          transform={`rotate(${(i * 37) % 90} ${c.x} ${c.y})`}
        />
      ))}
      <line x1="12" y1="84" x2="148" y2="84" stroke="rgba(233,237,242,0.14)" strokeWidth="0.4" />
      <rect x="12" y="80" width="18" height="0.8" fill="#E8A44A" />
    </>
  );
}

function Orbit({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0" stopColor="#0d1218" />
          <stop offset="1" stopColor="#141b25" />
        </linearGradient>
        <radialGradient id={id('body')} cx="36%" cy="34%" r="70%">
          <stop offset="0" stopColor="#3a4452" />
          <stop offset="0.55" stopColor="#1a2029" />
          <stop offset="1" stopColor="#07090d" />
        </radialGradient>
      </defs>
      <rect width="160" height="100" fill={`url(#${id('bg')})`} />
      {[24, 36, 50, 66, 84].map((r, i) => (
        <circle
          key={r}
          cx="106"
          cy="52"
          r={r}
          fill="none"
          stroke={i % 2 === 0 ? '#58C4DD' : '#E8A44A'}
          strokeOpacity={0.5 - i * 0.075}
          strokeWidth={0.75 - i * 0.08}
          strokeDasharray={i === 3 ? '2 4' : undefined}
        />
      ))}
      <circle cx="44" cy="50" r="16" fill={`url(#${id('body')})`} stroke="#58C4DD" strokeOpacity="0.45" strokeWidth="0.55" />
      <circle cx="37" cy="43" r="2.4" fill="#bfeef8" opacity="0.32" />
      <circle cx="146" cy="44" r="2.2" fill="#E8A44A" />
      <circle cx="146" cy="44" r="6" fill="none" stroke="#E8A44A" strokeOpacity="0.4" strokeWidth="0.4" />
      <line x1="12" y1="86" x2="70" y2="86" stroke="rgba(88,196,221,0.5)" strokeWidth="0.6" />
    </>
  );
}

function Exposure({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={id('warm')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0b463" />
          <stop offset="0.55" stopColor="#c98233" />
          <stop offset="1" stopColor="#5a3717" />
        </linearGradient>
        <linearGradient id={id('cool')} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fe0f0" />
          <stop offset="0.55" stopColor="#3f97af" />
          <stop offset="1" stopColor="#143540" />
        </linearGradient>
        <radialGradient id={id('orb')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fdf4e4" />
          <stop offset="0.6" stopColor="#E8A44A" />
          <stop offset="1" stopColor="#E8A44A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="100" fill="#101419" />
      <g style={{ mixBlendMode: 'screen' }}>
        <rect x="18" y="22" width="70" height="58" fill={`url(#${id('warm')})`} opacity="0.88" />
        <rect x="54" y="16" width="82" height="62" fill={`url(#${id('cool')})`} opacity="0.82" />
      </g>
      <rect x="18" y="22" width="70" height="58" fill="none" stroke="#101419" strokeWidth="0.9" />
      <rect x="54" y="16" width="82" height="62" fill="none" stroke="#101419" strokeWidth="0.9" />
      <rect x="12.5" y="10.5" width="135" height="73" fill="none" stroke="rgba(233,237,242,0.38)" strokeWidth="0.5" />
      <circle cx="95" cy="47" r="13" fill={`url(#${id('orb')})`} opacity="0.9" />
      <line x1="12" y1="90" x2="148" y2="90" stroke="rgba(233,237,242,0.16)" strokeWidth="0.4" />
      <rect x="12" y="89.4" width="26" height="1.2" fill="#58C4DD" />
    </>
  );
}

function Aperture({ id }) {
  const pts = (radius, n, rot) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + rot;
      return `${(80 + Math.cos(a) * radius).toFixed(2)},${(50 + Math.sin(a) * radius).toFixed(2)}`;
    }).join(' ');
  const spokes = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2 + 0.35;
    return { x: 80 + Math.cos(a) * 36, y: 50 + Math.sin(a) * 36, x2: 80 + Math.cos(a) * 44, y2: 50 + Math.sin(a) * 44 };
  });
  return (
    <>
      <defs>
        <radialGradient id={id('bg')} cx="50%" cy="50%" r="70%">
          <stop offset="0" stopColor="#1c232d" />
          <stop offset="1" stopColor="#0d1015" />
        </radialGradient>
      </defs>
      <rect width="160" height="100" fill={`url(#${id('bg')})`} />
      <circle cx="80" cy="50" r="45" fill="none" stroke="rgba(233,237,242,0.18)" strokeWidth="0.45" strokeDasharray="1.5 3" />
      <circle cx="80" cy="50" r="37" fill="none" stroke="#E8A44A" strokeOpacity="0.7" strokeWidth="0.6" />
      <g style={{ mixBlendMode: 'screen' }}>
        <polygon points={pts(36, 9, 0.35)} fill="none" stroke="#58C4DD" strokeOpacity="0.75" strokeWidth="0.6" />
        <polygon points={pts(22, 9, 0.35)} fill="none" stroke="#E8A44A" strokeOpacity="0.85" strokeWidth="0.6" />
      </g>
      {spokes.map((s, i) => (
        <line key={i} x1={s.x} y1={s.y} x2={s.x2} y2={s.y2} stroke="#E8A44A" strokeOpacity="0.55" strokeWidth="0.6" />
      ))}
      <circle cx="80" cy="50" r="10.5" fill="#05070a" stroke="#58C4DD" strokeOpacity="0.9" strokeWidth="0.8" />
      <line x1="12" y1="90" x2="148" y2="90" stroke="rgba(233,237,242,0.14)" strokeWidth="0.4" />
      <rect x="122" y="89.2" width="26" height="1.6" fill="#E8A44A" />
    </>
  );
}

function Tidewater({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e141b" />
          <stop offset="0.65" stopColor="#1c2c35" />
          <stop offset="1" stopColor="#3a3a30" />
        </linearGradient>
        <linearGradient id={id('sea1')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d4b59" />
          <stop offset="1" stopColor="#10242c" />
        </linearGradient>
        <linearGradient id={id('sea2')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#132630" />
          <stop offset="1" stopColor="#0b1218" />
        </linearGradient>
        <radialGradient id={id('sun')} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe4b8" />
          <stop offset="0.5" stopColor="#E8A44A" />
          <stop offset="1" stopColor="#E8A44A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="66" fill={`url(#${id('sky')})`} />
      <circle cx="112" cy="63" r="14" fill={`url(#${id('sun')})`} opacity="0.85" />
      <circle cx="112" cy="63" r="4.2" fill="#ffdca6" />
      <rect x="0" y="64" width="160" height="36" fill={`url(#${id('sea1')})`} />
      <path d="M0 72 C 22 68, 40 76, 62 72 S 102 67, 124 73 S 148 71, 160 73 L160 100 L0 100 Z" fill={`url(#${id('sea2')})`} opacity="0.95" />
      <path d="M0 82 C 26 78, 52 85, 80 81 S 128 77, 160 83 L160 100 L0 100 Z" fill="#0b1218" opacity="0.9" />
      {[70, 76, 84, 92].map((y, i) => (
        <path
          key={y}
          d={`M${18 + i * 16} ${y} q 8 -1.4 16 0 t 16 0 t 16 0`}
          fill="none"
          stroke="#7fd9ea"
          strokeOpacity={0.42 - i * 0.08}
          strokeWidth="0.55"
        />
      ))}
      <line x1="0" y1="64" x2="160" y2="64" stroke="#E8A44A" strokeOpacity="0.75" strokeWidth="0.5" />
    </>
  );
}

function Silverprint({ id }) {
  const marks = Array.from({ length: 7 }, (_, i) => 24 + i * 9);
  return (
    <>
      <defs>
        <radialGradient id={id('vig')} cx="50%" cy="46%" r="62%">
          <stop offset="0" stopColor="#242b35" />
          <stop offset="0.7" stopColor="#141920" />
          <stop offset="1" stopColor="#0b0e13" />
        </radialGradient>
      </defs>
      <rect width="160" height="100" fill={`url(#${id('vig')})`} />
      {SILVER_DOTS.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#e9edf2" opacity={d.o} />
      ))}
      <ellipse cx="80" cy="50" rx="35" ry="38" fill="none" stroke="#d9d2c2" strokeOpacity="0.55" strokeWidth="0.7" />
      <ellipse cx="80" cy="50" rx="30" ry="33" fill="none" stroke="#d9d2c2" strokeOpacity="0.22" strokeWidth="0.4" />
      <line x1="80" y1="6" x2="80" y2="94" stroke="rgba(233,237,242,0.2)" strokeWidth="0.4" />
      <line x1="34" y1="50" x2="126" y2="50" stroke="rgba(233,237,242,0.2)" strokeWidth="0.4" />
      {marks.map((y, i) => (
        <line key={y} x1="136" y1={y} x2={i % 3 === 0 ? 149 : 143} y2={y} stroke={i % 3 === 0 ? '#E8A44A' : 'rgba(233,237,242,0.4)'} strokeWidth="0.6" />
      ))}
      <line x1="140" y1="24" x2="140" y2="78" stroke="#58C4DD" strokeOpacity="0.7" strokeWidth="0.5" />
      <circle cx="80" cy="50" r="5" fill="#0a0d12" stroke="#E8A44A" strokeOpacity="0.85" strokeWidth="0.6" />
    </>
  );
}

export default function WorkArt({ kind, className = '' }) {
  const raw = useId();
  const base = raw.replace(/[^a-zA-Z0-9]/g, '');
  const id = (n) => `so-${base}-${kind}-${n}`;
  const Comp = { halide: Halide, orbit: Orbit, exposure: Exposure, aperture: Aperture, tidewater: Tidewater, silverprint: Silverprint }[kind] || Halide;
  return (
    <svg className={`art-svg ${className}`} viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Comp id={id} />
    </svg>
  );
}
