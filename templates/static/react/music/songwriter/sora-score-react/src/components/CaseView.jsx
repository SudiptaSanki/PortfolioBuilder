import React, { useEffect, useRef } from 'react';
import { PROJECTS, photo } from '../data/projects.js';

export default function CaseView({ index, onClose, onNext }) {
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const viewRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (viewRef.current) viewRef.current.focus({ preventScroll: true });
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [index]);

  return (
    <div
      ref={viewRef}
      className="case-view"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — case study`}
      tabIndex={-1}
      data-testid="case-view"
      data-case={project.slug}
      data-case-index={index}
      style={{ '--accent': project.accent }}
    >
      <div className="case-top">
        <button type="button" className="case-top-btn mono" data-testid="case-back" onClick={onClose}>
          <span aria-hidden="true">←</span> BACK TO SCORE
        </button>
        <span className="case-top-count mono">
          CASE {project.no} / 08
        </span>
        <button type="button" className="case-top-btn case-top-btn--next mono" data-testid="case-next" onClick={onNext}>
          NEXT — {next.title.toUpperCase()} <span aria-hidden="true">→</span>
        </button>
      </div>

      <div ref={scrollRef} className="case-scroll" data-testid="case-scroll">
        <header className="case-head">
          <div className="case-kicker mono">
            <span className="case-dot" aria-hidden="true" />
            {project.discipline} — {project.year}
          </div>
          <h1 className="case-title">{project.title}</h1>
          <p className="case-credit mono">{project.credit}</p>
          <p className="case-brief">{project.brief}</p>
        </header>

        <figure className="case-hero">
          <img
            src={photo(project.gallery[0].id, 1280)}
            alt={project.gallery[0].alt}
            loading="eager"
            decoding="async"
            draggable="false"
          />
          <figcaption className="mono">
            <span>{project.no}.0</span> {project.gallery[0].cap}
          </figcaption>
        </figure>

        <div className="case-gallery">
          {project.gallery.slice(1).map((g, i) => (
            <figure key={g.id} className={`case-fig case-fig--${i}`}>
              <img src={photo(g.id, 960)} alt={g.alt} loading="eager" decoding="async" draggable="false" />
              <figcaption className="mono">
                <span>
                  {project.no}.{i + 1}
                </span>{' '}
                {g.cap}
              </figcaption>
            </figure>
          ))}
        </div>

        <footer className="case-foot">
          <button type="button" className="case-foot-next" data-testid="case-foot-next" onClick={onNext}>
            <span className="mono case-foot-cap">NEXT CASE</span>
            <span className="case-foot-title">{next.title}</span>
            <span className="mono case-foot-arrow" aria-hidden="true">
              →
            </span>
          </button>
          <button type="button" className="case-foot-back mono" onClick={onClose}>
            ← BACK TO SCORE
          </button>
        </footer>
      </div>
    </div>
  );
}
