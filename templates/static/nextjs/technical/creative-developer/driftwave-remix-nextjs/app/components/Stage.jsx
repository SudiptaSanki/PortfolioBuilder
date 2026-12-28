'use client';

import { useEffect, useRef } from 'react';
import { createGLStage } from '../lib/scene.js';
import { create2DStage } from '../lib/fallback2d.js';
import { simulate } from '../lib/energy.js';

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

// The stage mounts whichever visualizer is appropriate:
//   ?no3d or no WebGL → Canvas 2D fallback
//   WebGL available   → Three.js r170 stage (context loss swaps in the 2D fallback)
export default function Stage({ audioRef, stateRef, onMode, wakeKey }) {
  const hostRef = useRef(null);
  const instRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let disposed = false;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = mq.matches;
    const STATIC_T = 4.6;

    const api = {
      sample(b, e) {
        const st = stateRef.current;
        const a = audioRef.current;
        if (st.playing && a && a.isRunning()) a.sample(b, e);
        else simulate(st, reduced ? STATIC_T : performance.now() / 1000, b, e);
      },
      getState: () => stateRef.current,
      isReduced: () => reduced,
      onLost: () => {
        if (disposed) return;
        teardown();
        mount2D('canvas2d-lost');
      },
    };

    function teardown() {
      if (instRef.current) {
        try {
          instRef.current.destroy();
        } catch (e) {
          /* noop */
        }
        instRef.current = null;
      }
    }

    function mountGL() {
      instRef.current = createGLStage(host, api);
      host.dataset.render = 'webgl';
      host.__dwGetInfo = () => (instRef.current ? instRef.current.getInfo() : null);
      if (onMode) onMode('webgl');
    }

    function mount2D(mode) {
      try {
        instRef.current = create2DStage(host, api);
        host.dataset.render = mode;
        host.__dwGetInfo = () => (instRef.current ? instRef.current.getInfo() : null);
        if (onMode) onMode(mode);
      } catch (e) {
        host.dataset.render = 'none';
        if (onMode) onMode('none');
      }
    }

    const params = new URLSearchParams(window.location.search);
    const no3d = params.has('no3d');
    if (!no3d && supportsWebGL()) {
      try {
        mountGL();
      } catch (e) {
        teardown();
        mount2D('canvas2d');
      }
    } else {
      mount2D('canvas2d');
    }

    const onMq = () => {
      reduced = mq.matches;
      if (instRef.current) {
        if (reduced) instRef.current.renderOnce();
        else instRef.current.wake();
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onMq);

    return () => {
      disposed = true;
      if (mq.removeEventListener) mq.removeEventListener('change', onMq);
      teardown();
      delete host.__dwGetInfo;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Redraw a static frame when state changes under reduced motion, or keep the loop warm.
  useEffect(() => {
    if (instRef.current) instRef.current.wake();
  }, [wakeKey]);

  return <div ref={hostRef} className="dw-stage" aria-hidden="true" data-render="pending" />;
}
