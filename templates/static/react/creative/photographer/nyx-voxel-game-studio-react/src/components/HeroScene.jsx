import { useEffect, useRef, useState } from 'react';
import { createDiorama } from '../lib/diorama.js';

// React wrapper around the Three.js isometric voxel diorama.
// Falls back to a CSS/SVG isometric stage if WebGL is unavailable.
export default function HeroScene({ reduced, light, weather, engineRef, onReady, onOrbit }) {
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const orbitRef = useRef(onOrbit);
  orbitRef.current = onOrbit;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const engine = createDiorama(canvas, {
      reduced,
      onOrbit: (deg) => {
        if (orbitRef.current) orbitRef.current(deg);
      }
    });
    if (!engine) {
      setFailed(true);
      return undefined;
    }
    engineRef.current = engine;
    if (onReady) onReady(engine);
    return () => {
      engineRef.current = null;
      engine.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (engineRef.current) engineRef.current.setReduced(reduced);
  }, [reduced, engineRef]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.setLighting(light);
  }, [light, engineRef]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.setWeather(weather);
  }, [weather, engineRef]);

  if (failed) {
    return (
      <div className="hero-webgl-fallback" data-light={light} data-weather={weather} data-fallback="1">
        <div className="fallback-island">
          <span className="fi-plate fi-1" />
          <span className="fi-plate fi-2" />
          <span className="fi-plate fi-3" />
          <span className="fi-beacon" />
          <span className="fi-crystal fi-c1" />
          <span className="fi-crystal fi-c2" />
        </div>
        <span className="fallback-note">LOW-POWER MODE // STATIC DIORAMA</span>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="hero-canvas"
      data-scene="diorama"
      data-light={light}
      data-weather={weather}
      data-cursor-label="DRAG"
      aria-label="Interactive 3D isometric voxel diorama. Drag to orbit, and use the Light and Weather controls to change the world live."
    />
  );
}
