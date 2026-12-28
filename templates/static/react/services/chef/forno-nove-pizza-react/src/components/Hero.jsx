import { useEffect, useRef } from 'react';
import Magnetic from './Magnetic.jsx';
import { createPizzaStage } from '../lib/pizzaStage.js';

const HERO_TOPPINGS = ['sanmarzano', 'fiordilatte', 'basil', 'parmigiano'];

export default function Hero({ reduced, ready, onReserve }) {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const stage = createPizzaStage(canvas, {
      mode: 'hero',
      reduced,
      initialToppings: HERO_TOPPINGS,
      initialChar: 'classic',
      autoSpeed: 0.16
    });
    stageRef.current = stage;
    return () => {
      stage.dispose();
      stageRef.current = null;
    };
  }, [reduced]);

  return (
    <section className={`hero${ready ? ' is-ready' : ''}`} id="home" aria-labelledby="hero-title">
      <div className="hero-top">
        <h1 className="hero-word" id="hero-title">
          <span className="hero-word-a">Forno</span>
          <span className="hero-word-b">Nove</span>
        </h1>
        <div className="hero-meta">
          <span>Est. 2019</span>
          <span>Old Quarter</span>
          <span>Naples-style, fired to order</span>
        </div>
      </div>

      <div className="hero-stage" data-stage="hero">
        <div className="hero-glow" aria-hidden="true" />
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive 3D wood-fired Margherita pizza on a dark stone slab. Drag horizontally to spin it."
        />
        <span className="stage-hint hero-hint">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path
              d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path d="M18.6 3.2v3.8h-3.8M5.4 20.8V17h3.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Drag the pie to spin it
        </span>
        <span className="hero-stage-tag" aria-hidden="true">
          485°C <i /> Margherita Nove <i /> 105s
        </span>
      </div>

      <div className="hero-bar">
        <div className="hero-copy">
          <p className="hero-kicker">Wood-fired Neapolitan pizzeria &amp; catering studio</p>
          <h2 className="hero-tagline">Fire, flour &amp; ninety seconds</h2>
          <p className="hero-sub">
            72-hour dough, San Marzano tomatoes and a 485°C stone floor. Twenty-six seats, a counter facing the oven, and a
            pie that leaves the fire in ninety seconds.
          </p>
          <div className="hero-cta">
            <Magnetic as="a" href="#build" className="btn btn-ember btn-lg hero-cta-main">
              Build your own pie
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 4v15M5.5 12.5 12 19l6.5-6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Magnetic>
            <Magnetic as="button" type="button" className="btn btn-ghost btn-lg" data-reserve-open="table" onClick={() => onReserve()} strength={0.18}>
              Reserve a table
            </Magnetic>
          </div>
        </div>

        <dl className="hero-stats" aria-label="Forno Nove in numbers">
          <div className="hero-stat">
            <dt>Stone floor</dt>
            <dd>
              485<span>°C</span>
            </dd>
          </div>
          <div className="hero-stat">
            <dt>Cold ferment</dt>
            <dd>
              72<span>h</span>
            </dd>
          </div>
          <div className="hero-stat">
            <dt>In the fire</dt>
            <dd>
              90<span>s</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
