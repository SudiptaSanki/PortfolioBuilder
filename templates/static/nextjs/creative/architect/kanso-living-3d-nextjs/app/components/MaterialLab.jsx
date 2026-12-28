'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { MATERIALS } from '../lib/data.js';

/* Interactive Material & Finish Swapper.
   Selecting a finish swaps the live procedural texture on the 3D corner-joint
   specimen and rewrites the specification readout beside it. */
export default function MaterialLab({ reduced }) {
  const [activeId, setActiveId] = useState('cedar');
  const [swatches, setSwatches] = useState({});
  const [ready, setReady] = useState(false);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const telemetryRef = useRef(null);
  const reducedRef = useRef(reduced);
  const activeRef = useRef(activeId);
  reducedRef.current = reduced;
  activeRef.current = activeId;

  const active = useMemo(() => MATERIALS.find((m) => m.id === activeId) || MATERIALS[0], [activeId]);

  // Swatch thumbnails come from the very same procedural canvases as the 3D model.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const tex = await import('../lib/textures.js');
        if (cancelled) return;
        const map = {};
        MATERIALS.forEach((m) => { map[m.id] = tex.swatchDataURL(m.id); });
        setSwatches(map);
      } catch { /* thumbnails are decorative */ }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let stage = null;
    (async () => {
      try {
        const mod = await import('../lib/materialStage.js');
        if (cancelled || !canvasRef.current) return;
        stage = mod.createMaterialStage({
          canvas: canvasRef.current,
          reducedMotion: reducedRef.current,
          initial: activeRef.current,
          telemetryEl: telemetryRef.current,
        });
        stageRef.current = stage;
        setReady(true);
      } catch (err) {
        console.warn('Kanso material stage unavailable:', err?.message || err);
      }
    })();
    return () => {
      cancelled = true;
      try { stage?.dispose(); } catch { /* noop */ }
      stageRef.current = null;
    };
  }, []);

  useEffect(() => {
    stageRef.current?.setMaterial(activeId);
  }, [activeId]);

  useEffect(() => {
    stageRef.current?.setReducedMotion(reduced);
  }, [reduced]);

  // Arrow-key navigation across the finish tabs.
  const onTabKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const idx = MATERIALS.findIndex((m) => m.id === activeId);
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = MATERIALS[(idx + dir + MATERIALS.length) % MATERIALS.length];
    setActiveId(next.id);
    document.querySelector(`[data-testid="swatch-${next.id}"]`)?.focus();
  };

  return (
    <section className="materials section" id="materials" aria-labelledby="materials-title" data-testid="materials-section">
      <div className="wrap materials__inner">
        <div className="materials__intro">
          <p className="kicker"><span>02</span> Material library</p>
          <h2 className="h2" id="materials-title">Three finishes,<br /><em>chosen for time.</em></h2>
          <p className="lede">Every Kanso residence draws from one restrained palette. Select a finish to turn the live specimen and read its specification.</p>

          <div className="swatches" role="tablist" aria-label="Material finishes" aria-orientation="vertical" onKeyDown={onTabKey}>
            {MATERIALS.map((m, i) => {
              const on = m.id === activeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  id={`tab-${m.id}`}
                  aria-selected={on}
                  aria-controls="material-panel"
                  tabIndex={on ? 0 : -1}
                  className={`swatch${on ? ' is-active' : ''}`}
                  onClick={() => setActiveId(m.id)}
                  data-testid={`swatch-${m.id}`}
                  data-hover
                  data-cursor={m.name.toUpperCase()}
                  style={{ '--i': i }}
                >
                  <span
                    className="swatch__chip"
                    aria-hidden="true"
                    style={swatches[m.id] ? { backgroundImage: `url(${swatches[m.id]})` } : { background: m.hex }}
                  />
                  <span className="swatch__text">
                    <i>{m.code}</i>
                    <b>{m.name}</b>
                    <small>{m.tone}</small>
                  </span>
                  <span className="swatch__arrow" aria-hidden="true">↗</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="materials__lab">
          <div className="lab__stage" data-ready={ready ? 'true' : 'false'}>
            <canvas
              ref={canvasRef}
              className="lab__canvas"
              tabIndex={0}
              aria-label={`3D corner-joint specimen finished in ${active.name}. Drag to rotate.`}
              data-testid="material-canvas"
            />
            <div className="lab__badge" aria-hidden="true">
              <span>{active.code}</span>
              <em lang="ja">{active.jp}</em>
            </div>
            <p className="lab__hint" aria-hidden="true"><i />Drag to turn the specimen</p>
            <div ref={telemetryRef} id="material-telemetry" className="sr-only" data-testid="material-telemetry" data-ready="0" data-material={activeId} />
          </div>

          <div
            className="lab__spec"
            id="material-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            data-testid="material-spec"
            data-material={active.id}
            key={active.id}
          >
            <div className="lab__spec-head">
              <div>
                <p className="lab__code">{active.code} — {active.tone}</p>
                <h3 data-testid="material-name">{active.name}</h3>
              </div>
              <p className="lab__line">{active.line}</p>
            </div>
            <dl className="lab__rows">
              {active.specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
