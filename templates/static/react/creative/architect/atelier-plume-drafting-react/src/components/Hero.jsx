import { useCallback, useEffect, useRef, useState } from 'react';
import { createPavilionStage, MODES } from '../lib/pavilionStage';

function FallbackSvg() {
  // Static axonometric line drawing shown only if WebGL is unavailable.
  return (
    <svg className="hero__fallback" viewBox="0 0 640 420" aria-hidden="true">
      <g fill="none" stroke="#1E4ED8" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M120 250l200-92 200 92-200 92z" fill="#EEF3FF" />
        <path d="M120 250v16l200 92v-16M520 250v16l-200 92v-16" />
        <path d="M168 214l132 61v58M472 214l-132 61" />
        <path d="M200 232v-84l120 55v84M440 232v-54l-120-55" fill="#F4F8FF" />
        <path d="M200 148l120-55 120 55M320 232v85" />
        <path d="M290 218h44v36h-44zM362 232h44v36h-44z" fill="#FFFFFF" />
        <path d="M236 170l38-18M300 140l54 25M420 196l24-11" />
        <circle cx="312" cy="188" r="7" fill="#DC2626" stroke="none" />
      </g>
    </svg>
  );
}

// Hero: one quiet drafting sheet. Headline, one line of copy, handwritten notes, the cobalt
// ink-wash pavilion, three plain text mode links and whisper-quiet edge coordinates.
export default function Hero({ ready, reduced, pins, onOpenCommission, onStageReady }) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const pinsLayerRef = useRef(null);
  const stageRef = useRef(null);
  const azRef = useRef(null);
  const onStageReadyRef = useRef(onStageReady);
  onStageReadyRef.current = onStageReady;
  const [mode, setMode] = useState('ink');

  const handleFrameRef = useRef(() => {});
  handleFrameRef.current = ({ az }) => {
    const el = azRef.current;
    if (!el) return;
    const v = String(Math.round(az) % 360).padStart(3, '0');
    if (el.textContent !== v) el.textContent = v;
  };

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    const stage = createPavilionStage({
      canvas,
      host,
      pinsLayer: pinsLayerRef.current,
      pins: pins.map((p) => ({ id: p.id, pos: p.pos })),
      reduced,
      onFrame: (data) => handleFrameRef.current(data),
      onReady: () => {
        if (onStageReadyRef.current) onStageReadyRef.current();
      }
    });
    stageRef.current = stage;
    setMode('ink');
    return () => {
      stage.destroy();
      stageRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const chooseMode = useCallback((id) => {
    setMode(id);
    if (stageRef.current) stageRef.current.setMode(id);
  }, []);

  const resetView = useCallback(() => {
    if (stageRef.current) stageRef.current.resetView();
  }, []);

  return (
    <section id="model" className={`hero${ready ? ' is-ready' : ''}`} data-mode={mode} aria-labelledby="hero-title">
      <span className="regmark regmark--tl" aria-hidden="true" />
      <span className="regmark regmark--bl" aria-hidden="true" />
      <span className="regmark regmark--br" aria-hidden="true" />

      <div className="hero__copy">
        <p className="hero__eyebrow">
          Atelier Plume <i aria-hidden="true" /> Spatial &amp; Exhibition Design <i aria-hidden="true" /> Nantes
        </p>
        <h1 id="hero-title" className="hero__title">
          Space, drawn
          <br />
          <span className="hero__title-em">
            to scale.
            <svg className="swash" viewBox="0 0 340 18" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M4 11C58 3 122 15 190 8S292 6 336 11" />
            </svg>
          </span>
        </h1>
        <p className="hero__lede">
          Exhibition pavilions, museum galleries and touring shows. Drawn by hand, built at full size.{' '}
          <a className="hero__link" href="#commissions">
            See the commissions ↓
          </a>
        </p>
        <p className="hand hand--hero" aria-hidden="true">
          start on paper, always
          <svg viewBox="0 0 74 34" aria-hidden="true">
            <path pathLength="1" d="M4 6C22 30 46 30 68 12M68 12l-12 1M68 12l-3 11" />
          </svg>
        </p>
      </div>

      <div className="hero__stage" ref={hostRef}>
        <canvas
          ref={canvasRef}
          className="hero__canvas"
          tabIndex={0}
          aria-label="Interactive 3D model of Pavilion Study 07, a modular exhibition pavilion. Drag to orbit, scroll to zoom, or use the arrow keys when the model is focused."
        />
        <FallbackSvg />
        <div className="hero__pins" ref={pinsLayerRef}>
          {pins.map((p) => (
            <button
              key={p.id}
              type="button"
              className="pin"
              data-pin={p.id}
              data-visible="0"
              onClick={() => onOpenCommission(p.commissionId)}
              aria-label={`Open case sheet ${p.id}: ${p.title}`}
            >
              <span className="pin__no">{p.id}</span>
              <span className="pin__tag">{p.title}</span>
            </button>
          ))}
        </div>

        <div className="hand-anno hero__note-model" aria-hidden="true">
          <span>drag to turn it</span>
          <svg viewBox="0 0 96 46">
            <path pathLength="1" d="M90 6C62 5 38 14 12 36M12 36l13-2M12 36l2-13" />
          </svg>
        </div>
      </div>

      <div className="hero__foot">
        <div className="hero__modes" role="group" aria-label="Render mode">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`hero__mode${mode === m.id ? ' is-active' : ''}`}
              aria-pressed={mode === m.id}
              data-mode-btn={m.id}
              title={m.hint}
              onClick={() => chooseMode(m.id)}
            >
              {m.label}
            </button>
          ))}
          <button type="button" className="hero__mode hero__reset" onClick={resetView} title="Reset view">
            reset
          </button>
        </div>
        <p className="hero__coords" aria-hidden="true">
          <span>1:50</span>
          <span className="hero__coord-xy">
            X <b data-sheet-x>420.5</b>
          </span>
          <span className="hero__coord-xy">
            Y <b data-sheet-y>297.0</b>
          </span>
          <span className="hero__coord-xy hero__coord-az">
            AZ <b ref={azRef} data-az>036</b>°
          </span>
        </p>
      </div>
    </section>
  );
}
