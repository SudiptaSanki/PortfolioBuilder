import { useEffect, useRef } from 'react';
import { WORKSHOP_PHOTO, CRAFT_NOTES, BRAND } from '../data/content.js';
import trainCutout from '../assets/train-cutout.webp';
import { Star } from './Icons.jsx';

export default function Showcase({ reduced }) {
  const stageRef = useRef(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || reduced) return undefined;
    let raf = 0;
    const apply = (mx, my) => {
      el.style.setProperty('--mx', mx.toFixed(3));
      el.style.setProperty('--my', my.toFixed(3));
    };
    apply(0, 0);
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
        const my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        apply(mx, my);
      });
    };
    const onLeave = () => apply(0, 0);
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return undefined;
    const el = stageRef.current;
    if (!el) return undefined;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const mid = r.top + r.height / 2 - vh / 2;
        const p = Math.max(-1, Math.min(1, mid / vh));
        el.style.setProperty('--sy', p.toFixed(3));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section id="atelier" className="showcase section-pad" aria-labelledby="atelier-title">
      <div className="container">
        <header className="section-head">
          <p className="section-kicker">
            <Star /> From the bench
          </p>
          <h2 className="section-title" id="atelier-title">
            Carved, felted, flocked — <span>and nothing in a hurry.</span>
          </h2>
          <p className="section-lede">
            Three benches, four pairs of hands and a wood stove that eats a wheelbarrow of logs a week. Everything
            that leaves {BRAND.name} crosses the same bench first: the one nearest the window, where the light is best.
          </p>
        </header>

        <figure className="atelier-stage" ref={stageRef}>
          <img
            className="atelier-photo"
            src={WORKSHOP_PHOTO}
            alt="A workbench of hand tools and curled wood shavings in the Noël and Pine workshop"
            loading="lazy"
            width="1600"
            height="1067"
          />
          <div className="atelier-veil" aria-hidden="true" />
          <figcaption className="atelier-cap">
            <span className="atelier-cap-tag">No. 04 · Pull-along train</span>
            <span className="atelier-cap-name">Curved on the bandsaw, finished with beeswax.</span>
          </figcaption>
          <img
            className="atelier-cutout"
            src={trainCutout}
            alt="A hand-turned wooden pull-along toy train in beech and maple, cut out on a transparent background"
            loading="lazy"
            width="477"
            height="1100"
          />
          <div className="atelier-ground" aria-hidden="true" />
        </figure>

        <div className="craft-notes">
          {CRAFT_NOTES.map((n) => (
            <article key={n.title} className="craft-note">
              <h3>{n.title}</h3>
              <p>{n.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
