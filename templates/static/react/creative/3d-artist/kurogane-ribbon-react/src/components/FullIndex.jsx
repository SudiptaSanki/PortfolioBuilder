import { useEffect, useRef, useState } from 'react';
import { PROJECTS, photo } from '../data/projects.js';

/* --------------------------------------------------------------------------
   FULL — the complete 18-work typographic index on the black void.
   Hovering a row dims its neighbours, slides the title and reveals a floating
   preview thumbnail that tracks the cursor (desktop hover pointers only).
   -------------------------------------------------------------------------- */
export default function FullIndex({ openProject, reduced }) {
  const [hover, setHover] = useState(-1);
  const [previewIdx, setPreviewIdx] = useState(-1);
  const previewRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });

  const placePreview = (idx, x, y) => {
    const el = previewRef.current;
    if (!el || idx < 0) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = 264;
    const h = 336;
    let px = x + 30;
    let side = 1;
    if (px + w > vw - 14) {
      px = x - w - 30;
      side = -1;
    }
    let py = y - h * 0.52;
    py = Math.max(14, Math.min(vh - h - 14, py));
    el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${(side * 2.2 * (reduced ? 0 : 1)).toFixed(2)}deg)`;
  };

  const onMove = (e) => {
    posRef.current = { x: e.clientX, y: e.clientY };
    if (hover >= 0) placePreview(hover, e.clientX, e.clientY);
  };

  const enter = (i, e) => {
    setHover(i);
    setPreviewIdx(i);
    if (e && typeof e.clientX === 'number') posRef.current = { x: e.clientX, y: e.clientY };
  };
  const leave = (i) => {
    setHover((h) => (h === i ? -1 : h));
  };

  /* Keyboard focus (no pointer coords) parks the preview in the right margin. */
  useEffect(() => {
    if (hover < 0 || !previewRef.current) return;
    const { x, y } = posRef.current;
    if (x === 0 && y === 0) {
      placePreview(hover, window.innerWidth - 360, window.innerHeight * 0.55);
    } else {
      placePreview(hover, x, y);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hover]);

  return (
    <div className="full" data-testid="full-index" onMouseMove={onMove}>
      <div className="full__inner">
        <div className="full__head">
          <span>INDEX — {PROJECTS.length} WORKS</span>
          <span>2023 — 2026</span>
        </div>
        <ul className="full__list" role="list">
          {PROJECTS.map((p, i) => (
            <li key={p.slug} className="full__li">
              <button
                type="button"
                className={`frow${hover === i ? ' is-hover' : ''}`}
                data-testid={`frow-${i}`}
                data-slug={p.slug}
                onMouseEnter={(e) => enter(i, e)}
                onMouseMove={(e) => {
                  if (hover !== i) enter(i, e);
                }}
                onMouseLeave={() => leave(i)}
                onFocus={(e) => enter(i, null)}
                onBlur={() => leave(i)}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  openProject(i, rect, 'row');
                }}
              >
                <span className="frow__no">{p.no}</span>
                <span className="frow__title">{p.title}</span>
                <span className="frow__disc">{p.discipline}</span>
                <span className="frow__year">{p.year}</span>
                <span className="frow__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                    <path
                      d="M7 17 17 7M8.5 7H17v8.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="full__foot">
          <span>KUROGANE STUDIO</span>
          <span>KYOTO · LISBON</span>
          <span>EST. 2016</span>
        </div>
      </div>

      <div className="full__fade full__fade--top" aria-hidden="true" />
      <div className="full__fade full__fade--bot" aria-hidden="true" />

      <div
        className={`preview${hover >= 0 ? ' is-on' : ''}`}
        ref={previewRef}
        aria-hidden="true"
        data-testid="index-preview"
      >
        {previewIdx >= 0 && (
          <>
            <img
              key={PROJECTS[previewIdx].slug}
              src={photo(PROJECTS[previewIdx].gallery[0].id, 800)}
              alt=""
              draggable={false}
            />
            <span className="preview__cap">
              <b>{PROJECTS[previewIdx].no}</b>
              {PROJECTS[previewIdx].title}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
