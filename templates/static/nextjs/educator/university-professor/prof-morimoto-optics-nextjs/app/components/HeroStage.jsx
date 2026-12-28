'use client';

import OpticalBench from './OpticalBench.jsx';
import { useBench } from './BenchProvider.jsx';
import { HERO } from '../lib/data.js';
import { WAVELENGTHS, WHITE_SAMPLES, PRISM_HALF_SPAN } from '../lib/opticsMath.js';

const f1 = (v) => (v == null || Number.isNaN(v) ? '—' : v.toFixed(1).replace('-', '−'));
const fAngle = (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)}°`;

export default function HeroStage() {
  const { wavelength, setWavelength, angle, setAngle, resetAngle, readout, openVisit } = useBench();

  const modeTxt = readout.isWhite ? `WHITE · ${WHITE_SAMPLES.length} RAYS` : `${readout.label} · ${readout.name.toUpperCase()}`;

  return (
    <section className="hero" id="bench" aria-label="Interactive optical bench">
      <div className="hero__stage">
        <OpticalBench />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__top">
          <div className="hero__intro">
            <p className="hero__kicker">
              <span className="hero__kicker-dot" aria-hidden="true" />
              Quantum Optics &amp; Photonics Laboratory · KIPS Kyoto
            </p>
            <h1 className="hero__title">
              <span>Prof. Kenji</span>{' '}
              <em>Morimoto</em>
            </h1>
            <p className="hero__role">Chair of Experimental Photonics · Department of Applied Physics</p>
            <p className="hero__lede">{HERO.lede}</p>
            <div className="hero__cta">
              <a className="btn btn--primary" href="#publications">
                Read selected publications <span aria-hidden="true">→</span>
              </a>
              <button type="button" className="btn btn--ghost" onClick={() => openVisit('visit')} data-testid="hero-visit-btn">
                Request a lab visit
              </button>
            </div>
          </div>

          <p className="hero__hint" data-testid="bench-hint">
            <span className="hero__hint-line" aria-hidden="true" />
            {HERO.benchHint}
          </p>
        </div>

        <div className="hero__hud">
          <div className={`hud-card ${readout.tir ? 'is-tir' : ''}`} data-testid="readout-card">
            <div className="hud-card__head">
              <span className="hud-card__title">Snell readout</span>
              <span className="hud-card__mode" data-testid="readout-mode">
                {modeTxt}
                {readout.tir ? ' · TIR' : ''}
              </span>
            </div>
            <dl className="hud-grid">
              <div>
                <dt>n(λ)</dt>
                <dd data-testid="readout-n">{readout.n.toFixed(4)}</dd>
              </div>
              <div>
                <dt>θ₁ in</dt>
                <dd data-testid="readout-theta1">{f1(readout.theta1)}°</dd>
              </div>
              <div>
                <dt>θ₂ glass</dt>
                <dd data-testid="readout-theta2">{f1(readout.theta2)}°</dd>
              </div>
              <div>
                <dt>δ dev</dt>
                <dd data-testid="readout-delta">{readout.delta != null ? `${f1(readout.delta)}°` : 'TIR'}</dd>
              </div>
              <div>
                <dt>δ min</dt>
                <dd data-testid="readout-delta-min">{f1(readout.deltaMin)}°</dd>
              </div>
              <div>
                <dt>{readout.isWhite ? 'Δδ fan' : 'θ prism'}</dt>
                <dd data-testid={readout.isWhite ? 'readout-spread' : 'readout-prism'}>
                  {readout.isWhite ? `${f1(readout.spread)}°` : fAngle(angle)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="dock">
            <div className="dock__group dock__waves">
              <span className="dock__label">Source</span>
              <div className="waves" role="group" aria-label="Laser source wavelength">
                {WAVELENGTHS.map((w) => (
                  <button
                    key={w.key}
                    type="button"
                    className={`wave ${wavelength === w.key ? 'is-active' : ''}`}
                    aria-pressed={wavelength === w.key}
                    onClick={() => setWavelength(w.key)}
                    data-testid={`wl-${w.key}`}
                  >
                    <span
                      className={`wave__dot ${w.key === 'white' ? 'is-spectrum' : ''}`}
                      style={w.key === 'white' ? undefined : { '--c': w.ui }}
                      aria-hidden="true"
                    />
                    <span className="wave__txt">
                      <b>{w.label}</b>
                      <i>{w.name}</i>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="dock__group dock__prism">
              <label className="dock__label" htmlFor="prism-slider">
                Prism rotation <b data-testid="slider-val">{fAngle(angle)}</b>
              </label>
              <div className="prism-ctrl">
                <input
                  id="prism-slider"
                  type="range"
                  min={PRISM_HALF_SPAN[0]}
                  max={PRISM_HALF_SPAN[1]}
                  step="0.5"
                  value={angle}
                  onChange={(e) => setAngle(e.target.value)}
                  aria-valuetext={`${fAngle(angle)}`}
                  data-testid="prism-slider"
                />
                <button type="button" className="mini-btn" onClick={resetAngle} data-testid="prism-reset" title="Return the prism to +15°">
                  Reset
                </button>
              </div>
              <span className="dock__hint">
                <span className="dock__hint-ico" aria-hidden="true">↔</span> Drag the glass · range −55° to +55°
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__bar" role="list" aria-label="At a glance">
        {HERO.stats.map((s) => (
          <div className="hero__bar-cell" role="listitem" key={s.k}>
            <span>{s.k}</span>
            <b>{s.v}</b>
          </div>
        ))}
      </div>
    </section>
  );
}
