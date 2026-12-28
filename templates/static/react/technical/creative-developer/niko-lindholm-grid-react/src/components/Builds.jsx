import { useEffect, useMemo, useRef, useState } from 'react';
import { DISCIPLINES, PROJECTS } from '../data/content.js';
import { detectFinePointer } from '../hooks/useFinePointer.js';
import MiniDemo from './MiniDemo.jsx';

/* 01 — Selected Builds Index. A clean, generous typographic index with a quiet
   text-only discipline filter. On fine pointers, hovering or focusing a row
   wakes a cursor-following preview plate with a live procedural demo. Clicking
   a row opens the case dialog. */
export default function Builds({ onOpenProject, onTalk, fine, reduce }) {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const cardRef = useRef(null);
  const pos = useRef({ x: 0, y: 0, armed: false });
  const mouse = useRef({ x: 0, y: 0 });

  const list = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.discipline === filter)),
    [filter]
  );
  const activeProject = useMemo(() => PROJECTS.find((p) => p.id === active) || null, [active]);

  /* cursor-follow preview: lags the pointer with a spring */
  useEffect(() => {
    if (!fine || reduce) return undefined;
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    let raf = 0;
    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      const card = cardRef.current;
      if (!card) return;
      const cw = 344;
      const ch = 286;
      const tx = Math.max(12, Math.min(window.innerWidth - cw - 12, mouse.current.x + 26));
      const ty = Math.max(12, Math.min(window.innerHeight - ch - 12, mouse.current.y - 140));
      if (!pos.current.armed) {
        pos.current.x = tx;
        pos.current.y = ty;
        pos.current.armed = true;
      } else {
        pos.current.x += (tx - pos.current.x) * 0.16;
        pos.current.y += (ty - pos.current.y) * 0.16;
      }
      card.style.transform = `translate3d(${pos.current.x.toFixed(1)}px, ${pos.current.y.toFixed(1)}px, 0)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [fine, reduce]);

  const enter = (p, e) => {
    if (e.pointerType === 'touch') return;
    pos.current.armed = false;
    setActive(p.id);
  };

  return (
    <section className="section builds" id="builds" aria-labelledby="builds-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <p className="sec-eyebrow">
            <span>01</span> SELECTED BUILDS
          </p>
          <div className="sec-head__row">
            <h2 id="builds-title" className="sec-title">
              Index of recent work
            </h2>
            <p className="sec-side">Seven projects, 2024 — 2026.</p>
          </div>
        </header>

        <div className="filters reveal" role="group" aria-label="Filter builds by discipline">
          {DISCIPLINES.map((d) => (
            <button
              key={d}
              type="button"
              className={`filter ${filter === d ? 'is-active' : ''}`}
              aria-pressed={filter === d}
              onClick={() => {
                setFilter(d);
                setActive(null);
              }}
              data-filter={d}
            >
              {d}
            </button>
          ))}
        </div>

        <div
          className="rows reveal"
          onPointerLeave={(e) => {
            if (e.pointerType !== 'touch') setActive(null);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setActive(null);
          }}
        >
          {list.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`row ${active === p.id ? 'is-active' : ''}`}
              data-row={p.id}
              onPointerEnter={(e) => enter(p, e)}
              onFocus={() => {
                if (detectFinePointer()) setActive(p.id);
              }}
              onClick={() => onOpenProject(p.id)}
              aria-haspopup="dialog"
              data-cursor="view"
              data-cursor-label="OPEN"
            >
              <span className="row__no">{p.no}</span>
              <span className="row__name">{p.name}</span>
              <span className="row__disc">{p.discipline}</span>
              <span className="row__year">{p.year}</span>
              <span className="row__arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          ))}

          {!list.length && (
            <p className="rows__empty">
              Nothing in this discipline yet.{' '}
              <button type="button" className="link-btn" onClick={onTalk}>
                Ask about custom work
              </button>
            </p>
          )}
        </div>
      </div>

      {fine && !reduce && (
        <div className={`preview ${active ? 'is-on' : ''}`} ref={cardRef} aria-hidden="true" data-preview>
          <div className="preview__canvas">
            <MiniDemo kind={activeProject ? activeProject.demo : 'flux'} active={!!active} />
          </div>
          <div className="preview__meta">
            <strong className="preview__name">{activeProject ? activeProject.name : 'Aurelia Flux'}</strong>
            <span className="preview__cta">
              {activeProject ? `${activeProject.discipline.toUpperCase()} · ${activeProject.year}` : 'WEBGL · 2026'}
              <em>OPEN CASE →</em>
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
