import { useCallback, useEffect, useRef, useState } from 'react';
import { createClothStage } from '../lib/clothStage';
import { MATERIALS, MATERIAL_MAP } from '../data/materials';

const SWATCH_MAP = Object.fromEntries(MATERIALS.map((m) => [m.id, m.shader]));
const pad2 = (n) => String(Math.round(n)).padStart(2, '0');

export default function Hero({ ready, reduced, onOpenFitting, onClothReady }) {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const clothReadyRef = useRef(onClothReady);
  clothReadyRef.current = onClothReady;
  const readyRef = useRef(ready);
  readyRef.current = ready;
  const [swatch, setSwatch] = useState('copper');
  const [wind, setWind] = useState(42);
  const [tension, setTension] = useState(55);
  const [framesReady, setFramesReady] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = heroRef.current;
    if (!canvas || !host) return undefined;
    const stage = createClothStage(canvas, host, {
      reduced,
      active: readyRef.current,
      swatch: 'copper',
      wind: 42,
      tension: 55,
      swatches: SWATCH_MAP,
      onFirstFrame: () => {
        setFramesReady(true);
        if (clothReadyRef.current) clothReadyRef.current();
      },
      onUnsupported: () => {
        setUnsupported(true);
        if (clothReadyRef.current) clothReadyRef.current();
      }
    });
    stageRef.current = stage;
    return () => {
      if (stage) stage.destroy();
      stageRef.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    if (stageRef.current) stageRef.current.setActive(ready);
  }, [ready]);

  const pickSwatch = useCallback((id) => {
    setSwatch(id);
    if (stageRef.current) stageRef.current.setSwatch(id);
  }, []);

  const changeWind = useCallback((e) => {
    const v = Number(e.target.value);
    setWind(v);
    if (stageRef.current) stageRef.current.setWind(v);
  }, []);

  const changeTension = useCallback((e) => {
    const v = Number(e.target.value);
    setTension(v);
    if (stageRef.current) stageRef.current.setTension(v);
  }, []);

  const resetCloth = useCallback(() => {
    setSwatch('copper');
    setWind(42);
    setTension(55);
    if (stageRef.current) stageRef.current.reset();
  }, []);

  const scrollToLookbook = (e) => {
    e.preventDefault();
    const el = document.querySelector('#lookbook');
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const material = MATERIAL_MAP[swatch];
  const drapeWord = tension > 62 ? 'fluid' : tension > 32 ? 'balanced' : 'taut';
  const stateLabel = `${material.name.toUpperCase()} · W${pad2(wind)} · T${pad2(tension)}`;

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`hero${ready ? ' is-ready' : ''}${framesReady ? ' is-live' : ''}`}
      data-hero
      data-swatch={swatch}
      data-wind={wind}
      data-tension={tension}
    >
      <div className="hero-ambient" aria-hidden="true" data-ambient={swatch} />
      {unsupported ? (
        <div className="hero-webgl-fallback" aria-hidden="true" />
      ) : (
        <canvas
          ref={canvasRef}
          className="cloth-canvas hero-canvas"
          data-cloth-canvas
          aria-label="Interactive 3D cloth drape — drag to ripple the fabric, hover to catch light"
        />
      )}
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="kicker-line" aria-hidden="true" />
            COMPUTATIONAL KNITWEAR &amp; DIGITAL COUTURE — LISBON
          </p>
          <h1 className="hero-title">
            <span>Cloth,</span>
            <em>coded to</em>
            <span>move.</span>
          </h1>
          <p className="hero-lede">
            Soraia Atelier weaves physical yarn with live GPU drapery — four house textiles, six SS26
            collections and zero-waste pattern blocks, cut by hand in Lisbon.
          </p>
          <div className="hero-ctas">
            <a
              href="#lookbook"
              className="btn btn-copper hero-cta-main"
              onClick={scrollToLookbook}
              data-magnetic
              data-cursor-label="WALK"
            >
              Walk the lookbook <span aria-hidden="true">↓</span>
            </a>
            <button
              type="button"
              className="btn btn-ghost hero-cta-ghost"
              onClick={() => onOpenFitting({ interest: 'Private Fitting' })}
              data-cursor-label="BOOK"
            >
              Book a private fitting
            </button>
          </div>
          <ul className="hero-stats" aria-label="Atelier facts">
            <li>
              <b>06</b>
              <span>SS26 collections</span>
            </li>
            <li>
              <b>04</b>
              <span>house textiles</span>
            </li>
            <li>
              <b>100%</b>
              <span>traceable yarn</span>
            </li>
          </ul>
        </div>

        <aside className="cloth-deck" aria-label="Live cloth simulator controls">
          <div className="deck-head">
            <span className="mono-label">LIVE CLOTH — GLSL</span>
            <span className="deck-state" data-cloth-state>
              {stateLabel}
            </span>
          </div>
          <p className="deck-hint">
            Drag the cloth to ripple <i /> hover to catch light
          </p>

          <div className="deck-swatches" role="group" aria-label="Textile swatch">
            {MATERIALS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`swatch-btn${swatch === m.id ? ' is-active' : ''}`}
                data-swatch-btn={m.id}
                aria-pressed={swatch === m.id}
                onClick={() => pickSwatch(m.id)}
                data-cursor-label="SWITCH"
              >
                <span className="swatch-chip" style={{ background: m.gradient }} aria-hidden="true" />
                <span className="swatch-name">{m.short}</span>
              </button>
            ))}
          </div>

          <div className="deck-sliders">
            <label className="deck-slider">
              <span className="deck-slider-row">
                <span>Wind</span>
                <b data-wind-label>{pad2(wind)}</b>
              </span>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={wind}
                onChange={changeWind}
                data-slider="wind"
                aria-label="Wind strength"
              />
            </label>
            <label className="deck-slider">
              <span className="deck-slider-row">
                <span>Drape tension</span>
                <b data-tension-label>{pad2(tension)}</b>
              </span>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={tension}
                onChange={changeTension}
                data-slider="tension"
                aria-label="Drape tension"
              />
            </label>
          </div>

          <div className="deck-foot">
            <span className="deck-drape" data-drape-label>
              Drape {drapeWord} · {Math.round(tension)}%
            </span>
            <button type="button" className="deck-reset" onClick={resetCloth} data-cursor-label="RESET">
              Reset cloth ↺
            </button>
          </div>
        </aside>
      </div>

      <div className="hero-scrollhint" aria-hidden="true">
        <span>SCROLL TO DRAPE</span>
        <i />
      </div>
    </section>
  );
}
