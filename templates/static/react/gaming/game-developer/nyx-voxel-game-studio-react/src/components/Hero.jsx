import { useCallback, useRef, useState } from 'react';
import HeroScene from './HeroScene.jsx';
import Magnetic from './Magnetic.jsx';
import { HERO_STATS, STUDIO } from '../data/content.js';

const LIGHTS = [
  { id: 'daylight', label: 'Daylight', short: 'DAY' },
  { id: 'dusk', label: 'Dusk', short: 'DUSK' },
  { id: 'neon', label: 'Neon Night', short: 'NEON' }
];
const WEATHERS = [
  { id: 'clear', label: 'Clear', short: 'CLEAR' },
  { id: 'fireflies', label: 'Fireflies', short: 'FIREFLY' },
  { id: 'rain', label: 'Rain', short: 'RAIN' }
];

export default function Hero({ reduced, onOpenInquiry }) {
  const [light, setLight] = useState('daylight');
  const [weather, setWeather] = useState('clear');
  const [ready, setReady] = useState(false);
  const engineRef = useRef(null);
  const azimuthRef = useRef(null);

  const handleOrbit = useCallback((deg) => {
    if (azimuthRef.current) azimuthRef.current.textContent = `${String(deg).padStart(3, '0')}°`;
  }, []);

  const handleReady = useCallback((engine) => {
    setReady(true);
    const st = engine.getState();
    if (azimuthRef.current) azimuthRef.current.textContent = `${String(st.azimuth).padStart(3, '0')}°`;
  }, []);

  const resetView = () => {
    if (engineRef.current) engineRef.current.resetView();
  };

  const lightLabel = LIGHTS.find((l) => l.id === light)?.label || light;
  const weatherLabel = WEATHERS.find((w) => w.id === weather)?.label || weather;

  return (
    <section
      id="hero"
      className={`hero${ready ? ' is-ready' : ''}`}
      data-light={light}
      data-weather={weather}
      aria-labelledby="hero-title"
    >
      <div className="hero-canvas-wrap">
        <HeroScene
          reduced={reduced}
          light={light}
          weather={weather}
          engineRef={engineRef}
          onReady={handleReady}
          onOrbit={handleOrbit}
        />
        <div className="hero-vignette" aria-hidden="true" />
        <div className="hero-scanlines" aria-hidden="true" />
        <div className="hero-grid-overlay" aria-hidden="true" />
      </div>

      {/* Corner HUD readouts */}
      <div className="hero-hud hero-hud-bl" aria-hidden="true">
        <span className="hud-cross">+</span>
        <span>{STUDIO.coords}</span>
      </div>
      <div className="hero-hud hero-hud-br" aria-hidden="true">
        <span className="hud-live-dot" />
        <span>
          MODE // <b data-light-label>{lightLabel.toUpperCase()}</b>
        </span>
        <span className="hud-sep">/</span>
        <span>
          WX // <b data-weather-label>{weatherLabel.toUpperCase()}</b>
        </span>
      </div>

      <div className="hero-copy">
        <p className="hero-eyebrow">
          <span className="eyebrow-dot" />
          {STUDIO.tagline} · Est. {STUDIO.founded}
        </p>
        <h1 className="hero-title" id="hero-title">
          <span className="hero-title-line hero-title-a">NYX</span>
          <span className="hero-title-line hero-title-b">
            <span className="hero-amp">&amp;</span> VOXEL
          </span>
        </h1>
        <p className="hero-sub">
          We build small worlds you can pick up and turn over — co-op adventures, systems roguelites and
          interactive installations with living light, weather and sound.
        </p>
        <div className="hero-ctas">
          <Magnetic as="a" href="#worlds" className="btn btn-primary hero-cta-main" data-cursor-label="EXPLORE">
            <span>Explore the Worlds</span>
            <span className="btn-arrow" aria-hidden="true">
              ↓
            </span>
          </Magnetic>
          <Magnetic
            as="button"
            type="button"
            className="btn btn-ghost hero-cta-ghost"
            onClick={onOpenInquiry}
            data-cursor-label="PITCH"
          >
            Pitch a Project
          </Magnetic>
        </div>
        <ul className="hero-stats" aria-label="Studio at a glance">
          {HERO_STATS.map((s) => (
            <li key={s.l}>
              <strong>{s.v}</strong>
              <span>{s.l}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive diorama control deck */}
      <div className="hero-deck" role="group" aria-label="Live diorama controls">
        <div className="deck-head">
          <span className="deck-title">
            <i className="deck-pulse" aria-hidden="true" />
            LIVE DIORAMA
          </span>
          <span className="deck-orbit">
            AZ <b ref={azimuthRef}>045°</b>
          </span>
        </div>

        <div className="deck-row">
          <span className="deck-label" id="deck-light-label">
            LIGHT
          </span>
          <div className="deck-pills" role="group" aria-labelledby="deck-light-label">
            {LIGHTS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`deck-pill${light === l.id ? ' is-active' : ''}`}
                data-light-btn={l.id}
                aria-pressed={light === l.id}
                onClick={() => setLight(l.id)}
              >
                <span className="pill-swatch" data-swatch={l.id} aria-hidden="true" />
                <span className="pill-full">{l.label}</span>
                <span className="pill-short">{l.short}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="deck-row">
          <span className="deck-label" id="deck-weather-label">
            WX
          </span>
          <div className="deck-pills" role="group" aria-labelledby="deck-weather-label">
            {WEATHERS.map((w) => (
              <button
                key={w.id}
                type="button"
                className={`deck-pill${weather === w.id ? ' is-active' : ''}`}
                data-weather-btn={w.id}
                aria-pressed={weather === w.id}
                onClick={() => setWeather(w.id)}
              >
                <span className="pill-swatch" data-wx={w.id} aria-hidden="true" />
                <span className="pill-full">{w.label}</span>
                <span className="pill-short">{w.short}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="deck-foot">
          <span className="deck-hint">DRAG WORLD TO ORBIT · SHADERS LIVE</span>
          <button type="button" className="deck-reset" onClick={resetView} data-cursor-label="RESET">
            RESET VIEW
          </button>
        </div>
      </div>

      <a href="#worlds" className="hero-scroll" aria-label="Scroll to the worlds showcase">
        <span className="hero-scroll-line" />
        <span>SCROLL</span>
      </a>
    </section>
  );
}
