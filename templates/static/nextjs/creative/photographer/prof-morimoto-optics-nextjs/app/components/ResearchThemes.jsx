'use client';

import { useState } from 'react';
import { RESEARCH } from '../lib/data.js';
import ThemeFigure from './ThemeFigure.jsx';

export default function ResearchThemes() {
  const [open, setOpen] = useState('dispersion');

  return (
    <section className="section section--research" id="research" data-nav-section aria-labelledby="research-title">
      <div className="wrap">
        <header className="section__head">
          <p className="section__kicker">Research themes</p>
          <h2 className="section__title" id="research-title">
            Three chapters, one question: what happens at a boundary
          </h2>
          <p className="section__lede">
            Open a chapter to read the problem, the open questions and the measured outcomes behind it.
          </p>
        </header>

        <div className="themes" data-testid="themes-accordion">
          {RESEARCH.map((r) => {
            const isOpen = open === r.key;
            return (
              <article key={r.key} className={`theme ${isOpen ? 'is-open' : ''}`}>
                <h3 className="theme__h">
                  <button
                    type="button"
                    id={`theme-btn-${r.key}`}
                    className="theme__btn"
                    aria-expanded={isOpen}
                    aria-controls={`theme-panel-${r.key}`}
                    onClick={() => setOpen(isOpen ? null : r.key)}
                    data-testid={`theme-btn-${r.key}`}
                  >
                    <span className="theme__letter" aria-hidden="true">{r.index}</span>
                    <span className="theme__tab">{r.tab}</span>
                    <span className="theme__dek-short">{r.dek.split('.')[0]}.</span>
                    <span className="theme__toggle" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div
                  id={`theme-panel-${r.key}`}
                  role="region"
                  aria-labelledby={`theme-btn-${r.key}`}
                  className="theme__panel"
                  hidden={!isOpen}
                  data-testid={`theme-panel-${r.key}`}
                >
                  <div className="theme__inner">
                    <div className="theme__copy">
                      <h4 className="theme__title">{r.title}</h4>
                      <p className="theme__dek">{r.dek}</p>
                      {r.body.map((p) => (
                        <p key={p.slice(0, 24)} className="theme__p">{p}</p>
                      ))}
                      <div className="theme__cols">
                        <div>
                          <h5>Open questions</h5>
                          <ul className="theme__q">
                            {r.questions.map((q) => (
                              <li key={q}>{q}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5>Methods &amp; instruments</h5>
                          <ul className="theme__methods">
                            {r.methods.map((m) => (
                              <li key={m}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <dl className="theme__outcomes">
                        {r.outcomes.map((o) => (
                          <div key={o.l}>
                            <dt>{o.v}</dt>
                            <dd>{o.l}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <figure className="theme__fig">
                      <ThemeFigure type={r.figure} />
                      <figcaption>
                        {r.key === 'dispersion' && 'Fig. A — minimum-deviation dispersion of an N-BK7 prism; the same geometry runs live in the bench above.'}
                        {r.key === 'emitters' && 'Fig. B — two cavity-coupled emitters interfere on a beamsplitter; the missing centre bar is antibunching.'}
                        {r.key === 'metasurfaces' && 'Fig. C — cross-section of an inverse-designed spectrometer: each pillar width and gap is an optimisation variable.'}
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
