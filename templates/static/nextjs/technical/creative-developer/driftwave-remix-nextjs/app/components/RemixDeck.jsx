'use client';

import { Play, VolumeX } from 'lucide-react';
import { SCENES, STEMS, STEM_ORDER, formatHz, cutoffHz } from '../data/content.js';
import Knob from './Knob.jsx';

const METER_BARS = [0.34, 0.72, 0.5, 0.92, 0.62, 0.84, 0.44];

function StemStrip({ id, st, audible, bpm, onMute, onSolo, onGain, onCut }) {
  const meta = STEMS[id];
  const pct = Math.round(st.gain * 100);
  const hz = cutoffHz(id, st.cut);
  const stateLabel = st.mute ? 'muted' : st.solo ? 'solo' : audible ? 'live' : 'cut';
  return (
    <article
      className="stem"
      data-stem={id}
      data-audible={audible ? 'true' : 'false'}
      data-mute={st.mute ? 'true' : 'false'}
      data-solo={st.solo ? 'true' : 'false'}
      style={{ '--stem': meta.color, '--bpm': bpm }}
    >
      <header className="stem-head">
        <span className="stem-dot" aria-hidden="true" />
        <h3>{meta.name}</h3>
        <span className="stem-state">{stateLabel}</span>
      </header>
      <p className="stem-role">{meta.role}</p>

      <div className="stem-meter" aria-hidden="true">
        {METER_BARS.map((h, i) => (
          <span key={i} style={{ '--i': i, '--h': h }} />
        ))}
      </div>

      <div className="stem-fader">
        <label className="stem-label" htmlFor={`fader-${id}`}>
          Level
        </label>
        <input
          id={`fader-${id}`}
          className="dw-range"
          data-testid={`fader-${id}`}
          type="range"
          min="0"
          max="100"
          step="1"
          value={pct}
          aria-label={`${meta.name} level`}
          aria-valuetext={`${pct} percent`}
          onChange={(e) => onGain(id, Number(e.target.value) / 100)}
          style={{ '--fill': `${pct}%` }}
        />
        <span className="stem-val">{pct}%</span>
      </div>

      <div className="stem-knob">
        <span className="stem-label">Cutoff</span>
        <Knob
          label={`${meta.name} filter cutoff`}
          value={st.cut}
          display={formatHz(hz)}
          color={meta.color}
          onChange={(v) => onCut(id, v)}
          testId={`knob-${id}`}
        />
      </div>

      <div className="stem-buttons">
        <button
          type="button"
          className="tog tog-mute"
          data-testid={`mute-${id}`}
          aria-pressed={st.mute}
          aria-label={`Mute ${meta.name}`}
          onClick={() => onMute(id)}
        >
          Mute
        </button>
        <button
          type="button"
          className="tog tog-solo"
          data-testid={`solo-${id}`}
          aria-pressed={st.solo}
          aria-label={`Solo ${meta.name}`}
          onClick={() => onSolo(id)}
        >
          Solo
        </button>
      </div>
    </article>
  );
}

export default function RemixDeck({
  sceneId,
  bpm,
  stems,
  audible,
  playing,
  audioState,
  onScene,
  onMute,
  onSolo,
  onGain,
  onCut,
  onTogglePlay,
}) {
  const activeScene = SCENES.find((s) => s.id === sceneId) || SCENES[0];
  const engineNote = playing
    ? audioState === 'running'
      ? 'Engine live. Analyser FFT drives the 64 bands.'
      : 'Resuming the audio engine…'
    : audioState === 'unsupported'
      ? 'Web Audio is not available in this browser, so the stage keeps its preview clock.'
      : 'Engine muted. A tempo clock drives the stage.';

  return (
    <section id="mixer" className="section dw-mixer reveal" aria-labelledby="mixer-title">
      <header className="section-head">
        <div>
          <p className="kicker">The remix console</p>
          <h2 id="mixer-title">Four stems, one console.</h2>
        </div>
        <p className="section-lead">
          Every sound here is synthesised live in the browser: drums from filtered noise, bass and pads
          from oscillators, a generated reverb. Mute, solo, ride a fader or turn a cutoff, then switch the
          scene to hear and see the whole stage change.
        </p>
      </header>

      <div className="deck" data-scene={sceneId} data-playing={playing ? 'true' : 'false'}>
        <div className="deck-top">
          <div className="scene-list" role="group" aria-label="Scene presets">
            {SCENES.map((sc) => {
              const active = sc.id === sceneId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  className="scene-card"
                  data-testid={`scene-${sc.id}`}
                  aria-pressed={active}
                  onClick={() => onScene(sc.id)}
                >
                  <span
                    className="scene-swatch"
                    aria-hidden="true"
                    style={{ background: `linear-gradient(135deg, ${sc.accent[0]}, ${sc.accent[1]})` }}
                  />
                  <span className="scene-name">{sc.name}</span>
                  <span className="scene-meta">
                    {sc.bpm} BPM · {sc.key}
                  </span>
                  <span className="scene-mood">{sc.mood}</span>
                </button>
              );
            })}
          </div>

          <div className="deck-transport">
            <button
              type="button"
              className="btn-engine"
              data-testid="deck-play"
              data-playing={playing ? 'true' : 'false'}
              aria-pressed={playing}
              onClick={onTogglePlay}
            >
              {playing ? <VolumeX size={18} strokeWidth={2} aria-hidden="true" /> : <Play size={18} strokeWidth={2} aria-hidden="true" />}
              <span>{playing ? 'Mute engine' : 'Play engine'}</span>
            </button>
            <p className="deck-engine-note" aria-live="polite">
              {engineNote}
            </p>
          </div>
        </div>

        <div className="stem-grid">
          {STEM_ORDER.map((id) => (
            <StemStrip
              key={id}
              id={id}
              st={stems[id]}
              audible={audible[id]}
              bpm={bpm}
              onMute={onMute}
              onSolo={onSolo}
              onGain={onGain}
              onCut={onCut}
            />
          ))}
        </div>

        <p className="deck-foot">
          Scene: <strong>{activeScene.name}</strong> · {bpm} BPM in {activeScene.key}. Solo overrides the other
          stems until you release it. Every control works while muted, so you can set the mix before pressing Play.
        </p>
      </div>
    </section>
  );
}
