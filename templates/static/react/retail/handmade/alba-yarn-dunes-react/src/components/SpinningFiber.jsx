import { SPINNING } from '../data/site.js';
import TwistDiagram from './TwistDiagram.jsx';

// Spinning & Fiber — the dark mid-page chapter: origin, twist, finishing, the
// mending guarantee, and the yarn diagram.
export default function SpinningFiber() {
  return (
    <section id="spinning" className="section spinning" aria-labelledby="spinning-title">
      <div className="container spinning__grid">
        <div className="spinning__visual" data-reveal>
          <TwistDiagram />
        </div>

        <div className="spinning__text">
          <header className="spinning__head" data-reveal>
            <h2 id="spinning-title" className="section__title">
              {SPINNING.title}
            </h2>
            <p className="section__lede">{SPINNING.lede}</p>
          </header>

          <div className="spinning__body" data-reveal>
            {SPINNING.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <dl className="spinning__facts" data-reveal>
            {SPINNING.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <aside className="mend" data-reveal aria-labelledby="mend-title">
            <h3 id="mend-title" className="mend__title">
              {SPINNING.mend.title}
            </h3>
            <p className="mend__text">{SPINNING.mend.text}</p>
            <a className="mend__link" href="#inquire">
              {SPINNING.mend.link}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
