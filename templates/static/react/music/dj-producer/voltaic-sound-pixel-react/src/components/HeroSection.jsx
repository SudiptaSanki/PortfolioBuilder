import { Volume2, VolumeX } from 'lucide-react';
import MagneticCTA from './MagneticCTA.jsx';
import { HERO, TEMPOS } from '../data/content.js';

export default function HeroSection({ bpm, onChangeBpm, audioOn, onToggleAudio, onNav }) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            {HERO.title}
          </h1>

          <div className="tempo-group" role="group" aria-label="Tempo">
            <span className="tempo-label">{HERO.tempoLabel}</span>
            <div className="tempo-pills">
              {TEMPOS.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`tempo-pill ${bpm === n ? 'is-active' : ''}`}
                  aria-pressed={bpm === n}
                  data-bpm={n}
                  onClick={() => onChangeBpm(n)}
                >
                  {n} BPM
                </button>
              ))}
            </div>
          </div>

          <p className="hero-lede">{HERO.lede}</p>

          <div className="hero-actions">
            <MagneticCTA
              href="#contact"
              className="btn btn-primary hero-cta"
              onClick={(e) => onNav('contact', e)}
              data-cta="book"
            >
              {HERO.cta}
            </MagneticCTA>

            <button
              type="button"
              className={`btn btn-ghost audio-toggle ${audioOn ? 'is-on' : ''}`}
              aria-pressed={audioOn}
              data-audio-toggle
              onClick={onToggleAudio}
            >
              {audioOn ? (
                <VolumeX size={18} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Volume2 size={18} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{audioOn ? HERO.audioOn : HERO.audioOff}</span>
            </button>
          </div>

          <a className="scroll-cue" href="#stages" onClick={(e) => onNav('stages', e)} aria-label={HERO.scroll}>
            <span className="scroll-cue-label">{HERO.scroll}</span>
            <span className="scroll-cue-line" aria-hidden="true">
              <span className="scroll-cue-dot" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
