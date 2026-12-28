'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import ElevationDrawing from './ElevationDrawing.jsx';
import { HOTSPOTS, TAPE } from '../lib/data';
import { sfx, isSoundOn } from '../lib/sound';

const pad4 = (n) => String(Math.max(0, Math.round(n))).padStart(4, '0');

export default function SheetHero() {
  const stageRef = useRef(null);
  const artRef = useRef(null);
  const crossRef = useRef(null);
  const coordsRef = useRef(null);
  const hotspotRefs = useRef({});
  const gridRef = useRef({ cell: '', px: 0, py: 0 });
  const dragRef = useRef(null);

  const [artBox, setArtBox] = useState(null);
  const [open, setOpen] = useState([]); // open callout ids
  const [drag, setDrag] = useState(null); // { x0, y0, x1, y1 } in stage px
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);

  /* Fit the 1200×620 drawing inside the stage without letterbox drift. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const measure = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      const narrow = w < 680;
      const padX = narrow ? 8 : 30;
      const padY = narrow ? 12 : 16;
      const k = Math.max(0.05, Math.min((w - padX * 2) / 1200, (h - padY * 2) / 620));
      setArtBox({ w: Math.round(1200 * k), h: Math.round(620 * k) });
    };
    measure();
    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(stage);
    }
    window.addEventListener('resize', measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const closeCallout = useCallback((id) => {
    setOpen((prev) => prev.filter((x) => x !== id));
    if (isSoundOn()) sfx.click();
  }, []);

  const resetSheet = useCallback(() => {
    setOpen([]);
    setDrag(null);
    setDragging(false);
    setTouched(false);
    dragRef.current = null;
    if (isSoundOn()) sfx.click();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open.length) {
        setOpen([]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open.length]);

  const setCoords = (x, y, inside) => {
    const cross = crossRef.current;
    const stage = stageRef.current;
    if (!cross || !stage) return;
    if (!inside) {
      cross.classList.remove('is-live');
      if (coordsRef.current) coordsRef.current.textContent = 'X: ---PX · Y: ---PX';
      return;
    }
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    cross.style.setProperty('--cx', `${Math.round(x)}px`);
    cross.style.setProperty('--cy', `${Math.round(y)}px`);
    cross.classList.add('is-live');
    cross.classList.toggle('is-flip-x', x > w - 190);
    cross.classList.toggle('is-flip-y', y > h - 54);
    if (coordsRef.current) coordsRef.current.textContent = `X: ${pad4(x)}PX · Y: ${pad4(y)}PX`;

    const cell = `${Math.floor(x / 46)}:${Math.floor(y / 46)}`;
    if (cell !== gridRef.current.cell) {
      gridRef.current.cell = cell;
      if (isSoundOn()) sfx.pen();
    }
  };

  const intersectsHotspot = (stageRect, box) => {
    const hits = [];
    HOTSPOTS.forEach((h) => {
      const el = hotspotRefs.current[h.id];
      if (!el) return;
      const r = el.getBoundingClientRect();
      const l = r.left + 6;
      const t = r.top + 6;
      const rr = r.right - 6;
      const b = r.bottom - 6;
      const bx1 = stageRect.left + Math.min(box.x0, box.x1);
      const bx2 = stageRect.left + Math.max(box.x0, box.x1);
      const by1 = stageRect.top + Math.min(box.y0, box.y1);
      const by2 = stageRect.top + Math.max(box.y0, box.y1);
      if (bx1 <= rr && bx2 >= l && by1 <= b && by2 >= t) hits.push(h.id);
    });
    return hits;
  };

  const onPointerDown = (ev) => {
    if (ev.button !== undefined && ev.button !== 0 && ev.pointerType === 'mouse') return;
    const target = ev.target;
    if (target && target.closest && target.closest('.hotspot, .callout')) return;
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    const x = Math.min(Math.max(0, ev.clientX - r.left), r.width);
    const y = Math.min(Math.max(0, ev.clientY - r.top), r.height);
    dragRef.current = { pointerId: ev.pointerId, x0: x, y0: y };
    setDragging(true);
    setDrag({ x0: x, y0: y, x1: x, y1: y });
    setCoords(x, y, true);
    try { stage.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
    if (ev.pointerType === 'mouse') ev.preventDefault();
  };

  const onPointerMove = (ev) => {
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    const x = Math.min(Math.max(0, ev.clientX - r.left), r.width);
    const y = Math.min(Math.max(0, ev.clientY - r.top), r.height);
    setCoords(x, y, true);

    const d = dragRef.current;
    if (!d || d.pointerId !== ev.pointerId) return;
    const next = { x0: d.x0, y0: d.y0, x1: x, y1: y };
    setDrag(next);
    const moved = Math.hypot(x - d.x0, y - d.y0) > 6;
    if (moved) {
      setTouched(true);
      const hits = intersectsHotspot(r, next);
      if (hits.length) {
        setOpen((prev) => {
          let changed = false;
          const add = [];
          hits.forEach((id) => {
            if (!prev.includes(id)) { add.push(id); changed = true; }
          });
          if (!changed) return prev;
          if (isSoundOn()) sfx.snap();
          return [...prev, ...add];
        });
      }
    }
  };

  const endDrag = (ev) => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    setDragging(false);
    setDrag(null);
    try {
      if (stageRef.current && stageRef.current.hasPointerCapture && stageRef.current.hasPointerCapture(ev.pointerId)) {
        stageRef.current.releasePointerCapture(ev.pointerId);
      }
    } catch (e) { /* ignore */ }
  };

  const onPointerLeave = () => {
    if (!dragRef.current) setCoords(0, 0, false);
  };

  const onPointerEnter = (ev) => {
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    setCoords(ev.clientX - r.left, ev.clientY - r.top, true);
  };

  const openHotspot = (id) => {
    setTouched(true);
    setOpen((prev) => (prev.includes(id) ? prev : [...prev, id]));
    if (isSoundOn()) sfx.snap();
  };

  const compact = !!(artBox && artBox.w < 840);
  const openList = HOTSPOTS.filter((h) => open.includes(h.id));
  const latestId = open.length ? open[open.length - 1] : null;
  const visibleCallouts = compact ? openList.filter((h) => h.id === latestId) : openList;

  const boxStyle = drag ? (() => {
    const l = Math.min(drag.x0, drag.x1);
    const t = Math.min(drag.y0, drag.y1);
    const w = Math.abs(drag.x1 - drag.x0);
    const h = Math.abs(drag.y1 - drag.y0);
    const deg = (Math.atan2(drag.y1 - drag.y0, drag.x1 - drag.x0) * 180) / Math.PI + 180;
    return {
      left: `${l}px`,
      top: `${t}px`,
      width: `${w}px`,
      height: `${h}px`,
      background: `linear-gradient(${deg}deg, rgba(250,54,0,0.05) 0%, rgba(250,54,0,0.27) 100%)`,
    };
  })() : null;

  return (
    <section className="sheet" id="sheet" aria-labelledby="sheet-title">
      <div className="sheet__frame">
        <span className="ruler ruler--t" aria-hidden="true" />
        <span className="ruler ruler--b" aria-hidden="true" />
        <span className="ruler ruler--l" aria-hidden="true" />
        <span className="ruler ruler--r" aria-hidden="true" />
        <span className="regmark regmark--tl" aria-hidden="true" />
        <span className="regmark regmark--tr" aria-hidden="true" />
        <span className="regmark regmark--bl" aria-hidden="true" />
        <span className="regmark regmark--br" aria-hidden="true" />

        {/* meta strip */}
        <div className="sheet__meta">
          <span className="sheet__meta-l">
            <span className="pulse-dot" aria-hidden="true" />
            <span>SHEET A-101</span>
            <i aria-hidden="true" />
            <span>SOUTH ELEVATION</span>
            <i className="meta-scale" aria-hidden="true" />
            <span className="meta-scale">1:50</span>
          </span>
          <span className="sheet__meta-c">ARCHON CHECK · 24 CLAUSE RULES</span>
          <span className="sheet__meta-r">
            <span className="sheet__count" data-testid="open-count">{String(open.length).padStart(2, '0')} OPEN</span>
            <button type="button" className="sheet__reset" data-testid="reset-sheet" onClick={resetSheet}>
              RESET SHEET <span aria-hidden="true">↺</span>
            </button>
          </span>
        </div>

        {/* drawing stage */}
        <div
          className={`stage${dragging ? ' is-dragging' : ''}${compact ? ' is-compact' : ''}`}
          ref={stageRef}
          data-testid="sheet-stage"
          data-open-order={open.join(',')}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerEnter={onPointerEnter}
          onPointerLeave={onPointerLeave}
        >
          <div
            className="stage__art"
            ref={artRef}
            style={artBox ? { width: `${artBox.w}px`, height: `${artBox.h}px` } : undefined}
          >
            <ElevationDrawing />

            {HOTSPOTS.map((h) => (
              <button
                key={h.id}
                type="button"
                ref={(el) => { hotspotRefs.current[h.id] = el; }}
                className={`hotspot hotspot--${h.key}${open.includes(h.id) ? ' is-open' : ''}`}
                style={{ left: `${h.x}%`, top: `${h.y}%`, '--hd': `${Number(h.id) * 0.55}s` }}
                data-testid={`hotspot-${h.id}`}
                data-hotspot={h.id}
                aria-label={`Open issue ${h.id}: ${h.title}`}
                aria-expanded={open.includes(h.id)}
                onClick={() => openHotspot(h.id)}
              >
                <span className="hotspot__sq" aria-hidden="true" />
              </button>
            ))}

            {visibleCallouts.map((h) => (
              <article
                key={h.id}
                className={`callout callout--${h.place}`}
                data-testid={`callout-${h.id}`}
                style={{ '--hx': `${h.x}%`, '--hy': `${h.y}%` }}
              >
                <div className="callout__top">
                  <span className="callout__no">{h.id}</span>
                  <span className="callout__code">{h.code}</span>
                  {compact && openList.length > 1 && (
                    <span className="callout__stack">+{openList.length - 1} QUEUED</span>
                  )}
                  <button
                    type="button"
                    className="callout__x"
                    data-testid={`dismiss-${h.id}`}
                    aria-label={`Dismiss issue ${h.id}`}
                    onClick={(e) => { e.stopPropagation(); closeCallout(h.id); }}
                  >
                    ×
                  </button>
                </div>
                <h3 className="callout__title">{h.title}</h3>
                <p className="callout__note">{h.note}</p>
                <div className="callout__foot">
                  <span aria-hidden="true">+</span> MATCH 0.98 · FIX IN PLAN LAB
                </div>
              </article>
            ))}
          </div>

          {boxStyle && (
            <div className="dragbox" data-testid="drag-box" style={boxStyle} aria-hidden="true">
              <i /><i /><i /><i />
            </div>
          )}

          <div className="crosshair" ref={crossRef} aria-hidden="true">
            <span className="crosshair__v" />
            <span className="crosshair__h" />
            <span className="crosshair__coords" ref={coordsRef} data-testid="coords">X: ---PX · Y: ---PX</span>
          </div>

          <p className="stage__hint" data-testid="stage-hint">
            <span aria-hidden="true">+</span>{' '}
            {open.length ? 'BOX CAPTURED · DISMISS WITH × OR RESET SHEET' : 'CLICK OR DRAG A BOX ACROSS THE SHEET'}
          </p>
        </div>

        {/* headline bar */}
        <div className="sheet__bar">
          <h1 id="sheet-title" className="sheet__headline">
            SPOT THE SNAG<br />BEFORE IT SHIPS.
          </h1>
          <div className="sheet__aside">
            <p className="sheet__copy">
              Archon reads the drawing as geometry and code. Drag a box across the elevation — every open issue it touches surfaces on the sheet.
            </p>
            <div className="sheet__actions">
              <a className="sheet__more" href="#plan-lab" data-testid="discover-more">
                <span>DISCOVER MORE</span>
                <span className="sheet__more-arrow" aria-hidden="true">↓</span>
              </a>
              <span className="sheet__sig">JSON-READY · NO PLUGIN</span>
            </div>
          </div>
        </div>

        {/* tape */}
        <div className="sheet__tape">
          {TAPE.map(([n, label, val]) => (
            <div key={n} className="tape__cell">
              <span className="tape__n">{n}</span>
              <span className="tape__label">{label}</span>
              <span className="tape__val">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
