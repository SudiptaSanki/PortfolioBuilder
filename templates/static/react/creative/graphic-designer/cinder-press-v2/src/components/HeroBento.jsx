import { useEffect, useRef, useState } from 'react';
import { IMAGES } from '../data/plates.js';
import heroBlockCut from '../assets/hero-block-cut.webp';
import { ArrowDown, ArrowRight, ArrowUpRight } from './Icons.jsx';

export default function HeroBento({ reduced, onOpenVisit }) {
  const stageRef = useRef(null);
  const [word, setWord] = useState('');

  const glyphs = word.trim() ? word.trim().toUpperCase().slice(0, 10) : 'Aa';
  const sizeClass =
    glyphs.length <= 2 ? 'is-xl' : glyphs.length <= 4 ? 'is-lg' : glyphs.length <= 7 ? 'is-md' : 'is-sm';

  // 4-plane pointer + scroll parallax on the stage tile (disabled for reduced motion / touch).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduced) {
      stage?.style.setProperty('--mx', '0');
      stage?.style.setProperty('--my', '0');
      stage?.style.setProperty('--rx', '0deg');
      stage?.style.setProperty('--ry', '0deg');
      stage?.style.setProperty('--sy', '0px');
      return undefined;
    }
    const fine = window.matchMedia('(pointer: fine)').matches;
    let rafMove = 0;
    let rafScroll = 0;

    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      cancelAnimationFrame(rafMove);
      rafMove = requestAnimationFrame(() => {
        stage.style.setProperty('--mx', nx.toFixed(3));
        stage.style.setProperty('--my', ny.toFixed(3));
        stage.style.setProperty('--ry', (nx * 5).toFixed(2) + 'deg');
        stage.style.setProperty('--rx', (-ny * 4).toFixed(2) + 'deg');
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(rafMove);
      stage.style.setProperty('--mx', '0');
      stage.style.setProperty('--my', '0');
      stage.style.setProperty('--rx', '0deg');
      stage.style.setProperty('--ry', '0deg');
    };
    const onScroll = () => {
      cancelAnimationFrame(rafScroll);
      rafScroll = requestAnimationFrame(() => {
        const r = stage.getBoundingClientRect();
        const total = r.height + window.innerHeight;
        const p = Math.max(0, Math.min(1, (window.innerHeight - r.top) / total));
        stage.style.setProperty('--sy', ((p - 0.5) * -34).toFixed(1) + 'px');
      });
    };

    if (fine) {
      stage.addEventListener('pointermove', onMove);
      stage.addEventListener('pointerleave', onLeave);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(rafMove);
      cancelAnimationFrame(rafScroll);
      if (fine) {
        stage.removeEventListener('pointermove', onMove);
        stage.removeEventListener('pointerleave', onLeave);
      }
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  return (
    <section className="hero" id="top" aria-label="Cinder Press — introduction">
      <div className="bento">
        {/* Tile 1 — 4-plane 3D stage */}
        <article
          className="tile tile--stage"
          ref={stageRef}
          data-parallax={reduced ? 'reduced' : 'on'}
          data-testid="hero-stage"
        >
          <div className="stage__scene">
            <div className="stage__plane stage__plane--photo">
              <img
                src={IMAGES.heroRoller}
                alt="A printer's hand inking the roller of a vintage letterpress machine"
                width="1500"
                height="1000"
                draggable="false"
                fetchpriority="high"
              />
            </div>
            <div className="stage__plane stage__plane--atmos" aria-hidden="true">
              <span className="stage__halftone" />
              <span className="stage__glow" />
              <span className="stage__reg stage__reg--tl" />
              <span className="stage__reg stage__reg--br" />
            </div>
            <div className="stage__plane stage__plane--copy">
              <p className="stage__kicker">
                <span className="dot" aria-hidden="true" />
                EST. 1968 · MABGATE MILLS, LEEDS
              </p>
              <h1 className="stage__title">
                <span className="stage__word">CINDER</span>
                <span className="stage__word">PRESS</span>
                <em className="stage__em">cast in violet.</em>
              </h1>
              <p className="stage__lede">
                Original typefaces cut in brass, set by hand and pressed in violet — a small
                foundry on the second floor of Mabgate Mills.
              </p>
              <div className="stage__cta">
                <a className="btn btn--primary" href="#plates" data-testid="hero-cta-plates">
                  Open the specimen book <ArrowDown />
                </a>
                <a className="btn btn--ghost" href="#visit" data-testid="hero-cta-visit">
                  Visit the pressroom <ArrowRight />
                </a>
              </div>
              <p className="stage__meta">
                <span>12 cuts</span>
                <span>6 plates</span>
                <span>Ed. 60–200</span>
              </p>
            </div>
            <div className="stage__plane stage__plane--cut">
              <img
                src={heroBlockCut}
                alt="Vintage brass letterpress block stamped with the numerals 96"
                width="760"
                height="590"
                draggable="false"
                data-testid="hero-cutout"
              />
            </div>
            <span className="stage__cut-tag" aria-hidden="true">
              L4 · BRASS MASTER — NO. 96
            </span>
          </div>
        </article>

        {/* Tile 2 — photo tile: sorts */}
        <a className="tile tile--photo tile--sorts" href="#plates" aria-label="See the specimen book — metal sorts">
          <img
            src={IMAGES.sortsLetters}
            alt="Close-up of vintage metal type sorts arranged in rows"
            width="900"
            height="1200"
            draggable="false"
          />
          <span className="tile__shade" aria-hidden="true" />
          <span className="tile__top">
            <span className="tag">FROM THE CASE</span>
            <span className="tile__arrow" aria-hidden="true">
              <ArrowUpRight size={14} />
            </span>
          </span>
          <span className="tile__bottom">
            <span className="tile__kicker">PL. 00 · METAL SORTS</span>
            <span className="tile__title">Sixty-two sorts, inked nightly</span>
          </span>
        </a>

        {/* Tile 3 — live violet type specimen */}
        <article className="tile tile--specimen" aria-label="Live type specimen — Cinder Grotesk No. 96">
          <span className="specimen__dots" aria-hidden="true" />
          <div className="specimen__top">
            <span className="tag tag--on-violet">SPECIMEN · LIVE</span>
            <span className="specimen__no">NO. 96</span>
          </div>
          <div className={`specimen__glyphs ${sizeClass}`} aria-live="polite" data-testid="specimen-glyphs">
            {glyphs}
          </div>
          <div className="specimen__bottom">
            <div className="specimen__meta">
              <em>Cinder Grotesk</em>
              <span>12 cuts / 6 weights</span>
            </div>
            <label className="specimen__field">
              <span className="sr-only">Type a word to preview in Cinder Grotesk</span>
              <input
                type="text"
                maxLength={10}
                value={word}
                onChange={(e) => setWord(e.target.value)}
                placeholder="Type your own word…"
                spellCheck="false"
                autoComplete="off"
                data-testid="specimen-input"
              />
              <span className="specimen__field-arrow" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </label>
          </div>
        </article>

        {/* Tile 4 — photo tile: pressroom */}
        <article className="tile tile--photo tile--press">
          <img
            src={IMAGES.pressHands}
            alt="Hands guiding a printed sheet through a letterpress machine"
            width="1000"
            height="667"
            loading="lazy"
            draggable="false"
          />
          <span className="tile__shade" aria-hidden="true" />
          <span className="tile__top">
            <span className="tag">PL. 00 — PRESSROOM</span>
          </span>
          <span className="tile__bottom">
            <span className="tile__kicker">HEIDELBERG · THU–SAT</span>
            <span className="tile__title">Hand-fed, sheet by sheet</span>
          </span>
        </article>

        {/* Tile 5 — visit / studio */}
        <article className="tile tile--photo tile--visit" id="visit">
          <img
            src={IMAGES.studioManPress}
            alt="A printer in an apron working at a press in the Cinder Press studio"
            width="1400"
            height="933"
            loading="lazy"
            draggable="false"
          />
          <span className="tile__shade tile__shade--visit" aria-hidden="true" />
          <div className="visit__copy">
            <span className="tag">VISIT</span>
            <h2 className="visit__title">
              Unit 4, Mabgate Mills,
              <br />
              Leeds LS9 7DR
            </h2>
            <p className="visit__meta">Open Thu–Sat · 11:00–17:00 · Press tours on the hour</p>
            <button
              className="btn btn--ghost btn--sm"
              type="button"
              onClick={onOpenVisit}
              data-testid="visit-cta"
            >
              Plan a visit <ArrowUpRight size={14} />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
