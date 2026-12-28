import { X, RotateCcw } from 'lucide-react';
import { FX_ITEMS, LOOKS } from '../data/content.js';

export default function FxDrawer({ open, onClose, fx, onToggleFx, look, onLook, onDeal }) {
  return (
    <>
      <div className={`fx-scrim${open ? ' is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside
        id="fx-drawer"
        className={`fx-drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="false"
        aria-label="FX inspector"
        aria-hidden={!open}
        {...(!open ? { inert: '' } : {})}
      >
        <div className="fx-head">
          <h2 className="fx-title">FX Inspector</h2>
          <button type="button" className="fx-close" onClick={onClose} aria-label="Close FX inspector">
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="fx-body">
          <p className="fx-lede">Every effect is rendered live. Switch one off to see the scene lose it.</p>

          <div className="fx-section">
            <h3 className="fx-section-title">Effects</h3>
            <div className="fx-list" role="group" aria-label="Live effects">
              {FX_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="switch"
                  aria-checked={fx[item.key]}
                  className="fx-row"
                  data-fx={item.key}
                  onClick={() => onToggleFx(item.key)}
                >
                  <span className="fx-row-text">
                    <span className="fx-label">{item.label}</span>
                    <span className="fx-detail">{item.detail}</span>
                  </span>
                  <span className="switch" aria-hidden="true">
                    <span className="switch-knob" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="fx-section">
            <h3 className="fx-section-title">Look Preset</h3>
            <div className="fx-look-grid" role="group" aria-label="Look presets">
              {LOOKS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className="look-chip"
                  data-look-chip={l.id}
                  aria-pressed={look === l.id}
                  onClick={() => onLook(l.id)}
                >
                  <span className="look-dots" aria-hidden="true">
                    <span style={{ background: l.key.color }} />
                    <span style={{ background: l.rim.color }} />
                    <span style={{ background: l.bg }} />
                  </span>
                  <span className="look-name">{l.name}</span>
                  <span className="look-blurb">{l.blurb}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="fx-foot">
            <button type="button" className="deal-btn" onClick={onDeal}>
              <RotateCcw size={15} strokeWidth={1.9} aria-hidden="true" />
              <span>Deal Again</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
