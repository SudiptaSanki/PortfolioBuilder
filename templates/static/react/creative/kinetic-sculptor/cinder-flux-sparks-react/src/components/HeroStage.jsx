import { useEffect, useRef, useState } from 'react';
import { Zap } from 'lucide-react';
import { createSparkStage } from '../lib/sparkEngine.js';

export default function HeroStage() {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const barRef = useRef(null);
  const ctrlRef = useRef(null);
  const [reduced, setReduced] = useState(() => {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    let mq;
    try {
      mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    } catch (e) {
      return undefined;
    }
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    const ctrl = createSparkStage(canvasRef.current, {
      root: rootRef.current,
      floorInset: () => (barRef.current ? barRef.current.offsetHeight + 20 : 0),
    });
    ctrlRef.current = ctrl;
    window.__cinder = ctrl;
    return () => {
      ctrl.destroy();
      if (window.__cinder === ctrl) delete window.__cinder;
      ctrlRef.current = null;
    };
  }, []);

  const strike = () => {
    if (ctrlRef.current) ctrlRef.current.strikeArc();
  };

  return (
    <section ref={rootRef} className="hero" id="hero" aria-label="Cinder and Flux studio">
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" data-spark-canvas />
      <h1 className="sr-only">Cinder &amp; Flux. Architectural steel, cast bronze and kinetic light, fabricated in Portland.</h1>

      <p className="hero__hint" aria-hidden="true">
        <span className="hero__hint-dot" />
        Move across the steel. Sparks follow.
      </p>

      <div ref={barRef} className="hero__bar">
        <p className="hero__line">
          Architectural steel, cast bronze and kinetic light. Drawn, welded and finished in our Portland foundry since
          2008.
        </p>
        <div className="hero__actions">
          <a className="btn btn--solid hero__cta" href="#inquiry">
            Commission work
          </a>
          <button
            type="button"
            className="btn btn--ghost hero__strike"
            onClick={strike}
            disabled={reduced}
            data-strike
            title={reduced ? 'Reduced motion is on, so the arc stays still' : 'Send an electrical arc across the wordmark'}
          >
            <Zap size={16} strokeWidth={1.9} aria-hidden="true" />
            Strike arc
          </button>
        </div>
      </div>
    </section>
  );
}
