import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { PROCESS } from '../data/process.js';

export default function Process() {
  const [open, setOpen] = useState(0);
  const openedBy = useRef('initial');

  const toggle = (i, evt) => {
    if (open === i) {
      // a band that was opened by hovering stays open on the first click
      if (evt && evt.detail > 0 && openedBy.current === 'hover') {
        openedBy.current = 'click';
        return;
      }
      openedBy.current = 'click';
      setOpen(-1);
    } else {
      openedBy.current = 'click';
      setOpen(i);
    }
  };

  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <div className="sec-head__text">
            <h2 id="process-title" className="sec-title">
              Process
            </h2>
            <p className="sec-lead">
              Three rooms under one roof: the foundry, the steel shop and the patina room. Point at a band to open it.
            </p>
          </div>
        </header>

        <div className="bands reveal" data-open-band={open < 0 ? 'none' : PROCESS[open]?.id || 'none'}>
          {PROCESS.map((p, i) => {
            const isOpen = open === i;
            return (
              <article
                key={p.id}
                className={`band ${isOpen ? 'is-open' : ''}`}
                data-band={p.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') {
                    openedBy.current = 'hover';
                    setOpen(i);
                  }
                }}
              >
                <button
                  type="button"
                  className="band__head"
                  aria-expanded={isOpen}
                  aria-controls={`band-body-${p.id}`}
                  data-band-toggle={p.id}
                  onFocus={(e) => {
                    if (e.target.matches && e.target.matches(':focus-visible')) {
                      openedBy.current = 'focus';
                      setOpen(i);
                    }
                  }}
                  onClick={(e) => toggle(i, e)}
                >
                  <span className="band__title">{p.title}</span>
                  <span className="band__tag">{p.tagline}</span>
                  <span className="band__toggle" aria-hidden="true">
                    <Plus size={20} strokeWidth={1.9} />
                  </span>
                </button>
                <div className="band__body" id={`band-body-${p.id}`} role="region" aria-label={`${p.title} details`}>
                  <div className="band__clip">
                    <div className="band__inner">
                      <div className="band__media">
                        <img src={p.image} alt={p.alt} loading="lazy" decoding="async" draggable="false" />
                      </div>
                      <div className="band__copy">
                        <p className="band__text">{p.body}</p>
                        <dl className="band__facts">
                          {p.facts.map(([k, v]) => (
                            <div key={k}>
                              <dt>{k}</dt>
                              <dd>{v}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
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
