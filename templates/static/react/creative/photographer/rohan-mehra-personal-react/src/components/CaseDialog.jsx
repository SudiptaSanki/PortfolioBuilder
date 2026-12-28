import { useEffect, useRef, useState } from 'react';
import { BUILDS } from '../data/content.js';
import { ArrowRight, ArrowUpRight, CloseIcon } from './Icons.jsx';

export default function CaseDialog({ build, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const tabRefs = useRef([]);
  const [viewIdx, setViewIdx] = useState(0);
  const [buildId, setBuildId] = useState(build ? build.id : null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (build) {
      if (!dlg.open) dlg.showModal();
      if (buildId !== build.id) {
        setBuildId(build.id);
        setViewIdx(0);
        if (scrollRef.current) scrollRef.current.scrollTop = 0;
      }
    } else if (dlg.open) {
      dlg.close();
    }
  }, [build, buildId]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg || !build) return undefined;
    const onCancel = (e) => {
      e.preventDefault();
      onClose();
    };
    dlg.addEventListener('cancel', onCancel);
    return () => dlg.removeEventListener('cancel', onCancel);
  }, [build, onClose]);

  if (!build) {
    return <dialog ref={dialogRef} className="dialog case-dialog" aria-label="Case study" />;
  }

  const view = build.views[viewIdx] || build.views[0];
  const currentPos = BUILDS.findIndex((b) => b.id === build.id);
  const nextBuild = BUILDS[(currentPos + 1) % BUILDS.length];

  const handleTabKeys = (e, idx) => {
    const last = build.views.length - 1;
    let next = null;
    if (e.key === 'ArrowRight') next = idx === last ? 0 : idx + 1;
    if (e.key === 'ArrowLeft') next = idx === 0 ? last : idx - 1;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    setViewIdx(next);
    tabRefs.current[next]?.focus();
  };

  const changeView = (idx) => {
    setViewIdx(idx);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };

  return (
    <dialog
      ref={dialogRef}
      className="dialog case-dialog"
      aria-labelledby="case-title"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="case-shell">
        <aside className="case-visual">
          <img src={build.cover} alt={build.coverAlt} width="1200" height="800" decoding="async" />
          <span className="case-visual__shade" aria-hidden="true" />
          <div className="case-visual__top">
            <span className="case-visual__index">{build.index}</span>
            <span className="case-visual__stamp">Selected build</span>
          </div>
          <div className="case-visual__bottom">
            <p className="case-visual__cat">{build.category}</p>
            <h2 id="case-title" className="case-visual__name">
              {build.name}
            </h2>
            <p className="case-visual__desc">{build.descriptor}</p>
            <div className="case-visual__metric">
              <strong>{build.metric}</strong>
              <span>{build.metricLabel}</span>
            </div>
          </div>
        </aside>

        <section className="case-panel" aria-label={`${build.name} case study`}>
          <header className="case-top">
            <div className="case-top__meta">
              <span className="eyebrow">
                Case study {build.index} / 0{BUILDS.length}
              </span>
              <span className="case-top__role">{build.role}</span>
            </div>
            <button type="button" className="dialog-close" onClick={onClose} aria-label="Close case study">
              <CloseIcon size={20} />
            </button>
          </header>

          <div className="case-scroll" ref={scrollRef}>
            <p className="case-meta-line">
              {build.year} <span aria-hidden="true">·</span> {build.category}
            </p>

            <div
              className="case-tabs"
              role="tablist"
              aria-label={`${build.name} case study sections`}
            >
              {build.views.map((v, i) => (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  id={`case-tab-${v.id}`}
                  aria-selected={viewIdx === i}
                  aria-controls={`case-panel-${v.id}`}
                  tabIndex={viewIdx === i ? 0 : -1}
                  className={`case-tab ${viewIdx === i ? 'is-active' : ''}`}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  onClick={() => changeView(i)}
                  onKeyDown={(e) => handleTabKeys(e, i)}
                >
                  {v.tab}
                </button>
              ))}
            </div>

            <div
              className="case-view"
              role="tabpanel"
              id={`case-panel-${view.id}`}
              aria-labelledby={`case-tab-${view.id}`}
              tabIndex={0}
            >
              <p className="case-view__kicker">{view.tab.split(' ')[1] || view.tab}</p>
              <h3>{view.title}</h3>
              {view.body.map((para, i) => (
                <p key={i} className="case-view__para">
                  {para}
                </p>
              ))}

              {view.points && (
                <ul className="case-points">
                  {view.points.map((point) => (
                    <li key={point}>
                      <span className="case-bullet" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}

              {view.metrics && (
                <div className="case-metrics">
                  {view.metrics.map((m) => (
                    <div key={m.label} className="case-metric">
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="case-footer-info">
              <div className="case-tags" aria-label="Stack">
                {build.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="case-links">
                {build.links.map((link, i) => (
                  <a
                    key={link.label}
                    className={`dlg-link ${i === 0 ? 'dlg-link--primary' : ''}`}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <footer className="case-foot">
            <span className="case-foot__count">
              {build.index} <span aria-hidden="true">/</span> 0{BUILDS.length}
            </span>
            <button
              type="button"
              className="case-next"
              onClick={() => {
                onNavigate(nextBuild);
                if (scrollRef.current) scrollRef.current.scrollTop = 0;
              }}
              aria-label={`Next case study: ${nextBuild.name}`}
            >
              <span className="case-next__label">Next build</span>
              <span className="case-next__name">{nextBuild.name}</span>
              <ArrowRight size={16} />
            </button>
          </footer>
        </section>
      </div>
    </dialog>
  );
}
