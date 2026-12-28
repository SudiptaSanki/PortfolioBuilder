import { useMemo, useState } from 'react';
import { PROJECTS } from '../data/site.js';
import imgMeridian from '../assets/projects/meridian.jpg';
import imgArcworks from '../assets/projects/arcworks.jpg';
import imgNorthbank from '../assets/projects/northbank.jpg';
import imgCalder from '../assets/projects/calder.jpg';
import imgQuaylight from '../assets/projects/quaylight.jpg';
import imgEastline from '../assets/projects/eastline.jpg';

const IMAGES = {
  meridian: imgMeridian,
  arcworks: imgArcworks,
  northbank: imgNorthbank,
  calder: imgCalder,
  quaylight: imgQuaylight,
  eastline: imgEastline
};

const FILTERS = ['All', 'Steel', 'Concrete', 'Civil'];

export default function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const shown = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((pr) => pr.category === filter)),
    [filter]
  );

  return (
    <section id="projects" class="section section--dark projects" aria-labelledby="projects-title">
      <div class="shell">
        <div class="section-head">
          <div class="section-eyebrow section-eyebrow--dark">
            <span>05</span>
            <i aria-hidden="true" />
            <span>SELECTED WORK</span>
          </div>
          <div class="projects-head-grid">
            <h2 id="projects-title">
              Built to be
              <br />
              measured.
            </h2>
            <div class="projects-intro">
              <p>
                Six recent commissions across steel, concrete and civil works. Each one carries the
                load path, the lift plan and the handover date in the same frame.
              </p>
              <div class="project-filters" role="group" aria-label="Filter projects by discipline">
                {FILTERS.map((f) => (
                  <button
                    type="button"
                    key={f}
                    class={`filter-pill ${filter === f ? 'is-active' : ''}`}
                    aria-pressed={filter === f}
                    data-filter={f}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                    <span>{f === 'All' ? PROJECTS.length : PROJECTS.filter((pr) => pr.category === f).length}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div class="projects-meta">
          <span>SHOWING {String(shown.length).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span>
          <span>2023 — 2025 · GLOBAL</span>
        </div>

        <div class="project-grid" aria-live="polite">
          {shown.map((pr) => (
            <article class="project-card" key={pr.id} data-project={pr.id}>
              <div class="project-media">
                <img src={IMAGES[pr.id]} alt={`${pr.title} — ${pr.location}`} loading="lazy" />
                <span class="project-code">{pr.code}</span>
                <span class="project-cat">{pr.category}</span>
              </div>
              <div class="project-body">
                <div class="project-title-row">
                  <h3>{pr.title}</h3>
                  <span>{pr.year}</span>
                </div>
                <p class="project-location">{pr.location}</p>
                <p class="project-blurb">{pr.blurb}</p>
                <div class="project-foot">
                  <b>{pr.metric}</b>
                  <div class="project-tags">
                    {pr.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
