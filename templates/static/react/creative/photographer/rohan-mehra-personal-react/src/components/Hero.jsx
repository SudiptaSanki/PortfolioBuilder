import { useRef, useState } from 'react';
import HeroScene from './HeroScene.jsx';
import SplitReveal from './SplitReveal.jsx';
import { BUILDS, CONTACT, HERO } from '../data/content.js';
import { ArrowDown, ArrowUpRight, Spark } from './Icons.jsx';

/* Full-bleed WebGL hero: a Three.js glass card cluster + orbital particles
   behind an editorial type stack. No background photo, no cutout, no bento. */
export default function Hero({ ready, reduceMotion, onOpenCoffee }) {
  const heroRef = useRef(null);
  const [fallback, setFallback] = useState(false);
  const live = ready || reduceMotion;

  return (
    <section
      ref={heroRef}
      className={`hero ${live ? 'is-ready' : ''} ${fallback ? 'hero--fallback' : ''}`}
      aria-labelledby="hero-title"
    >
      <div className="hero-stage" data-drag-surface aria-hidden="true">
        {!fallback && (
          <HeroScene
            builds={BUILDS}
            email={CONTACT.email}
            heroRef={heroRef}
            reduceMotion={reduceMotion}
            ready={live}
            onFail={() => setFallback(true)}
          />
        )}

        {fallback && (
          <div className="hero-fallback">
            {BUILDS.slice(0, 5).map((b, i) => (
              <article key={b.id} className={`hero-fallback__card hero-fallback__card--${i + 1}`}>
                <span className="hero-fallback__meta">
                  {b.index} / {b.category}
                </span>
                <strong>{b.name}</strong>
                <em>{b.metric}</em>
              </article>
            ))}
          </div>
        )}

        <span className="hero-stage__veil" />
        <span className="hero-stage__grid" />
      </div>

      <div className="container hero-inner">
        <div className="hero-top">
          <p className="hero-eyebrow">
            <span className="eyebrow-mark">
              <Spark size={12} /> {HERO.eyebrow}
            </span>
            <span className="hero-place">Product builder · Bengaluru</span>
          </p>
          <p className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            {HERO.availability}
          </p>
        </div>

        <div className="hero-main">
          <SplitReveal
            as="h1"
            id="hero-title"
            className="hero-title"
            play={live}
            step={24}
            ariaLabel="Rohan Mehra"
            segments={[{ text: 'Rohan' }, { br: true }, { text: 'Mehra', accent: true }]}
          />

          <p className="hero-role">
            Product builder &amp; design engineer <span aria-hidden="true">·</span> Bengaluru
          </p>

          <p className="hero-lede">{HERO.lede}</p>

          <div className="hero-ctas">
            <a href="#builds" className="btn btn--primary btn--lg" data-cursor="hover">
              {HERO.primaryCta} <ArrowDown size={16} />
            </a>
            <button
              type="button"
              className="btn btn--glass btn--lg"
              onClick={onOpenCoffee}
              data-cursor="hover"
            >
              {HERO.secondaryCta} <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        <div className="hero-foot">
          <dl className="hero-stats" aria-label="Quick facts">
            {HERO.heroStats.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <span className="hero-drag-cue">
            <span className="hero-drag-cue__icon" aria-hidden="true">
              <i />
            </span>
            {HERO.dragHint}
          </span>

          <a href="#about" className="hero-scroll" data-cursor="hover">
            Scroll for the work
            <span className="hero-scroll__line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
