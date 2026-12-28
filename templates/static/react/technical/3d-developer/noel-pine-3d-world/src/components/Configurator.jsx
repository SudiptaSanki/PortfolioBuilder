import { useMemo } from 'react';
import {
  CONFIG, DEFAULT_CONFIG, flakesFor, priceFor, summarizeConfig, configCode, euro
} from '../data/content.js';
import { Star, ArrowRight } from './Icons.jsx';

// deterministic snow specks inside the preview dome (unit disc)
const SNOW_SPECKS = (() => {
  const out = [];
  let s = 1234567;
  const rnd = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  while (out.length < 72) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * 0.9;
    out.push({ x: Math.cos(a) * r, y: Math.sin(a) * r * 0.92 - 0.05, z: rnd(), r: 0.8 + rnd() * 1.6 });
  }
  return out;
})();

function Pine({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2.4" y="-8" width="4.8" height="10" fill="#5a3620" />
      <polygon points="0,-66 -21,-24 21,-24" fill="#14532d" />
      <polygon points="0,-50 -26,-2 26,-2" fill="#0f4029" />
      <polygon points="0,-32 -30,16 30,16" fill="#14532d" />
      <polygon points="0,-66 -10,-46 10,-46" fill="#f8fafc" />
      <polygon points="0,-44 -12,-26 12,-26" fill="#f8fafc" opacity="0.94" />
      <polygon points="0,-24 -13,-6 13,-6" fill="#f8fafc" opacity="0.88" />
      <circle cx="0" cy="-68" r="2.6" fill="#f59e0b" />
    </g>
  );
}

function Cabin({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-36" y="-38" width="72" height="40" fill="#8a5630" />
      <rect x="-36" y="-38" width="72" height="6" fill="#4b2a17" />
      <polygon points="-46,-36 0,-68 46,-36" fill="#2b1710" />
      <polygon points="-42,-39 0,-64 42,-39" fill="#f1f5f9" />
      <rect x="15" y="-62" width="10" height="20" fill="#4b2a17" />
      <rect x="13" y="-65" width="14" height="5" fill="#f8fafc" />
      <rect x="-8" y="-20" width="15" height="22" fill="#991b1b" />
      <circle cx="4" cy="-9" r="1.6" fill="#f59e0b" />
      <circle cx="0" cy="-10" r="4" fill="none" stroke="#14532d" strokeWidth="2.4" />
      <rect x="-27" y="-26" width="12" height="14" fill="#fbbf24" />
      <rect x="15" y="-26" width="12" height="14" fill="#fbbf24" />
      <rect x="-30" y="-28" width="4" height="18" fill="#dc2626" />
      <rect x="-16" y="-28" width="4" height="18" fill="#dc2626" />
      <rect x="12" y="-28" width="4" height="18" fill="#dc2626" />
      <rect x="26" y="-28" width="4" height="18" fill="#dc2626" />
      <circle cx="-24" cy="-37" r="2" fill="#dc2626" />
      <circle cx="-12" cy="-37" r="2" fill="#f59e0b" />
      <circle cx="0" cy="-37" r="2" fill="#f8fafc" />
      <circle cx="12" cy="-37" r="2" fill="#f59e0b" />
      <circle cx="24" cy="-37" r="2" fill="#dc2626" />
    </g>
  );
}

function Snowman({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-12" rx="14" ry="13" fill="#f6f8fa" />
      <ellipse cx="0" cy="-31" rx="10.5" ry="10" fill="#f6f8fa" />
      <ellipse cx="0" cy="-46" rx="7.5" ry="7.5" fill="#f6f8fa" />
      <rect x="-6" y="-60" width="12" height="11" fill="#15110f" />
      <rect x="-10" y="-52" width="20" height="3.2" fill="#15110f" />
      <rect x="-6" y="-55" width="12" height="3" fill="#dc2626" />
      <ellipse cx="0" cy="-39" rx="9" ry="3.6" fill="none" stroke="#dc2626" strokeWidth="3.6" />
      <polygon points="0,-46 12,-43 0,-41" fill="#f97316" />
      <circle cx="-2.6" cy="-48" r="1.3" fill="#15110f" />
      <circle cx="2.6" cy="-48" r="1.3" fill="#15110f" />
      <circle cx="0" cy="-28" r="1.5" fill="#15110f" />
      <circle cx="0" cy="-20" r="1.5" fill="#15110f" />
      <line x1="-10" y1="-32" x2="-22" y2="-42" stroke="#4a2c1a" strokeWidth="2" strokeLinecap="round" />
      <line x1="10" y1="-32" x2="22" y2="-42" stroke="#4a2c1a" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Lantern({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="4" cy="-42" r="26" fill="url(#npGlow)" />
      <rect x="-1.6" y="-34" width="3.2" height="36" fill="#15110f" />
      <rect x="-6" y="-2" width="12" height="4" fill="#15110f" />
      <rect x="-4" y="-52" width="16" height="17" fill="#fbbf24" />
      <rect x="-4" y="-52" width="16" height="17" fill="none" stroke="#15110f" strokeWidth="2" />
      <polygon points="-7,-52 4,-62 15,-52" fill="#15110f" />
      <line x1="-2.6" y1="-34" x2="-2.6" y2="-52" stroke="#15110f" strokeWidth="1.6" />
      <line x1="10.6" y1="-34" x2="10.6" y2="-52" stroke="#15110f" strokeWidth="1.6" />
    </g>
  );
}

function Gift({ x, y, s = 1, i = 0 }) {
  const cols = [['#dc2626', '#f59e0b'], ['#f59e0b', '#991b1b'], ['#0f4029', '#dc2626']];
  const [a, b] = cols[i % 3];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-9" y="-13" width="18" height="13" fill={a} />
      <rect x="-1.6" y="-13" width="3.2" height="13" fill={b} />
      <ellipse cx="0" cy="-14" rx="4" ry="2" fill={b} />
    </g>
  );
}

function groundAt(x) {
  const t = Math.min(1, Math.abs(x - 230) / 132);
  return 302 - (1 - t * t) * 17;
}

export function GlobePreview({ cfg, season }) {
  const c = CONFIG;
  const glass = c.glass[cfg.glass];
  const ped = c.pedestals[cfg.pedestal];
  const nSpecks = Math.round(8 + (Number(cfg.snow) / 100) * 64);
  const specks = SNOW_SPECKS.slice(0, nSpecks);
  const sizeScale = cfg.size === 'petite' ? 0.93 : cfg.size === 'grande' ? 1.05 : 1;
  const night = season !== 'day';

  const scene = () => {
    if (cfg.scene === 'village') {
      return (
        <>
          <Pine x={162} y={groundAt(162)} s={0.8} />
          <Pine x={186} y={groundAt(186)} s={0.6} />
          <Pine x={294} y={groundAt(294)} s={0.86} />
          <Pine x={316} y={groundAt(316)} s={0.66} />
          <Pine x={266} y={groundAt(266) - 2} s={0.56} />
          <Cabin x={224} y={groundAt(224) + 2} s={1.02} />
          <Snowman x={196} y={groundAt(196) + 4} s={0.86} />
          <Lantern x={304} y={groundAt(304) + 4} s={0.86} />
          <Gift x={248} y={groundAt(248) + 6} s={0.9} i={0} />
          <Gift x={262} y={groundAt(262) + 7} s={0.7} i={1} />
        </>
      );
    }
    if (cfg.scene === 'ridge') {
      return (
        <>
          <Pine x={158} y={groundAt(158)} s={0.72} />
          <Pine x={190} y={groundAt(190) - 3} s={0.98} />
          <Pine x={218} y={groundAt(218)} s={0.66} />
          <Pine x={262} y={groundAt(262) - 2} s={1.04} />
          <Pine x={288} y={groundAt(288)} s={0.72} />
          <Pine x={312} y={groundAt(312)} s={0.6} />
          <Pine x={240} y={groundAt(240) + 2} s={0.52} />
          <g transform={`translate(238 ${groundAt(238) + 10})`}>
            <rect x="-16" y="-9" width="32" height="7" rx="2" fill="#dc2626" />
            <rect x="-16" y="-16" width="7" height="12" rx="2" fill="#dc2626" />
            <rect x="-19" y="-1" width="38" height="2.6" rx="1" fill="#d99a2b" />
            <rect x="-8" y="-15" width="9" height="7" fill="#f59e0b" />
          </g>
        </>
      );
    }
    if (cfg.scene === 'lantern') {
      return (
        <>
          <Pine x={158} y={groundAt(158)} s={0.68} />
          <Pine x={300} y={groundAt(300)} s={0.8} />
          <Pine x={318} y={groundAt(318)} s={0.55} />
          <Lantern x={184} y={groundAt(184) + 2} s={0.86} />
          <Lantern x={242} y={groundAt(242) + 6} s={1.02} />
          <Lantern x={290} y={groundAt(290) + 4} s={0.8} />
          <g transform={`translate(214 ${groundAt(214) + 9})`}>
            <ellipse cx="0" cy="0" rx="7" ry="2" fill="#7c8b96" />
            <ellipse cx="18" cy="2" rx="7" ry="2" fill="#7c8b96" />
            <ellipse cx="-17" cy="2" rx="7" ry="2" fill="#7c8b96" />
          </g>
        </>
      );
    }
    // workshop
    return (
      <>
        <Pine x={158} y={groundAt(158)} s={0.7} />
        <Pine x={304} y={groundAt(304)} s={0.78} />
        <g fill="#dfe9ee" opacity="0.6">
          <circle cx="242" cy="200" r="5" />
          <circle cx="250" cy="188" r="7" />
          <circle cx="262" cy="173" r="9" />
          <circle cx="276" cy="156" r="11" opacity="0.5" />
        </g>
        <Cabin x={226} y={groundAt(226) + 2} s={1.24} />
        <Lantern x={184} y={groundAt(184) + 5} s={0.74} />
        <Gift x={274} y={groundAt(274) + 6} s={0.86} i={2} />
      </>
    );
  };

  return (
    <svg
      className="globe-svg"
      viewBox="0 0 460 456"
      role="img"
      aria-label={`Preview of the ${c.sizes[cfg.size].label} snowglobe: ${c.scenes[cfg.scene].label} scene, ${glass.label} glass, ${ped.label} pedestal, ${flakesFor(cfg.snow)} flakes`}
    >
      <defs>
        <radialGradient id="npHalo" cx="50%" cy="44%" r="52%">
          <stop offset="0%" stopColor={night ? '#1d5a46' : '#bfe3ef'} stopOpacity={night ? 0.55 : 0.5} />
          <stop offset="100%" stopColor={night ? '#051a14' : '#8cc4d8'} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="npDome" cx="38%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="42%" stopColor={glass.tint} stopOpacity="0.1" />
          <stop offset="82%" stopColor={glass.tint} stopOpacity={Math.min(0.6, glass.alpha + 0.28)} />
          <stop offset="100%" stopColor={glass.rim} stopOpacity="0.72" />
        </radialGradient>
        <linearGradient id="npPed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ped.wood} />
          <stop offset="55%" stopColor={ped.wood} />
          <stop offset="100%" stopColor={ped.dark} />
        </linearGradient>
        <linearGradient id="npBrass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a87422" />
          <stop offset="45%" stopColor="#f0c063" />
          <stop offset="100%" stopColor="#a87422" />
        </linearGradient>
        <linearGradient id="npSnow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cfdfe8" />
        </linearGradient>
        <radialGradient id="npGlow">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="npShadow">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <clipPath id="npDomeClip">
          <circle cx="230" cy="196" r="130" />
        </clipPath>
      </defs>

      <circle cx="230" cy="220" r="218" fill="url(#npHalo)" />
      <ellipse cx="230" cy="402" rx="164" ry="20" fill="url(#npShadow)" />

      <g transform={`translate(230 400) scale(${sizeScale}) translate(-230 -400)`}>
        {/* snow globe interior */}
        <g clipPath="url(#npDomeClip)">
          <circle cx="230" cy="196" r="132" fill={night ? '#072a20' : '#8ec4d9'} />
          <circle cx="230" cy="196" r="132" fill="url(#npHalo)" opacity="0.8" />
          <ellipse cx="230" cy="306" rx="140" ry="44" fill="url(#npSnow)" />
          <ellipse cx="230" cy="296" rx="108" ry="24" fill="#f8fafc" />
          {scene()}
          {specks.map((p, i) => (
            <circle
              key={i}
              cx={230 + p.x * 126}
              cy={196 + p.y * 126}
              r={p.r}
              fill="#ffffff"
              opacity={0.45 + p.z * 0.5}
            />
          ))}
          <ellipse cx="230" cy="300" rx="128" ry="36" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" />
        </g>

        {/* glass */}
        <circle cx="230" cy="196" r="131" fill="url(#npDome)" stroke={glass.rim} strokeOpacity="0.5" strokeWidth="2.4" />
        <path d="M 140 152 A 130 130 0 0 1 204 80" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M 122 226 A 130 130 0 0 0 142 268" stroke="#ffffff" strokeOpacity="0.26" strokeWidth="5" strokeLinecap="round" fill="none" />
        <ellipse cx="286" cy="118" rx="20" ry="8" transform="rotate(34 286 118)" fill="#ffffff" opacity="0.22" />

        {/* finial */}
        <rect x="223" y="52" width="14" height="12" rx="3" fill="url(#npBrass)" />
        <circle cx="230" cy="48" r="10" fill="url(#npBrass)" />
        <circle cx="227" cy="45" r="3" fill="#fff7df" opacity="0.75" />

        {/* pedestal */}
        <path d="M 88 330 C 84 346 86 368 112 382 L 348 382 C 374 368 376 346 372 330 Z" fill="url(#npPed)" />
        <ellipse cx="230" cy="330" rx="143" ry="15" fill="url(#npBrass)" />
        <ellipse cx="230" cy="329" rx="131" ry="11" fill={ped.wood} />
        <ellipse cx="230" cy="329" rx="131" ry="11" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="1.5" />
        <rect x="166" y="346" width="128" height="23" rx="3.5" fill="url(#npBrass)" stroke="#7a5418" strokeWidth="1" />
        <text x="230" y="361.5" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="12" letterSpacing="2.2" fill="#2c1707">
          NOËL &amp; PINE
        </text>
        <path d="M 112 382 C 150 396 310 396 348 382 L 346 390 C 304 404 156 404 114 390 Z" fill={ped.dark} />
        <ellipse cx="230" cy="392" rx="118" ry="9" fill="#000" opacity="0.28" />
        <rect x="96" y="324" width="268" height="8" rx="4" fill="url(#npBrass)" />
      </g>

      <text x="230" y="438" textAnchor="middle" className="globe-svg-caption">
        {c.sizes[cfg.size].label} · Ø {c.sizes[cfg.size].cm} cm · {flakesFor(cfg.snow).toLocaleString('en-US')} flakes
      </text>
    </svg>
  );
}

export function BoxPreview({ cfg }) {
  const wrap = CONFIG.wraps[cfg.wrap];
  const ribbon = CONFIG.ribbons[cfg.ribbon];
  const { paper, ink, accent } = wrap;
  const patternId = 'npWrapPat';
  return (
    <svg
      className="box-svg"
      viewBox="0 0 240 230"
      role="img"
      aria-label={`Preview of the gift box in ${wrap.label} with ${ribbon.label} ribbon`}
    >
      <defs>
        <pattern id={patternId} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          {cfg.wrap === 'brass' ? (
            <>
              <rect width="22" height="22" fill={paper} />
              <rect x="0" y="0" width="5" height="22" fill={accent} />
            </>
          ) : (
            <>
              <rect width="22" height="22" fill={paper} />
              <circle cx="6" cy="6" r="1.5" fill={ink} opacity="0.75" />
              <circle cx="17" cy="16" r="1.1" fill={accent} opacity="0.85" />
              <path d="M15 5l1 2.2 2.3 1-2.3 1-1 2.2-1-2.2-2.3-1 2.3-1z" fill={accent} opacity="0.8" />
            </>
          )}
        </pattern>
      </defs>
      <ellipse cx="120" cy="200" rx="86" ry="13" fill="#000" opacity="0.35" />
      <polygon points="50,112 78,82 198,82 170,112" fill={paper} />
      <polygon points="50,112 78,82 198,82 170,112" fill="url(#npBoxSheen)" />
      <polygon points="50,112 170,112 170,196 50,196" fill={`url(#${patternId})`} />
      <polygon points="50,112 170,112 170,196 50,196" fill="#000" opacity="0.04" />
      <polygon points="170,112 198,82 198,166 170,196" fill={`url(#${patternId})`} />
      <polygon points="170,112 198,82 198,166 170,196" fill="#000" opacity="0.3" />
      <defs>
        <linearGradient id="npBoxSheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* ribbon */}
      <polygon points="103,112 112,112 112,196 103,196" fill={ribbon.color} />
      <polygon points="112,112 112,196 106,196 106,112" fill="#000" opacity="0.14" />
      <polygon points="103,112 131,82 140,82 112,112" fill={ribbon.color} />
      <polygon points="170,112 198,82 198,93 170,123" fill={ribbon.color} />
      <polygon points="170,123 198,93 198,96 170,126" fill="#000" opacity="0.16" />
      <rect x="50" y="146" width="120" height="12" fill={ribbon.color} />
      <rect x="170" y="146" width="28" height="12" fill={ribbon.color} />
      <polygon points="170,146 198,116 198,128 170,158" fill={ribbon.color} />
      <polygon points="170,146 198,116 198,119 170,149" fill="#000" opacity="0.16" />
      {/* bow */}
      <g transform="translate(111 110)">
        <ellipse cx="-14" cy="-11" rx="14" ry="7" fill={ribbon.color} transform="rotate(-24 -14 -11)" />
        <ellipse cx="14" cy="-11" rx="14" ry="7" fill={ribbon.color} transform="rotate(24 14 -11)" />
        <ellipse cx="-12" cy="-9" rx="8" ry="3.2" fill="#000" opacity="0.18" transform="rotate(-24 -14 -11)" />
        <circle cx="0" cy="-4" r="6.5" fill={ribbon.color} />
        <path d="M -3 -1 C -12 12 -18 18 -22 26" stroke={ribbon.color} strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 3 -1 C 10 12 14 20 16 28" stroke={ribbon.color} strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
      {/* gift tag */}
      <g transform="rotate(-8 160 156)">
        <line x1="160" y1="140" x2="138" y2="122" stroke="#e7dcc8" strokeWidth="1.4" />
        <rect x="144" y="144" width="36" height="22" rx="3" fill="#f8fafc" />
        <circle cx="150" cy="150" r="1.8" fill="#991b1b" />
        <text x="165" y="159" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="10" fill="#0e3b2e">
          N&amp;P
        </text>
      </g>
      <text x="120" y="220" textAnchor="middle" className="globe-svg-caption">
        {wrap.label} · {ribbon.label}
      </text>
    </svg>
  );
}

function OptionRow({ label, hint, options, value, onPick, priceLabel }) {
  return (
    <div className="opt-group">
      <div className="opt-head">
        <p className="opt-label">{label}</p>
        {hint && <p className="opt-hint">{hint}</p>}
      </div>
      <div className="opt-row" role="group" aria-label={label}>
        {options.map(([key, opt]) => (
          <button
            key={key}
            type="button"
            className={`opt ${value === key ? 'is-on' : ''}`}
            aria-pressed={value === key}
            onClick={() => onPick(key)}
          >
            <span className="opt-name">{opt.label}</span>
            {priceLabel && <span className="opt-sub">{opt.add > 0 ? `+${euro(opt.add)}` : priceLabel}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Configurator({ cfg, setCfg, season, onCommission, onTick }) {
  const c = CONFIG;
  const set = (key, val) => {
    setCfg((prev) => ({ ...prev, [key]: val }));
    if (onTick) onTick();
  };
  const reset = () => {
    setCfg({ ...DEFAULT_CONFIG });
    if (onTick) onTick();
  };

  const total = priceFor(cfg);
  const sum = useMemo(() => summarizeConfig(cfg), [cfg]);
  const code = configCode(cfg);

  return (
    <section id="lab" className={`lab section-pad ${season === 'day' ? 'is-day' : ''}`} aria-labelledby="lab-title">
      <div className="container">
        <header className="section-head">
          <p className="section-kicker">
            <Star /> The configurator
          </p>
          <h2 className="section-title" id="lab-title">
            One globe, <span>made to your winter.</span>
          </h2>
          <p className="section-lede">
            Pick the scene inside the glass, the weight of the snowfall and the box it arrives in. The price
            on the right is the real bench price — no surprises when the parcel lands.
          </p>
        </header>

        <div className="lab-grid">
          <div className="lab-preview" aria-live="polite">
            <div className="lab-stage">
              <GlobePreview cfg={cfg} season={season} />
              <BoxPreview cfg={cfg} />
            </div>
            <div className="lab-readout">
              <div>
                <span className="lab-readout-label">Your build</span>
                <span className="lab-code">{code}</span>
              </div>
              <ul className="lab-lines">
                {sum.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lab-controls">
            <OptionRow
              label="Interior scene"
              hint={c.scenes[cfg.scene].note}
              options={Object.entries(c.scenes)}
              value={cfg.scene}
              onPick={(k) => set('scene', k)}
              priceLabel="included"
            />
            <OptionRow
              label="Dome glass"
              options={Object.entries(c.glass)}
              value={cfg.glass}
              onPick={(k) => set('glass', k)}
              priceLabel="included"
            />
            <div className="opt-group">
              <div className="opt-head">
                <p className="opt-label">
                  Snowfall
                  <span className="opt-value">{flakesFor(cfg.snow).toLocaleString('en-US')} flakes</span>
                </p>
                <p className="opt-hint">Cut merino, sealed behind the glass</p>
              </div>
              <input
                type="range"
                className="snow-range"
                min="0"
                max="100"
                step="1"
                value={cfg.snow}
                style={{ '--fill': `${cfg.snow}%` }}
                aria-label={`Snowfall intensity, ${flakesFor(cfg.snow)} flakes`}
                onChange={(e) => set('snow', Number(e.target.value))}
              />
              <div className="snow-scale" aria-hidden="true">
                <span>Light flurry</span>
                <span>Full blizzard</span>
              </div>
            </div>
            <OptionRow
              label="Pedestal"
              options={Object.entries(c.pedestals)}
              value={cfg.pedestal}
              onPick={(k) => set('pedestal', k)}
              priceLabel="included"
            />
            <OptionRow
              label="Globe size"
              options={Object.entries(c.sizes)}
              value={cfg.size}
              onPick={(k) => set('size', k)}
              priceLabel=""
            />
            <OptionRow
              label="Gift box wrap"
              hint="House-wrapped, sealed in cranberry wax"
              options={Object.entries(c.wraps)}
              value={cfg.wrap}
              onPick={(k) => set('wrap', k)}
              priceLabel="included"
            />
            <OptionRow
              label="Ribbon"
              options={Object.entries(c.ribbons)}
              value={cfg.ribbon}
              onPick={(k) => set('ribbon', k)}
              priceLabel="included"
            />

            <div className="lab-price">
              <div className="lab-price-main">
                <span className="lab-price-label">Estimate, gift box included</span>
                <span className="lab-price-num">{euro(total)}</span>
              </div>
              <div className="lab-price-actions">
                <button type="button" className="btn btn-cranberry" onClick={() => onCommission(cfg)}>
                  Add to commission
                  <ArrowRight />
                </button>
                <button type="button" className="btn btn-text" onClick={reset}>
                  Reset to the Classic
                </button>
              </div>
              <p className="lab-fine">
                Made to order in Sainte-Flocon · six weeks at the bench · shipping quoted when the piece is packed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
