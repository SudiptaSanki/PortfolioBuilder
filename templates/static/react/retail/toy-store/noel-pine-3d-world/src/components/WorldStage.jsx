import { useEffect, useRef } from 'react';
import { createWorld } from '../lib/world.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function readTracks() {
  const vh = window.innerHeight || 1;
  const y = window.scrollY || window.pageYOffset || 0;
  const fly = document.getElementById('fly');
  const asm = document.getElementById('assembly');
  const flyTop = fly ? fly.offsetTop : vh;
  const flyRange = Math.max(1, (fly ? fly.offsetHeight : 0) - vh);
  const asmTop = asm ? asm.offsetTop : flyTop + flyRange + vh;
  const asmRange = Math.max(1, (asm ? asm.offsetHeight : 0) - vh);
  const heroP = clamp(y / vh, 0, 1);
  const flyP = clamp((y - flyTop) / flyRange, 0, 1);
  const asmP = clamp((y - asmTop) / asmRange, 0, 1);
  let act = 'hero';
  if (y >= flyTop) act = 'fly';
  if (y >= asmTop) act = 'assembly';
  if (y >= asmTop + asmRange + vh * 0.35) act = 'past';
  const flyCh = flyP < 0.34 ? 0 : flyP < 0.67 ? 1 : 2;
  const asmStep = clamp(Math.floor((asmP - 0.16) / 0.092) + 1, 0, 4);
  return { act, flyCh, asmStep, heroP, flyP, asmP };
}

export default function WorldStage({ season, reduced, worldRef, onScrollState }) {
  const canvasRef = useRef(null);
  const seasonRef = useRef(season);
  const reducedRef = useRef(reduced);
  const cbRef = useRef(onScrollState);
  seasonRef.current = season;
  reducedRef.current = reduced;
  cbRef.current = onScrollState;

  useEffect(() => {
    let api;
    try {
      api = createWorld(canvasRef.current);
    } catch (err) {
      // WebGL unavailable — the page still reads as a deep-pine editorial site.
      document.documentElement.dataset.webgl = '0';
      return undefined;
    }
    worldRef.current = api;
    api.setSeason(seasonRef.current);
    api.setReducedMotion(reducedRef.current);
    document.documentElement.dataset.webgl = '1';
    window.__noel = {
      ready: true,
      getState: () => api.getState(),
      shake: () => api.shake(),
      setSeason: (s) => api.setSeason(s)
    };
    return () => {
      api.dispose();
      worldRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.dataset.season = season;
    if (worldRef.current) worldRef.current.setSeason(season);
  }, [season, worldRef]);

  useEffect(() => {
    document.documentElement.dataset.reduced = reduced ? '1' : '0';
    if (worldRef.current) worldRef.current.setReducedMotion(reduced);
  }, [reduced, worldRef]);

  useEffect(() => {
    let lastKey = '';
    let raf = 0;
    const fire = () => {
      raf = 0;
      const s = readTracks();
      if (window.__noel) {
        window.__noel.act = s.act;
        window.__noel.heroP = s.heroP;
        window.__noel.flyP = s.flyP;
        window.__noel.asmP = s.asmP;
      }
      const key = `${s.act}|${s.flyCh}|${s.asmStep}`;
      if (key !== lastKey) {
        lastKey = key;
        cbRef.current(s);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(fire);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    fire();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="world-canvas" id="world-canvas" aria-hidden="true" />;
}
