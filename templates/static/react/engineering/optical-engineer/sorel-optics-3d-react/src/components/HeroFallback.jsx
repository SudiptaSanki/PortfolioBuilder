// Clean architectural fallback shown when WebGL is unavailable (or ?no3d).
// A front elevation of the anamorphic lens drawn in SVG — no animation needed.
export default function HeroFallback() {
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  const blades = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    return [300 + Math.cos(a) * 92, 300 + Math.sin(a) * 92];
  });
  return (
    <div className="hero-fallback" data-fallback="true">
      <svg viewBox="0 0 600 600" className="fallback-svg" role="img" aria-label="Elevation drawing of the Sorel 40mm anamorphic lens">
        <defs>
          <radialGradient id="fbBarrel" cx="42%" cy="38%" r="72%">
            <stop offset="0" stopColor="#2b333f" />
            <stop offset="0.55" stopColor="#1d232d" />
            <stop offset="1" stopColor="#12161c" />
          </radialGradient>
          <radialGradient id="fbGlass" cx="46%" cy="40%" r="64%">
            <stop offset="0" stopColor="#dff6fb" stopOpacity="0.5" />
            <stop offset="0.42" stopColor="#58C4DD" stopOpacity="0.38" />
            <stop offset="0.78" stopColor="#E8A44A" stopOpacity="0.22" />
            <stop offset="1" stopColor="#12151B" stopOpacity="0.05" />
          </radialGradient>
          <radialGradient id="fbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#58C4DD" stopOpacity="0.22" />
            <stop offset="1" stopColor="#58C4DD" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fbStreak" x1="0" x2="1">
            <stop offset="0" stopColor="#58C4DD" stopOpacity="0" />
            <stop offset="0.5" stopColor="#bfeef8" stopOpacity="0.75" />
            <stop offset="1" stopColor="#E8A44A" stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle cx="300" cy="300" r="290" fill="url(#fbGlow)" />

        {/* outer knurled ring */}
        <circle cx="300" cy="300" r="248" fill="url(#fbBarrel)" stroke="rgba(233,237,242,0.14)" strokeWidth="1.5" />
        {ticks.map((i) => {
          const a = (i / ticks.length) * Math.PI * 2;
          const r1 = 248;
          const r2 = i % 6 === 0 ? 232 : 239;
          return (
            <line
              key={i}
              x1={300 + Math.cos(a) * r1}
              y1={300 + Math.sin(a) * r1}
              x2={300 + Math.cos(a) * r2}
              y2={300 + Math.sin(a) * r2}
              stroke={i % 6 === 0 ? '#9aa4b0' : '#3b4452'}
              strokeWidth={i % 6 === 0 ? 1.6 : 1}
            />
          );
        })}

        {/* focus ring */}
        <circle cx="300" cy="300" r="206" fill="#1b212b" stroke="#E8A44A" strokeOpacity="0.55" strokeWidth="1.6" />
        <circle cx="300" cy="300" r="196" fill="none" stroke="rgba(233,237,242,0.08)" strokeWidth="1" />

        {/* barrel inner */}
        <circle cx="300" cy="300" r="168" fill="#151a22" stroke="rgba(233,237,242,0.12)" strokeWidth="1.4" />

        {/* coated glass elements */}
        <circle cx="300" cy="300" r="126" fill="url(#fbGlass)" stroke="#58C4DD" strokeOpacity="0.6" strokeWidth="1.4" />
        <circle cx="300" cy="300" r="98" fill="none" stroke="#E8A44A" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 6" />

        {/* nine-blade iris */}
        <polygon
          points={blades.map((p) => p.join(',')).join(' ')}
          fill="#0b0f15"
          stroke="#E8A44A"
          strokeOpacity="0.85"
          strokeWidth="1.6"
        />
        {blades.map((p, i) => (
          <line key={i} x1={p[0]} y1={p[1]} x2={300 + (p[0] - 300) * 0.42} y2={300 + (p[1] - 300) * 0.42} stroke="#58C4DD" strokeOpacity="0.4" strokeWidth="1" />
        ))}
        <circle cx="300" cy="300" r="36" fill="#05070a" stroke="#58C4DD" strokeOpacity="0.8" strokeWidth="1.6" />

        {/* hairlines + anamorphic streak */}
        <line x1="38" y1="300" x2="562" y2="300" stroke="rgba(233,237,242,0.07)" strokeWidth="1" />
        <line x1="300" y1="38" x2="300" y2="562" stroke="rgba(233,237,242,0.07)" strokeWidth="1" />
        <rect x="94" y="296" width="412" height="8" fill="url(#fbStreak)" opacity="0.9" />
      </svg>
    </div>
  );
}
