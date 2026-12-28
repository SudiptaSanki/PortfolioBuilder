export default function TopBar({ soundOn, onToggleSound, onHome }) {
  return (
    <header className="topbar">
      <button type="button" className="brand" onClick={onHome} aria-label="Vespera Horology — back to the top of the stage">
        <span className="brand-mark" aria-hidden="true">V</span>
        <span className="brand-word">VESPERA</span>
        <span className="brand-sub">HOROLOGY</span>
      </button>
      <p className="topbar-mid" aria-hidden="true">CALIBRE V58 — AUTOMATIC · 138G</p>
      <button
        type="button"
        className={`tick-toggle ${soundOn ? 'is-on' : ''}`}
        onClick={onToggleSound}
        aria-pressed={soundOn}
        aria-label="Escapement tick sound"
        data-sound={soundOn ? 'on' : 'off'}
      >
        <span className="tick-bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="tick-label">TICK</span>
        <span className="tick-state">{soundOn ? 'ON' : 'OFF'}</span>
      </button>
    </header>
  );
}
