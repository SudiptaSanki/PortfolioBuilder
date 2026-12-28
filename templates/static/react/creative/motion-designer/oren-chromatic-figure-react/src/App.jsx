import { useCallback, useEffect, useState } from 'react';
import FigureStage from './components/FigureStage.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';
import BriefForm from './components/BriefForm.jsx';
import useReducedMotion from './hooks/useReducedMotion.js';
import { CAPABILITIES, CHAPTERS, FACTS, PROFILE, PROJECTS } from './data/site.js';

export default function App() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [projectIndex, setProjectIndex] = useState(null);

  // Boot flag: wait for fonts + the WebGL stage (or its fallback) before revealing.
  useEffect(() => {
    let cancelled = false;
    let tries = 0;
    let timer = 0;
    const check = () => {
      if (cancelled) return;
      const canvas = document.querySelector('.figure-stage__canvas');
      const stageReady = canvas && canvas.dataset.ready === '1';
      tries += 1;
      if ((stageReady && document.fonts && document.fonts.status === 'loaded') || tries > 90) {
        window.requestAnimationFrame(() => {
          if (!cancelled) setReady(true);
        });
        return;
      }
      timer = window.setTimeout(check, 80);
    };
    check();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // Reveal on scroll. Skipped entirely for reduced motion.
  useEffect(() => {
    if (!ready || reduced) return undefined;
    const root = document.documentElement;
    root.classList.add('can-reveal');
    const items = Array.from(document.querySelectorAll('[data-reveal]'));
    const revealed = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !revealed.has(entry.target)) {
            revealed.add(entry.target);
            entry.target.classList.add('is-in');
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    items.forEach((el) => io.observe(el));
    // Anything already on screen when the observer starts reveals at once.
    window.requestAnimationFrame(() => {
      for (const el of items) {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0 && !revealed.has(el)) {
          revealed.add(el);
          el.classList.add('is-in');
        }
      }
    });
    return () => {
      io.disconnect();
      root.classList.remove('can-reveal');
    };
  }, [ready, reduced]);

  const openProject = useCallback((i) => setProjectIndex(i), []);
  const closeProject = useCallback(() => setProjectIndex(null), []);
  const nextProject = useCallback(() => setProjectIndex((i) => (i === null ? 0 : (i + 1) % PROJECTS.length)), []);

  return (
    <div className="app" data-ready={ready ? '1' : '0'} data-reduced={reduced ? '1' : '0'}>
      <a className="skip-link" href="#work">
        Skip to work
      </a>

      <SiteHeader />
      <FigureStage />

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__copy">
            <h1 className="hero__title" id="hero-title">
              Motion is
              <br />
              a material
            </h1>
            <p className="hero__lede">
              Oren Halvorsen is a creative director and motion architect in Bergen. He makes film titles, moving identities and interactive screens.
            </p>
          </div>
          <a className="hero__cue" href="#manifesto" aria-label="Scroll to the approach">
            <span>Scroll</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <section className="manifesto" id="manifesto" aria-label="Approach">
          {CHAPTERS.map((ch) => (
            <article className="chapter" data-chapter={ch.id} key={ch.id}>
              <div className="chapter__body" data-reveal>
                <h2 className="chapter__title">{ch.title}</h2>
                <p className="chapter__text">{ch.body}</p>
              </div>
            </article>
          ))}
        </section>

        <div className="ledger-wrap">
          <section className="work" id="work" aria-labelledby="work-title">
            <header className="section-head" data-reveal>
              <h2 className="section-head__title" id="work-title">
                Selected work
              </h2>
              <p className="section-head__note">Six commissions, 2023 to 2026</p>
            </header>

            <ol className="worklist">
              {PROJECTS.map((p, i) => (
                <li key={p.id} data-reveal style={{ '--d': `${i * 55}ms` }}>
                  <button
                    type="button"
                    className="workrow"
                    onClick={() => openProject(i)}
                    aria-haspopup="dialog"
                    data-testid={`workrow-${p.title.split(' ')[0].toLowerCase()}`}
                  >
                    <span className="workrow__title" data-text={p.title}>
                      {p.title}
                    </span>
                    <span className="workrow__disc">{p.discipline}</span>
                    <span className="workrow__year num">{p.year}</span>
                  </button>
                </li>
              ))}
            </ol>
          </section>

          <section className="about" id="about" aria-labelledby="about-title">
            <div className="about__copy" data-reveal>
              <h2 className="section-head__title" id="about-title">
                About
              </h2>
              <p className="about__lead">Oren Halvorsen is a creative director and motion architect based in Bergen, Norway.</p>
              <p>
                He works on film titles, identity systems that move, and real-time graphics for screens and installations. Before opening the studio in 2019 he made broadcast packages and title sequences for clients in Oslo and London.
              </p>
              <p>
                Most projects start with him alone, setting type and writing the shader. Sound, production and finishing come from the same handful of collaborators he has worked with for years. Commissions have screened at Nordic festivals, hung in museums in Vestland, and run at a radio station in a converted boathouse.
              </p>
            </div>

            <div className="about__side" data-reveal style={{ '--d': '120ms' }}>
              <h3 className="about__sub">Capabilities</h3>
              <ul className="caps">
                {CAPABILITIES.map((c) => (
                  <li key={c.name}>
                    <span className="caps__name">{c.name}</span>
                    <span className="caps__note">{c.note}</span>
                  </li>
                ))}
              </ul>

              <dl className="about__facts">
                {FACTS.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd className={k === 'Practising since' ? 'num' : undefined}>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="contact" id="contact" aria-labelledby="contact-heading">
            <div className="contact__intro" data-reveal>
              <h2 className="contact__title" id="contact-heading">
                Have something that needs to move?
              </h2>
              <p className="contact__text">
                Send a short brief or a rough idea. Fill in the form and it becomes a brief you can send from your own mail app.
              </p>
              <a className="contact__mail" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <p className="contact__avail">{PROFILE.availability}</p>
            </div>

            <div className="contact__form" data-reveal style={{ '--d': '100ms' }}>
              <BriefForm />
            </div>
          </section>

          <SiteFooter />
        </div>
      </main>

      <ProjectDialog
        project={projectIndex !== null ? PROJECTS[projectIndex] : null}
        open={projectIndex !== null}
        onClose={closeProject}
        onNext={nextProject}
      />
    </div>
  );
}
