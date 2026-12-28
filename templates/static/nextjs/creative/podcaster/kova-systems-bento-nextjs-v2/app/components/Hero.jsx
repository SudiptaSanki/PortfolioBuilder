'use client';

import { NOW_ROWS } from '../lib/data';

export default function Hero({ onBookCall, onReadCV }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <p className="hero__id">
        <i className="hero__id-dot" aria-hidden="true" />
        <span>Mina Kova, Staff Design Engineer</span>
      </p>

      <h1 className="hero__title" id="hero-title">
        I design the interface,
        <br aria-hidden="true" className="hero__br" /> then build the system behind it
      </h1>

      <p className="hero__sub">
        Nine years of product design and front-end engineering. The cards below run live, so try one.
      </p>

      <div className="hero__cta">
        <a
          className="btn btn--solid"
          href="#contact"
          data-testid="book-call"
          onClick={(e) => {
            e.preventDefault();
            onBookCall();
          }}
        >
          Book a call
        </a>
        <button type="button" className="link-quiet" onClick={onReadCV} data-testid="hero-cv-link">
          or read the CV
        </button>
      </div>

      <dl className="now" aria-label="At a glance">
        {NOW_ROWS.map((row) => (
          <div className="now__cell" key={row.k}>
            <dt>{row.k}</dt>
            <dd>{row.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
