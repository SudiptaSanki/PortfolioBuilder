import { ChevronDown, RotateCcw } from 'lucide-react';
import { FORMATIONS, FX_ITEMS, LOOKS } from '../data/content.js';

// The 7-FX controls, tucked into one quiet accordion at the foot of the page
// so the collector sees an edition studio first and a renderer switchboard
// only if they go looking for it.
export default function StudioLighting({ open, onToggle, formation, inspecting, onFormation, fx, onToggleFx, look, onLook, onDeal }) {
  return (
    <section className="lighting" id="studio-lighting" aria-label="Studio lighting controls">
      <div className="wrap">
        <div className="lighting-card">
          <button
            type="button"
            className="lighting-head"
            data-lighting-toggle
            aria-expanded={open}
            aria-controls="lighting-panel"
            onClick={onToggle}
          >
            <span className="lighting-head-text">
              <span className="lighting-title">Studio lighting</span>
              <span className="lighting-meta">Card formation, light look and the seven live effects behind the hero scene</span>
            </span>
            <ChevronDown className="lighting-chevron" size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>

          <div id="lighting-panel" className={`lighting-panel${open ? ' is-open' : ''}`} aria-hidden={!open} {...(!open ? { inert: '' } : {})}>
            <div className="lighting-panel-inner">
              <div className="lighting-grid">
                <div className="lighting-col">
                  <h3 className="fx-section-title">Formation</h3>
                  <div className="seg" role="group" aria-label="Card formation">
                    {FORMATIONS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        className="seg-btn"
                        data-formation-pill={f.id}
                        aria-pressed={formation === f.id && !inspecting}
                        onClick={() => onFormation(f.id)}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <p className="lighting-note">Formation changes close an open edition sheet and return the cards to the stage.</p>
                  <button type="button" className="deal-btn" data-deal onClick={onDeal}>
                    <RotateCcw size={15} strokeWidth={1.9} aria-hidden="true" />
                    <span>Deal the cards again</span>
                  </button>
                </div>

                <div className="lighting-col">
                  <h3 className="fx-section-title">Light look</h3>
                  <div className="look-grid" role="group" aria-label="Light look presets">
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

                <div className="lighting-col lighting-col--fx">
                  <h3 className="fx-section-title">Live effects</h3>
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
