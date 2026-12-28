import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HERO_WORKS } from '../data/site.js';
import { createHallStage } from '../lib/hallStage.js';
import WorkPlate from './WorkPlate.jsx';

// Hall I — the 3D sculpture hall. The Three.js stage owns the canvas, hover
// raycasting and the placard's projected position; React renders the copy and
// the placard content for whichever work is active (hovered, pinned on touch,
// or focused from the keyboard list below).
export default function HallHero({ reduced, onOpenWork }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const placardRef = useRef(null);
  const stageRef = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const [mode, setMode] = useState('loading');
  const downInsidePlacard = useRef(false);

  // Remember where each press starts. A touch tap that pins the placard begins on
  // the canvas, so the click it generates must not also "press" the fresh card;
  // only a press that starts on the placard itself opens the sheet.
  useEffect(() => {
    const onDown = (e) => {
      downInsidePlacard.current = !!(placardRef.current && placardRef.current.contains(e.target));
    };
    document.addEventListener('pointerdown', onDown, true);
    return () => document.removeEventListener('pointerdown', onDown, true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;
    let stage = null;
    try {
      stage = createHallStage(canvas, section, {
        works: HERO_WORKS,
        reduced,
        onHoverChange: (id) => setActiveId(id),
        onSelect: (id) => onOpenWork(id),
        onReady: () => setMode(reduced ? 'static' : 'webgl'),
        onFail: () => {
          setMode('fallback');
          setActiveId(null);
        },
        placardEl: placardRef.current
      });
    } catch (err) {
      // No WebGL (or the context could not be created): the DOM hall below
      // takes over with the same four works, still hoverable and clickable.
      console.warn('Korsholm: WebGL hall unavailable, using the DOM fallback.', err);
      setMode('fallback');
      return undefined;
    }
    stageRef.current = stage;
    window.__korsholmStage = stage;
    return () => {
      if (window.__korsholmStage === stage) delete window.__korsholmStage;
      stageRef.current = null;
      stage.dispose();
    };
  }, [reduced, onOpenWork]);

  // When the stage fails mid-flight (context lost), dispose it once.
  useEffect(() => {
    if (mode === 'fallback' && stageRef.current) {
      stageRef.current.dispose();
      stageRef.current = null;
    }
  }, [mode]);

  const activeWork = HERO_WORKS.find((w) => w.id === activeId) || null;

  const openFromPlacard = (e) => {
    if (!activeWork) return;
    const pt = e && e.nativeEvent && 'pointerType' in e.nativeEvent ? e.nativeEvent.pointerType : 'mouse';
    if (pt === 'touch' && !downInsidePlacard.current) return;
    onOpenWork(activeWork.id);
  };

  const focusWork = useCallback((i) => {
    stageRef.current?.focusWork(i);
  }, []);
  const clearWorkFocus = useCallback(() => {
    stageRef.current?.clearWorkFocus();
  }, []);

  return (
    <section id="hall" className="hero" ref={sectionRef} data-stage={mode} aria-labelledby="hero-title">
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />

      {mode === 'fallback' && (
        <div className="hero__fallback" role="group" aria-label="Works in Hall I">
          {HERO_WORKS.map((w) => (
            <button
              key={w.id}
              type="button"
              className={`hero__fallback-card${activeId === w.id ? ' is-active' : ''}`}
              onMouseEnter={() => setActiveId(w.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(w.id)}
              onBlur={() => setActiveId(null)}
              onClick={() => onOpenWork(w.id)}
            >
              <WorkPlate work={w} />
              <span className="hero__fallback-name">{w.artist}</span>
              <span className="hero__fallback-title">{w.title}</span>
            </button>
          ))}
        </div>
      )}

      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__copy">
        <h1 id="hero-title" className="hero__title">
          The room is part of the work.
        </h1>
        <p className="hero__lede">
          Korsholm is a free sculpture hall in Aarhus: four works stand in daylight under one skylight, and everything turns with the hour.
        </p>
        <a className="hero__enter" href="#collection">
          <span>Enter collection</span>
          <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>

      <p className={`hero__hint${activeWork ? ' is-hidden' : ''}`} aria-hidden="true">
        Tap a plinth to see the work
      </p>

      <aside
        ref={placardRef}
        className={`placard${activeWork ? ' is-on' : ''}`}
        aria-live="polite"
        aria-hidden={activeWork ? undefined : true}
        data-work={activeWork ? activeWork.id : ''}
      >
        {activeWork && (
          <div className="placard__inner" onClick={openFromPlacard}>
            <p className="placard__artist">{activeWork.artist}</p>
            <h2 className="placard__title">{activeWork.title}</h2>
            <p className="placard__meta">
              {activeWork.year}, {activeWork.materialsShort}
            </p>
            <button
              type="button"
              className="placard__open"
              onClick={(e) => {
                e.stopPropagation();
                openFromPlacard(e);
              }}
            >
              Exhibition sheet
            </button>
          </div>
        )}
      </aside>

      <div className="sr-only" aria-label="Works in Hall I">
        {HERO_WORKS.map((w, i) => (
          <button
            key={w.id}
            type="button"
            onFocus={() => focusWork(i)}
            onBlur={clearWorkFocus}
            onClick={() => onOpenWork(w.id)}
          >
            {w.title} by {w.artist}, {w.year}. Open exhibition sheet.
          </button>
        ))}
      </div>
    </section>
  );
}
