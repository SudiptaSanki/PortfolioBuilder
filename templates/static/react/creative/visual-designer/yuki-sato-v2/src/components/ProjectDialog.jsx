import { useEffect, useRef, useState } from 'react';
import { PROJECTS, photo } from '../data/projects.js';

/* Clean native <dialog> inspection for the six project plates.
   Opens with showModal(), closes on Escape / backdrop / ✕, steps with ← → and
   the neighbour buttons, swaps the main photograph with the three thumbnails,
   and locks page scroll while open. */
export default function ProjectDialog({ index, onClose, onStep, reduced }) {
  const dlgRef = useRef(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const open = index !== null;
  const project = open ? PROJECTS[index] : null;

  useEffect(() => {
    setPhotoIdx(0);
  }, [index]);

  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) dlg.showModal();
      document.documentElement.classList.add('no-scroll');
    } else if (dlg.open) {
      dlg.close();
      document.documentElement.classList.remove('no-scroll');
    }
  }, [open]);

  useEffect(() => () => {
    document.documentElement.classList.remove('no-scroll');
  }, []);

  const handleNativeClose = () => {
    document.documentElement.classList.remove('no-scroll');
    if (open) onClose();
  };

  const onBackdrop = (e) => {
    if (e.target === dlgRef.current) onClose();
  };

  const onKeyDown = (e) => {
    if (!open) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onStep(-1);
    }
  };

  const prev = open ? PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const next = open ? PROJECTS[(index + 1) % PROJECTS.length] : null;
  const active = project ? project.photos[photoIdx] || project.photos[0] : null;

  return (
    <dialog
      ref={dlgRef}
      className="lb"
      data-testid="dialog"
      aria-labelledby="dialog-title"
      onClose={handleNativeClose}
      onCancel={undefined}
      onClick={onBackdrop}
      onKeyDown={onKeyDown}
    >
      {project && active && (
        <div className={`lb__panel${reduced ? ' is-reduced' : ''}`} data-testid="dialog-panel">
          <header className="lb__top">
            <span className="lb__count" data-testid="dialog-count">
              {project.no}<i> / 06</i>
            </span>
            <span className="lb__crumb">{project.program} · {project.place} · {project.year}</span>
            <button
              type="button"
              className="lb__close"
              data-testid="dialog-close"
              onClick={onClose}
              aria-label="Close project"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
          </header>

          <div className="lb__body">
            <figure className="lb__figure">
              <div className="lb__stage">
                <img
                  key={`${project.no}-${photoIdx}`}
                  className="lb__img"
                  src={photo(active.id, 1200)}
                  alt={active.alt}
                  width="1600"
                  height="1100"
                  decoding="async"
                  data-testid="dialog-main"
                />
              </div>
              <figcaption className="lb__cap" data-testid="dialog-cap">
                <span>{String(photoIdx + 1).padStart(2, '0')} / {String(project.photos.length).padStart(2, '0')}</span>
                {active.cap}
              </figcaption>
            </figure>

            <aside className="lb__side">
              <h3 className="lb__title" id="dialog-title" data-testid="dialog-title">{project.title}</h3>
              <p className="lb__brief">{project.brief}</p>
              <p className="lb__note">{project.note}</p>

              <dl className="lb__meta">
                <div><dt>Program</dt><dd>{project.program}</dd></div>
                <div><dt>Place</dt><dd>{project.place}</dd></div>
                <div><dt>Year</dt><dd>{project.year}</dd></div>
                <div><dt>Area</dt><dd>{project.area}</dd></div>
              </dl>

              <div className="lb__thumbs" role="group" aria-label="Project photographs">
                {project.photos.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`lb__thumb${i === photoIdx ? ' is-active' : ''}`}
                    data-testid={`dialog-thumb-${i}`}
                    aria-label={`Show photograph ${i + 1}: ${p.cap}`}
                    aria-pressed={i === photoIdx}
                    onClick={() => setPhotoIdx(i)}
                  >
                    <img src={photo(p.id, 320)} alt="" width="400" height="300" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            </aside>
          </div>

          <footer className="lb__foot">
            <button type="button" className="lb__step lb__step--prev" data-testid="dialog-prev" onClick={() => onStep(-1)} aria-label={`Previous project: ${prev.title}`}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M14 8H2M6.5 3.5 2 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="lb__step-label">Prev</span>
              <span className="lb__step-name">{prev.no} {prev.title}</span>
            </button>
            <span className="lb__foot-mid" aria-hidden="true">YUKI SATO — SPATIAL DESIGN</span>
            <button type="button" className="lb__step lb__step--next" data-testid="dialog-next" onClick={() => onStep(1)} aria-label={`Next project: ${next.title}`}>
              <span className="lb__step-label">Next</span>
              <span className="lb__step-name">{next.no} {next.title}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h12M9.5 3.5 14 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
