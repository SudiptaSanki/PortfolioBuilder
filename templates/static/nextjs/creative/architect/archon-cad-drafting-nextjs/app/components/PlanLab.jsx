'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import FloorPlanDrawing from './FloorPlanDrawing.jsx';
import { CLAUSES } from '../lib/data';
import { sfx, isSoundOn } from '../lib/sound';
import usePrefersReducedMotion from './usePrefersReducedMotion.js';

const EMPTY = { corridor: false, door: false, guard: false };

export default function PlanLab() {
  const sectionRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const [activeId, setActiveId] = useState('01');
  const [applied, setApplied] = useState(EMPTY);
  const [preview, setPreview] = useState(EMPTY);

  useEffect(() => {
    if (reduced) {
      setRevealed(true);
      return undefined;
    }
    const el = sectionRef.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const clause = useMemo(() => CLAUSES.find((c) => c.id === activeId) || CLAUSES[0], [activeId]);
  const key = clause.key;

  const selectMarker = useCallback((id) => {
    setActiveId(id);
    if (isSoundOn()) sfx.click();
  }, []);

  const togglePreview = useCallback(() => {
    setPreview((prev) => {
      if (applied[key]) return prev;
      const next = { ...prev, [key]: !prev[key] };
      return next;
    });
    if (isSoundOn()) sfx.pen();
  }, [applied, key]);

  const applyFix = useCallback(() => {
    setApplied((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      return next;
    });
    setPreview((prev) => ({ ...prev, [key]: false }));
    if (isSoundOn()) sfx.apply();
  }, [key]);

  const resetPlan = useCallback(() => {
    setApplied(EMPTY);
    setPreview(EMPTY);
    if (isSoundOn()) sfx.click();
  }, []);

  const fixedCount = Object.values(applied).filter(Boolean).length;

  return (
    <section
      className={`plan-lab${revealed ? ' is-inview' : ''}`}
      id="plan-lab"
      ref={sectionRef}
      aria-labelledby="plan-title"
    >
      <div className="plan-lab__frame">
        <div className="plan-lab__meta">
          <span className="plan-lab__meta-l">
            <span className="pulse-dot" aria-hidden="true" />
            <span>SHEET A-102</span>
            <i aria-hidden="true" />
            <span>GROUND FLOOR</span>
            <i className="meta-scale" aria-hidden="true" />
            <span className="meta-scale">1:75</span>
          </span>
          <span className="plan-lab__meta-c">PLAN LAB · CLAUSE MARKERS</span>
          <span className="plan-lab__meta-r">
            <span className="sheet__count" data-testid="plan-count">{fixedCount}/3 FIXED</span>
            <button type="button" className="sheet__reset" data-testid="reset-plan" onClick={resetPlan}>
              RESET PLAN <span aria-hidden="true">↺</span>
            </button>
          </span>
        </div>

        <div className="plan-lab__head">
          <h2 id="plan-title" className="plan-lab__title">RUN THE CHECKS ON THE PLAN.</h2>
          <p className="plan-lab__sub">Click a numbered marker. Toggle a preview, then apply the fix — the drawing updates live.</p>
        </div>

        <div className="plan-lab__grid">
          {/* plan stage */}
          <div className="plan-stage">
            <div className="plan-art">
              <div className="plan-art__sheet">
                <FloorPlanDrawing applied={applied} preview={preview} />
              </div>
              {CLAUSES.map((c, i) => {
                const isApplied = applied[c.key];
                const isPreview = preview[c.key] && !isApplied;
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`marker marker--${c.key}${activeId === c.id ? ' is-active' : ''}${isApplied ? ' is-fixed' : ''}${isPreview ? ' is-preview' : ''}`}
                    style={{ left: `${c.x}%`, top: `${c.y}%`, '--pd': `${0.3 + i * 0.5}s`, '--td': `${0.55 + i * 0.14}s` }}
                    data-testid={`marker-${c.id}`}
                    data-fixed={isApplied ? 'true' : 'false'}
                    aria-pressed={activeId === c.id}
                    aria-label={`Clause ${c.id}: ${c.title}${isApplied ? ' (fixed)' : ''}`}
                    onClick={() => selectMarker(c.id)}
                  >
                    <span className="marker__num" aria-hidden="true">{isApplied ? '✓' : c.id}</span>
                  </button>
                );
              })}
            </div>
            <div className="plan-stage__foot">
              <span><span aria-hidden="true">+</span> CLICK A MARKER TO OPEN ITS CLAUSE</span>
              <span className="plan-stage__scale" aria-hidden="true">
                <i /><i /><i /><i /> 0 — 5 M
              </span>
            </div>
          </div>

          {/* inspector */}
          <aside className="inspector" aria-label="Clause inspector">
            <div className="inspector__list" role="tablist" aria-label="Plan checks">
              {CLAUSES.map((c) => {
                const state = applied[c.key] ? 'FIXED' : preview[c.key] ? 'PREVIEW' : 'OPEN';
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={activeId === c.id}
                    className={`inspector__row${activeId === c.id ? ' is-active' : ''}${applied[c.key] ? ' is-fixed' : ''}`}
                    data-testid={`row-${c.id}`}
                    onClick={() => selectMarker(c.id)}
                  >
                    <span className="inspector__row-no">{applied[c.key] ? '✓' : c.id}</span>
                    <span className="inspector__row-title">{c.title}</span>
                    <span className="inspector__row-state">{state}</span>
                  </button>
                );
              })}
            </div>

            <div className="clause" data-testid="clause-card" data-active={clause.id} key={clause.id}>
              <div className="clause__top">
                <span className="clause__no">{clause.id}</span>
                <span className="clause__code">{clause.code}</span>
                <span
                  className={`clause__status${applied[key] ? ' is-fixed' : ''}${preview[key] && !applied[key] ? ' is-preview' : ''}`}
                  data-testid="clause-status"
                >
                  {applied[key] ? 'FIXED' : preview[key] ? 'PREVIEW' : 'OPEN'}
                </span>
              </div>
              <h3 className="clause__title">{clause.title}</h3>
              <p className="clause__text">{clause.text}</p>
              <p className="clause__delta"><span>{clause.delta}</span></p>

              <div className="clause__controls">
                <button
                  type="button"
                  role="switch"
                  aria-checked={!!preview[key] && !applied[key]}
                  disabled={!!applied[key]}
                  className={`switch${preview[key] && !applied[key] ? ' is-on' : ''}`}
                  data-testid="preview-toggle"
                  onClick={togglePreview}
                >
                  <span className="switch__track" aria-hidden="true"><span className="switch__knob" /></span>
                  <span>Preview auto-fix</span>
                </button>
                <button
                  type="button"
                  className={`fixbtn${applied[key] ? ' is-applied' : ''}`}
                  data-testid="apply-fix"
                  onClick={applyFix}
                >
                  {applied[key] ? 'Revert fix ↺' : 'Apply fix →'}
                </button>
              </div>
              <p className="clause__hint">
                {applied[key]
                  ? `Sheet A-102 updated · ${clause.fixLabel}`
                  : preview[key]
                    ? `Dashed vermilion = suggested ${clause.fixLabel.toLowerCase()}`
                    : `Suggested fix · ${clause.fixLabel}`}
              </p>
            </div>

            <div className="inspector__foot">
              <span>VEKTOR ARCHIVE · GROUND FLOOR</span>
              <span>3 CHECKS · 3 AUTO-FIXES</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
