/* Small hand-authored SVG figures for the three research chapters (no external assets). */
export default function ThemeFigure({ type }) {
  if (type === 'prism') {
    const cols = ['#ff4200', '#ffb000', '#c8ff00', '#65ff00', '#00e5c0', '#06b6d4', '#4d7bff', '#8b5cf6'];
    return (
      <svg viewBox="0 0 380 250" className="fig" role="img" aria-label="Dispersion fan: an incident beam enters an equilateral prism and splits into eight wavelengths across a curved spectrometer arc">
        <defs>
          <linearGradient id="fig-arc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#06B6D4" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#06B6D4" stopOpacity="0.65" />
            <stop offset="1" stopColor="#10B981" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path d="M 245 22 A 150 150 0 0 1 245 228" fill="none" stroke="url(#fig-arc)" strokeWidth="2.5" />
        {Array.from({ length: 19 }, (_, i) => {
          const a = (-58 + i * (116 / 18)) * (Math.PI / 180);
          const r1 = 150;
          const r2 = i % 3 === 0 ? 140 : 145;
          return (
            <line
              key={i}
              x1={165 + Math.cos(a) * r1}
              y1={125 + Math.sin(a) * r1}
              x2={165 + Math.cos(a) * r2}
              y2={125 + Math.sin(a) * r2}
              stroke="#7dd3fc"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
          );
        })}
        <line x1="12" y1="125" x2="96" y2="125" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="96" y1="125" x2="132" y2="108" stroke="#F8FAFC" strokeWidth="1.8" strokeOpacity="0.9" />
        <path d="M 96 125 L 126 152 L 126 82 Z" fill="rgba(125,211,252,0.12)" stroke="#A5F3FC" strokeWidth="1.8" strokeLinejoin="round" />
        {cols.map((c, i) => {
          const ang = (-30 + i * 8.6) * (Math.PI / 180);
          const x1 = 132;
          const y1 = 108;
          const x2 = 132 + Math.cos(ang) * 108;
          const y2 = 108 + Math.sin(ang) * 108;
          return <line key={c} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.92" />;
        })}
        {cols.map((c, i) => {
          const ang = (-30 + i * 8.6) * (Math.PI / 180);
          const x = 132 + Math.cos(ang) * 108;
          const y = 108 + Math.sin(ang) * 108;
          return <circle key={c + 'd'} cx={x} cy={y} r="3.4" fill={c} />;
        })}
        <text x="22" y="112" className="fig__t">θ₁ 45°</text>
        <text x="64" y="188" className="fig__t">N-BK7 · A = 60°</text>
        <text x="212" y="238" className="fig__t">δ 39.2°</text>
      </svg>
    );
  }
  if (type === 'emitters') {
    return (
      <svg viewBox="0 0 380 250" className="fig" role="img" aria-label="Two single-photon emitters coupled to a beamsplitter and a coincidence histogram showing strong antibunching">
        <rect x="20" y="38" width="132" height="76" rx="10" fill="rgba(6,182,212,0.08)" stroke="rgba(125,211,252,0.5)" strokeWidth="1.4" />
        <rect x="20" y="136" width="132" height="76" rx="10" fill="rgba(16,185,129,0.08)" stroke="rgba(110,231,183,0.5)" strokeWidth="1.4" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={44 + i * 22} y1="56" x2={44 + i * 22} y2="96" stroke="rgba(165,243,252,0.32)" strokeWidth="7" strokeLinecap="round" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={44 + i * 22} y1="154" x2={44 + i * 22} y2="194" stroke="rgba(110,231,183,0.3)" strokeWidth="7" strokeLinecap="round" />
        ))}
        <circle cx="50" cy="76" r="6.5" fill="#06B6D4" />
        <circle cx="50" cy="174" r="6.5" fill="#10B981" />
        <circle cx="50" cy="76" r="12" fill="none" stroke="#06B6D4" strokeOpacity="0.45" />
        <circle cx="50" cy="174" r="12" fill="none" stroke="#10B981" strokeOpacity="0.45" />
        <path d="M 56 80 C 110 88 150 116 168 124" fill="none" stroke="#06B6D4" strokeWidth="2" />
        <path d="M 56 170 C 110 162 150 134 168 126" fill="none" stroke="#10B981" strokeWidth="2" />
        <line x1="160" y1="100" x2="184" y2="148" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="160" y1="148" x2="184" y2="100" stroke="#F8FAFC" strokeWidth="1" strokeOpacity="0.4" strokeLinecap="round" />
        <line x1="172" y1="125" x2="248" y2="125" stroke="#F8FAFC" strokeWidth="1.4" strokeOpacity="0.6" />
        <circle cx="272" cy="125" r="7" fill="#0b1626" stroke="#7dd3fc" strokeWidth="1.6" />
        <circle cx="272" cy="125" r="2.4" fill="#7dd3fc" />
        <text x="242" y="158" className="fig__t">g⁽²⁾(0) = 0.058</text>
        {[6, 20, 34, 12, 3, 1, 0, 4, 14, 33, 21, 7].map((v, i) => (
          <rect key={i} x={286 + i * 6.6} y={208 - v * 1.7} width="4" height={v * 1.7} rx="1.2" fill={i === 6 ? '#0b1626' : i % 3 === 0 ? '#10B981' : '#06B6D4'} opacity={i === 6 ? 0.5 : 0.9} />
        ))}
        <line x1="284" y1="210" x2="368" y2="210" stroke="rgba(125,211,252,0.5)" strokeWidth="1.2" />
        <text x="294" y="226" className="fig__t">τ (ns) →</text>
        <text x="24" y="24" className="fig__t">2 emitters → beamsplitter → HBT</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 380 250" className="fig" role="img" aria-label="Metasurface cross-section: a row of varied-width nanopillars on a substrate splitting transmitted light into spectral channels">
      <line x1="26" y1="142" x2="354" y2="142" stroke="rgba(125,211,252,0.55)" strokeWidth="1.6" />
      <rect x="26" y="142" width="328" height="14" fill="rgba(125,211,252,0.1)" stroke="rgba(125,211,252,0.35)" strokeWidth="1" />
      {[38, 42, 28, 52, 64, 48, 58, 30, 44, 70, 52, 36, 60, 46, 34, 56, 40, 26, 50, 38].map((h, i) => (
        <rect key={i} x={34 + i * 16} y={142 - h} width="7.5" height={h} rx="1.4" fill={i % 4 === 0 ? '#10B981' : i % 4 === 2 ? '#06B6D4' : '#7DD3FC'} opacity={0.82} />
      ))}
      <path d="M 32 54 C 72 48 88 60 118 54 C 148 48 164 60 194 54 C 224 48 240 60 270 54 C 300 48 316 60 346 54" fill="none" stroke="#F8FAFC" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.75" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={i} x1={72 + i * 32} y1="176" x2={60 + i * 36} y2="208" stroke={['#8b5cf6', '#4d7bff', '#06b6d4', '#00e5c0', '#65ff00', '#ffb000', '#ff7a00', '#ff4200'][i]} strokeWidth="2" strokeLinecap="round" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} cx={60 + i * 36} cy="209" r="3" fill={['#8b5cf6', '#4d7bff', '#06b6d4', '#00e5c0', '#65ff00', '#ffb000', '#ff7a00', '#ff4200'][i]} />
      ))}
      <text x="30" y="30" className="fig__t">1,024 adjoint-optimised pillars</text>
      <text x="222" y="232" className="fig__t">12 channels · 60 µm</text>
    </svg>
  );
}
