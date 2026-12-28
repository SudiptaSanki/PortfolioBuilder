import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { LAYERS, STAGE_COPY } from '../data/site.js';
import { createPadEngine } from '../lib/padEngine.js';
import useReducedMotion from '../hooks/useReducedMotion.js';

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const MODE_E = { assembled: 0, exploded: 1, pcb: 1 };
const MODE_F = { assembled: 0, exploded: 0, pcb: 1 };
const MODE_OVERLAY = { assembled: 'hero', exploded: 'exploded', pcb: 'focus' };
const SCROLL_TARGET = { assembled: 0.015, exploded: 0.5, pcb: 0.885 };
const LABEL = { assembled: 'Assembled', exploded: 'Exploded', pcb: 'PCB focus' };

function FallbackDiagram() {
  // Static exploded diagram shown only when WebGL is unavailable.
  const layerPath =
    'M160 34 C196 22 236 24 262 38 C286 50 298 44 302 62 C306 86 302 108 292 128 C284 150 270 168 250 168 C234 168 228 150 222 132 C216 116 204 104 184 108 C166 112 148 112 128 108 C106 104 94 118 88 136 C82 156 74 170 56 170 C38 168 26 150 20 128 C12 108 12 84 18 62 C24 42 42 48 62 38 C88 24 124 22 160 34 Z';
  const ys = [30, 78, 126, 174, 222];
  const fills = ['#262a31', '#20242b', '#14342b', '#1c2027', '#161a20'];
  return (
    <div className="stage-fallback" aria-label="Exploded Vexor R1 diagram">
      <svg viewBox="0 0 320 270" role="img" aria-label="Five layers of the Vexor R1 stacked apart: shell, controls, main board, motors and cell, grip shell">
        <g opacity="0.35" stroke="#E87A3E" strokeWidth="1" strokeDasharray="2 5">
          <line x1="52" y1="18" x2="52" y2="252" />
          <line x1="268" y1="18" x2="268" y2="252" />
        </g>
        {ys.map((y, i) => (
          <g key={i} transform={`translate(0 ${y}) scale(0.92)`}>
            <path d={layerPath} fill={fills[i]} stroke={i === 2 ? '#D9A441' : '#3a4049'} strokeWidth="1.5" />
            {i === 2 && (
              <g stroke="#B3713F" strokeWidth="1.2" fill="none">
                <path d="M150 54 L190 54 L206 70 L236 70" />
                <path d="M154 62 L186 62 L198 74 L198 96" />
                <path d="M166 86 L166 116" />
                <rect x="146" y="78" width="38" height="22" fill="#15171b" stroke="#7a8490" />
                <circle cx="88" cy="98" r="12" fill="none" stroke="#D9A441" />
                <circle cx="234" cy="86" r="12" fill="none" stroke="#D9A441" />
              </g>
            )}
            {i === 0 && (
              <g fill="#101216">
                <circle cx="88" cy="98" r="13" />
                <circle cx="234" cy="86" r="13" />
                <rect x="142" y="60" width="46" height="24" rx="6" fill="#10241F" stroke="#E87A3E" strokeWidth="1.5" />
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

const Stage = forwardRef(function Stage({ highlight, onHoverLayer, onPickLayer, onOverlayChange }, ref) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [overlay, setOverlay] = useState('hero');
  const [mode, setMode] = useState('assembled');

  const cbRef = useRef({ onHoverLayer, onPickLayer, onOverlayChange });
  cbRef.current = { onHoverLayer, onPickLayer, onOverlayChange };
  const lastOverlay = useRef('hero');
  const lastScroll = useRef({ e: 0, f: 0 });

  const emitOverlay = (st) => {
    if (lastOverlay.current !== st) {
      lastOverlay.current = st;
      setOverlay(st);
      cbRef.current.onOverlayChange && cbRef.current.onOverlayChange(st);
    }
  };

  // ------------------------------------------------------------ engine boot
  useEffect(() => {
    let engine = null;
    try {
      engine = createPadEngine(canvasRef.current, {
        reduced,
        onHover: (layer) => cbRef.current.onHoverLayer && cbRef.current.onHoverLayer(layer),
        onPick: (layer) => cbRef.current.onPickLayer && cbRef.current.onPickLayer(layer)
      });
      engineRef.current = engine;
    } catch (err) {
      // WebGL unavailable — fall back to the static SVG diagram.
      setFailed(true);
      engineRef.current = null;
    }
    return () => {
      if (engine) engine.dispose();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // -------------------------------------------------------- reduced motion
  useEffect(() => {
    const engine = engineRef.current;
    if (engine) engine.setReduced(reduced);
    if (reduced) {
      // static mode: wrapper collapses to 100svh, selector drives the scene
      const m = mode;
      if (engine) engine.setMode(MODE_E[m], MODE_F[m], true);
      emitOverlay(MODE_OVERLAY[m]);
    } else if (!failed) {
      // back to scroll driving
      applyProgress(progressNow(), true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, failed]);

  // ----------------------------------------------------------- scroll drive
  function progressNow() {
    const el = wrapRef.current;
    if (!el) return 0;
    const span = el.offsetHeight - window.innerHeight;
    if (span <= 1) return 0;
    const rect = el.getBoundingClientRect();
    return clamp01(-rect.top / span);
  }

  function applyProgress(p, force = false) {
    const e = smooth(0.1, 0.44, p);
    const f = smooth(0.66, 0.9, p);
    const st = p < 0.22 ? 'hero' : p < 0.7 ? 'exploded' : 'focus';
    const m = st === 'hero' ? 'assembled' : st === 'exploded' ? 'exploded' : 'pcb';
    if (
      force ||
      Math.abs(e - lastScroll.current.e) > 0.001 ||
      Math.abs(f - lastScroll.current.f) > 0.001
    ) {
      lastScroll.current = { e, f };
      if (engineRef.current) engineRef.current.setScroll(e, f);
    }
    if (lastOverlay.current !== st) {
      if (engineRef.current) engineRef.current.clearHover();
      cbRef.current.onHoverLayer && cbRef.current.onHoverLayer(null);
      emitOverlay(st);
    }
    setMode((prev) => (prev === m ? prev : m));
  }

  useEffect(() => {
    if (reduced || failed) return undefined;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        applyProgress(progressNow());
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, failed]);

  // ------------------------------------------------------------ layer glow
  useEffect(() => {
    if (engineRef.current) engineRef.current.setHighlight(highlight == null ? null : highlight);
  }, [highlight]);

  // -------------------------------------------------- pause when out of view
  useEffect(() => {
    if (failed) return undefined;
    const el = wrapRef.current;
    const engine = engineRef.current;
    if (!el || !engine || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => engine.setActive(entry.isIntersecting));
      },
      { rootMargin: '120px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [failed]);

  // ------------------------------------------------------- external control
  useImperativeHandle(ref, () => ({
    isolate() {
      if (reduced || failed) {
        setMode('exploded');
        emitOverlay('exploded');
        if (engineRef.current) engineRef.current.setMode(1, 0, true);
        const wrap = wrapRef.current;
        if (wrap && !failed) {
          try {
            window.scrollTo({ top: wrap.offsetTop, behavior: 'auto' });
          } catch (err) {
            window.scrollTo(0, wrap.offsetTop);
          }
        }
        return;
      }
      const el = wrapRef.current;
      if (!el) return;
      const span = el.offsetHeight - window.innerHeight;
      const top = el.offsetTop + SCROLL_TARGET.exploded * span;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }));

  function goMode(m) {
    if (reduced || failed) {
      setMode(m);
      emitOverlay(MODE_OVERLAY[m]);
      if (engineRef.current) engineRef.current.setMode(MODE_E[m], MODE_F[m], true);
      return;
    }
    const el = wrapRef.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.offsetTop + SCROLL_TARGET[m] * span;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  // ---------------------------------------------------------------- caption
  let caption = STAGE_COPY.captionDefault;
  if (failed) caption = 'Static exploded view. Scroll on for the five layers, specs and editions.';
  else if (overlay === 'focus') caption = STAGE_COPY.captionFocus;
  else if (highlight != null) caption = LAYERS[highlight].caption;
  else if (overlay === 'exploded') caption = STAGE_COPY.captionExploded;

  return (
    <section
      id="stage"
      ref={wrapRef}
      className={`stage${reduced || failed ? ' is-static' : ''}${failed ? ' is-fallback' : ''}${overlay === 'hero' ? ' is-hero' : ''}`}
      aria-label="Vexor R1 interactive teardown"
    >
      <div className="stage-sticky">
        <div className="stage-bg" aria-hidden="true" />
        {failed ? (
          <FallbackDiagram />
        ) : (
          <div className="stage-canvas">
            <canvas
              ref={canvasRef}
              role="img"
              aria-label="3D exploded Vexor R1 controller. Scroll or use the view selector to open the five layers."
            />
          </div>
        )}

        <div className="stage-overlay">
          <div className={`stage-hero${overlay === 'hero' ? ' is-on' : ''}`} aria-hidden={overlay !== 'hero'}>
            <h1 className="stage-title">
              Vexor <span>R1</span>
            </h1>
            <p className="stage-sub">{STAGE_COPY.heroSub}</p>
          </div>

          <div className="stage-bottom">
            <div className="stage-caption-wrap">
              <p className="stage-caption" aria-live="polite">
                <span className="stage-caption__tick" aria-hidden="true" />
                <span>{caption}</span>
              </p>
              <p className={`stage-cue${overlay === 'hero' ? ' is-on' : ''}`} aria-hidden="true">
                <span className="stage-cue__line" />
                {STAGE_COPY.cue}
              </p>
            </div>

            <div className="stage-selector" role="group" aria-label="Teardown view">
              {['assembled', 'exploded', 'pcb'].map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`stage-selector__btn${mode === m ? ' is-active' : ''}`}
                  aria-pressed={mode === m}
                  onClick={() => goMode(m)}
                >
                  {LABEL[m]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default Stage;
