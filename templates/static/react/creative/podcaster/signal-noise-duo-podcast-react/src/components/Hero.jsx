import { useEffect, useRef } from 'react';
import { GUEST_CUTOUT, GUEST_H, GUEST_W, HOST_CUTOUT, HOST_H, HOST_W } from '../assets/cutout-data.js';
import HeroWeb from './HeroWeb.jsx';

export default function Hero({ driftRef, driftEnabled }) {
  const heroRef = useRef(null);
  const bandRef = useRef(null);
  const hostRef = useRef(null);
  const guestRef = useRef(null);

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
    <section className="hero" id="top" ref={heroRef} aria-label="Signal & Noise, a two-microphone interview show hosted by Theo Marchetti">
      <p className="sr-only">
        Signal &amp; Noise. Yes. Absolutely. Two microphones, one honest hour, hosted by Theo
        Marchetti with guest Mei Solano.
      </p>

      <div className="hero__band" ref={bandRef}>
        <span className="hero__rail hero__rail--top" aria-hidden="true" />
        <span className="hero__rail hero__rail--bottom" aria-hidden="true" />

        <figure className="hero__portrait hero__portrait--host" ref={hostRef}>
          <img
            src={HOST_CUTOUT}
            width={HOST_W}
            height={HOST_H}
            alt="Theo Marchetti, bearded and wearing a black T-shirt, looking toward his guest."
            decoding="async"
            draggable="false"
          />
        </figure>

        <figure className="hero__portrait hero__portrait--guest" ref={guestRef}>
          <img
            src={GUEST_CUTOUT}
            width={GUEST_W}
            height={GUEST_H}
            alt="Mei Solano, smiling, resting her chin on her hand."
            decoding="async"
            draggable="false"
          />
        </figure>

        <HeroWeb
          heroRef={heroRef}
          bandRef={bandRef}
          hostRef={hostRef}
          guestRef={guestRef}
          driftRef={driftRef}
          enabled={driftEnabled}
        />

        <p className="hero__reply" aria-hidden="true">
          Yes
        </p>

        <h1 className="hero__display" aria-label="Absolutely">
          <span className="hero__display-word" aria-hidden="true">
            Absolutely
          </span>
        </h1>
      </div>

      <a className="hero__scroll" href="#host" aria-label="Scroll to the host">
        <span className="hero__scroll-text">Scroll</span>
        <span className="hero__scroll-rail" aria-hidden="true">
          <span className="hero__scroll-bead" />
        </span>
      </a>
    </section>
  );
}
