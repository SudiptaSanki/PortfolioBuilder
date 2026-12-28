import { lighten, darken } from '../lib/color.js';

// Stylised top-view watch glyph used by the footer finish picker (pure SVG, no WebGL context).
export default function WatchGlyph({ cw, uid }) {
  const t = cw.three;
  const strap = t.bracelet;
  const center = t.braceletCenter;
  const bezelHi = lighten(t.bezel, 0.32);
  const caseLo = darken(t.case, 0.32);
  const dialHi = lighten(t.dial, 0.16);
  const dialLo = darken(t.dial, 0.22);
  const ticks = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const r1 = i % 3 === 0 ? 24.5 : 26.5;
    const r2 = 31.5;
    ticks.push(
      <line
        key={i}
        x1={60 + Math.sin(a) * r1}
        y1={84 - Math.cos(a) * r1}
        x2={60 + Math.sin(a) * r2}
        y2={84 - Math.cos(a) * r2}
        stroke={t.marker}
        strokeWidth={i % 3 === 0 ? 2.6 : 1.5}
        strokeLinecap="round"
        opacity="0.92"
      />
    );
  }
  return (
    <svg viewBox="0 0 120 168" className="watch-glyph" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-strap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={darken(strap, 0.32)} />
          <stop offset="0.28" stopColor={lighten(strap, 0.14)} />
          <stop offset="0.5" stopColor={center} />
          <stop offset="0.74" stopColor={strap} />
          <stop offset="1" stopColor={darken(strap, 0.36)} />
        </linearGradient>
        <linearGradient id={`${uid}-case`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor={bezelHi} />
          <stop offset="0.42" stopColor={t.case} />
          <stop offset="0.78" stopColor={darken(t.case, 0.22)} />
          <stop offset="1" stopColor={caseLo} />
        </linearGradient>
        <radialGradient id={`${uid}-bezel`} cx="0.32" cy="0.24" r="0.9">
          <stop offset="0" stopColor={bezelHi} />
          <stop offset="0.55" stopColor={t.bezel} />
          <stop offset="1" stopColor={darken(t.bezel, 0.3)} />
        </radialGradient>
        <radialGradient id={`${uid}-dial`} cx="0.36" cy="0.3" r="0.9">
          <stop offset="0" stopColor={dialHi} />
          <stop offset="0.55" stopColor={t.dial} />
          <stop offset="1" stopColor={dialLo} />
        </radialGradient>
        <radialGradient id={`${uid}-glass`} cx="0.3" cy="0.2" r="0.8">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="0.35" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* bracelet runs */}
      <rect x="40" y="3" width="40" height="38" rx="6" fill={`url(#${uid}-strap)`} />
      <rect x="40" y="127" width="40" height="38" rx="6" fill={`url(#${uid}-strap)`} />
      {[11, 19, 27, 137, 145, 153].map((y) => (
        <line key={y} x1="41" y1={y} x2="79" y2={y} stroke="#000" strokeOpacity="0.28" strokeWidth="1.1" />
      ))}
      {/* lugs */}
      <rect x="29" y="37" width="13" height="11" rx="3.5" fill={t.case} />
      <rect x="78" y="37" width="13" height="11" rx="3.5" fill={t.case} />
      <rect x="29" y="120" width="13" height="11" rx="3.5" fill={t.case} />
      <rect x="78" y="120" width="13" height="11" rx="3.5" fill={t.case} />
      {/* crown */}
      <rect x="103" y="78" width="11" height="12" rx="3.5" fill={`url(#${uid}-case)`} />
      <rect x="111" y="80.5" width="4" height="7" rx="1.6" fill={t.marker} opacity="0.8" />
      {/* case + bezel */}
      <circle cx="60" cy="84" r="47" fill={`url(#${uid}-case)`} />
      <circle cx="60" cy="84" r="43.5" fill="none" stroke={darken(t.case, 0.45)} strokeOpacity="0.55" strokeWidth="1" />
      <circle cx="60" cy="84" r="41" fill={`url(#${uid}-bezel)`} />
      <circle cx="60" cy="84" r="35.6" fill={`url(#${uid}-dial)`} />
      <circle cx="60" cy="84" r="35.6" fill="none" stroke={darken(t.dial, 0.5)} strokeOpacity="0.8" strokeWidth="1" />
      {/* open-heart aperture */}
      <circle cx="60" cy="98.5" r="9.6" fill={darken(t.dial, 0.45)} stroke={t.gear} strokeWidth="1.1" />
      <circle cx="60" cy="98.5" r="5.6" fill="none" stroke={t.gear} strokeWidth="1.2" opacity="0.9" />
      <line x1="60" y1="92.9" x2="60" y2="104.1" stroke={t.gear} strokeWidth="0.9" opacity="0.75" />
      <line x1="54.4" y1="98.5" x2="65.6" y2="98.5" stroke={t.gear} strokeWidth="0.9" opacity="0.75" />
      {ticks}
      {/* hands at 10:09:33 */}
      <g transform="rotate(304.5 60 84)">
        <line x1="60" y1="88" x2="60" y2="62" stroke={t.hand} strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <g transform="rotate(54 60 84)">
        <line x1="60" y1="88" x2="60" y2="54" stroke={t.hand} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g transform="rotate(198 60 84)">
        <line x1="60" y1="91" x2="60" y2="51" stroke={t.accent} strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="60" cy="91" r="2.4" fill={t.accent} />
      </g>
      <circle cx="60" cy="84" r="4" fill={t.marker} />
      <circle cx="60" cy="84" r="1.4" fill={t.dial} />
      {/* crystal sheen */}
      <circle cx="60" cy="84" r="40" fill={`url(#${uid}-glass)`} />
    </svg>
  );
}
