'use client';

import { useState } from 'react';
import { COURSES, OPENINGS } from '../lib/data.js';
import { useBench } from './BenchProvider.jsx';

const LEVELS = ['All', 'Undergraduate', 'Graduate', 'Seminar', 'Summer school'];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function TeachingSection() {
  const { openVisit } = useBench();
  const [level, setLevel] = useState('All');
  const [openCode, setOpenCode] = useState('PHYS 302');

  const shown = COURSES.filter((c) => level === 'All' || c.level === level);

  return (
    <section className="section section--teaching" id="teaching" data-nav-section aria-labelledby="teaching-title">
      <div className="wrap">
        <header className="section__head">
          <p className="section__kicker">Courses, seminars &amp; openings</p>
          <h2 className="section__title" id="teaching-title">
            What I teach, and who I am looking for
          </h2>
          <p className="section__lede">
            Two undergraduate courses, two graduate courses, a weekly seminar and a summer school built around one
            prism bench. Open positions sit directly below.
          </p>
        </header>

        <div className="course-head">
          <h3 className="block-title">Courses &amp; seminars taught</h3>
          <div className="filter-row" role="group" aria-label="Filter courses by level">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                className={`chip ${level === l ? 'is-active' : ''}`}
                aria-pressed={level === l}
                onClick={() => setLevel(l)}
                data-testid={`level-${slug(l)}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="course-list" data-testid="course-list">
          {shown.map((c) => {
            const open = openCode === c.code;
            const sid = slug(c.code);
            return (
              <article key={c.code} className={`course ${open ? 'is-open' : ''}`} data-testid={`course-${sid}`}>
                <div className="course__row">
                  <span className="course__code">{c.code}</span>
                  <div className="course__main">
                    <h4 className="course__title">{c.title}</h4>
                    <p className="course__meta">
                      <span className="course__level">{c.level}</span>
                      <span>{c.term}</span>
                      <span>{c.credits !== '3' && c.credits !== '2' && c.credits !== '1' ? c.credits : `${c.credits} credits`}</span>
                      <span>{c.enrolled}</span>
                      <span>{c.role}</span>
                    </p>
                    <p className="course__blurb">{c.blurb}</p>
                  </div>
                  <button
                    type="button"
                    className="course__toggle"
                    aria-expanded={open}
                    aria-controls={`course-panel-${sid}`}
                    onClick={() => setOpenCode(open ? null : c.code)}
                    data-testid={`course-btn-${sid}`}
                  >
                    {open ? 'Hide syllabus −' : 'Syllabus +'}
                  </button>
                </div>
                <div id={`course-panel-${sid}`} className="course__panel" hidden={!open} data-testid={`course-panel-${sid}`}>
                  <div className="course__panel-inner">
                    <ol className="course__modules">
                      {c.modules.map((m, i) => (
                        <li key={m}>
                          <span>{String(i + 1).padStart(2, '0')}</span>
                          {m}
                        </li>
                      ))}
                    </ol>
                    <p className="course__assess">
                      <b>Assessment</b> {c.assessment}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="openings" id="openings" aria-labelledby="openings-title">
          <header className="section__head section__head--sub">
            <p className="section__kicker">PhD &amp; postdoc openings</p>
            <h2 className="section__title section__title--sm" id="openings-title">
              Three funded seats in the lab right now
            </h2>
          </header>
          <div className="opening-grid">
            {OPENINGS.map((o, idx) => (
              <article key={o.title} className="opening" data-testid={`opening-${idx}`}>
                <div className="opening__top">
                  <span className="opening__type">{o.type}</span>
                  <span className="opening__status">
                    <span className="opening__dot" aria-hidden="true" /> {o.status}
                  </span>
                </div>
                <h3 className="opening__title">{o.title}</h3>
                <p className="opening__term">{o.term}</p>
                <dl className="opening__facts">
                  <div>
                    <dt>Funding</dt>
                    <dd>{o.funding}</dd>
                  </div>
                  <div>
                    <dt>Deadline</dt>
                    <dd>{o.deadline}</dd>
                  </div>
                </dl>
                <h4 className="opening__h">What we look for</h4>
                <ul className="opening__reqs">
                  {o.reqs.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn btn--small btn--ghost opening__cta"
                  onClick={() => openVisit('opening')}
                  data-testid={`opening-ask-${idx}`}
                >
                  Ask about this opening <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
