import { useEffect, useRef } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Mono:wght@400;700&family=Share+Tech+Mono&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200');

  :root {
    --c: #0de7f2;
    --c2: rgba(13,231,242,0.2);
    --bg: #050505;
    --surf: #0A0F14;
    --accent: #FF003C;
    --muted: #4A5568;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body, html { height: 100%; width: 100%; background: var(--bg); overflow: hidden; }

  @keyframes gridFlow { 0% { background-position: 0 0; } 100% { background-position: 40px 40px; } }
  @keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  @keyframes fadeInUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes loadBar { 0% { width: 0%; } 20% { width: 15%; } 40% { width: 25%; } 60% { width: 65%; } 80% { width: 85%; } 90% { width: 95%; } 100% { width: 100%; } }
  @keyframes lightning { 0%, 90%, 100% { opacity: 0; } 92% { opacity: 0.8; } 93% { opacity: 0.2; } 94% { opacity: 0.9; } 96% { opacity: 0; } }
  @keyframes scanDown { 0% { top: -2%; } 100% { top: 102%; } }
  @keyframes scanVert { 0% { top: -10%; } 100% { top: 110%; } }
  @keyframes glitch1 { 0% { clip-path: inset(20% 0 80% 0); } 20% { clip-path: inset(60% 0 10% 0); } 40% { clip-path: inset(40% 0 50% 0); } 60% { clip-path: inset(80% 0 5% 0); } 80% { clip-path: inset(10% 0 70% 0); } 100% { clip-path: inset(30% 0 20% 0); } }
  @keyframes glitch2 { 0% { clip-path: inset(10% 0 60% 0); } 20% { clip-path: inset(30% 0 20% 0); } 40% { clip-path: inset(70% 0 10% 0); } 60% { clip-path: inset(20% 0 50% 0); } 80% { clip-path: inset(50% 0 30% 0); } 100% { clip-path: inset(5% 0 80% 0); } }

  .qt-scanlines {
    position: fixed; inset: 0; z-index: 50; pointer-events: none;
    background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.2));
    background-size: 100% 4px; opacity: 0.4;
  }
  .qt-vignette {
    position: fixed; inset: 0; z-index: 50; pointer-events: none;
    background: radial-gradient(circle, rgba(0,0,0,0) 60%, rgba(0,0,0,0.9) 100%);
  }
  .qt-grid {
    position: fixed; inset: 0; z-index: 0; pointer-events: none; opacity: 0.2;
    background-image: linear-gradient(rgba(13,231,242,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(13,231,242,0.1) 1px, transparent 1px);
    background-size: 40px 40px; animation: gridFlow 4s linear infinite;
  }
  .qt-scan-traveler {
    position: fixed; top: 0; left: 0; width: 100%; height: 2px;
    background: rgba(13,231,242,0.5); box-shadow: 0 0 20px rgba(13,231,242,0.8);
    z-index: 40; pointer-events: none; animation: scanDown 4s linear infinite;
  }
  .qt-deco-left {
    position: absolute; left: -10%; top: 10%; width: 400px; height: 80%;
    border-right: 1px solid rgba(13,231,242,0.2);
    background: linear-gradient(to bottom, transparent, rgba(13,231,242,0.05), transparent);
    transform: skewY(12deg); opacity: 0.3; pointer-events: none; z-index: 1;
    display: flex; flex-direction: column; justify-content: space-around; padding: 2.5rem 1rem;
  }
  .qt-deco-bar { height: 2px; border-radius: 1px; background: rgba(13,231,242,0.2); box-shadow: 0 0 5px rgba(13,231,242,0.5); animation: pulse 2s infinite; }
  .qt-deco-circle {
    position: absolute; right: -10%; bottom: 10%; width: 500px; height: 500px;
    border: 1px solid rgba(13,231,242,0.2); border-radius: 50%; opacity: 0.2; pointer-events: none; z-index: 1;
    animation: spinSlow 12s linear infinite;
  }
  .qt-lightning { position: absolute; inset: 0; z-index: 10; pointer-events: none; background: linear-gradient(135deg, rgba(13,231,242,0), rgba(13,231,242,0.05), rgba(13,231,242,0)); animation: lightning 3s infinite; }
  .qt-main { position: relative; z-index: 10; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; width: 100%; max-width: 1100px; margin: 0 auto; padding: 0 1.5rem; }
  .qt-header { margin-bottom: 3rem; text-align: center; display: flex; flex-direction: column; align-items: center; position: relative; }
  .qt-header-line { position: absolute; top: -5rem; width: 1px; height: 5rem; background: linear-gradient(to bottom, transparent, rgba(13,231,242,0.5)); }
  .qt-icon-wrap { position: relative; margin-bottom: 1.5rem; }
  .qt-icon-glow { position: absolute; inset: -1rem; border-radius: 50%; background: rgba(13,231,242,0.2); filter: blur(20px); opacity: 0.5; animation: pulse 2s infinite; }
  .qt-icon-box { position: relative; border: 1px solid rgba(13,231,242,0.5); padding: 1.5rem; border-radius: 2px; background: rgba(10,15,20,0.8); box-shadow: 0 0 5px rgba(13,231,242,1), 0 0 20px rgba(13,231,242,0.5); }
  .qt-icon-box .material-symbols-outlined { color: var(--c); font-size: 4.5rem; animation: pulse 2s infinite; filter: drop-shadow(0 0 15px rgba(13,231,242,1)); display: block; font-style: normal; }
  .qt-corner { position: absolute; width: 8px; height: 8px; }
  .qt-corner-tl { top: 0; left: 0; border-top: 1px solid var(--c); border-left: 1px solid var(--c); }
  .qt-corner-tr { top: 0; right: 0; border-top: 1px solid var(--c); border-right: 1px solid var(--c); }
  .qt-corner-bl { bottom: 0; left: 0; border-bottom: 1px solid var(--c); border-left: 1px solid var(--c); }
  .qt-corner-br { bottom: 0; right: 0; border-bottom: 1px solid var(--c); border-right: 1px solid var(--c); }
  .qt-god-title { font-family: 'Orbitron', sans-serif; color: var(--c); font-weight: 900; letter-spacing: 0.3em; font-size: clamp(1rem, 2.5vw, 1.75rem); animation: pulse 2s infinite; margin-bottom: 0.5rem; }
  .qt-badge-row { display: flex; align-items: center; gap: 1rem; font-family: 'Share Tech Mono', monospace; font-size: 0.7rem; color: rgba(13,231,242,0.8); }
  .qt-badge { border: 1px solid rgba(13,231,242,0.3); padding: 2px 8px; border-radius: 2px; background: rgba(13,231,242,0.05); }
  .qt-accent-dot { color: var(--accent); animation: pulse 1.5s infinite; }
  .qt-stat-grid { width: 100%; max-width: 900px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 2rem; animation: fadeInUp 0.5s ease-out 0.5s both; }
  .qt-stat-card { background: rgba(10,15,20,0.5); border: 1px solid rgba(13,231,242,0.2); padding: 0.75rem; border-radius: 2px; position: relative; overflow: hidden; }
  .qt-stat-icon { position: absolute; top: 0; right: 0; padding: 4px; font-family: 'Material Symbols Outlined'; font-size: 14px; color: rgba(13,231,242,0.4); font-style: normal; }
  .qt-stat-label { font-size: 0.6rem; color: var(--muted); font-family: 'Space Mono', monospace; margin-bottom: 4px; }
  .qt-stat-value { font-family: 'Orbitron', sans-serif; color: var(--c); font-size: 1.25rem; display: flex; align-items: flex-end; gap: 8px; }
  .qt-stat-unit { font-size: 0.6rem; color: rgba(13,231,242,0.6); margin-bottom: 2px; }
  .qt-stat-bar { width: 100%; background: var(--surf); height: 4px; margin-top: 8px; overflow: hidden; }
  .qt-stat-fill { height: 100%; animation: pulse 1.5s infinite; }
  .qt-stat-scan { position: absolute; top: -100%; left: 0; width: 100%; height: 8px; background: rgba(13,231,242,0.2); animation: scanVert 4s linear infinite; }
  .qt-progress-wrap { width: 100%; max-width: 780px; display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 2rem; }
  .qt-progress-header { display: flex; justify-content: space-between; align-items: flex-end; padding: 0 4px; font-family: 'Space Mono', monospace; font-size: 0.75rem; color: rgba(13,231,242,0.8); }
  .qt-progress-track { height: 16px; width: 100%; background: var(--surf); border: 1px solid rgba(13,231,242,0.3); border-radius: 2px; overflow: hidden; position: relative; padding: 2px; }
  .qt-progress-chip { position: absolute; inset: 0; background: repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(13,231,242,0.1) 10px, rgba(13,231,242,0.1) 12px); opacity: 0.2; }
  .qt-progress-fill { height: 100%; background: rgba(13,231,242,0.9); box-shadow: 0 0 5px rgba(13,231,242,1), 0 0 20px rgba(13,231,242,0.5); animation: loadBar 2.5s cubic-bezier(0.2,0,0,1) forwards; position: relative; overflow: hidden; }
  .qt-progress-stripe { position: absolute; inset: 0; background: linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.3) 50%, transparent 75%); background-size: 10px 10px; }
  .qt-progress-tip { position: absolute; right: 0; top: 0; bottom: 0; width: 16px; background: white; filter: blur(4px); }
  .qt-progress-meta { display: flex; justify-content: space-between; opacity: 0.5; font-size: 0.6rem; font-family: 'Share Tech Mono', monospace; color: rgba(13,231,242,0.6); }
  .qt-terminal { width: 100%; max-width: 780px; height: 160px; overflow: hidden; position: relative; font-family: 'Share Tech Mono', monospace; font-size: 0.8rem; line-height: 1.6; border: 1px solid rgba(13,231,242,0.2); background: rgba(0,0,0,0.4); backdrop-filter: blur(12px); border-radius: 2px; padding: 1rem; margin-bottom: 2rem; }
  .qt-log-header { position: absolute; top: 0; left: 0; width: 100%; height: 24px; background: rgba(13,231,242,0.1); border-bottom: 1px solid rgba(13,231,242,0.2); display: flex; align-items: center; padding: 0 8px; gap: 6px; }
  .qt-log-dot { width: 8px; height: 8px; border-radius: 50%; }
  .qt-log-cmd { font-size: 0.6rem; color: rgba(13,231,242,0.6); margin-left: 8px; font-family: 'Share Tech Mono', monospace; }
  .qt-log-lines { margin-top: 28px; display: flex; flex-direction: column; justify-content: flex-end; height: calc(100% - 28px); padding-bottom: 8px; gap: 2px; }
  .qt-log-line { display: flex; gap: 8px; }
  .qt-log-ts { color: var(--muted); font-size: 0.75rem; }
  .qt-log-msg { color: rgba(13,231,242,0.7); font-size: 0.75rem; }
  .qt-log-warn { color: rgba(255,0,60,0.9); }
  .qt-log-ok { color: var(--c); font-weight: 700; }
  .qt-blink { display: inline-block; width: 8px; height: 16px; background: var(--c); animation: blink 0.5s step-end infinite; vertical-align: middle; }
  .qt-log-scan { position: absolute; top: 24px; left: 0; width: 100%; height: 4px; background: rgba(13,231,242,0.2); filter: blur(2px); animation: scanVert 2s linear infinite; }
  .qt-access-wrap { display: flex; flex-direction: column; align-items: center; z-index: 20; animation: fadeInUp 0.5s ease-out 2s both; }
  .qt-access-box { border: 2px solid var(--c); background: rgba(0,0,0,0.8); padding: 1rem 3rem; border-radius: 2px; backdrop-filter: blur(12px); box-shadow: 0 0 10px rgba(13,231,242,1), 0 0 40px rgba(13,231,242,0.8); position: relative; overflow: hidden; transition: transform 0.3s; cursor: pointer; }
  .qt-access-box:hover { transform: scale(1.05); }
  .qt-access-title { font-family: 'Orbitron', sans-serif; font-weight: 900; color: white; letter-spacing: 0.2em; font-size: clamp(1.5rem, 4vw, 3rem); mix-blend-mode: screen; position: relative; }
  .qt-access-title::before { content: attr(data-text); position: absolute; top: 0; left: 2px; width: 100%; height: 100%; text-shadow: -1px 0 #ff00c1; animation: glitch1 2s infinite linear alternate-reverse; }
  .qt-access-title::after { content: attr(data-text); position: absolute; top: 0; left: -2px; width: 100%; height: 100%; text-shadow: -1px 0 #00fff9; animation: glitch2 2.5s infinite linear alternate-reverse; }
  .qt-access-shine { position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(to right, transparent, rgba(13,231,242,0.3), transparent); animation: scanVert 1.5s linear infinite; transform: rotate(45deg); }
  .qt-access-corner-tl { position: absolute; top: 0; left: 0; width: 16px; height: 16px; border-top: 2px solid white; border-left: 2px solid white; }
  .qt-access-corner-br { position: absolute; bottom: 0; right: 0; width: 16px; height: 16px; border-bottom: 2px solid white; border-right: 2px solid white; }
  .qt-user-line { margin-top: 1rem; color: var(--c); font-family: 'Space Mono', monospace; font-size: 0.8rem; letter-spacing: 0.3em; display: flex; align-items: center; gap: 8px; }
  .qt-user-line .material-symbols-outlined { font-size: 14px; font-style: normal; }
  .qt-user-badge { color: white; font-weight: 700; background: rgba(13,231,242,0.2); padding: 1px 8px; }
  .qt-footer { position: absolute; bottom: 1.5rem; left: 1.5rem; right: 1.5rem; display: flex; justify-content: space-between; align-items: flex-end; font-size: 0.6rem; color: var(--muted); font-family: 'Space Mono', monospace; z-index: 20; }
  .qt-footer-left { border-left: 2px solid rgba(13,231,242,0.3); padding-left: 0.75rem; line-height: 1.8; }
  .qt-footer-right { border-right: 2px solid rgba(13,231,242,0.3); padding-right: 0.75rem; text-align: right; line-height: 1.8; }
  .qt-footer-c { color: rgba(13,231,242,0.6); }
  .qt-body { background: var(--bg); color: #E0E0E0; height: 100vh; width: 100vw; overflow: hidden; position: relative; font-family: 'Space Mono', monospace; }
`;

function Corner({ cls }) {
  return <div className={`qt-corner ${cls}`} />;
}

function StatCard({ icon, label, value, unit, fillClass, fillWidth, barContent, hasScan }) {
  return (
    <div className="qt-stat-card">
      <span className="qt-stat-icon material-symbols-outlined">{icon}</span>
      <div className="qt-stat-label">{label}</div>
      <div className="qt-stat-value">{value} <span className="qt-stat-unit">{unit}</span></div>
      <div className="qt-stat-bar">
        {barContent || <div className={`qt-stat-fill ${fillClass}`} style={{ width: fillWidth }} />}
      </div>
      {hasScan && <div className="qt-stat-scan" />}
    </div>
  );
}

export default function QuantumTerminal() {
  const styleRef = useRef(null);

  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = css;
    document.head.appendChild(el);
    styleRef.current = el;
    return () => document.head.removeChild(el);
  }, []);

  return (
    <div className="qt-body">
      {/* Overlays */}
      <div className="qt-scanlines" />
      <div className="qt-vignette" />
      <div className="qt-grid" />
      <div className="qt-scan-traveler" />

      {/* Decorative elements */}
      <div className="qt-deco-left">
        {[100, 80, 90, 100, 70].map((w, i) => (
          <div key={i} className="qt-deco-bar" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="qt-deco-circle">
        <div style={{ position: "absolute", inset: 16, border: "1px dashed rgba(13,231,242,0.3)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", inset: 48, border: "1px dotted rgba(13,231,242,0.4)", borderRadius: "50%" }} />
      </div>
      <div className="qt-lightning" />

      {/* Main content */}
      <div className="qt-main">

        {/* Header */}
        <div className="qt-header">
          <div className="qt-header-line" />
          <div className="qt-icon-wrap">
            <div className="qt-icon-glow" />
            <div className="qt-icon-box">
              <span className="material-symbols-outlined">developer_board</span>
              <Corner cls="qt-corner-tl" />
              <Corner cls="qt-corner-tr" />
              <Corner cls="qt-corner-bl" />
              <Corner cls="qt-corner-br" />
            </div>
          </div>
          <h1 className="qt-god-title">GOD_MODE: INITIATED</h1>
          <div className="qt-badge-row">
            <span className="qt-badge">VOLTAGE STABILIZED</span>
            <span className="qt-accent-dot">●</span>
            <span className="qt-badge">GPU OVERCLOCK ACTIVE</span>
          </div>
        </div>

        {/* Stat cards */}
        <div className="qt-stat-grid">
          <StatCard icon="memory" label="GPU_CORE_TEMP" value="42°C" unit="STABLE" fillClass="qt-stat-fill" fillWidth="45%" hasScan style={{ background: "var(--c)" }} />
          <StatCard icon="storage" label="VRAM_ALLOCATION" value="24GB" unit="/ 24GB" barContent={
            <div className="qt-stat-fill" style={{ width: "98%", background: "var(--accent)", animation: "pulse 1.5s infinite" }} />
          } />
          <StatCard icon="wifi_tethering" label="UPLINK_SPEED" value="10Gbps" unit="FIBER" barContent={
            <div style={{ display: "flex", gap: 2 }}>
              {[1, 0.8, 0.6, 0.4, 0.2].map((o, i) => (
                <span key={i} style={{ background: "var(--c)", height: 4, width: 4, display: "block", opacity: o }} />
              ))}
            </div>
          } />
        </div>

        {/* Progress */}
        <div className="qt-progress-wrap">
          <div className="qt-progress-header">
            <span style={{ letterSpacing: "0.2em", animation: "pulse 1.5s infinite" }}>BOOTING HYPERVISOR...</span>
            <span style={{ fontWeight: 700 }}>100%</span>
          </div>
          <div className="qt-progress-track">
            <div className="qt-progress-chip" />
            <div className="qt-progress-fill">
              <div className="qt-progress-stripe" />
              <div className="qt-progress-tip" />
            </div>
          </div>
          <div className="qt-progress-meta">
            <span>ADDRESS: 0x7FFF8900</span>
            <span>HEAP: OK</span>
            <span>STACK: OK</span>
            <span>BUFFER: FLUSHED</span>
          </div>
        </div>

        {/* Terminal log */}
        <div className="qt-terminal">
          <div className="qt-log-header">
            <div className="qt-log-dot" style={{ background: "var(--accent)", animation: "pulse 1.5s infinite" }} />
            <div className="qt-log-dot" style={{ background: "rgba(234,179,8,0.5)" }} />
            <div className="qt-log-dot" style={{ background: "rgba(34,197,94,0.5)" }} />
            <span className="qt-log-cmd">root@quantum-terminal:~# ./init_god_mode.sh</span>
          </div>
          <div className="qt-log-lines">
            <div className="qt-log-line"><span className="qt-log-ts">[00:01:42]</span><span className="qt-log-msg">Allocating neural tensors...</span></div>
            <div className="qt-log-line"><span className="qt-log-ts">[00:01:43]</span><span className="qt-log-msg">Bypassing mainframe security protocols...</span></div>
            <div className="qt-log-line"><span className="qt-log-ts">[00:01:44]</span><span className="qt-log-msg qt-log-warn">WARNING: Power consumption spiking &gt; 9000W</span></div>
            <div className="qt-log-line"><span className="qt-log-ts">[00:01:45]</span><span className="qt-log-msg" style={{ color: "var(--c)" }}>Rerouting auxiliary power to GPU Cluster A...</span></div>
            <div className="qt-log-line">
              <span className="qt-log-ts">[00:01:46]</span>
              <span className="qt-log-msg qt-log-ok">&gt; SYSTEM READY. AWAITING COMMAND... <span className="qt-blink" /></span>
            </div>
          </div>
          <div className="qt-log-scan" />
        </div>

        {/* Access Granted */}
        <div className="qt-access-wrap">
          <div className="qt-access-box">
            <h2 className="qt-access-title" data-text="ACCESS GRANTED">ACCESS GRANTED</h2>
            <div className="qt-access-shine" />
            <div className="qt-access-corner-tl" />
            <div className="qt-access-corner-br" />
          </div>
          <div className="qt-user-line">
            <span className="material-symbols-outlined">verified_user</span>
            USER IDENTIFIED: <span className="qt-user-badge">ADMIN_ALEX</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="qt-footer">
        <div className="qt-footer-left">
          <div className="qt-footer-c">SYS_DIAGNOSTIC_TOOL</div>
          <div>MEM: 128TB // OPTIMAL</div>
          <div>QUANTUM_CORES: 1024 [ACTIVE]</div>
          <div>LATENCY: 0.00001ms (SUPERCONDUCTOR)</div>
        </div>
        <div className="qt-footer-right">
          <div className="qt-footer-c">THE_QUANTUM_TERMINAL</div>
          <div>v3.0.0-GOD_MODE</div>
          <div>© 2024 ALEX RIVERA</div>
        </div>
      </div>
    </div>
  );
}
