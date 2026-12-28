import { useEffect, useRef } from 'react';
import { PALETTES } from '../data/content.js';

export default function CustomiseDrawer({ cfg, palette, onChange, onPalette, onClose, onReset }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      if (prevFocus && prevFocus.focus) {
        try { prevFocus.focus({ preventScroll: true }); } catch (err) { /* noop */ }
      }
    };
  }, [onClose]);

  return (
    <div className="drawer-root">
      <div className="drawer-scrim" aria-hidden="true" onClick={onClose} />
      <aside
        id="customise-drawer"
        className="drawer"
        role="dialog"
        aria-modal="false"
        aria-label="Customise"
        ref={panelRef}
        tabIndex={-1}
      >
        <div className="drawer-head">
          <h2>Customise</h2>
          <button type="button" className="drawer-close" ref={closeRef} aria-label="Close customise panel" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          <div className="field">
            <label htmlFor="cu-brand">Brand name</label>
            <input
              id="cu-brand"
              type="text"
              value={cfg.brand}
              maxLength={28}
              autoComplete="off"
              onChange={(e) => onChange({ brand: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="cu-answer">Answer</label>
            <input
              id="cu-answer"
              type="text"
              value={cfg.answer}
              maxLength={32}
              autoComplete="off"
              onChange={(e) => onChange({ answer: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="cu-questions">Questions <span className="field-hint">one per line</span></label>
            <textarea
              id="cu-questions"
              rows={4}
              value={cfg.questionsText}
              spellCheck="false"
              onChange={(e) => onChange({ questionsText: e.target.value })}
            />
          </div>

          <div className="drawer-group">
            <span className="drawer-group-title">Swing</span>
            <div className="range-field">
              <div className="range-head">
                <label htmlFor="cu-speed">Swing speed</label>
                <output htmlFor="cu-speed">{cfg.speed.toFixed(2)}×</output>
              </div>
              <input
                id="cu-speed"
                type="range"
                min="0.5"
                max="1.9"
                step="0.05"
                value={cfg.speed}
                onChange={(e) => onChange({ speed: parseFloat(e.target.value) })}
              />
            </div>
            <div className="range-field">
              <div className="range-head">
                <label htmlFor="cu-size">Tile size</label>
                <output htmlFor="cu-size">{Math.round(cfg.tileScale * 100)}%</output>
              </div>
              <input
                id="cu-size"
                type="range"
                min="0.75"
                max="1.35"
                step="0.05"
                value={cfg.tileScale}
                onChange={(e) => onChange({ tileScale: parseFloat(e.target.value) })}
              />
            </div>
          </div>

          <div className="drawer-group">
            <span className="drawer-group-title">Colour</span>
            <label className="switch-row" htmlFor="cu-wipe">
              <span className="switch-copy">
                <strong>Colour wipe</strong>
                <span>The cord flips the background too</span>
              </span>
              <input
                id="cu-wipe"
                type="checkbox"
                role="switch"
                checked={cfg.wipe}
                onChange={(e) => onChange({ wipe: e.target.checked })}
              />
              <span className="switch-ui" aria-hidden="true" />
            </label>

            <div className="swatches" role="group" aria-label="Palette presets">
              {PALETTES.map((p) => {
                const active = p.id === cfg.paletteId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`swatch${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    aria-label={`${p.name} palette`}
                    title={p.name}
                    onClick={() => onPalette(p.id)}
                    style={{ background: `linear-gradient(135deg, ${p.bgA} 0 50%, ${p.bgB} 50% 100%)` }}
                  />
                );
              })}
            </div>
            <p className="swatch-name">{palette.name}</p>
          </div>
        </div>

        <div className="drawer-foot">
          <button type="button" className="btn-reset" onClick={onReset}>Reset to default</button>
        </div>
      </aside>
    </div>
  );
}
