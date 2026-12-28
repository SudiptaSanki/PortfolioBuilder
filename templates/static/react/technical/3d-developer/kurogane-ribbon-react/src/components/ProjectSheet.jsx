import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { PROJECTS, STUDIO, photo } from '../data/projects.js';

const RING_R = 19;
const RING_C = 2 * Math.PI * RING_R;

/* --------------------------------------------------------------------------
   Expanded white project sheet.
   - Opens with a clip-path expansion from the clicked card / row rectangle.
   - Left column: sticky project block. Right column: stacked full-bleed photos.
   - Neighbour slivers on both edges + ← → keys slide between projects.
   - Bottom-left rotating progress ring tracks and turns with the scroll.
   -------------------------------------------------------------------------- */
export default function ProjectSheet({ index, origin, reduced, onClose, onNavigate, onBrandReset }) {
  const project = PROJECTS[index];
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const sheetRef = useRef(null);
  const ringRef = useRef(null);
  const closeRef = useRef(null);
  const firstRun = useRef(true);
  const scrollTimer = useRef(0);
  const prevFocus = useRef(null);

  const updateRing = useCallback(() => {
    const el = sheetRef.current;
    const ring = ringRef.current;
    if (!el || !ring) return;
    const max = Math.max(1, el.scrollHeight - el.clientHeight);
    const p = Math.max(0, Math.min(1, el.scrollTop / max));
    ring.style.setProperty('--p', p.toFixed(4));
    ring.style.setProperty('--off', (RING_C * (1 - p)).toFixed(2));
    ring.style.setProperty('--spin', `${(p * 300).toFixed(1)}deg`);
    ring.dataset.progress = p.toFixed(3);
  }, []);

  /* Expand from the origin rectangle on first paint; fade on neighbour slides. */
  useLayoutEffect(() => {
    const el = sheetRef.current;
    if (!el) return;
    el.scrollTop = 0;
    updateRing();
    if (firstRun.current) {
      firstRun.current = false;
      if (origin && !reduced) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const t = Math.max(0, Math.round(origin.top));
        const l = Math.max(0, Math.round(origin.left));
        const r = Math.max(0, Math.round(vw - origin.right));
        const b = Math.max(0, Math.round(vh - origin.bottom));
        try {
          el.animate(
            [
              { clipPath: `inset(${t}px ${r}px ${b}px ${l}px round 22px)`, opacity: 0.92 },
              { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }
            ],
            { duration: 660, easing: 'cubic-bezier(.76,0,.24,1)' }
          );
        } catch (err) {
          /* Web Animations unsupported: static open is fine */
        }
      }
    } else if (!reduced) {
      try {
        el.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
      } catch (err) {
        /* noop */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  /* Focus management + scroll listener. */
  useEffect(() => {
    prevFocus.current = document.activeElement;
    const el = sheetRef.current;
    const onScroll = () => {
      updateRing();
      const ring = ringRef.current;
      if (!ring) return;
      ring.classList.add('is-scrolling');
      window.clearTimeout(scrollTimer.current);
      scrollTimer.current = window.setTimeout(() => ring.classList.remove('is-scrolling'), 520);
    };
    if (el) el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateRing);
    if (closeRef.current) closeRef.current.focus({ preventScroll: true });
    updateRing();
    return () => {
      if (el) el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateRing);
      window.clearTimeout(scrollTimer.current);
      const back = prevFocus.current;
      if (back && typeof back.focus === 'function' && document.contains(back)) back.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const subject = encodeURIComponent(`Project enquiry — ${project.title}`);
  const mailHref = `mailto:${STUDIO.email}?subject=${subject}`;

  return (
    <div
      className="sheet-wrap"
      data-testid="project-sheet"
      data-project={project.slug}
      data-project-index={index}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — project sheet`}
    >
      <div className="sheet" ref={sheetRef} data-testid="sheet-scroll">
        <header className="sheet-top">
          <button type="button" className="sheet-brand" data-testid="sheet-brand" onClick={onBrandReset}>
            KUROGANE
          </button>
          <span className="sheet-count" data-testid="sheet-count">
            {project.no} / {PROJECTS.length}
          </span>
          <button
            type="button"
            className="sheet-close"
            ref={closeRef}
            data-testid="sheet-close"
            onClick={onClose}
            aria-label="Close project sheet"
          >
            <span>CLOSE</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="sheet-grid">
          <section className="sheet-left">
            <div className="sheet-left__inner" key={project.slug}>
              <p className="sheet-kicker">SELECTED WORK — {project.no}</p>
              <h2 className="sheet-title" data-testid="sheet-title">
                {project.title}
              </h2>
              <p className="sheet-brief" data-testid="sheet-brief">
                {project.brief}
              </p>
              <dl className="sheet-meta">
                <div>
                  <dt>YEAR</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>DISCIPLINE</dt>
                  <dd>{project.discipline}</dd>
                </div>
                <div>
                  <dt>PLACE</dt>
                  <dd>{project.place}</dd>
                </div>
                <div>
                  <dt>TAGS</dt>
                  <dd>{project.tags.join(' / ')}</dd>
                </div>
              </dl>
              <a className="sheet-ext" href={mailHref} data-testid="sheet-ext">
                <span>START A PROJECT</span>
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
                  <path
                    d="M7 17 17 7M8.5 7H17v8.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <div className="sheet-mobilenav">
                <button type="button" data-testid="sheet-prev-m" onClick={() => onNavigate(-1)}>
                  <i>←</i> {prev.no} {prev.title}
                </button>
                <button type="button" data-testid="sheet-next-m" onClick={() => onNavigate(1)}>
                  {next.no} {next.title} <i>→</i>
                </button>
              </div>
            </div>
          </section>

          <section className="sheet-right" aria-label={`${project.title} photographs`}>
            {project.gallery.map((g, i) => (
              <figure className={`sheet-fig sheet-fig--${i}`} key={`${project.slug}-${g.id}`}>
                <img
                  src={photo(g.id, i === 0 ? 1600 : 1300)}
                  alt={g.alt}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
                <figcaption>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {g.cap}
                </figcaption>
              </figure>
            ))}
            <div className="sheet-end">
              <p>NEXT — {next.no} / {next.title}</p>
              <button type="button" onClick={() => onNavigate(1)} data-testid="sheet-next-end">
                VIEW NEXT WORK <span aria-hidden="true">→</span>
              </button>
            </div>
          </section>
        </div>
      </div>

      <button
        type="button"
        className="sliver sliver--prev"
        data-testid="sheet-prev"
        onClick={() => onNavigate(-1)}
        aria-label={`Previous project: ${prev.title}`}
        style={{ backgroundImage: `url(${photo(prev.gallery[0].id, 500)})` }}
      >
        <span className="sliver__shade" aria-hidden="true" />
        <span className="sliver__label">
          <i aria-hidden="true">←</i>
          <b>{prev.no}</b>
          <em>{prev.title}</em>
        </span>
      </button>

      <button
        type="button"
        className="sliver sliver--next"
        data-testid="sheet-next"
        onClick={() => onNavigate(1)}
        aria-label={`Next project: ${next.title}`}
        style={{ backgroundImage: `url(${photo(next.gallery[0].id, 500)})` }}
      >
        <span className="sliver__shade" aria-hidden="true" />
        <span className="sliver__label">
          <b>{next.no}</b>
          <em>{next.title}</em>
          <i aria-hidden="true">→</i>
        </span>
      </button>

      <div
        className="sheet-ring"
        ref={ringRef}
        data-testid="sheet-ring"
        data-progress="0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 46 46" width="46" height="46">
          <circle className="sheet-ring__track" cx="23" cy="23" r={RING_R} fill="none" strokeWidth="1.4" />
          <circle
            className="sheet-ring__arc"
            cx="23"
            cy="23"
            r={RING_R}
            fill="none"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeDasharray={RING_C.toFixed(2)}
            strokeDashoffset={RING_C.toFixed(2)}
          />
        </svg>
        <span className="sheet-ring__num">{project.no}</span>
      </div>
    </div>
  );
}
