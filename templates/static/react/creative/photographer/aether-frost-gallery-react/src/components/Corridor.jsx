import { useEffect, useRef, useState } from 'react';
import { PLATES } from '../data/site.js';
import { PHOTOS } from '../data/photos.js';
import { createGalleryStage } from '../lib/galleryStage.js';

export default function Corridor({ reduced, onOpenPlate, onStageReady }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [fallback, setFallback] = useState(false);
  const [hoverId, setHoverId] = useState(null);
  const [focusId, setFocusId] = useState(PLATES[0].id);
  const cbRef = useRef({ onOpenPlate, onStageReady });
  cbRef.current = { onOpenPlate, onStageReady };

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;
    setHoverId(null);
    setFocusId(PLATES[0].id);

    const signalReady = () => {
      if (cbRef.current.onStageReady) cbRef.current.onStageReady();
    };

    const forceOff = new URLSearchParams(window.location.search).get('webgl') === 'off';
    if (forceOff) {
      setFallback(true);
      signalReady();
      return undefined;
    }

    let stage = null;
    try {
      stage = createGalleryStage(canvas, section, {
        plates: PLATES,
        photos: PHOTOS,
        reduced,
        onHover: (id) => setHoverId(id),
        onSelect: (id) => {
          if (cbRef.current.onOpenPlate) cbRef.current.onOpenPlate(id);
        },
        onFocus: (id) => setFocusId(id),
        onReady: signalReady
      });
    } catch (err) {
      setFallback(true);
      signalReady();
      return undefined;
    }

    if (!stage) {
      setFallback(true);
      signalReady();
      return undefined;
    }

    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stage.step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stage.step(-1);
      } else if (e.key === 'Enter') {
        const id = stage.getFocusedId();
        if (id && cbRef.current.onOpenPlate) {
          e.preventDefault();
          cbRef.current.onOpenPlate(id);
        }
      }
    };
    canvas.addEventListener('keydown', onKeyDown);

    return () => {
      canvas.removeEventListener('keydown', onKeyDown);
      stage.dispose();
    };
  }, [reduced]);

  const hoverPlate = hoverId ? PLATES.find((p) => p.id === hoverId) : null;
  const focusPlate = PLATES.find((p) => p.id === focusId) || PLATES[0];

  return (
    <section id="winter-light" className="corridor" ref={sectionRef} aria-label="Winter Light gallery">
      <div className="corridor__stage">
        <canvas
          ref={canvasRef}
          className="corridor__canvas"
          tabIndex={0}
          role="application"
          data-gallery-canvas
          aria-label="Interactive winter gallery. Six photographs sit in depth along a corridor. Scroll, or use the left and right arrow keys, to move through them. Press Enter to open the focused photograph's monograph."
        />

        <div className="corridor__veil" aria-hidden="true" />

        {fallback && (
          <div className="corridor__fallback" data-fallback="1" aria-hidden="true">
            <figure className="corridor__fallback-plate corridor__fallback-plate--a">
              <img src={PHOTOS['crown-snow'].src} alt="" draggable="false" />
            </figure>
            <figure className="corridor__fallback-plate corridor__fallback-plate--b">
              <img src={PHOTOS['blue-hour'].src} alt="" draggable="false" />
            </figure>
            <figure className="corridor__fallback-plate corridor__fallback-plate--c">
              <img src={PHOTOS['first-light'].src} alt="" draggable="false" />
            </figure>
          </div>
        )}

        <h1 className="corridor__title">Winter Light</h1>
        <p className="corridor__cue" aria-hidden="true">
          Scroll
        </p>

        <span className="corridor__hover" data-on={hoverPlate ? '1' : '0'} aria-hidden="true">
          {hoverPlate ? `${hoverPlate.no} · ${hoverPlate.title}` : ''}
        </span>

        <span className="sr-only" role="status" aria-live="polite" data-focus-live>
          {`Photograph ${focusPlate.no} of 06. ${focusPlate.title}, ${focusPlate.location}.`}
        </span>
      </div>
    </section>
  );
}
