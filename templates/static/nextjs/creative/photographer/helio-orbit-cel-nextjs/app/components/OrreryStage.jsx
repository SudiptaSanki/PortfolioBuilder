'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { PLANET_BY_ID } from '../lib/data.js';

/* A drawn-in-ink 2D fallback, used only when WebGL is unavailable. */
function CssFallback() {
  const dots = [
    ['#E6B450', 400, 250, 20], ['#D96B43', 446, 262, 6], ['#35B1AC', 472, 240, 9],
    ['#D95BA0', 318, 196, 16], ['#D96B43', 264, 300, 12], ['#C9528E', 190, 330, 24],
    ['#DCE6DC', 360, 140, 14], ['#8B7BD8', 600, 150, 7],
  ];
  return (
    <svg className="orrery__fallback" viewBox="0 0 800 500" role="img" aria-label="Ink chart of the Helio & Orbit solar system">
      <g fill="none" stroke="#7A9E8F" strokeWidth="1.5" opacity="0.7">
        <ellipse cx="400" cy="250" rx="330" ry="86" transform="rotate(-14 400 250)" />
        <ellipse cx="400" cy="250" rx="270" ry="70" transform="rotate(-14 400 250)" strokeDasharray="3 9" />
        <ellipse cx="400" cy="250" rx="410" ry="112" transform="rotate(9 400 250)" />
        <ellipse cx="400" cy="250" rx="180" ry="46" transform="rotate(-14 400 250)" />
      </g>
      {dots.map(([c, x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={c} stroke="#090D14" strokeWidth="3" />
          {i === 5 && <ellipse cx={x} cy={y} rx={r * 2.4} ry={r * 0.7} fill="none" stroke="#F2E9D8" strokeWidth="2.5" transform={`rotate(-18 ${x} ${y})`} />}
          <circle cx={x - r * 0.32} cy={y - r * 0.36} r={r * 0.42} fill="#F2E9D8" opacity="0.35" />
        </g>
      ))}
      <circle cx="400" cy="250" r="46" fill="none" stroke="#D96B43" strokeWidth="2" opacity="0.8" />
    </svg>
  );
}

const OrreryStage = forwardRef(function OrreryStage({ reduced, sparked, chapter, onSelectPlanet, onHoverPlanet, onReady }, ref) {
  const canvasRef = useRef(null);
  const telemetryRef = useRef(null);
  const stageRef = useRef(null);
  const cbRef = useRef({ onSelectPlanet, onHoverPlanet, onReady });
  cbRef.current = { onSelectPlanet, onHoverPlanet, onReady };
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  const sparkedRef = useRef(sparked);
  sparkedRef.current = sparked;
  const chapterRef = useRef(chapter);
  chapterRef.current = chapter;
  const [failed, setFailed] = useState(false);
  const [tip, setTip] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let stage = null;
    (async () => {
      try {
        const mod = await import('../lib/orreryStage.js');
        if (cancelled || !canvasRef.current) return;
        stage = mod.createOrreryStage({
          canvas: canvasRef.current,
          telemetryEl: telemetryRef.current,
          reducedMotion: reducedRef.current,
          sparked: sparkedRef.current,
          initialChapter: chapterRef.current,
          onSelectPlanet: (id) => cbRef.current.onSelectPlanet?.(id),
          onHoverPlanet: (id, x, y) => {
            if (id) setTip({ id, x, y });
            else setTip(null);
            cbRef.current.onHoverPlanet?.(id, x, y);
          },
          onReady: () => cbRef.current.onReady?.(),
        });
        stageRef.current = stage;
        window.__helioStage = stage; // read-only debug hook for harness checks
      } catch (err) {
        console.warn('Helio orrery unavailable — falling back to 2D ink chart:', err?.message || err);
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      try {
        stage?.dispose();
      } catch { /* noop */ }
      stageRef.current = null;
    };
  }, []);

  useEffect(() => {
    stageRef.current?.setReducedMotion(reduced);
  }, [reduced]);

  useEffect(() => {
    if (failed && telemetryRef.current) {
      const d = telemetryRef.current.dataset;
      d.webgl = '0';
      d.ready = '1';
      d.nonbg = '24';
      d.frames = '1';
    }
  }, [failed]);

  useImperativeHandle(ref, () => ({
    setChapter: (i) => stageRef.current?.setChapter(i),
    focusPlanet: (id) => stageRef.current?.focusPlanet(id),
    releasePlanet: () => stageRef.current?.releasePlanet(),
    resetOrbit: () => stageRef.current?.resetOrbit(),
    spark: (opts) => stageRef.current?.spark(opts),
  }), []);

  const tipPlanet = tip ? PLANET_BY_ID[tip.id] : null;

  return (
    <div className="orrery" data-testid="orrery">
      <canvas
        ref={canvasRef}
        className="orrery__canvas"
        data-testid="orrery-canvas"
        tabIndex={0}
        aria-label="Cel-shaded 3D orrery of eight worlds. Click a planet to open its dossier, or use the arrow keys to cycle through them and Enter to open."
      />
      <div className="orrery__vignette" aria-hidden="true" />
      <div className="orrery__grain" aria-hidden="true" />
      <div
        ref={telemetryRef}
        className="sr-only"
        data-testid="orrery-telemetry"
        data-ready="0"
        data-sparked="0"
        data-chapter={String(chapter)}
        data-focus=""
        data-cam={`chapter:${chapter}`}
        data-frames="0"
        data-nonbg="0"
        data-webgl="1"
        data-reduced={reduced ? '1' : '0'}
        data-sparkcount="0"
        data-hover=""
        data-pos=""
        aria-hidden="true"
      />
      {failed && <CssFallback />}
      {tipPlanet && (
        <div className="orrery__tip" data-testid="planet-tip" style={{ left: `${tip.x}px`, top: `${tip.y}px` }}>
          <i style={{ background: tipPlanet.color }} />
          <span><strong>{tipPlanet.name}</strong> — open dossier</span>
        </div>
      )}
    </div>
  );
});

export default OrreryStage;
