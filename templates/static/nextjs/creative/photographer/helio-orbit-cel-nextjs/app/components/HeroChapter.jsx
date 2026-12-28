'use client';

import SparkIntro from './SparkIntro.jsx';

/* 01 — Ignition. The orrery and the spark own the screen; the words stay quiet. */
export default function HeroChapter({ active, reduced, sparked, onSpark, onScrollNext }) {
  const on = active === 0;
  return (
    <section
      id="ignition"
      className={`chapter chapter--hero${on ? ' is-active' : ''}${sparked ? ' is-sparked' : ''}`}
      data-testid="chapter-0"
      data-active={on ? 'true' : 'false'}
      aria-labelledby="hero-title"
    >
      <div className="chapter__inner hero__inner">
        <div className="hero__copy">
          <p className="hero__byline">Dr. Tomás Herrera — science author &amp; planetarium director</p>
          <h1 className="hero__title" id="hero-title" data-testid="hero-title">
            <span>Helio</span> <em>&amp;</em> <span>Orbit</span>
          </h1>
          <p className="hero__lede">Notes from the small hours of the sky.</p>
        </div>

        <button type="button" className="hero__scroll" data-testid="scroll-cue" onClick={onScrollNext} data-cursor="SCROLL">
          <span>Scroll</span>
          <i aria-hidden="true" />
        </button>
      </div>

      <SparkIntro reduced={reduced} sparked={sparked} onSpark={onSpark} />
    </section>
  );
}
