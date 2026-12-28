import { useEffect, useRef } from 'react';
import { CUTOUT, CUTOUT_H, CUTOUT_W } from '../assets/cutout-data.js';
import TrackingThreads from './TrackingThreads.jsx';

export default function Hero({ driftRef, driftEnabled }) {
  const heroRef = useRef(null);
  const frameRef = useRef(null);
  const portraitRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    if (!driftEnabled) {
      hero.style.setProperty('--px', '0');
      hero.style.setProperty('--py', '0');
      hero.classList.remove('is-drifting');
      return undefined;
    }
    const s = driftRef.current;
    let raf = 0;
    const tick = () => {
      hero.style.setProperty('--px', s.x.toFixed(4));
      hero.style.setProperty('--py', s.y.toFixed(4));
      hero.classList.toggle('is-drifting', s.active);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [driftEnabled, driftRef]);

  return (
    <section className="hero" id="top" ref={heroRef} aria-label="Arjun Verma, podcast host and documentary producer">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__frame" ref={frameRef} aria-hidden="true">
        <span className="hero__corner hero__corner--tl" />
        <span className="hero__corner hero__corner--tr" />
        <span className="hero__corner hero__corner--bl" />
        <span className="hero__corner hero__corner--br" />
      </div>

      <div className="hero__type">
        <span className="hero__script" aria-hidden="true">
          You
        </span>
        <h1 className="hero__caps" aria-label="You: listen closely first">
          <span className="hero__line hero__line--1" aria-hidden="true">
            Listen
          </span>
          <span className="hero__line hero__line--2" aria-hidden="true">
            Closely
          </span>
          <span className="hero__line hero__line--3" aria-hidden="true">
            First
          </span>
        </h1>
      </div>

      <figure className="hero__portrait">
        <img
          ref={portraitRef}
          src={CUTOUT}
          width={CUTOUT_W}
          height={CUTOUT_H}
          alt="Arjun Verma, bearded, arms crossed in a black crewneck sweatshirt against a dark studio wall."
          decoding="async"
          draggable="false"
        />
      </figure>

      <TrackingThreads
        heroRef={heroRef}
        frameRef={frameRef}
        portraitRef={portraitRef}
        enabled={driftEnabled}
      />

      <a className="hero__scroll" href="#episodes" aria-label="Scroll to the episode index">
        <span className="hero__scroll-rail" aria-hidden="true">
          <span className="hero__scroll-bead" />
        </span>
        <span className="hero__scroll-text">Scroll</span>
      </a>
    </section>
  );
}
