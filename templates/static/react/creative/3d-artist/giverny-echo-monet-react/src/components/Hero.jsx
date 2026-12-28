import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPondStage } from '../lib/pond.js';
import PondFallback from './PondFallback.jsx';

export default function Hero({ time, mode = 'live' }) {
  const heroRef = useRef(null);
  const mountRef = useRef(null);
  const stageRef = useRef(null);
  const initialTimeRef = useRef(time);
  const [ready, setReady] = useState(false);
  const [lost, setLost] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const permanentFallback = mode !== 'live' || failed;
  const fallback = permanentFallback || lost;

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // create the live WebGL stage once (mode is the only trigger)
  useEffect(() => {
    setReady(false);
    setLost(false);
    setFailed(false);
    if (mode !== 'live') {
      stageRef.current = null;
      return undefined;
    }
    let stage = null;
    try {
      stage = createPondStage({
        mount: mountRef.current,
        initialTime: initialTimeRef.current,
        onReady: () => setReady(true),
        onContextLost: () => setLost(true),
        onContextRestored: () => setLost(false),
      });
      stageRef.current = stage;
    } catch (e) {
      stageRef.current = null;
      setFailed(true);
    }
    return () => {
      if (stage) stage.dispose();
      if (stageRef.current === stage) stageRef.current = null;
    };
  }, [mode]);

  // switch hour without rebuilding the stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (stage.getState().time !== time) stage.setTime(time);
  }, [time]);

  // inspection hook for permanent canvas fallback (a live WebGL stage keeps
  // its own hook through brief context loss so restoreContext stays callable)
  useEffect(() => {
    if (!permanentFallback) return undefined;
    const hook = {
      mode: 'fallback',
      ready: true,
      frames: 1,
      contextLost: false,
      setTime: () => {},
      addRippleAt: () => false,
      setQuiet: () => {},
      getState: () => ({
        mode: 'fallback',
        ready: true,
        time: document.querySelector('.app')?.getAttribute('data-time') || time,
        frames: 1,
        contextLost: false,
        reduced,
        quiet: false,
        ripples: 0,
        layout: window.innerWidth / Math.max(1, window.innerHeight) < 0.8 ? 'portrait' : 'wide',
        palette: null,
      }),
    };
    window.__GE_STAGE__ = hook;
    return () => {
      if (window.__GE_STAGE__ === hook) window.__GE_STAGE__ = null;
    };
  }, [permanentFallback, time, reduced]);

  const onFallbackPainted = useCallback(() => setReady(true), []);

  // connected scroll: the copy lifts away while the camera settles and the
  // pond drifts slower than the page
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduced) {
        hero.style.setProperty('--scroll-p', '0');
        stageRef.current?.setScroll(0);
        return;
      }
      const vh = Math.max(1, window.innerHeight);
      const p = Math.min(1.15, Math.max(0, window.scrollY / vh));
      hero.style.setProperty('--scroll-p', p.toFixed(3));
      stageRef.current?.setScroll(Math.min(1, p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, mode, fallback]);

  const interactive = mode === 'live' && !failed && !lost && !reduced;

  return (
    <section id="hero" className={`hero${ready ? ' is-ready' : ''}`} ref={heroRef} aria-labelledby="hero-title">
      <div className="pond-stage">
        <div className="pond-canvas-host" ref={mountRef} />
        {fallback && (
          <div className="pond-fallback-host">
            <PondFallback time={time} onPainted={onFallbackPainted} />
          </div>
        )}
      </div>

      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-veil" aria-hidden="true" />

      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title">
          A century of light,
          <br />
          <em>held on water.</em>
        </h1>
      </div>

      <p className="hero-hint">
        {interactive ? (
          <>
            <span className="hint-desktop">Move pointer to ripple water · Scroll to walk the gallery</span>
            <span className="hint-touch">Touch the water to set it rippling · Scroll to walk the gallery</span>
          </>
        ) : (
          <span>A painted view of the pond · Scroll to walk the gallery</span>
        )}
      </p>
    </section>
  );
}
