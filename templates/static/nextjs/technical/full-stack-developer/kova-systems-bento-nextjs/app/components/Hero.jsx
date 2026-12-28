'use client';

import { EMAIL, NOW_ROWS } from '../lib/data';
import MailLink from './MailLink';

// Lucide `arrow-up-right` at 17px / stroke 2, matched to the button weight.
const ARROW_UP_RIGHT =
  '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';

export default function Hero({ onOpenCV }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <p className="hero__id">
        <i className="hero__id-dot" aria-hidden="true" />
        <span>Mina Kova, Staff Design Engineer</span>
      </p>

      <h1 className="hero__title" id="hero-title">
        I design the interface.
        <br aria-hidden="true" className="hero__br" />{' '}
        Then I build the system behind it.
      </h1>

      <p className="hero__sub">
        Nine years of product design, shipped in the browser. Stop any card below and try it yourself.
      </p>

      <div className="hero__cta">
        <MailLink
          className="btn btn--solid btn--icon"
          testid="book-call"
          email={`${EMAIL}?subject=${encodeURIComponent('Intro call with Mina')}`}
          html={`<span>Book a call</span>${ARROW_UP_RIGHT}`}
        />
        <button type="button" className="link-quiet" onClick={onOpenCV} data-testid="hero-cv-link">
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
