'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { FALLBACK_ART } from '../lib/fallbackArt.js';

export default function HeroStage({ mode, reduced, onFail }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const stageObjRef = useRef(null);
  const modeRef = useRef(mode);
  const reducedRef = useRef(reduced);
  const failRef = useRef(onFail);
  const [failed, setFailed] = useState(false);

  modeRef.current = mode;
  reducedRef.current = reduced;
  failRef.current = onFail;

  useEffect(() => {
    let cancelled = false;
    let lostHandler = null;
    const el = stageRef.current;
    const cv = canvasRef.current;

    const fail = (err) => {
      if (cancelled) return;
      if (err) console.warn('Dither Gate: WebGL stage unavailable:', err?.message || err);
      setFailed(true);
      if (el) el.setAttribute('data-fallback', '1');
      try {
        stageObjRef.current?.dispose();
      } catch {
        /* noop */
      }
      stageObjRef.current = null;
      if (failRef.current) failRef.current();
    };

    (async () => {
      try {
        // The glyph atlas is drawn with IBM Plex Mono, so wait for the webfont.
        if (document.fonts && document.fonts.ready) {
          await Promise.race([
            document.fonts.load('500 34px "IBM Plex Mono"').catch(() => {}),
            new Promise((r) => setTimeout(r, 1500)),
          ]);
        }
        if (cancelled || !el || !cv) return;
        const mod = await import('../lib/ditherStage.js');
        if (cancelled || !el || !cv) return;
        const stage = mod.createDitherStage({
          canvas: cv,
          stageEl: el,
          reducedMotion: reducedRef.current,
          mode: modeRef.current,
        });
        stageObjRef.current = stage;
        lostHandler = () => fail(null);
        cv.addEventListener('webglcontextlost', lostHandler, false);
      } catch (err) {
        fail(err);
      }
    })();

    return () => {
      cancelled = true;
      if (cv && lostHandler) cv.removeEventListener('webglcontextlost', lostHandler);
      try {
        stageObjRef.current?.dispose();
      } catch {
        /* noop */
      }
      stageObjRef.current = null;
    };
  }, []);

  useEffect(() => {
    stageObjRef.current?.setMode(mode);
  }, [mode]);

  useEffect(() => {
    stageObjRef.current?.setReduced(reduced);
  }, [reduced]);

  return (
    <section className={`hero${failed ? ' is-fallback' : ''}`} id="top" aria-label="Dither Gate" data-testid="hero">
      <div className="hero-stage" ref={stageRef} data-testid="hero-stage" data-ready="0" data-mode={mode}>
        <canvas
          ref={canvasRef}
          className="hero-canvas"
          role="img"
          tabIndex={0}
          aria-label="A rotating torus knot around a faceted core. Outside the sliding gate the form is drawn in ordered dither; inside the gate it is drawn in ASCII glyphs. Drag to tilt the sculpture and steer the gate."
          data-testid="hero-canvas"
        />
        {failed && (
          <img
            className="hero-fallback"
            src={FALLBACK_ART}
            alt="Still print of the Dither Gate sculpture: a torus knot around a faceted core, half in violet ordered dither and half in chalk ASCII glyphs, framed by one acid-green gate."
            width="1440"
            height="900"
            data-testid="hero-fallback"
          />
        )}
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="hero-inner">
        <div className="hero-bottom">
          <div className="hero-copy">
            <h1 className="hero-title">
              Every image
              <br />
              has two prints.
            </h1>
            <p className="hero-lede">
              Dither Gate is a print-meets-shader studio for publishers, galleries and software teams.
            </p>
          </div>
          <div className="hero-side">
            {failed ? (
              <p className="hero-note" role="status">
                WebGL is off in this browser, so the stage is shown as a still print. Everything below is live.
              </p>
            ) : (
              <p className="hero-note">
                <span className="note-fine">Drag to tilt the form. Move to steer the gate.</span>
                <span className="note-coarse">Tap the stage to move the gate.</span>
              </p>
            )}
            <a className="hero-scroll" href="#work" aria-label="Jump to the case archive">
              <span>Case archive</span>
              <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
