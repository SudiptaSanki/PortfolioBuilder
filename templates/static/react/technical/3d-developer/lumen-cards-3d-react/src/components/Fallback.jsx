import { EDITIONS, FX_ITEMS, LOOKS } from '../data/content.js';

// Flat catalogue shown when WebGL is off (?no3d) or unavailable.
// Every edition is drawn inline as SVG so nothing is fetched.

function Motif({ id, ed }) {
  const gid = `fb-${id}`;
  const common = { viewBox: '0 0 160 225', className: 'fb-motif', 'aria-hidden': 'true', role: 'presentation' };

  if (id === 'meridian') {
    return (
      <svg {...common}>
        <defs>
          <radialGradient id={`${gid}-moon`} cx="38%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#FCF4E3" />
            <stop offset="52%" stopColor="#EFDCB8" />
            <stop offset="100%" stopColor="#8B7048" />
          </radialGradient>
        </defs>
        <g fill="none" stroke="#D6B47B" strokeLinecap="round">
          <circle cx="4" cy="228" r="118" strokeOpacity="0.32" strokeWidth="0.9" />
          <circle cx="4" cy="228" r="148" strokeOpacity="0.2" strokeWidth="0.7" />
          <circle cx="4" cy="228" r="178" strokeOpacity="0.14" strokeWidth="0.7" />
        </g>
        <circle cx="80" cy="92" r="44" fill="#D6B47B" opacity="0.16" />
        <circle cx="80" cy="92" r="39" fill={`url(#${gid}-moon)`} />
        <circle cx="80" cy="92" r="39" fill="none" stroke="#F2D9A8" strokeWidth="1.6" />
        <circle cx="80" cy="92" r="27.5" fill="none" stroke="#F2D9A8" strokeOpacity="0.55" strokeWidth="0.8" />
        <g stroke="#D9E4F2" strokeOpacity="0.35" strokeWidth="0.7">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={14 + i * 2} y1={142 + i * 4} x2={146 - i * 2} y2={142 + i * 4} />
          ))}
        </g>
        <line x1="16" y1="139" x2="144" y2="139" stroke="#EBCF9D" strokeWidth="1.4" />
      </svg>
    );
  }
  if (id === 'halo') {
    return (
      <svg {...common}>
        <defs>
          <radialGradient id={`${gid}-sky`} cx="42%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#E6EEF6" />
            <stop offset="45%" stopColor="#9DB6CF" />
            <stop offset="100%" stopColor="#22303F" />
          </radialGradient>
        </defs>
        <circle cx="83" cy="76" r="23" fill={`url(#${gid}-sky)`} />
        <circle cx="83" cy="76" r="23" fill="none" stroke="#D7DEE6" strokeWidth="2.4" />
        <circle cx="83" cy="76" r="30" fill="none" stroke="#D7DEE6" strokeOpacity="0.5" strokeWidth="0.9" strokeDasharray="1.6 4.6" strokeLinecap="round" />
        <g fill="#4B5763">
          <rect x="22" y="150" width="116" height="28" />
          <rect x="34" y="128" width="78" height="22" fill="#55616D" />
          <rect x="48" y="112" width="68" height="16" fill="#5D6975" />
          <rect x="39" y="99" width="38" height="13" fill="#66727E" />
          <rect x="100" y="92" width="22" height="20" fill="#66727E" />
        </g>
        <g fill="#C6D3E0" opacity="0.8">
          <rect x="22" y="150" width="116" height="1.2" />
          <rect x="34" y="128" width="78" height="1.2" />
          <rect x="48" y="112" width="68" height="1.2" />
          <rect x="39" y="99" width="38" height="1.2" />
          <rect x="100" y="92" width="22" height="1.2" />
        </g>
      </svg>
    );
  }
  if (id === 'tidal') {
    return (
      <svg {...common}>
        <defs>
          <radialGradient id={`${gid}-sun`} cx="42%" cy="36%" r="72%">
            <stop offset="0%" stopColor="#FDF8EC" />
            <stop offset="70%" stopColor="#EFE4CC" />
            <stop offset="100%" stopColor="#D6C7A8" />
          </radialGradient>
        </defs>
        <circle cx="80" cy="70" r="30" fill="#F0E6D0" opacity="0.14" />
        <circle cx="80" cy="70" r="17.5" fill={`url(#${gid}-sun)`} />
        <circle cx="80" cy="70" r="18.5" fill="none" stroke="#F0DFC0" strokeWidth="1.1" />
        <g fill="none" strokeLinecap="round">
          {Array.from({ length: 15 }).map((_, k) => {
            const y = 91 + k * 8.2;
            const amp = 1.6 + k * 0.62;
            const f = 2.1 + (k % 5) * 0.23;
            const ph = k * 0.46;
            let d = '';
            for (let x = 10; x <= 150; x += 7) {
              const t = x / 160;
              const yy = y + Math.sin(t * Math.PI * 2 * f * 0.42 + ph) * amp + Math.sin(t * Math.PI * 2 * f * 0.93 + ph * 1.7) * amp * 0.34;
              d += `${x === 10 ? 'M' : 'L'}${x.toFixed(1)} ${yy.toFixed(1)}`;
            }
            const foil = k === 2 || k === 6 || k === 10 || k === 14;
            return (
              <path
                key={k}
                d={d}
                stroke={foil ? '#EFD9A8' : '#CFE2DE'}
                strokeOpacity={foil ? 0.9 : 0.22 + k * 0.028}
                strokeWidth={foil ? 1.7 : 0.7 + k * 0.035}
              />
            );
          })}
        </g>
        <line x1="44" y1="88" x2="116" y2="88" stroke="#EFD9A8" strokeWidth="1.2" />
      </svg>
    );
  }
  if (id === 'solar') {
    const spokes = Array.from({ length: 24 }).map((_, i) => {
      const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
      return {
        i,
        x1: 80 + Math.cos(a) * 12,
        y1: 92 + Math.sin(a) * 12,
        x2: 80 + Math.cos(a) * 45,
        y2: 92 + Math.sin(a) * 45,
        nx: 80 + Math.cos(a) * 23,
        ny: 92 + Math.sin(a) * 23,
        ox: 80 + Math.cos(a) * 45,
        oy: 92 + Math.sin(a) * 45,
      };
    });
    return (
      <svg {...common}>
        <defs>
          <radialGradient id={`${gid}-glow`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFB066" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FFB066" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="80" cy="92" r="62" fill={`url(#${gid}-glow)`} />
        <g stroke="#D8A585" strokeLinecap="round">
          {spokes.map((s) => (
            <line key={s.i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} strokeOpacity={s.i % 2 ? 0.28 : 0.72} strokeWidth={s.i % 2 ? 0.6 : 1.05} />
          ))}
        </g>
        <g fill="none" stroke="#D8A585">
          <circle cx="80" cy="92" r="12" strokeWidth="1.1" />
          <circle cx="80" cy="92" r="23" strokeWidth="0.9" strokeOpacity="0.7" />
          <circle cx="80" cy="92" r="34" strokeWidth="0.7" strokeOpacity="0.45" />
          <circle cx="80" cy="92" r="45" strokeWidth="1.6" strokeOpacity="0.9" />
          <circle cx="80" cy="92" r="50" strokeWidth="0.7" strokeOpacity="0.35" />
        </g>
        <g fill="#FFC98F">
          {spokes.filter((s) => s.i % 2 === 0).map((s) => (
            <g key={s.i}>
              <circle cx={s.nx} cy={s.ny} r="1.9" />
              <circle cx={s.ox} cy={s.oy} r="2.3" />
            </g>
          ))}
        </g>
        <circle cx="80" cy="92" r="6.4" fill="#F0A56C" stroke="#2A1512" strokeWidth="0.8" />
      </svg>
    );
  }
  // aurora
  const ribbons = [
    { d: 'M40 34 C46 70 34 104 44 140 C50 162 42 176 44 190', c: '#2FD6A0', w: 8, o: 0.85 },
    { d: 'M64 30 C74 66 56 100 70 136 C78 158 66 174 68 188', c: '#3FC7E8', w: 11, o: 0.88 },
    { d: 'M94 38 C100 72 88 104 98 138 C104 160 96 176 98 186', c: '#8F6CF2', w: 7, o: 0.78 },
    { d: 'M118 30 C123 66 112 100 122 136 C128 158 120 176 122 190', c: '#D86CC0', w: 9, o: 0.82 },
  ];
  return (
    <svg {...common}>
      <defs>
        {ribbons.map((r, i) => (
          <linearGradient key={i} id={`${gid}-r${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={r.c} stopOpacity="0" />
            <stop offset="18%" stopColor={r.c} stopOpacity={r.o} />
            <stop offset="72%" stopColor={r.c} stopOpacity={r.o * 0.7} />
            <stop offset="100%" stopColor={r.c} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>
      {ribbons.map((r, i) => (
        <g key={i}>
          <path d={r.d} fill="none" stroke={`url(#${gid}-r${i})`} strokeWidth={r.w * 2.6} strokeOpacity="0.14" strokeLinecap="round" />
          <path d={r.d} fill="none" stroke={`url(#${gid}-r${i})`} strokeWidth={r.w} strokeLinecap="round" />
          <path d={r.d} fill="none" stroke="#F0FAFF" strokeOpacity={i % 2 ? 0.55 : 0.32} strokeWidth="1" strokeLinecap="round" />
        </g>
      ))}
      <g stroke="#D6E0F5" strokeOpacity="0.55">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={18 + i * 11.4} y1={196} x2={18 + i * 11.4} y2={i % 4 === 0 ? 204 : 200.5} strokeWidth="0.9" />
        ))}
      </g>
      <g fill="#FFFAF0">
        <circle cx="28" cy="42" r="1.2" />
        <circle cx="136" cy="58" r="1" />
        <circle cx="104" cy="160" r="1.1" />
      </g>
      {ed ? null : null}
    </svg>
  );
}

export default function Fallback() {
  return (
    <main className="fb-page">
      <header className="fb-head">
        <div className="lumen-wordmark" aria-label="Lumen Atelier">
          <svg className="lumen-mark" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1.9 22.1 12 12 22.1 1.9 12Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <path d="M12 7.3 16.7 12 12 16.7 7.3 12Z" fill="currentColor" />
          </svg>
          <span className="lumen-word">
            Lumen <em>Atelier</em>
          </span>
        </div>
        <a className="fb-open" href="./">
          Open the 3D showcase
        </a>
      </header>

      <section className="fb-intro">
        <h1>
          Five editions, <em>seven studio effects.</em>
        </h1>
        <p>
          Lumen Atelier is a real-time 3D collectible card showcase lit by a procedural HDRI studio. This flat catalogue
          is shown because WebGL is switched off on this device. Every edition, foil and finish below is the same data
          the 3D scene renders.
        </p>
      </section>

      <section aria-label="The five editions">
        <ul className="fb-grid">
          {EDITIONS.map((ed) => (
            <li key={ed.serial} className="fb-card" style={{ '--trim': ed.trim, '--trim-light': ed.trimLight, '--accent': ed.accent }}>
              <div className="fb-card-top">
                <span>Lumen Atelier</span>
                <span>{ed.serial}</span>
              </div>
              <div className="fb-art">
                <Motif id={ed.id} ed={ed} />
              </div>
              <div className="fb-card-foot">
                <span className="fb-serial" style={{ background: ed.trim }}>
                  {ed.foil}
                </span>
                <h2>{ed.name}</h2>
                <p className="fb-tag">{ed.tagline}</p>
                <p className="fb-meta">
                  {ed.edition} · {ed.material}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="fb-two" aria-label="Effects and looks">
        <div>
          <h2 className="fb-h2">Seven live effects</h2>
          <ul className="fb-fx">
            {FX_ITEMS.map((f) => (
              <li key={f.key}>
                <strong>{f.label}</strong>
                <span>{f.detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="fb-h2">Four looks</h2>
          <ul className="fb-looks">
            {LOOKS.map((l) => (
              <li key={l.id}>
                <span className="fb-dots" aria-hidden="true">
                  <i style={{ background: l.key.color }} />
                  <i style={{ background: l.rim.color }} />
                  <i style={{ background: l.bg }} />
                </span>
                <div>
                  <strong>{l.name}</strong>
                  <span>{l.blurb}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="fb-foot">
        <p>Lumen Atelier. Fictional editions, drawn and lit in React, Three.js and GLSL.</p>
      </footer>
    </main>
  );
}
