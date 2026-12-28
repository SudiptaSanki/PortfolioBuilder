import { useEffect, useRef } from 'react';
import { createCrtBackdrop } from '../three/crtBackdrop.js';

/* Full-bleed WebGL CRT backdrop canvas + CSS fallback layer.
   The engine mounts once; prefers-reduced-motion changes are forwarded live. */
export default function CrtBackdrop({ apiRef, reduced }) {
  const canvasRef = useRef(null);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('no-webgl')) {
      document.documentElement.classList.add('no-webgl');
      if (apiRef) apiRef.current = null;
      return undefined;
    }
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const engine = createCrtBackdrop({ canvas, reduced: reducedRef.current });
    if (apiRef) apiRef.current = engine;
    if (engine.failed) {
      document.documentElement.classList.add('no-webgl');
    } else {
      document.documentElement.classList.remove('no-webgl');
    }
    return () => {
      engine.dispose();
      if (apiRef) apiRef.current = null;
    };
  }, [apiRef]);

  useEffect(() => {
    if (apiRef && apiRef.current && apiRef.current.setReduced) {
      apiRef.current.setReduced(reduced);
    }
  }, [reduced, apiRef]);

  return (
    <>
      <canvas ref={canvasRef} className="crt-canvas" aria-hidden="true" />
      <div className="crt-fallback" aria-hidden="true" />
    </>
  );
}
