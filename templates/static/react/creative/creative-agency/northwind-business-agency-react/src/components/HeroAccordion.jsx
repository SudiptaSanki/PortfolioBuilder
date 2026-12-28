import { useEffect, useRef, useState } from 'react';
import { PRACTICES, IMAGES } from '../data/site.js';
import monolithCutout from '../assets/monolith-cutout.webp';
import { ArrowDown, ArrowUpRight } from './Icons.jsx';

export default function HeroAccordion({ reduced, onOpenCase, onOpenScope }) {
  const heroRef = useRef(null);
  const tabRefs = useRef([]);
  const [active, setActive] = useState(0);

  // 4-plane stage: pointer tilt (fine pointers only) + scroll parallax, all via CSS vars.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    const setVar = (k, v) => hero.style.setProperty(k, v);
    if (reduced) {
      setVar('--mx', '0');
      setVar('--my', '0');
      setVar('--rx', '0deg');
      setVar('--ry', '0deg');
      setVar('--sy', '0px');
      return undefined;
    }
    const fine = window.matchMedia('(pointer: fine)').matches;
    let rafMove = 0;
    let rafScroll = 0;

    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      cancelAnimationFrame(rafMove);
      rafMove = requestAnimationFrame(() => {
        setVar('--mx', nx.toFixed(3));
        setVar('--my', ny.toFixed(3));
        setVar('--ry', (nx * 3.2).toFixed(2) + 'deg');
        setVar('--rx', (-ny * 2.6).toFixed(2) + 'deg');
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(rafMove);
      setVar('--mx', '0');
      setVar('--my', '0');
      setVar('--rx', '0deg');
      setVar('--ry', '0deg');
    };
    const onScroll = () => {
      cancelAnimationFrame(rafScroll);
      rafScroll = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const total = r.height + window.innerHeight;
        const p = Math.max(0, Math.min(1, (window.innerHeight - r.top) / total));
        setVar('--sy', ((p - 0.5) * -30).toFixed(1) + 'px');
      });
    };

    if (fine) {
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(rafMove);
      cancelAnimationFrame(rafScroll);
      if (fine) {
        hero.removeEventListener('pointermove', onMove);
        hero.removeEventListener('pointerleave', onLeave);
      }
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  const focusTab = (i) => {
    const el = tabRefs.current[i];
    if (el) el.focus();
  };

  const onTabKey = (e) => {
    const n = PRACTICES.length;
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (active + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (active - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      requestAnimationFrame(() => focusTab(next));
    }
  };

  return (
    <section
      className="hero"
      id="top"
      ref={heroRef}
      data-parallax={reduced ? 'reduced' : 'on'}
      data-testid="hero-stage"
      aria-label="Northwind Digital — introduction"
    >
      <div className="stage">
        <div className="stage__scene">
          {/* L1 — real photograph plane */}
          <div className="stage__plane stage__plane--photo" aria-hidden="true">
            <img
              src={IMAGES.heroNight}
              alt=""
              width="1700"
              height="2552"
              draggable="false"
              fetchpriority="high"
            />
            <span className="stage__grade" />
          </div>

          {/* L2 — atmosphere: emerald grid, north beam, glow, registration ticks */}
          <div className="stage__plane stage__plane--atmos" aria-hidden="true">
            <span className="stage__grid" />
            <span className="stage__beam" />
            <span className="stage__glow" />
            <span className="stage__ring" />
            <span className="stage__tick stage__tick--a" />
            <span className="stage__tick stage__tick--b" />
          </div>

          {/* L3 — editorial copy plane */}
          <div className="stage__plane stage__plane--copy">
            <p className="stage__kicker">
              <span className="dot" aria-hidden="true" />
              B2B PRODUCT &amp; BRAND STUDIO <span className="stage__est">· COPENHAGEN · EST. 2016</span>
            </p>
            <h1 className="stage__title" data-testid="hero-title">
              <span className="stage__word">NORTHWIND</span>
              <span className="stage__word stage__word--out">DIGITAL</span>
            </h1>
            <p className="stage__em">Product design &amp; engineering for B2B teams.</p>
            <p className="stage__lede">
              Strategy, interface, brand and front-end build for software companies that sell to
              other businesses.
            </p>
            <div className="stage__cta">
              <a className="btn btn--primary" href="#work" data-testid="hero-cta-work">
                View Case Studies <ArrowDown />
              </a>
              <button
                className="btn btn--ghost"
                type="button"
                onClick={onOpenScope}
                data-testid="hero-cta-scope"
              >
                Scope a Project <ArrowUpRight />
              </button>
            </div>
            <div className="stage__stats" aria-label="Studio at a glance">
              <div className="stat">
                <strong>48</strong>
                <span>Product launches</span>
              </div>
              <div className="stat">
                <strong>+34%</strong>
                <span>Median conversion lift</span>
              </div>
              <div className="stat">
                <strong>9 yrs</strong>
                <span>In practice</span>
              </div>
            </div>
          </div>

          {/* L4 — transparent rembg stone-arch monolith cutout */}
          <div className="stage__plane stage__plane--cutout" aria-hidden="true">
            <img src={monolithCutout} alt="" width="640" height="1001" draggable="false" />
            <span className="stage__cut-tag">MONOLITH 01 · NORTH</span>
          </div>
        </div>
      </div>

      {/* 4-column interactive horizontal accordion over the stage */}
      <div className="hero__band">
        <div className="acc" id="practice" role="group" aria-label="Studio capabilities" data-testid="practice">
          {PRACTICES.map((p, i) => {
            const isActive = i === active;
            return (
              <article
                key={p.id}
                className={`acc__item${isActive ? ' is-active' : ''}`}
                data-testid={`acc-item-${i}`}
                data-active={isActive ? 'true' : 'false'}
              >
                <img
                  className="acc__img"
                  src={p.img}
                  alt={isActive ? p.alt : ''}
                  width={p.w}
                  height={p.h}
                  style={{ objectPosition: p.pos }}
                  draggable="false"
                />
                <span className="acc__veil" aria-hidden="true" />
                <span className="acc__glow" aria-hidden="true" />
                <span className="acc__edge" aria-hidden="true" />
                <button
                  type="button"
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  className="acc__tab"
                  aria-expanded={isActive}
                  aria-controls={`acc-panel-${p.id}`}
                  onClick={() => setActive(i)}
                  onKeyDown={onTabKey}
                  data-testid={`acc-tab-${i}`}
                >
                  <span className="acc__num">{p.no}</span>
                  <span className="acc__vert">{p.title}</span>
                  <span className="acc__plus" aria-hidden="true">
                    +
                  </span>
                </button>
                <div
                  className="acc__panel"
                  id={`acc-panel-${p.id}`}
                  role="region"
                  aria-label={`${p.title} — ${p.kicker}`}
                  aria-hidden={!isActive}
                >
                  <span className="acc__ghost" aria-hidden="true">
                    {p.no}
                  </span>
                  <div className="acc__copy">
                    <p className="acc__kick">
                      {p.no} / {p.kicker}
                    </p>
                    <h2 className="acc__title">{p.title}</h2>
                    <p className="acc__line">{p.line}</p>
                    <div className="acc__foot">
                      <span className="acc__meta">{p.meta}</span>
                      <button
                        type="button"
                        className="acc__link"
                        tabIndex={isActive ? 0 : -1}
                        onClick={(e) => onOpenCase(p.caseIndex, e.currentTarget)}
                        data-testid={`acc-link-${i}`}
                      >
                        Read case study <ArrowUpRight />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
