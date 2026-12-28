import { useRef } from 'react';
import { PROJECTS, photo } from '../data/projects.js';

function Plate({ project, index, onOpen, reduced }) {
  const frameRef = useRef(null);

  const onMove = (e) => {
    if (reduced || e.pointerType === 'touch') return;
    const el = frameRef.current;
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();
    if (!el || !r.width || !r.height) return;
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const ry = (x * 10).toFixed(2);
    const rx = (-y * 8).toFixed(2);
    el.style.setProperty('--rx', `${rx}deg`);
    el.style.setProperty('--ry', `${ry}deg`);
    el.dataset.rx = rx;
    el.dataset.ry = ry;
  };

  const onLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.dataset.rx = '0';
    el.dataset.ry = '0';
  };

  const cover = project.photos[0];

  return (
    <button
      type="button"
      className={`plate plate--${project.shape} plate--${index + 1}`}
      data-testid={`plate-${index}`}
      aria-haspopup="dialog"
      aria-label={`Open ${project.title} — ${project.program}, ${project.place}, ${project.year}`}
      onClick={() => onOpen(index)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onBlur={onLeave}
    >
      <span className="plate__frame" ref={frameRef} data-testid={`plate-frame-${index}`}>
        <span className="plate__media">
          <img
            className="plate__img"
            src={photo(cover.id, 960)}
            alt={cover.alt}
            width={project.shape === 'wide' ? 1200 : 900}
            height={project.shape === 'wide' ? 800 : 1125}
            loading="lazy"
            decoding="async"
            draggable="false"
          />
          <span className="plate__wash" aria-hidden="true" />
          <span className="plate__no" aria-hidden="true">{project.no}</span>
          <span className="plate__arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </span>
        <span className="plate__cap">
          <span className="plate__name">{project.title}</span>
          <span className="plate__meta">{project.program} · {project.place} · {project.year}</span>
        </span>
      </span>
    </button>
  );
}

export default function WorkGrid({ onOpen, reduced }) {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work__inner">
        <div className="work__head">
          <h2 className="work__title" id="work-title">
            <span className="work__title-dot" aria-hidden="true" />Selected hearths
          </h2>
          <p className="work__count">06 works · 2021—2025</p>
        </div>

        <div className="work__grid" data-testid="work-grid">
          {PROJECTS.map((project, i) => (
            <Plate key={project.no} project={project} index={i} onOpen={onOpen} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
