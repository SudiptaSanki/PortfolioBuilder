import { useEffect, useRef } from 'react';
import WorldCardArt from './WorldCardArt.jsx';
import { WORLDS } from '../data/content.js';

export default function WorldsShowcase({ reduced, onOpenWorld }) {
  const sectionRef = useRef(null);

  // Sticky stacking progress: as each next card slides over the previous one,
  // the card underneath scales down and dims slightly.
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll('.world-card'));
    if (!cards.length) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.matchMedia('(max-width: 760px)').matches) {
        cards.forEach((c) => c.style.setProperty('--stack-p', '0'));
        return;
      }
      const stickyTop = 96;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        if (i === cards.length - 1) {
          card.style.setProperty('--stack-p', '0');
          continue;
        }
        const next = cards[i + 1];
        const nextTop = next.getBoundingClientRect().top;
        const span = Math.max(240, window.innerHeight - stickyTop - 60);
        const p = Math.max(0, Math.min(1, (window.innerHeight - nextTop) / span));
        card.style.setProperty('--stack-p', p.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handleTilt = (e) => {
    if (reduced) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - py) * 9).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };
  const resetTilt = (e) => {
    const el = e.currentTarget;
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
  };

  return (
    <section id="worlds" className="section worlds" ref={sectionRef} aria-labelledby="worlds-title">
      <div className="section-head worlds-head" data-reveal>
        <div className="section-head-left">
          <p className="eyebrow">
            <span className="eyebrow-num">02</span> WORLDS &amp; SHIPPED TITLES
          </p>
          <h2 className="section-title" id="worlds-title">
            Four worlds,
            <br />
            built to be <em>turned over.</em>
          </h2>
        </div>
        <div className="section-head-right">
          <p className="section-lead">
            Every Nyx &amp; Voxel title begins as a tabletop diorama: one readable verb, one place you want
            to linger in, and mechanics that show their seams on purpose. Open any card for the devlog and
            engine breakdown.
          </p>
          <div className="worlds-meta">
            <span className="worlds-meta-chip">STICKY STACK · 04 WORLDS</span>
            <span className="worlds-meta-chip worlds-meta-live">
              <i className="hud-live-dot" aria-hidden="true" /> DEVLOG DIALOGS INSIDE
            </span>
          </div>
        </div>
      </div>

      <div className="world-stack">
        {WORLDS.map((world, i) => {
          const flip = i % 2 === 1;
          return (
            <article
              key={world.id}
              className={`world-card${flip ? ' is-flip' : ''}`}
              data-world-card={world.id}
              data-accent={world.accent}
              style={{ '--card-i': i }}
            >
              <div className="world-card-inner">
                <div
                  className="world-art-wrap"
                  data-cursor-label="VIEW"
                  onPointerMove={handleTilt}
                  onPointerLeave={resetTilt}
                  onClick={() => onOpenWorld(i)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open devlog and engine breakdown for ${world.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenWorld(i);
                    }
                  }}
                >
                  <WorldCardArt art={world.art} title={world.title} />
                  <div className="world-art-glare" aria-hidden="true" />
                  <div className="world-art-badge">
                    <span>0{i + 1}</span>
                    <span>{world.status.toUpperCase()}</span>
                  </div>
                  <div className="world-art-scan" aria-hidden="true" />
                </div>

                <div className="world-body">
                  <div className="world-meta-row">
                    <span className={`world-status world-status-${world.accent}`}>
                      <i aria-hidden="true" /> {world.status} · {world.year}
                    </span>
                    <span className="world-genre">{world.genre}</span>
                    <span className="world-platforms">{world.platforms.join(' / ')}</span>
                  </div>

                  <h3 className="world-title">
                    <span className="world-index">0{i + 1}</span>
                    {world.title}
                  </h3>
                  <p className="world-tagline">{world.tagline}</p>
                  <p className="world-summary">{world.summary}</p>

                  <ul className="world-highlights">
                    {world.highlights.map((h) => (
                      <li key={h}>
                        <span className="hl-tick" aria-hidden="true">
                          ▸
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="world-metrics" aria-label={`${world.title} key metrics`}>
                    {world.metrics.map((m) => (
                      <div key={m.v} className="world-metric">
                        <strong>{m.k}</strong>
                        <span>{m.v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="world-foot">
                    <div className="world-stack-tags">
                      {world.stack.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="world-open-btn"
                      data-world-open={world.id}
                      data-cursor-label="DEVLOG"
                      onClick={() => onOpenWorld(i)}
                    >
                      <span>Open Devlog &amp; Engine Breakdown</span>
                      <span className="btn-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="worlds-strip" data-reveal>
        <span>
          <b>04</b> worlds shipped or in production
        </span>
        <span>
          <b>4.8M</b> players reached
        </span>
        <span>
          <b>26</b> awards &amp; nominations
        </span>
        <span>
          <b>9</b> craftspeople in Kyoto &amp; Lisbon
        </span>
      </div>
    </section>
  );
}
