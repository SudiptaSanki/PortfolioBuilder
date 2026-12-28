import { useId } from 'react';

// Procedural SVG knit-stitch swatches. Each motif is drawn from the garment's
// own colourway (base / highlight / shadow) so the swatch reads as wool under a
// soft side light rather than a flat pattern fill. Deterministic, no images.

const W = 320;
const H = 400;

function sinePath(cx, amp, period, phase, y0 = -18, y1 = 420, step = 8) {
  let d = '';
  for (let y = y0; y <= y1; y += step) {
    const x = cx + amp * Math.sin((y / period) * Math.PI * 2 + phase);
    d += `${y === y0 ? 'M' : 'L'}${x.toFixed(1)} ${y}`;
  }
  return d;
}

function Cable({ base, hi, lo, sheen, pid }) {
  const cols = [62, 160, 258];
  return (
    <>
      <rect width={W} height={H} fill={base} />
      {/* ground: stocking stitch */}
      <rect width={W} height={H} fill={`url(#${pid})`} />
      {/* narrow rope ribs between the cables */}
      {[111, 209, 18, 302].map((x, i) => (
        <g key={i}>
          <path
            d={sinePath(x, 4.5, 60, i % 2 ? Math.PI : 0)}
            fill="none"
            stroke={lo}
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d={sinePath(x - 1.5, 4.5, 60, i % 2 ? Math.PI : 0)}
            fill="none"
            stroke={hi}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.9"
          />
        </g>
      ))}
      {cols.map((cx, i) => {
        const a = sinePath(cx, 16, 118, 0.2);
        const b = sinePath(cx, 16, 118, Math.PI + 0.2);
        return (
          <g key={i}>
            <g transform="translate(3 4)" opacity="0.62">
              <path d={a} fill="none" stroke={lo} strokeWidth="18" strokeLinecap="round" />
              <path d={b} fill="none" stroke={lo} strokeWidth="18" strokeLinecap="round" />
            </g>
            <path d={b} fill="none" stroke={hi} strokeWidth="14" strokeLinecap="round" />
            <path
              d={b}
              fill="none"
              stroke={sheen}
              strokeWidth="3.4"
              strokeLinecap="round"
              opacity="0.42"
              transform="translate(-2.5 -1)"
            />
            <path d={a} fill="none" stroke={hi} strokeWidth="14" strokeLinecap="round" />
            <path
              d={a}
              fill="none"
              stroke={sheen}
              strokeWidth="3.4"
              strokeLinecap="round"
              opacity="0.5"
              transform="translate(-2.5 -1)"
            />
          </g>
        );
      })}
    </>
  );
}

function Rib({ base, hi, lo, sheen }) {
  const cols = [];
  for (let x = 6; x < W + 14; x += 26) cols.push(x);
  return (
    <>
      <rect width={W} height={H} fill={base} />
      {cols.map((x, i) => (
        <g key={i}>
          <rect x={x - 10 + 4} y={-12} width={19} height={H + 24} rx={9.5} fill={lo} opacity="0.7" />
          <rect x={x - 10} y={-12} width={19} height={H + 24} rx={9.5} fill={hi} />
          <rect
            x={x - 5}
            y={-12}
            width={4.6}
            height={H + 24}
            rx={2.3}
            fill={sheen}
            opacity="0.36"
          />
          {/* purl gutter */}
          <rect x={x + 14} y={-12} width={3.2} height={H + 24} rx={1.6} fill={lo} opacity="0.55" />
        </g>
      ))}
    </>
  );
}

function Moss({ base, hi, lo, sheen }) {
  const rows = [];
  for (let r = 0, y = -8; y < H + 16; y += 22, r += 1) rows.push({ y, r });
  const d = 'M -5.5 -2 Q 0 7 5.5 -2';
  return (
    <>
      <rect width={W} height={H} fill={base} />
      {rows.map(({ y, r }) =>
        Array.from({ length: 17 }, (_, c) => {
          const x = c * 20 + (r % 2 ? 10 : 0) - 4;
          return (
            <g key={`${r}-${c}`} transform={`translate(${x} ${y})`}>
              <path d={d} transform="translate(1.6 2.4)" fill="none" stroke={lo} strokeWidth="6" strokeLinecap="round" opacity="0.66" />
              <path d={d} fill="none" stroke={hi} strokeWidth="5.6" strokeLinecap="round" />
              <path d="M -4 -2.4 Q 0 4.6 4 -2.4" fill="none" stroke={sheen} strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
            </g>
          );
        })
      )}
    </>
  );
}

function Waffle({ base, hi, lo, sheen }) {
  const cells = [];
  for (let r = 0; r < 13; r += 1) {
    for (let c = 0; c < 10; c += 1) cells.push({ r, c });
  }
  return (
    <>
      <rect width={W} height={H} fill={base} />
      {cells.map(({ r, c }) => {
        const x = c * 34 - 6;
        const y = r * 34 - 8;
        const lift = (r + c) % 2 === 0 ? 0 : 0.1;
        return (
          <g key={`${r}-${c}`}>
            <rect x={x + 3} y={y + 4} width={29} height={28} rx={8} fill={lo} opacity="0.7" />
            <rect x={x} y={y} width={29} height={28} rx={8} fill={hi} opacity={0.94 - lift} />
            <rect x={x + 3} y={y + 2.4} width={23} height={4} rx={2} fill={sheen} opacity="0.3" />
            <rect x={x + 9.5} y={y + 9.5} width={10} height={9} rx={4} fill={base} opacity="0.92" />
            <rect x={x + 10.5} y={y + 10} width={8} height={2.2} rx={1.1} fill={lo} opacity="0.5" />
          </g>
        );
      })}
    </>
  );
}

export default function KnitSwatch({ stitch = 'cable', base, hi, lo, sheen = '#FFFFFF', className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const pid = `knitp-${uid}`;
  const gid = `knitg-${uid}`;
  const rid = `knitr-${uid}`;
  const vLine = `knitv-${uid}`;

  return (
    <svg
      className={`knit ${className}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={pid} width="16" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M3 2 L8 12 L13 2"
            fill="none"
            stroke={lo}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.5"
          />
          <path
            d="M3.6 1.6 L8 9.8 L12.4 1.6"
            fill="none"
            stroke={sheen}
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.28"
          />
        </pattern>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sheen} stopOpacity="0.16" />
          <stop offset="0.34" stopColor={sheen} stopOpacity="0" />
          <stop offset="0.7" stopColor={lo} stopOpacity="0" />
          <stop offset="1" stopColor={lo} stopOpacity="0.42" />
        </linearGradient>
        <radialGradient id={rid} cx="0.26" cy="0.16" r="0.78">
          <stop offset="0" stopColor={sheen} stopOpacity="0.3" />
          <stop offset="0.5" stopColor={sheen} stopOpacity="0.04" />
          <stop offset="1" stopColor={sheen} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={vLine} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={lo} stopOpacity="0.34" />
          <stop offset="0.16" stopColor={lo} stopOpacity="0" />
          <stop offset="0.84" stopColor={lo} stopOpacity="0" />
          <stop offset="1" stopColor={lo} stopOpacity="0.34" />
        </linearGradient>
      </defs>

      {stitch === 'cable' && <Cable base={base} hi={hi} lo={lo} sheen={sheen} pid={pid} />}
      {stitch === 'rib' && <Rib base={base} hi={hi} lo={lo} sheen={sheen} />}
      {stitch === 'moss' && <Moss base={base} hi={hi} lo={lo} sheen={sheen} />}
      {stitch === 'waffle' && <Waffle base={base} hi={hi} lo={lo} sheen={sheen} />}

      {/* tactile lighting: warm sheen top-left, cool shade bottom, hairline edges */}
      <rect width={W} height={H} fill={`url(#${rid})`} />
      <rect width={W} height={H} fill={`url(#${gid})`} />
      <rect width={W} height={H} fill={`url(#${vLine})`} />
    </svg>
  );
}
