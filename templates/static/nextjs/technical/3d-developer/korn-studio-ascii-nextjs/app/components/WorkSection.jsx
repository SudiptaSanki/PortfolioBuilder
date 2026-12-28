'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../lib/content';
import { PHOTOS } from '../lib/photos';

export default function WorkSection() {
  const [active, setActive] = useState(null);
  const dialogRef = useRef(null);
  const openingRef = useRef(null);
  const closeTimer = useRef(null);
  const count = PROJECTS.length;

  // Animated close: add .is-closing, let the sheet slide out, then unmount.
  const close = useCallback(() => {
    const d = dialogRef.current;
    if (!d || !d.open) {
      setActive(null);
      return;
    }
    if (d.classList.contains('is-closing')) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    d.classList.add('is-closing');
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(
      () => {
        d.classList.remove('is-closing');
        setActive(null);
      },
      reduced ? 0 : 200
    );
  }, []);

  const step = useCallback(
    (dir) => {
      setActive((a) => (a === null ? a : (a + dir + count) % count));
    },
    [count]
  );

  // Open / update / close the native dialog in step with `active`.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active !== null) {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
        closeTimer.current = null;
      }
      d.classList.remove('is-closing');
      if (!d.open) {
        if (typeof d.showModal === 'function') d.showModal();
        else d.setAttribute('open', '');
      }
      const sbw = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty('--sbw', `${Math.max(0, sbw)}px`);
      document.documentElement.classList.add('modal-open');
      d.scrollTop = 0;
    } else if (d.open) {
      if (typeof d.close === 'function') d.close();
      else d.removeAttribute('open');
      document.documentElement.classList.remove('modal-open');
      document.documentElement.style.removeProperty('--sbw');
    } else {
      document.documentElement.classList.remove('modal-open');
      document.documentElement.style.removeProperty('--sbw');
    }
  }, [active]);

  // Return focus to the card that opened the sheet when it closes.
  useEffect(() => {
    if (active === null && openingRef.current) {
      const el = openingRef.current;
      openingRef.current = null;
      if (el && document.contains(el)) el.focus({ preventScroll: true });
    }
  }, [active]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      document.documentElement.classList.remove('modal-open');
      document.documentElement.style.removeProperty('--sbw');
    };
  }, []);

  const onDialogClick = (ev) => {
    if (ev.target === dialogRef.current) close();
  };

  const onDialogCancel = (ev) => {
    // Intercept Escape so the sheet can animate out before it closes.
    ev.preventDefault();
    close();
  };

  const onDialogClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    const d = dialogRef.current;
    if (d) d.classList.remove('is-closing');
    setActive((a) => (a === null ? a : null));
  };

  const openCase = (i) => {
    openingRef.current = document.activeElement;
    setActive(i);
  };

  const p = active !== null ? PROJECTS[active] : null;
  const prev = active !== null ? PROJECTS[(active - 1 + count) % count] : null;
  const next = active !== null ? PROJECTS[(active + 1) % count] : null;

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head work-head">
          <h2 id="work-title" className="sec-title">
            Selected work
          </h2>
          <p className="sec-lead">
            Eight recent stores and identities for independent labels in fashion, objects and
            homeware. Open any project to read the brief, the build and what changed.
          </p>
        </div>

        <ul className="work-grid">
          {PROJECTS.map((proj, i) => {
            const photo = PHOTOS[proj.photoKey];
            return (
              <li key={proj.id} className={`work-item wi-${i + 1}`}>
                <button
                  type="button"
                  className="work-card"
                  aria-haspopup="dialog"
                  onClick={() => openCase(i)}
                >
                  <span className="work-media">
                    <img
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      alt={proj.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="work-cta" aria-hidden="true">
                      Open case
                      <ArrowUpRight size={15} strokeWidth={1.6} />
                    </span>
                  </span>
                  <span className="work-meta">
                    <span className="work-id">{proj.id}</span>
                    <span className="work-name">{proj.name}</span>
                    <span className="work-tags">
                      {proj.sector}, {proj.city}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="case-dialog"
        aria-labelledby="case-title"
        onClick={onDialogClick}
        onCancel={onDialogCancel}
        onClose={onDialogClose}
      >
        {p && (
          <article className="case">
            <header className="case-top">
              <span className="case-code">{p.id}</span>
              <button
                type="button"
                className="case-close"
                onClick={close}
                aria-label="Close case study"
              >
                <X size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </header>

            <figure className="case-figure">
              <img
                src={PHOTOS[p.photoKey].src}
                width={PHOTOS[p.photoKey].width}
                height={PHOTOS[p.photoKey].height}
                alt={p.alt}
                decoding="async"
              />
            </figure>

            <div className="case-body">
              <p className="case-kicker">{p.sector}</p>
              <h2 id="case-title" className="case-title">
                {p.name}
              </h2>
              <p className="case-tagline">{p.tagline}</p>

              <dl className="case-meta">
                <div>
                  <dt>Brand</dt>
                  <dd>{p.name}</dd>
                </div>
                <div>
                  <dt>City</dt>
                  <dd>{p.city}</dd>
                </div>
                <div>
                  <dt>Sector</dt>
                  <dd>{p.sector}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{p.year}</dd>
                </div>
              </dl>

              <h3 className="case-h">Scope</h3>
              <p className="case-p">{p.scope}</p>

              <h3 className="case-h">Deliverables</h3>
              <ul className="case-list">
                {p.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>

              <h3 className="case-h">Outcome</h3>
              <p className="case-p">{p.outcome}</p>

              <figure className="case-detail">
                <img
                  src={PHOTOS[p.detailKey].src}
                  width={PHOTOS[p.detailKey].width}
                  height={PHOTOS[p.detailKey].height}
                  alt={p.detailAlt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              <blockquote className="case-quote">
                <p>“{p.quote.text}”</p>
                <footer>
                  {p.quote.by}, <span>{p.quote.role}</span>
                </footer>
              </blockquote>

              <nav className="case-nav" aria-label="More case studies">
                <button type="button" className="case-step" onClick={() => step(-1)}>
                  <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span className="step-text">
                    <span className="step-k">Previous</span>
                    <span className="step-v">{prev.name}</span>
                  </span>
                </button>
                <button type="button" className="case-step is-next" onClick={() => step(1)}>
                  <span className="step-text">
                    <span className="step-k">Next</span>
                    <span className="step-v">{next.name}</span>
                  </span>
                  <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </button>
              </nav>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}
