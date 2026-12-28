import { useRef, useState } from 'react';
import EqualizerBars from './EqualizerBars.jsx';
import Reveal from './Reveal.jsx';
import { RIG_MODES } from '../data/content.js';

export default function RigSection({ bpm, reduced, eqApiRef }) {
  const [mode, setMode] = useState('audio');
  const tabRefs = useRef({});
  const activeMode = RIG_MODES.find((m) => m.id === mode) || RIG_MODES[0];

  const focusTab = (id) => {
    setMode(id);
    const el = tabRefs.current[id];
    if (el) el.focus();
  };

  const onTabKeyDown = (e, index) => {
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % RIG_MODES.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + RIG_MODES.length) % RIG_MODES.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = RIG_MODES.length - 1;
    if (next !== null) {
      e.preventDefault();
      focusTab(RIG_MODES[next].id);
    }
  };

  return (
    <section id="rig" className="section rig-section" aria-labelledby="rig-heading">
      <div className="wrap">
        <Reveal className="section-head" reduced={reduced}>
          <div className="section-head-text">
            <h2 id="rig-heading">Sound and light, tuned as one rig</h2>
            <p className="section-lede">
              Three systems that share one clock, one power plan and one production desk.
            </p>
          </div>
          <p className="section-hint">Switch systems to see how each one is built.</p>
        </Reveal>

        <Reveal delay={70} reduced={reduced}>
          <div className="rig-tabs" role="tablist" aria-label="Rig systems">
            {RIG_MODES.map((m, i) => {
              const selected = m.id === mode;
              return (
                <button
                  key={m.id}
                  ref={(node) => {
                    tabRefs.current[m.id] = node;
                  }}
                  id={`rig-tab-${m.id}`}
                  type="button"
                  role="tab"
                  className={`rig-tab ${selected ? 'is-active' : ''}`}
                  aria-selected={selected}
                  aria-controls={`rig-panel-${m.id}`}
                  tabIndex={selected ? 0 : -1}
                  data-rig-tab={m.id}
                  onClick={() => setMode(m.id)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <div
            id={`rig-panel-${activeMode.id}`}
            className="rig-panel"
            role="tabpanel"
            aria-labelledby={`rig-tab-${activeMode.id}`}
            data-rig-mode={activeMode.id}
          >
            <div className="eq-card">
              <div className="eq-card-head">
                <span className="eq-card-label">{activeMode.label}</span>
                <span className="eq-card-bpm tnum">{bpm} BPM</span>
              </div>
              <EqualizerBars mode={activeMode.id} bpm={bpm} reduced={reduced} apiRef={eqApiRef} />
              <div className="eq-card-foot">
                <span className="tnum">40 Hz</span>
                <span className="eq-card-note">Pulse locked to tempo</span>
                <span className="tnum">16 kHz</span>
              </div>
            </div>

            <div className="rig-specs" key={activeMode.id}>
              <h3 className="rig-heading">{activeMode.heading}</h3>
              <p className="rig-blurb">{activeMode.blurb}</p>
              <dl className="rig-spec-list">
                {activeMode.specs.map((spec) => (
                  <div className="rig-spec" key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
