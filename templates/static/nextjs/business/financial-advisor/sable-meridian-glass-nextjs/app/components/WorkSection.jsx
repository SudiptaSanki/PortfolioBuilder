'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CASE_STUDIES, FILTERS, FILTER_DISCIPLINES } from '../lib/data';
import WorkPlate from './WorkPlate';
import CaseDialog from './CaseDialog';

export default function WorkSection() {
  const [filter, setFilter] = useState('all');
  const [openStudy, setOpenStudy] = useState(null);
  const triggerRef = useRef(null);

  const visible = useMemo(
    () =>
      CASE_STUDIES.filter(
        (study) => !FILTER_DISCIPLINES[filter] || study.discipline === FILTER_DISCIPLINES[filter]
      ),
    [filter]
  );

  const activeLabel = FILTERS.find((item) => item.id === filter)?.label ?? 'All';

  const openCase = (study, event) => {
    triggerRef.current = event.currentTarget;
    setOpenStudy(study);
  };

  const closeCase = () => {
    setOpenStudy(null);
  };

  // Return focus to the card that opened the sheet after the dialog has
  // unmounted, so the trigger is no longer inside an inert modal subtree.
  useEffect(() => {
    if (openStudy) return;
    const trigger = triggerRef.current;
    if (!trigger) return;
    triggerRef.current = null;
    if (document.contains(trigger)) trigger.focus();
  }, [openStudy]);

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="work-title" className="section-title">
            Selected work
          </h2>
          <p className="section-lede">
            Six projects from the last four years, across payment rails, trading desks and the design
            systems that hold product teams together.
          </p>
        </header>

        <div className="work-filter" role="group" aria-label="Filter case studies by discipline">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter-btn"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              <span>{item.label}</span>{' '}
              <span className="filter-count">{item.count}</span>
            </button>
          ))}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {`Showing ${visible.length} ${visible.length === 1 ? 'case study' : 'case studies'} in ${activeLabel}.`}
        </p>

        <ul className="work-list" id="work-list">
          {CASE_STUDIES.map((study) => {
            const matches = visible.some((item) => item.id === study.id);
            return (
              <li
                key={study.id}
                className="work-item"
                data-discipline={study.discipline}
                data-case={study.id}
                hidden={!matches}
              >
                <button
                  type="button"
                  className="work-row"
                  aria-haspopup="dialog"
                  aria-label={`${study.client}: ${study.headline}. Open case study.`}
                  onClick={(event) => openCase(study, event)}
                >
                  <span className="work-plate">
                    <WorkPlate variant={study.plate} />
                  </span>
                  <span className="work-info">
                    <span className="work-top">
                      <span className="work-client">{study.client}</span>
                      <span className="work-year">{study.year}</span>
                    </span>
                    <span className="work-title">{study.headline}</span>
                    <span className="work-summary">{study.summary}</span>
                    <span className="work-foot">
                      <span className="work-tag">{study.discipline}</span>
                      <span className="work-more">Read the case study</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {openStudy ? <CaseDialog study={openStudy} onClose={closeCase} /> : null}
    </section>
  );
}
