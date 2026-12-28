import { useEffect, useRef } from 'react';
import { createChromaticStage } from '../three/chromaticStage.js';

/* Fixed, full-viewport figure stage behind the page.
   The canvas itself is decorative (aria-hidden); the CSS halftone fallback
   shows only when WebGL is unavailable. */
export default function FigureStage() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const stage = createChromaticStage(canvas);
    return () => stage.dispose();
  }, []);

  return (
    <div className="figure-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="figure-stage__canvas" />
      <div className="figure-stage__fallback">
        <div className="figure-stage__oath">
          <i className="figure-stage__layer figure-stage__layer--r" />
          <i className="figure-stage__layer figure-stage__layer--g" />
          <i className="figure-stage__layer figure-stage__layer--b" />
        </div>
      </div>
    </div>
  );
}
