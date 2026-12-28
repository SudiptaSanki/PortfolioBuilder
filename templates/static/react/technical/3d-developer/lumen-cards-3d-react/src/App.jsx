import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { EDITIONS, FORMATIONS, DEFAULT_FX } from './data/content.js';
import { LumenStage } from './lib/stage.js';
import FxDrawer from './components/FxDrawer.jsx';
import Fallback from './components/Fallback.jsx';

const QUERY = new URLSearchParams(window.location.search);
const NO3D = QUERY.has('no3d') && QUERY.get('no3d') !== '0';

export default function App() {
  const mountRef = useRef(null);
  const stageRef = useRef(null);

  const [mode, setMode] = useState(NO3D ? 'fallback' : 'loading');
  const [formation, setFormation] = useState('fan');
  const [fx, setFx] = useState({ ...DEFAULT_FX });
  const [look, setLook] = useState('gallery');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inspect, setInspect] = useState({ inspecting: false, flipped: false, index: 2 });

  // ------------------------------------------------------------ boot stage
  useEffect(() => {
    if (NO3D) return undefined;
    let cancelled = false;

    const boot = async () => {
      // Wait for the card typography so canvas-painted serials render in the
      // real faces, with a hard ceiling so a slow font CDN never blocks boot.
      try {
        await Promise.race([
          Promise.all([
            document.fonts.load('600 46px "Bodoni Moda"'),
            document.fonts.load('700 182px "Bodoni Moda"'),
            document.fonts.load('italic 400 23px "Bodoni Moda"'),
            document.fonts.load('500 14px Manrope'),
            document.fonts.load('600 25px Manrope'),
            document.fonts.load('500 12px "IBM Plex Mono"'),
            document.fonts.load('500 15px "IBM Plex Mono"'),
          ]).then(() => document.fonts.ready),
          new Promise((resolve) => setTimeout(resolve, 2600)),
        ]);
      } catch (err) {
        /* fall back to system faces in canvas */
      }
      if (cancelled || !mountRef.current) return;

      try {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const stage = new LumenStage(mountRef.current, {
          reducedMotion: reduced,
          look: 'gallery',
          onInspectChange: (s) => {
            setInspect({ inspecting: s.inspecting, flipped: s.flipped, index: s.index });
            if (s.formation) setFormation(s.formation);
          },
        });
        stageRef.current = stage;
        stage.onLookChange = (id) => setLook(id);
        setMode('live');
      } catch (err) {
        console.warn('Lumen Atelier: WebGL is unavailable, showing the static catalogue.', err);
        setMode('fallback');
      }
    };
    boot();

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => stageRef.current && stageRef.current.setReducedMotion(mq.matches);
    if (mq.addEventListener) mq.addEventListener('change', onMq);
    else if (mq.addListener) mq.addListener(onMq);

    return () => {
      cancelled = true;
      if (mq.removeEventListener) mq.removeEventListener('change', onMq);
      else if (mq.removeListener) mq.removeListener(onMq);
      if (stageRef.current) {
        stageRef.current.dispose();
        stageRef.current = null;
      }
    };
  }, []);

  // Keep card shortcuts quiet while the inspector drawer holds focus.
  useEffect(() => {
    if (stageRef.current) stageRef.current.setKeysEnabled(!drawerOpen);
  }, [drawerOpen, mode]);

  // Escape closes the inspector drawer (capture phase so the stage never sees it).
  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [drawerOpen]);

  // ------------------------------------------------------------- handlers
  const pickFormation = useCallback((id) => {
    setFormation(id);
    setInspect((s) => ({ ...s, inspecting: false, flipped: false }));
    if (stageRef.current) stageRef.current.setFormation(id);
  }, []);

  const toggleFx = useCallback(
    (key) => {
      const next = !fx[key];
      setFx((prev) => ({ ...prev, [key]: next }));
      if (stageRef.current) stageRef.current.setFX(key, next);
    },
    [fx]
  );

  const chooseLook = useCallback((id) => {
    setLook(id);
    if (stageRef.current) stageRef.current.setLook(id);
  }, []);

  const dealAgain = useCallback(() => {
    setInspect((s) => ({ ...s, inspecting: false, flipped: false }));
    if (stageRef.current) stageRef.current.dealAgain();
  }, []);

  const closeInspect = useCallback(() => {
    if (stageRef.current) stageRef.current.closeInspect();
  }, []);

  const cycle = useCallback((dir) => {
    if (stageRef.current) stageRef.current.cycle(dir);
  }, []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  if (mode === 'fallback') {
    return (
      <div className="lumen-app is-fallback" data-look="gallery" data-mode="fallback">
        <Fallback />
      </div>
    );
  }

  const ed = EDITIONS[inspect.index] || EDITIONS[2];

  return (
    <div
      className={`lumen-app look-${look}`}
      data-look={look}
      data-formation={formation}
      data-inspecting={inspect.inspecting ? 'true' : 'false'}
      data-inspecting-index={inspect.index}
      data-drawer={drawerOpen ? 'open' : 'closed'}
      data-mode={mode}
    >
      <div className="lumen-stage" ref={mountRef} />

      {mode === 'loading' && (
        <div className="lumen-loading" role="status" aria-live="polite">
          <span className="lumen-loading-line">Lighting the studio</span>
        </div>
      )}

      <header className="lumen-top">
        <div className="lumen-wordmark" aria-label="Lumen Atelier">
          <svg className="lumen-mark" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1.9 22.1 12 12 22.1 1.9 12Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <path d="M12 7.3 16.7 12 12 16.7 7.3 12Z" fill="currentColor" />
          </svg>
          <span className="lumen-word">
            Lumen <em>Atelier</em>
          </span>
        </div>

        <nav className="lumen-pills" aria-label="Formation and effects">
          {FORMATIONS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="lumen-pill"
              data-formation-pill={f.id}
              aria-pressed={formation === f.id && !inspect.inspecting}
              onClick={() => pickFormation(f.id)}
            >
              {f.label}
            </button>
          ))}
          <span className="pill-sep" aria-hidden="true" />
          <button
            type="button"
            className="lumen-pill lumen-pill-fx"
            data-fx-trigger
            aria-expanded={drawerOpen}
            aria-controls="fx-drawer"
            onClick={() => (drawerOpen ? closeDrawer() : openDrawer())}
          >
            FX
          </button>
        </nav>
      </header>

      {!inspect.inspecting && (
        <p className="lumen-hint" aria-hidden="true">
          <span className="hint-hover">Drag to orbit · Hover to tilt · Click a card to flip</span>
          <span className="hint-touch">Drag to orbit · Tap a card to flip</span>
        </p>
      )}

      {inspect.inspecting && (
        <div className="lumen-caption" role="region" aria-label="Focused edition">
          <button type="button" className="caption-back" data-back onClick={closeInspect}>
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            <span>Back</span>
          </button>
          <div className="caption-text" aria-live="polite">
            <span className="caption-serial">
              {ed.serial} · {ed.foil}
            </span>
            <span className="caption-name">{ed.name}</span>
            <span className="caption-sub">
              {ed.edition} · {ed.material}
            </span>
          </div>
          <div className="caption-nav">
            <button type="button" className="caption-arrow" aria-label="Previous edition" onClick={() => cycle(-1)}>
              <ChevronLeft size={18} strokeWidth={1.9} aria-hidden="true" />
            </button>
            <button type="button" className="caption-arrow" aria-label="Next edition" onClick={() => cycle(1)}>
              <ChevronRight size={18} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <FxDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        fx={fx}
        onToggleFx={toggleFx}
        look={look}
        onLook={chooseLook}
        onDeal={dealAgain}
      />
    </div>
  );
}
