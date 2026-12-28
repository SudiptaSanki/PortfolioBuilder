'use client';

import { useState } from 'react';
import { STEPS, PROCESS_PHOTO, px } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

export default function ProcessStepper() {
  const [active, setActive] = useState(0);
  const { play } = useAudio();
  const step = STEPS[active];

  const go = (next) => {
    const i = (next + STEPS.length) % STEPS.length;
    setActive(i);
    play('ping');
  };

  return (
    <section className="process" aria-labelledby="process-title" data-testid="process">
      <div className="process__inner">
        <header className="process__head">
          <p className="process__kicker">How a wrap gets made</p>
          <h2 id="process-title" className="process__h2">From raw year to shareable in four moves.</h2>
          <p className="process__sub">Most wraps ship in nine working days. You see work every day, not once at the end.</p>
        </header>

        <div className="process__grid">
          <div className="process__tabs" role="tablist" aria-label="Wrap sprint steps" aria-orientation="vertical">
            {STEPS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`step-tab-${i}`}
                aria-selected={active === i}
                aria-controls="step-panel"
                tabIndex={active === i ? 0 : -1}
                className={`process__tab${active === i ? ' is-active' : ''}`}
                onClick={() => go(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
                  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
                }}
                data-testid={`step-tab-${i}`}
              >
                <span className="process__tab-n">{s.n}</span>
                <span className="process__tab-body">
                  <span className="process__tab-name">{s.name}</span>
                  <span className="process__tab-week">{s.week} · {s.days}</span>
                </span>
                <span className="process__tab-mark" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div
            className="process__panel"
            id="step-panel"
            role="tabpanel"
            aria-labelledby={`step-tab-${active}`}
            tabIndex={0}
            data-testid="step-panel"
            data-step={step.id}
          >
            <div className="process__panel-head">
              <span className="process__panel-n" aria-hidden="true">{step.n}</span>
              <div className="process__panel-meta">
                <span className="chip chip--emerald">{step.week}</span>
                <span className="chip">{step.days}</span>
              </div>
            </div>
            <h3 className="process__panel-title">{step.name}</h3>
            <p className="process__panel-summary">{step.summary}</p>
            <p className="process__panel-detail">{step.detail}</p>
            <ul className="process__gives">
              {step.gives.map((g) => (
                <li key={g}>
                  <span className="process__tick" aria-hidden="true">✓</span>
                  {g}
                </li>
              ))}
            </ul>
            <div className="process__panel-foot">
              <span className="process__tally">{step.tally} counted</span>
              <div className="process__nav">
                <button type="button" className="icon-pill" onClick={() => go(active - 1)} aria-label="Previous step" data-testid="step-prev">←</button>
                <button type="button" className="btn btn--ink process__next" onClick={() => go(active + 1)} data-testid="step-next">
                  {active === STEPS.length - 1 ? 'Back to Audit' : `Next: ${STEPS[active + 1].name}`}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>

          <figure className="process__photo">
            <img
              src={px(PROCESS_PHOTO.id, 800)}
              alt={PROCESS_PHOTO.alt}
              width="800"
              height="533"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Tuesday review in the Lisbon studio — first cuts on the table while there is still time to argue.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
