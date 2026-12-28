import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal.jsx';
import useMediaQuery from '../hooks/useMediaQuery.js';
import { STAGES } from '../data/content.js';

function StageFacts({ stage }) {
  return (
    <dl className="stage-facts">
      <div className="stage-fact">
        <dt>Capacity</dt>
        <dd>{stage.capacity}</dd>
      </div>
      <div className="stage-fact">
        <dt>Rigging</dt>
        <dd>{stage.rigging}</dd>
      </div>
      <div className="stage-fact">
        <dt>Lighting mood</dt>
        <dd>{stage.lighting}</dd>
      </div>
      <div className="stage-fact">
        <dt>Technical note</dt>
        <dd>{stage.note}</dd>
      </div>
    </dl>
  );
}

export default function StagesSection({ reduced }) {
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(0);

  return (
    <section id="stages" className="section stages-section" aria-labelledby="stages-heading">
      <div className="wrap">
        <Reveal className="section-head" reduced={reduced}>
          <div className="section-head-text">
            <h2 id="stages-heading">Stages that hold a crowd</h2>
            <p className="section-lede">
              Five rigs we designed, built and tuned for rooms from 1,200 to 38,000 people.
            </p>
          </div>
          <p className="section-hint">
            {isDesktop ? 'Hover a panel to open it. Click to pin it open.' : 'Tap a stage to open its details.'}
          </p>
        </Reveal>

        {isDesktop ? (
          <Reveal className="stage-rail-wrap" delay={80} reduced={reduced}>
            <div className="stage-rail" data-stages-mode="rail" role="group" aria-label="Stage designs">
              {STAGES.map((stage, i) => {
                const isActive = active === i;
                return (
                  <article
                    key={stage.id}
                    className={`stage-panel ${isActive ? 'is-active' : ''}`}
                    data-stage={stage.id}
                    data-active={isActive ? 'true' : 'false'}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'touch') setActive(i);
                    }}
                  >
                    <img
                      className="stage-photo"
                      src={stage.image}
                      alt={stage.imageAlt}
                      width="1200"
                      height="900"
                      decoding="async"
                      draggable="false"
                    />
                    <span className="stage-scrim" aria-hidden="true" />
                    <span className="stage-collapsed-title" aria-hidden={isActive}>
                      {stage.title}
                    </span>

                    <div
                      id={`stage-body-${stage.id}`}
                      className="stage-open"
                      aria-hidden={!isActive}
                    >
                      <p className="stage-kind">{stage.kind}</p>
                      <h3 className="stage-title">{stage.title}</h3>
                      <p className="stage-summary">{stage.summary}</p>
                      <StageFacts stage={stage} />
                    </div>

                    <button
                      type="button"
                      className="stage-hit"
                      aria-expanded={isActive}
                      aria-controls={`stage-body-${stage.id}`}
                      aria-label={`${isActive ? 'Expanded' : 'Open'} stage details for ${stage.title}`}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                    />
                  </article>
                );
              })}
            </div>
          </Reveal>
        ) : (
          <Reveal className="stage-list-wrap" delay={80} reduced={reduced}>
            <div className="stage-list" data-stages-mode="list" role="group" aria-label="Stage designs">
              {STAGES.map((stage, i) => {
                const isOpen = open === i;
                return (
                  <article
                    key={stage.id}
                    className={`stage-item ${isOpen ? 'is-open' : ''}`}
                    data-stage={stage.id}
                    data-open={isOpen ? 'true' : 'false'}
                  >
                    <h3 className="stage-item-heading">
                      <button
                        type="button"
                        className="stage-item-btn"
                        aria-expanded={isOpen}
                        aria-controls={`stage-item-body-${stage.id}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                      >
                        <span className="stage-item-titles">
                          <span className="stage-item-title">{stage.title}</span>
                          <span className="stage-item-kind">{stage.kind}</span>
                        </span>
                        <ChevronDown size={20} strokeWidth={1.5} className="stage-chev" aria-hidden="true" />
                      </button>
                    </h3>
                    <div
                      id={`stage-item-body-${stage.id}`}
                      className="stage-item-body"
                      aria-hidden={!isOpen}
                    >
                      <div className="stage-item-clip">
                        <div className="stage-item-inner">
                          <figure className="stage-item-figure">
                            <img
                              src={stage.image}
                              alt={stage.imageAlt}
                              width="1200"
                              height="900"
                              decoding="async"
                            />
                          </figure>
                          <p className="stage-summary">{stage.summary}</p>
                          <StageFacts stage={stage} />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
