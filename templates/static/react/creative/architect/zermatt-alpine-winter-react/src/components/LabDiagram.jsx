import { exposureById } from '../lib/labModel.js';

/* --------------------------------------------------------------------------
   LabDiagram — live SVG elevation section drawn from the lab inputs.
   The elevation axis spans 1,500–4,500 m; a cabin section sits on the chosen
   altitude with a roof pitched at α, a snow blanket scaled by the roof snow
   load s, a lee drift wedge when exposed, wind arrows, and the 0 °C isotherm.
   -------------------------------------------------------------------------- */

const Z_TOP = 4480;
const Z_BOT = 1500;
const Y_TOP = 58;
const Y_BOT = 386;

function zToY(z) {
  const k = Math.min(Z_TOP + 200, Math.max(Z_BOT, z));
  return Y_BOT - ((k - Z_BOT) / (Z_TOP - Z_BOT)) * (Y_BOT - Y_TOP);
}

const TICKS = [1500, 2000, 2500, 3000, 3500, 4000, 4450];

const RIDGE = [
  [58, 386], [96, 336], [136, 278], [178, 304], [226, 228],
  [268, 252], [318, 168], [364, 202], [414, 112], [462, 156],
  [514, 72], [560, 118], [606, 60], [652, 148], [698, 210], [736, 292]
];

export default function LabDiagram({ elevation, pitch, exposure, out }) {
  const exp = exposureById(exposure);
  const yS = zToY(elevation);
  const ySnow = zToY(out.snowline);
  const snowInView = out.snowline >= Z_BOT && out.snowline <= Z_TOP;

  const cx = 560;
  const half = 52;
  const available = Math.max(26, yS - 20);
  const wallH = Math.min(34, available * 0.34);
  const ridgeH = Math.min(half * Math.tan((pitch * Math.PI) / 180), available * 0.58, 82);
  const eaveY = yS - wallH;
  const ridgeY = eaveY - ridgeH;
  const T = Math.min(4 + out.roofSnow * 7, Math.max(5, ridgeH * 0.72));
  const left = cx - half;
  const right = cx + half;

  const driftW = out.drift > 0.02 ? Math.min(64, 16 + out.drift * 30) : 0;
  const driftH = out.drift > 0.02 ? Math.min(22, 5 + out.drift * 10) : 0;

  const wind = exp.id !== 'sheltered';

  const snowPath = `M ${left - T * 0.45} ${eaveY - T * 0.55} L ${cx} ${ridgeY - T * 1.1} L ${right + T * 0.45} ${eaveY - T * 0.55}`;
  const roofPath = `M ${left - 10} ${eaveY} L ${cx} ${ridgeY} L ${right + 10} ${eaveY}`;

  const labelY = Math.max(18, ridgeY - T * 1.1 - 18);

  return (
    <svg
      className="labdiag"
      viewBox="0 0 760 440"
      role="img"
      aria-label={`Elevation section: site at ${elevation} metres, roof pitch ${pitch} degrees, roof snow load ${out.roofSnow} kilonewtons per square metre, snowline at ${out.snowline} metres.`}
      data-testid="lab-diagram"
    >
      <defs>
        <linearGradient id="ldCabin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#132C44" />
          <stop offset="100%" stopColor="#0A1B2E" />
        </linearGradient>
        <marker id="ldArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1L9 5L1 9" fill="none" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* sky grid + 500 m bands */}
      {TICKS.map((z) => {
        const y = zToY(z);
        return (
          <g key={z}>
            <line x1="58" y1={y} x2="736" y2={y} stroke="rgba(148,163,184,0.16)" strokeWidth="1" strokeDasharray="2 5" />
            <text x="50" y={y + 4} textAnchor="end" className="labdiag__tick">{z.toLocaleString('en-US')}</text>
          </g>
        );
      })}
      <text x="50" y="16" textAnchor="end" className="labdiag__axislabel">METRES</text>

      {/* elevation axis */}
      <line x1="58" y1="24" x2="58" y2="386" stroke="rgba(148,163,184,0.4)" strokeWidth="1.2" />

      {/* mountain silhouette */}
      <polyline
        points={RIDGE.map(([x, y]) => `${x},${y}`).join(' ')}
        fill="rgba(56,189,248,0.055)"
        stroke="rgba(56,189,248,0.26)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* 0 °C isotherm / snowline */}
      {snowInView ? (
        <g data-testid="lab-svg-snowline">
          <line x1="58" y1={ySnow} x2="736" y2={ySnow} stroke="#38BDF8" strokeWidth="1.4" strokeDasharray="8 6" opacity="0.85" />
          <rect x="560" y={ySnow - 26} width="176" height="20" rx="3" fill="#061320" opacity="0.85" />
          <text x="730" y={ySnow - 11} textAnchor="end" className="labdiag__snowline">
            0 °C isotherm · {out.snowline.toLocaleString('en-US')} m
          </text>
        </g>
      ) : (
        <text x="730" y="372" textAnchor="end" className="labdiag__snowline">
          0 °C isotherm · {out.snowline.toLocaleString('en-US')} m (below valley floor)
        </text>
      )}

      {/* site altitude guide line */}
      <line x1="58" y1={yS} x2="460" y2={yS} stroke="rgba(56,189,248,0.55)" strokeWidth="1.2" strokeDasharray="3 4" />
      <circle cx="58" cy={yS} r="4" fill="#38BDF8" />
      <rect x="66" y={yS - 25} width="98" height="21" rx="3" fill="#061320" opacity="0.86" />
      <text x="72" y={yS - 10} className="labdiag__alt">{elevation.toLocaleString('en-US')} m</text>

      {/* wind arrows */}
      {wind ? (
        <g data-testid="lab-svg-wind" opacity="0.9">
          {[0, 1, 2].map((k) => {
            const wy = Math.max(46, ridgeY - 40) + k * 17;
            return (
              <path
                key={k}
                d={`M ${250 + k * 26} ${wy} C ${320 + k * 26} ${wy - 7}, ${390 + k * 22} ${wy + 7}, ${446 - k * 4} ${wy}`}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1.5"
                markerEnd="url(#ldArrow)"
                opacity={0.45 + k * 0.2}
              />
            );
          })}
          <text x="252" y={Math.max(46, ridgeY - 40) - 10} className="labdiag__wind">
            Ce {exp.ce.toFixed(2)} · {exp.label}
          </text>
        </g>
      ) : (
        <text x="252" y={Math.max(46, ridgeY - 40) - 10} className="labdiag__wind">
          Ce {exp.ce.toFixed(2)} · {exp.label}
        </text>
      )}

      {/* site ledge + cabin section */}
      <line x1="452" y1={yS} x2="716" y2={yS} stroke="rgba(241,245,249,0.55)" strokeWidth="2" strokeLinecap="round" />

      <g data-testid="lab-svg-cabin">
        {/* body */}
        <rect x={left + 8} y={eaveY} width={half * 2 - 16} height={Math.max(2, yS - eaveY)} fill="url(#ldCabin)" stroke="rgba(241,245,249,0.7)" strokeWidth="1.4" />
        {/* glazing slot */}
        <rect x={cx - 15} y={eaveY + Math.max(3, wallH * 0.28)} width="30" height={Math.max(4, wallH * 0.34)} fill="#38BDF8" opacity="0.65" />
        {/* roof */}
        <path d={roofPath} fill="none" stroke="#F1F5F9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {/* snow blanket */}
        <path
          d={snowPath}
          fill="none"
          stroke="#F1F5F9"
          strokeWidth={Math.max(3.2, T)}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.94"
        />
        <path d={snowPath} fill="none" stroke="#BAE6FD" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
        {/* lee drift wedge */}
        {driftW > 0 ? (
          <path
            d={`M ${right + 2} ${eaveY + 1} Q ${right + driftW * 0.55} ${eaveY - driftH} ${right + driftW} ${yS - 1} Z`}
            fill="#F1F5F9"
            opacity="0.88"
          />
        ) : null}
        {/* pitch marker */}
        <path d={`M ${left + 22} ${eaveY} L ${left + 22} ${eaveY - 22 * Math.tan((pitch * Math.PI) / 180)}`} fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
        <text x={left - 14} y={eaveY - 6} textAnchor="end" className="labdiag__pitch">α {pitch}°</text>
        {/* load label */}
        <text x={cx} y={labelY} textAnchor="middle" className="labdiag__load" data-testid="lab-svg-load">
          s = {out.roofSnow.toFixed(2)} kN/m²
        </text>
        {driftW > 0 ? (
          <text x={Math.min(728, right + driftW + 4)} y={eaveY - 4} textAnchor="end" className="labdiag__drift">
            drift +{out.drift.toFixed(2)}
          </text>
        ) : null}
      </g>

      <text x="58" y="424" className="labdiag__caption">
        SECTION A—A · SITE {elevation.toLocaleString('en-US')} M · ROOF {pitch}° · SNOW {out.roofSnow.toFixed(2)} kN/m²
      </text>
      <text x="736" y="424" textAnchor="end" className="labdiag__caption">
        ZERMATT &amp; ICE · LAB 26
      </text>
    </svg>
  );
}
