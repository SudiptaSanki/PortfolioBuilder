import { TESTIMONIALS } from '../data/content.js';

/* 05 — Words. Three client quotes, kept plain: no headshots, no logo wall. */
export default function Testimonials() {
  return (
    <section className="section words" id="words" aria-labelledby="words-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <p className="sec-eyebrow">
            <span>05</span> WORDS
          </p>
          <div className="sec-head__row">
            <h2 id="words-title" className="sec-title">
              What clients say afterwards
            </h2>
            <p className="sec-side">Three people who signed off the invoices.</p>
          </div>
        </header>

        <div className="quotes reveal">
          {TESTIMONIALS.map((q) => (
            <figure key={q.name} className="quote">
              <blockquote className="quote__text">“{q.quote}”</blockquote>
              <figcaption className="quote__by">
                <span>
                  <strong>{q.name}</strong>
                  <em>{q.role}</em>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
