import { useState } from 'react';
import { CAPABILITIES, PROCESS } from '../data/content.js';

function CapVisual({ kind }) {
  if (kind === 'systems') {
    return (
      <svg className="cap-visual cap-visual-systems" viewBox="0 0 520 320" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="cap-grid" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M26 0H0v26" fill="none" stroke="#34d399" strokeOpacity="0.1" strokeWidth="1" />
          </pattern>
          <linearGradient id="cap-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
        </defs>
        <rect width="520" height="320" rx="16" fill="#0A0916" />
        <rect width="520" height="320" rx="16" fill="url(#cap-grid)" />
        <g fill="none" stroke="url(#cap-line)" strokeWidth="2" opacity="0.7">
          <path d="M86 86 H206 V154 H320" />
          <path d="M206 86 V46 H360 V110 H434" />
          <path d="M86 236 H190 V166" />
          <path d="M320 154 V232 H434" />
          <path d="M190 236 H276" />
        </g>
        <g fill="none" stroke="#34d399" strokeWidth="2.4" strokeDasharray="10 96">
          <path d="M86 86 H206 V154 H320" className="cap-pulse cp1" />
          <path d="M206 86 V46 H360 V110 H434" className="cap-pulse cp2" />
          <path d="M86 236 H190 V166" className="cap-pulse cp3" stroke="#fb7185" />
          <path d="M320 154 V232 H434" className="cap-pulse cp4" stroke="#fb7185" />
        </g>
        {/* node boxes */}
        <g>
          <rect x="30" y="64" width="112" height="44" rx="8" fill="#101528" stroke="#34d399" strokeWidth="1.6" />
          <text x="86" y="91" textAnchor="middle" className="cap-node-txt">INPUT 60Hz</text>
          <rect x="30" y="214" width="112" height="44" rx="8" fill="#101528" stroke="#fb7185" strokeWidth="1.6" />
          <text x="86" y="241" textAnchor="middle" className="cap-node-txt">ROLLBACK</text>
          <rect x="174" y="132" width="118" height="48" rx="8" fill="#0f1c22" stroke="#34d399" strokeWidth="2" />
          <text x="233" y="161" textAnchor="middle" className="cap-node-txt">ECS WORLD</text>
          <rect x="306" y="88" width="116" height="44" rx="8" fill="#101528" stroke="#a78bfa" strokeWidth="1.6" />
          <text x="364" y="115" textAnchor="middle" className="cap-node-txt">AI DIRECTOR</text>
          <rect x="404" y="88" width="88" height="44" rx="8" fill="#1a0f22" stroke="#fb7185" strokeWidth="1.6" />
          <text x="448" y="115" textAnchor="middle" className="cap-node-txt">HIT-STOP</text>
          <rect x="392" y="210" width="96" height="44" rx="8" fill="#101528" stroke="#34d399" strokeWidth="1.6" />
          <text x="440" y="237" textAnchor="middle" className="cap-node-txt">RENDER</text>
          <rect x="276" y="210" width="116" height="44" rx="8" fill="#101528" stroke="#6ee7b7" strokeWidth="1.4" />
          <text x="334" y="237" textAnchor="middle" className="cap-node-txt">STATE HASH</text>
        </g>
        <g className="cap-fps">
          <rect x="30" y="280" width="460" height="18" rx="4" fill="#0f1324" stroke="#34d399" strokeOpacity="0.25" />
          <rect x="32" y="282" width="148" height="14" rx="3" fill="#34d399" opacity="0.85" />
          <rect x="186" y="282" width="80" height="14" rx="3" fill="#fb7185" opacity="0.8" />
          <text x="30" y="274" className="cap-tiny">FRAME BUDGET // 16.6 ms — SIM 4.1 · AUDIO 1.2 · RENDER 6.8</text>
        </g>
      </svg>
    );
  }
  if (kind === 'shaders') {
    return (
      <svg className="cap-visual cap-visual-shaders" viewBox="0 0 520 320" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="sh-orb" cx="38%" cy="34%" r="70%">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="34%" stopColor="#34d399" />
            <stop offset="68%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#312e81" />
          </radialGradient>
          <linearGradient id="sh-code" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
        </defs>
        <rect width="520" height="320" rx="16" fill="#080713" />
        <g opacity="0.25" stroke="#34d399" strokeWidth="1">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={i} x1="0" y1={i * 32} x2="520" y2={i * 32} />
          ))}
        </g>
        <circle cx="170" cy="152" r="104" fill="#34d399" opacity="0.12" className="sh-halo" />
        <circle cx="170" cy="152" r="68" fill="url(#sh-orb)" className="sh-orb" />
        <path d="M112 122 C 150 92, 206 108, 232 150" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
        <path d="M104 188 C 146 214, 206 208, 238 178" fill="none" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" opacity="0.55" className="sh-rim" />
        {/* wireframe voxel */}
        <g className="sh-voxel" fill="none" stroke="#34d399" strokeWidth="1.8">
          <path d="M388 98 430 74 472 98v52l-42 24-42-24Z" />
          <path d="M388 98l42 24 42-24M430 122v52" />
        </g>
        {/* shader snippet lines */}
        <g className="sh-code">
          <rect x="296" y="188" width="198" height="104" rx="10" fill="#0e0c1f" stroke="url(#sh-code)" strokeOpacity="0.55" />
          <text x="310" y="210" className="cap-code">float3 n = triplanar(p);</text>
          <text x="310" y="230" className="cap-code">float3 l = vox_gI(n, sun);</text>
          <text x="310" y="250" className="cap-code">col = mix(mint, coral, rim);</text>
          <text x="310" y="270" className="cap-code">out = ACES(col * exp);<tspan className="sh-caret">▌</tspan></text>
        </g>
        <g className="sh-swatches">
          <rect x="30" y="280" width="44" height="14" rx="3" fill="#34d399" />
          <rect x="80" y="280" width="44" height="14" rx="3" fill="#fb7185" />
          <rect x="130" y="280" width="44" height="14" rx="3" fill="#38bdf8" />
          <text x="184" y="292" className="cap-tiny">GLSL / HLSL // 6-TAP LIGHTFIELD</text>
        </g>
      </svg>
    );
  }
  // worlds + audio
  return (
    <svg className="cap-visual cap-visual-worlds" viewBox="0 0 520 320" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c0a20" />
          <stop offset="100%" stopColor="#111c2e" />
        </linearGradient>
        <linearGradient id="wv-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <rect width="520" height="320" rx="16" fill="url(#wv-sky)" />
      <circle cx="420" cy="66" r="30" fill="#fde68a" opacity="0.9" />
      <circle cx="420" cy="66" r="48" fill="#fde68a" opacity="0.15" className="wv-moon" />
      {/* layered hills */}
      <path d="M0 230 110 154 220 198 330 140 460 210 520 184 520 320 0 320Z" fill="#1e1b4b" opacity="0.85" />
      <path d="M0 260 96 208 196 246 300 196 416 250 520 222 520 320 0 320Z" fill="url(#wv-hill)" />
      <path d="M0 294 130 258 260 290 388 254 520 286 520 320 0 320Z" fill="#0f172a" />
      {/* little lantern + tree */}
      <rect x="122" y="216" width="8" height="34" fill="#1e1b4b" />
      <rect x="116" y="210" width="20" height="14" rx="3" fill="#fb7185" className="wv-lamp" />
      <circle cx="126" cy="218" r="18" fill="#fb7185" opacity="0.22" className="wv-lamp" />
      <rect x="356" y="216" width="8" height="30" fill="#312e81" />
      <path d="M360 184 384 212 360 236 336 212Z" fill="#10b981" />
      {/* audio waveform */}
      <g className="wv-wave" fill="#34d399">
        {Array.from({ length: 42 }).map((_, i) => {
          const h = 8 + Math.abs(Math.sin(i * 1.37)) * 32 + (i % 5 === 0 ? 12 : 0);
          return <rect key={i} x={36 + i * 11} y={298 - h / 2} width="5" height={h} rx="2" opacity={0.45 + (i % 4) * 0.14} style={{ animationDelay: `${i * 0.06}s` }} />;
        })}
      </g>
      <text x="30" y="42" className="cap-tiny" fill="#a7f3d0">ADAPTIVE SCORE // WIND 0.7 · TIDE 0.4</text>
      <text x="490" y="42" textAnchor="end" className="cap-tiny" fill="#fda4af">BIOME 04</text>
    </svg>
  );
}

export default function Capabilities() {
  const [activeId, setActiveId] = useState('systems');
  const active = CAPABILITIES.find((c) => c.id === activeId) || CAPABILITIES[0];

  const onTabKey = (e, idx) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const next = CAPABILITIES[(idx + dir + CAPABILITIES.length) % CAPABILITIES.length];
    setActiveId(next.id);
    const btn = document.querySelector(`[data-cap-tab="${next.id}"]`);
    if (btn) btn.focus();
  };

  return (
    <section id="capabilities" className="section capabilities" aria-labelledby="capabilities-title">
      <div className="section-head" data-reveal>
        <div className="section-head-left">
          <p className="eyebrow">
            <span className="eyebrow-num">03</span> STUDIO CAPABILITIES
          </p>
          <h2 className="section-title" id="capabilities-title">
            From first feel
            <br />
            to <em>final frame.</em>
          </h2>
        </div>
        <div className="section-head-right">
          <p className="section-lead">
            Three practiced crafts under one roof, with one small senior team. Pick a capability to see how
            we scope it, what lands in the build, and the stack we reach for first.
          </p>
        </div>
      </div>

      <div className="cap-console" data-reveal data-cap-active={active.id}>
        <div className="cap-tabs" role="tablist" aria-label="Studio capabilities" aria-orientation="vertical">
          {CAPABILITIES.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`cap-tab-${c.id}`}
              aria-selected={activeId === c.id}
              aria-controls={`cap-panel-${c.id}`}
              tabIndex={activeId === c.id ? 0 : -1}
              className={`cap-tab${activeId === c.id ? ' is-active' : ''}`}
              data-cap-tab={c.id}
              onClick={() => setActiveId(c.id)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              <span className="cap-tab-idx">{c.index}</span>
              <span className="cap-tab-main">
                <span className="cap-tab-title">{c.title}</span>
                <span className="cap-tab-kicker">{c.kicker}</span>
              </span>
              <span className="cap-tab-arrow" aria-hidden="true">
                →
              </span>
            </button>
          ))}
          <div className="cap-tabs-foot">
            <span className="hud-live-dot" aria-hidden="true" />
            <span>ALL CRAFTS AVAILABLE FOR CO-DEVELOPMENT</span>
          </div>
        </div>

        <div
          className="cap-panel"
          role="tabpanel"
          id={`cap-panel-${active.id}`}
          aria-labelledby={`cap-tab-${active.id}`}
          data-cap-panel={active.id}
        >
          <div className="cap-visual-wrap">
            <CapVisual kind={active.visual} />
            <span className="cap-visual-tag">LIVE MODULE // {active.index}</span>
          </div>
          <div className="cap-panel-copy">
            <h3>{active.title}</h3>
            <p className="cap-body">{active.body}</p>
            <div className="cap-deliverables">
              <span className="mini-label">WHAT LANDS IN THE BUILD</span>
              <ul>
                {active.deliverables.map((d) => (
                  <li key={d}>
                    <span aria-hidden="true">+</span> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="cap-stack-row">
              <span className="mini-label">STACK</span>
              <div className="cap-stack-chips">
                {active.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="cap-timeline">
              <span className="mini-label">TYPICAL RHYTHM</span>
              <p>{active.timeline}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="process-strip" data-reveal>
        {PROCESS.map((p, i) => (
          <div key={p.n} className="process-step">
            <div className="process-top">
              <span className="process-num">{p.n}</span>
              {i < PROCESS.length - 1 && <span className="process-line" aria-hidden="true" />}
            </div>
            <h4>{p.t}</h4>
            <p>{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
