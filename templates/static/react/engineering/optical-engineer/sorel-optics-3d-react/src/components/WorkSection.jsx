import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WORKS } from '../data/content.js';
import WorkArt from './WorkArt.jsx';
import CaseSheet from './CaseSheet.jsx';

const SPANS = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'];

export default function WorkSection() {
  const [active, setActive] = useState(null);
  const lastTrigger = useRef(null);

  const openCase = (i, e) => {
    lastTrigger.current = e.currentTarget;
    setActive(i);
  };

  const closeCase = useCallback(() => {
    setActive(null);
    const el = lastTrigger.current;
    if (el) {
      window.setTimeout(() => {
        try {
          el.focus({ preventScroll: true });
        } catch (err) {
          /* noop */
        }
      }, 30);
    }
  }, []);

  const stepCase = useCallback((dir) => {
    setActive((cur) => (cur === null ? cur : (cur + dir + WORKS.length) % WORKS.length));
  }, []);

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <p className="eyebrow">01 — Selected work</p>
          <h2 className="sec-title" id="work-title">
            Six frames, opened up.
          </h2>
          <p className="sec-lede">
            Title sequences, films and real-time studies, 2024–2026. Open any frame for the camera notes, lens and
            deliverables.
          </p>
        </header>

        <div className="work-grid">
          {WORKS.map((w, i) => (
            <article key={w.id} className={`plate plate-${SPANS[i]} reveal`}>
              <button
                type="button"
                className="plate-btn"
                aria-haspopup="dialog"
                onClick={(e) => openCase(i, e)}
                data-work={w.id}
              >
                <span className={`plate-art art-${w.art}`}>
                  <WorkArt kind={w.art} />
                  <span className="plate-grain" aria-hidden="true" />
                  <span className="plate-open" aria-hidden="true">
                    Open case <ArrowUpRight size={14} strokeWidth={2.2} />
                  </span>
                </span>
                <span className="plate-meta">
                  <span className="plate-left">
                    <span className="plate-title">{w.title}</span>
                    <span className="plate-kind">{w.kind}</span>
                  </span>
                  <span className="plate-year">{w.year}</span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      <CaseSheet index={active} onClose={closeCase} onStep={stepCase} />
    </section>
  );
}
