import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS, photo } from '../data/projects.js';
import Annotations from './Annotations.jsx';

const STAFF = [15, 26, 37, 50, 63, 74, 85];
const N = PROJECTS.length;
const UNITS = Array.from({ length: N * 3 }, (_, k) => {
  const i = k % N;
  return { ...PROJECTS[i], i, k };
});
const pad2 = (n) => String(n).padStart(2, '0');

export default function ScoreStage({ visible, notesOn, reduced, onOpen, onPlayProject }) {
  const stageRef = useRef(null);
  const stripRef = useRef(null);
  const tickRef = useRef(null);
  const fillRef = useRef(null);

  const unitWRef = useRef(310);
  const posRef = useRef(0);
  const renderRef = useRef(0);
  const activeRef = useRef(0);
  const dragRef = useRef(null);
  const suppressRef = useRef(false);

  const [activeIdx, setActiveIdx] = useState(0);
  const [openIdx, setOpenIdx] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [ready, setReady] = useState(false);

  /* ---------- measure the unit width (CSS clamp drives layout) ---------- */
  const measure = useCallback(() => {
    const el = stageRef.current?.querySelector('.unit');
    if (!el) return;
    const w = el.getBoundingClientRect().width;
    if (w > 10) unitWRef.current = w;
  }, []);

  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener('resize', onResize);
    let ro = null;
    if (typeof ResizeObserver !== 'undefined' && stageRef.current) {
      ro = new ResizeObserver(onResize);
      ro.observe(stageRef.current);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
    };
  }, [measure]);

  useEffect(() => {
    if (!visible) {
      setOpenIdx(null);
      setDragging(false);
      dragRef.current = null;
    }
  }, [visible]);

  /* ---------- rAF loop: eased scrub, infinite loop, playhead + ticker ---------- */
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const unitW = unitWRef.current;
      const loopW = unitW * N;
      const stage = stageRef.current;
      const stageW = stage ? stage.clientWidth : 0;

      if (reduced) {
        renderRef.current = posRef.current;
      } else {
        renderRef.current += (posRef.current - renderRef.current) * 0.16;
        if (Math.abs(posRef.current - renderRef.current) < 0.04) {
          renderRef.current = posRef.current;
        }
      }

      const mod = ((renderRef.current % loopW) + loopW) % loopW;
      /* growing pos advances the score forward: strip glides left under the playhead */
      const x = stageW / 2 - unitW / 2 - loopW - mod;

      if (stripRef.current) {
        stripRef.current.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      }
      if (tickRef.current) {
        tickRef.current.style.left = `${((mod / loopW) * 100).toFixed(3)}%`;
      }
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${(mod / loopW).toFixed(4)})`;
      }

      const idx = Math.round(mod / unitW) % N;
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActiveIdx(idx);
      }
      if (stage) {
        stage.dataset.pos = mod.toFixed(1);
        stage.dataset.active = String(idx);
      }
      if (!ready) setReady(true);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, ready]);

  /* ---------- wheel / trackpad scrub ---------- */
  useEffect(() => {
    if (!visible) return undefined;
    const onWheel = (e) => {
      e.preventDefault();
      const raw = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const scale = e.deltaMode === 1 ? 30 : e.deltaMode === 2 ? 320 : 1;
      posRef.current += raw * scale * 1.15;
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [visible]);

  /* ---------- keyboard scrub ---------- */
  useEffect(() => {
    if (!visible) return undefined;
    const onKey = (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (/INPUT|TEXTAREA|SELECT/.test(tag) || e.target?.isContentEditable) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        posRef.current += unitWRef.current * 0.42;
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        posRef.current -= unitWRef.current * 0.42;
      } else if (e.key === 'Home') {
        e.preventDefault();
        posRef.current = 0;
      } else if (e.key === 'PageDown') {
        e.preventDefault();
        posRef.current += unitWRef.current;
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        posRef.current -= unitWRef.current;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible]);

  /* ---------- pointer drag scrub (works from any point on the stage) ---------- */
  useEffect(() => {
    if (!visible) return undefined;
    const move = (e) => {
      const d = dragRef.current;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.startX;
      if (!d.moved && Math.abs(dx) > 6) {
        d.moved = true;
        setDragging(true);
        setOpenIdx(null);
      }
      if (d.moved) {
        const gain = window.innerWidth < 700 ? 1.28 : 1.1;
        posRef.current = d.startPos - dx * gain;
      }
    };
    const finish = (e) => {
      const d = dragRef.current;
      if (!d || d.id !== e.pointerId) return;
      if (d.moved) {
        suppressRef.current = true;
        window.setTimeout(() => {
          suppressRef.current = false;
        }, 80);
      }
      dragRef.current = null;
      setDragging(false);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', finish);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
    };
  }, [visible]);

  const onPointerDown = (e) => {
    if (!visible) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('.score-bar')) return;
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startPos: posRef.current,
      moved: false
    };
  };

  const handleEnter = (i) => {
    setOpenIdx(i);
    if (onPlayProject) onPlayProject(i);
  };
  const handleLeave = (i) => {
    setOpenIdx((prev) => (prev === i ? null : prev));
  };
  const handleCardClick = (i) => {
    if (suppressRef.current) return;
    onOpen(i);
  };

  const barIdx = openIdx !== null ? openIdx : activeIdx;
  const barProject = PROJECTS[barIdx];

  return (
    <section
      ref={stageRef}
      className={`score-stage ${dragging ? 'is-dragging' : ''} ${visible ? '' : 'is-hidden'}`}
      data-testid="score-stage"
      data-pos="0"
      data-active="0"
      data-dragging={dragging ? 'true' : 'false'}
      aria-label="Project score — eight projects on a seven-line musical staff"
      aria-hidden={visible ? undefined : 'true'}
      onPointerDown={onPointerDown}
    >
      {/* seven crisp hairline staff lines */}
      <div className="staff" aria-hidden="true">
        {STAFF.map((top, i) => (
          <span key={top} className={`staff-line ${i === 3 ? 'is-mid' : ''}`} style={{ top: `${top}%` }} />
        ))}
      </div>

      {/* fixed vertical playhead at the centre of the score */}
      <div className="playhead" aria-hidden="true">
        <span className="playhead-cap playhead-cap--top" />
        <span className="playhead-tag mono" data-testid="playhead-tag">
          {pad2(barIdx + 1)}
        </span>
        <span className="playhead-cap playhead-cap--bottom" />
      </div>

      {/* moving loop-position diamond on the top staff line */}
      <span ref={tickRef} className="loop-tick" aria-hidden="true" style={{ left: '0%' }} />

      {/* endless horizontal strip of 3 × 8 project units */}
      <div className="track-window">
        <div ref={stripRef} className={`strip ${ready ? 'is-ready' : ''}`} data-testid="strip">
          {UNITS.map((p) => {
            const isOpen = openIdx === p.i;
            return (
              <div
                key={p.k}
                className={`unit ${isOpen ? 'is-open' : ''}`}
                data-unit={p.k}
                data-project-index={p.i}
                data-slug={p.slug}
                data-open={isOpen ? 'true' : 'false'}
                style={{ '--accent': p.accent }}
              >
                <div className="popout" aria-hidden="true">
                  <figure className="pop pop--a">
                    <img
                      src={photo(p.gallery[1].id, 480)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </figure>
                  <figure className="pop pop--b">
                    <img
                      src={photo(p.gallery[2].id, 480)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </figure>
                  <figure className="pop pop--c">
                    <img
                      src={photo(p.gallery[3].id, 480)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </figure>
                  <span className="pop-note mono">
                    <i style={{ background: p.accent }} />
                    {p.chord} · {p.bpm} BPM
                  </span>
                </div>

                <button
                  type="button"
                  className="project-card"
                  data-testid={`card-${p.i}`}
                  data-project-index={p.i}
                  data-slug={p.slug}
                  aria-label={`${p.title} — ${p.discipline}, ${p.year}. Open case study.`}
                  style={{ '--wfrac': p.box.w, '--hfrac': p.box.h }}
                  onMouseEnter={() => handleEnter(p.i)}
                  onMouseLeave={() => handleLeave(p.i)}
                  onFocus={() => handleEnter(p.i)}
                  onBlur={() => handleLeave(p.i)}
                  onClick={() => handleCardClick(p.i)}
                >
                  <span className="card-frame">
                    <img
                      src={photo(p.gallery[0].id, 640)}
                      alt={p.gallery[0].alt}
                      loading="eager"
                      decoding="async"
                      draggable="false"
                    />
                    <span className="card-index mono" aria-hidden="true">
                      {p.no}
                    </span>
                  </span>
                  <span className="card-label mono" aria-hidden="true">
                    {p.title}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* bottom editorial bar */}
      <footer className="score-bar" data-testid="score-bar">
        <div className="score-bar-left mono">
          <span data-testid="active-index">{pad2(barIdx + 1)}</span>
          <span className="score-bar-of"> / {pad2(N)}</span>
        </div>
        <div className="score-bar-mid">
          <span className="score-bar-play" aria-hidden="true" />
          <span className="score-bar-title" data-testid="active-title">
            {barProject.title}
          </span>
        </div>
        <button
          type="button"
          className="score-bar-link mono"
          data-testid="view-project"
          onClick={() => onOpen(barIdx)}
        >
          VIEW PROJECT <span aria-hidden="true">→</span>
        </button>
      </footer>

      {/* hairline loop-progress fill */}
      <div className="score-progress" aria-hidden="true">
        <span ref={fillRef} className="score-progress-fill" />
      </div>

      <Annotations visible={notesOn} />
    </section>
  );
}
