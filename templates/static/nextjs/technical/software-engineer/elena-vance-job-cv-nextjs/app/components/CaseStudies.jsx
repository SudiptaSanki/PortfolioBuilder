'use client';

import { useEffect, useRef, useState } from 'react';
import { CASES } from '../lib/data';
import { IMAGE_ALT } from '../lib/images';
import { ArrowUpRight } from './Icons';
import SectionHead from './SectionHead';

function floatPosition(x, y, w, h) {
  const pad = 14;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let fx = x + 24;
  let fy = y + 20;
  if (fx + w > vw - pad) fx = x - w - 20;
  if (fy + h > vh - pad) fy = y - h - 16;
  fx = Math.max(pad, Math.min(vw - w - pad, fx));
  fy = Math.max(pad, Math.min(vh - h - pad, fy));
  return { x: fx, y: fy };
}

function CaseFloat({ floatCase, floatRef }) {
  return (
    <div
      className={`case-float${floatCase ? ' is-on' : ''}`}
      ref={floatRef}
      aria-hidden="true"
      data-testid="case-float"
      data-case={floatCase ? floatCase.code : ''}
    >
      {floatCase ? (
        <div className="case-float__inner">
          <div className="case-float__media">
            <div
              className={`case-float__img asset asset--${floatCase.imageKey}`}
              role="img"
              aria-label={IMAGE_ALT[floatCase.imageKey]}
              data-asset={floatCase.imageKey}
            />
            <span className="case-float__code">{floatCase.code}</span>
            <span className="case-float__tag">{floatCase.tag}</span>
          </div>
          <p className="case-float__title">{floatCase.title}</p>
          <ul className="case-float__metrics">
            {floatCase.metrics.slice(0, 3).map((m) => (
              <li key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
          <p className="case-float__hint">
            <span>Click row to open chapter</span>
            <ArrowUpRight />
          </p>
        </div>
      ) : null}
    </div>
  );
}

function CaseChapter({ c, onOpenCase, index }) {
  return (
    <div
      className="case-chapter"
      id={`chapter-${c.code}`}
      role="region"
      aria-label={`${c.code} ${c.title}`}
      data-testid={`chapter-${c.code}`}
    >
      <div className="case-chapter__grid">
        <aside className="case-chapter__side">
          <div className="case-chapter__sticky">
            <figure className="case-chapter__figure">
              <div
                className={`case-chapter__img asset asset--${c.imageKey}`}
                role="img"
                aria-label={IMAGE_ALT[c.imageKey]}
                data-asset={c.imageKey}
              />
              <figcaption>
                <span>{c.code} / FIELD PLATE</span>
                <span>{String(index + 1).padStart(2, '0')} / 04</span>
              </figcaption>
            </figure>
            <p className="case-chapter__tag">{c.tag}</p>
            <h3 className="case-chapter__title">{c.title}</h3>
            <ul className="case-chapter__metrics" aria-label="Headline outcomes">
              {c.metrics.map((m) => (
                <li key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </li>
              ))}
            </ul>
            <ul className="taglist case-chapter__tags" aria-label="Stack">
              {c.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn--primary case-chapter__open"
              onClick={() => onOpenCase(c)}
              data-testid={`case-open-${c.code}`}
              aria-haspopup="dialog"
            >
              <span>Open full technical breakdown</span>
              <ArrowUpRight />
            </button>
          </div>
        </aside>

        <div className="case-chapter__body">
          <section className="chapter-block">
            <h4 className="chapter-block__h">
              <span>01</span> Problem &amp; constraint
            </h4>
            <p className="chapter-block__p">{c.problem}</p>
            <p className="chapter-block__constraint">
              <span>CONSTRAINT</span>
              {c.constraint}
            </p>
          </section>

          <section className="chapter-block">
            <h4 className="chapter-block__h">
              <span>02</span> Architecture that shipped
            </h4>
            <ol className="chapter-steps">
              {c.architecture.map((a, i) => (
                <li key={a.name}>
                  <span className="chapter-steps__n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{a.name}</strong>
                    <p>{a.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="chapter-block">
            <h4 className="chapter-block__h">
              <span>03</span> Measured outcome
            </h4>
            <ul className="chapter-results">
              {c.results.map((r) => (
                <li key={r.label}>
                  <strong>{r.value}</strong>
                  <span>{r.label}</span>
                  <em>{r.note}</em>
                </li>
              ))}
            </ul>
          </section>

          <section className="chapter-block chapter-block--lesson">
            <span className="chapter-lesson__k">WHAT BROKE FIRST</span>
            <p>{c.lesson}</p>
          </section>

          <div className="chapter-foot">
            <span>Trade-offs rejected, system diagram and rollout detail are in the deep dive.</span>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => onOpenCase(c)}
              data-testid={`case-open-bottom-${c.code}`}
              aria-haspopup="dialog"
            >
              <span>Read full breakdown</span>
              <ArrowUpRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudies({ onOpenCase, reduced }) {
  const [openCode, setOpenCode] = useState('CS-01');
  const [floatCase, setFloatCase] = useState(null);
  const [finePointer, setFinePointer] = useState(false);
  const floatRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  /* Keep the floating preview pinned to the cursor while a row is hovered. */
  useEffect(() => {
    if (!floatCase) return undefined;
    const el = floatRef.current;
    if (!el) return undefined;
    const place = () => {
      const w = el.offsetWidth || 320;
      const h = el.offsetHeight || 280;
      const p = floatPosition(posRef.current.x, posRef.current.y, w, h);
      el.style.transform = `translate3d(${Math.round(p.x)}px, ${Math.round(p.y)}px, 0)`;
    };
    place();
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    return () => {
      window.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
  }, [floatCase]);

  const previewOn = (e, c) => {
    if (reduced || !finePointer || e.pointerType !== 'mouse') return;
    posRef.current = { x: e.clientX, y: e.clientY };
    setFloatCase(c);
  };

  const previewMove = (e, c) => {
    if (reduced || !finePointer || e.pointerType !== 'mouse') return;
    posRef.current = { x: e.clientX, y: e.clientY };
    if (floatCase?.code !== c.code) setFloatCase(c);
    const el = floatRef.current;
    if (el) {
      const p = floatPosition(e.clientX, e.clientY, el.offsetWidth || 320, el.offsetHeight || 280);
      el.style.transform = `translate3d(${Math.round(p.x)}px, ${Math.round(p.y)}px, 0)`;
    }
  };

  const toggle = (code) => {
    setFloatCase(null);
    setOpenCode((prev) => (prev === code ? null : code));
  };

  return (
    <section className="section section--cases" id="cases" aria-labelledby="cases-title">
      <div className="section__inner">
        <SectionHead
          no="03"
          eyebrow="ENGINEERING CASE STUDIES"
          id="cases-title"
          title="Four systems problems, in enough detail to argue with."
          lede="Hover the index for a floating preview, click any row to open a sticky split-scroll chapter, then step into the full technical breakdown for rejected alternatives, architecture diagrams and rollout detail."
        />

        <div className="case-table" data-testid="case-table">
          <div className="case-table__head" aria-hidden="true">
            <span>Code</span>
            <span>Engineering problem</span>
            <span>Domain</span>
            <span>Headline metric</span>
            <span>Open</span>
          </div>
          <ul className="case-table__rows" role="list">
            {CASES.map((c) => {
              const open = openCode === c.code;
              return (
                <li key={c.id} className={`case-row${open ? ' is-open' : ''}`} data-testid={c.code}>
                  <button
                    type="button"
                    className="case-row__btn"
                    onClick={() => toggle(c.code)}
                    onPointerEnter={(e) => previewOn(e, c)}
                    onPointerMove={(e) => previewMove(e, c)}
                    onPointerLeave={() => setFloatCase(null)}
                    aria-expanded={open}
                    aria-controls={`chapter-${c.code}`}
                    data-testid={`case-row-${c.code}`}
                  >
                    <span className="case-row__code">{c.code}</span>
                    <span className="case-row__title">{c.title}</span>
                    <span className="case-row__tag">{c.tag}</span>
                    <span className="case-row__metric">
                      <strong>{c.metrics[0].value}</strong>
                      <em>{c.metrics[0].label}</em>
                    </span>
                    <span className="case-row__toggle" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                  {open ? <CaseChapter c={c} onOpenCase={onOpenCase} index={CASES.indexOf(c)} /> : null}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <CaseFloat floatCase={floatCase} floatRef={floatRef} />
    </section>
  );
}
