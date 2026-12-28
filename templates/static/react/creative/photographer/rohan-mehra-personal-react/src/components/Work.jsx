import { useCallback, useEffect, useRef, useState } from 'react';
import SplitReveal from './SplitReveal.jsx';
import { BUILDS } from '../data/content.js';
import { ArrowUpRight } from './Icons.jsx';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* Selected Builds — an editorial index instead of a card grid. Each row opens
   the full <dialog> case study on click. On a fine pointer, hovering a row
   spawns a tilted floating preview that follows the cursor (and the Cursor
   component adds the small image trail from each row's data-trail-img). */
export default function Work({ onOpenCase }) {
  const [active, setActive] = useState(-1);
  const previewRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const rafRef = useRef(0);
  const activeRef = useRef(-1);

  const stop = useCallback(() => {
    activeRef.current = -1;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setActive(-1);
  }, []);

  const tick = useCallback(() => {
    const el = previewRef.current;
    if (!el) {
      rafRef.current = 0;
      return;
    }
    const p = posRef.current;
    p.x += (p.tx - p.x) * 0.17;
    p.y += (p.ty - p.y) * 0.17;
    const lean = clamp((p.tx - p.x) * 0.11, -6, 6);
    el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${(
      -4.5 + lean
    ).toFixed(2)}deg)`;
    if (activeRef.current >= 0) rafRef.current = window.requestAnimationFrame(tick);
    else rafRef.current = 0;
  }, []);

  const showPreview = useCallback(
    (i, clientX, clientY, jump) => {
      const p = posRef.current;
      const w = window.innerWidth;
      const h = window.innerHeight;
      p.tx = clamp(clientX + 46, 14, Math.max(14, w - 344));
      p.ty = clamp(clientY - 186, 82, Math.max(82, h - 438));
      if (jump || activeRef.current < 0) {
        p.x = p.tx;
        p.y = p.ty;
      }
      if (activeRef.current !== i) {
        activeRef.current = i;
        setActive(i);
      }
      if (!rafRef.current) rafRef.current = window.requestAnimationFrame(tick);
    },
    [tick]
  );

  useEffect(() => {
    const onScroll = () => {
      if (activeRef.current >= 0) stop();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [stop]);

  return (
    <section id="builds" className="section section--work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-head">
          <div className="reveal">
            <p className="section-index">
              <span className="section-num">02</span>
              <span className="section-rule" aria-hidden="true" />
              <span>Selected builds</span>
            </p>
            <SplitReveal
              as="h2"
              id="work-title"
              className="section-title"
              step={13}
              segments={[{ text: 'Builds that ' }, { text: 'moved a number.', accent: true }]}
            />
          </div>
          <p className="work-intro reveal">
            Five products, five different kinds of messy. Hover a row for a look, click to open the
            problem, the approach and the outcome.
          </p>
        </div>

        <ol className="build-list" onPointerLeave={stop} aria-label="Selected builds">
          {BUILDS.map((build, i) => (
            <li key={build.id} className="build-item">
              <button
                type="button"
                className={`build-row ${active === i ? 'is-hot' : ''}`}
                data-case={build.id}
                data-trail
                data-trail-img={build.cover}
                aria-label={`Open case study: ${build.name}`}
                onPointerMove={(e) => {
                  if (e.pointerType === 'touch') return;
                  showPreview(i, e.clientX, e.clientY, false);
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'touch') return;
                  showPreview(i, e.clientX, e.clientY, true);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'touch') return;
                  const next = e.relatedTarget instanceof Element ? e.relatedTarget.closest('[data-trail]') : null;
                  if (!next) stop();
                }}
                onClick={() => {
                  stop();
                  onOpenCase(build);
                }}
              >
                <span className="build-row__index">{build.index}</span>

                <span className="build-row__thumb" aria-hidden="true">
                  <img src={build.cover} alt="" width="1200" height="800" decoding="async" />
                </span>

                <span className="build-row__main">
                  <span className="build-row__cat">{build.category}</span>
                  <span className="build-row__name">{build.name}</span>
                  <span className="build-row__desc">{build.descriptor}</span>
                </span>

                <span className="build-row__result">
                  <strong>{build.metric}</strong>
                  <span>{build.metricLabel}</span>
                </span>

                <span className="build-row__year">{build.year}</span>

                <span className="build-row__arrow" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </button>
            </li>
          ))}
        </ol>

        <p className="work-footnote reveal">
          <span className="work-footnote__dot" aria-hidden="true" />
          A few more builds live behind NDAs — happy to walk through the relevant ones over a call.
        </p>
      </div>

      <div
        className={`build-preview ${active >= 0 ? 'is-on' : ''}`}
        ref={previewRef}
        aria-hidden="true"
      >
        {BUILDS.map((build, i) => (
          <article
            key={build.id}
            className={`build-preview__card ${active === i ? 'is-active' : ''}`}
          >
            <img src={build.cover} alt="" width="1200" height="800" decoding="async" />
            <span className="build-preview__shade" />
            <div className="build-preview__top">
              <span className="build-preview__index">{build.index}</span>
              <span className="build-preview__year">{build.year}</span>
            </div>
            <div className="build-preview__body">
              <p className="build-preview__cat">{build.category}</p>
              <h3>{build.name}</h3>
              <p className="build-preview__desc">{build.descriptor}</p>
              <div className="build-preview__metric">
                <strong>{build.metric}</strong>
                <span>{build.metricLabel}</span>
              </div>
              <div className="build-preview__tags">
                {build.tags.slice(0, 3).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
