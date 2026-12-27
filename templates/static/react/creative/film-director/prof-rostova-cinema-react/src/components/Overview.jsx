import { useState } from 'react';
import Hero from './Hero.jsx';
import Ticker from './Ticker.jsx';
import GradeSeam from './GradeSeam.jsx';
import { SCREENINGS, FILMS, PHOTOS, photo } from '../data/content.js';
import { useAudio } from '../hooks/useAudio.jsx';
import { ArrowRight, ArrowUpRight, ChevronDown, ClockIcon, PinIcon, MailIcon } from './Icons.jsx';

const FACTS = [
  { icon: 'pin', k: 'Office', v: 'Screen Arts Wing, Room F3.08 — the Cutting Room' },
  { icon: 'clock', k: 'Critique hours', v: 'Tue & Thu · 14:00–16:00' },
  { icon: 'pin', k: 'Grade suite', v: 'Grading Theatre B2, basement level' },
  { icon: 'mail', k: 'Email', v: 'e.rostova@lumen.example' },
  { icon: 'clock', k: 'At Lumen since', v: '2017 — Lecturer in Cinematography' },
  { icon: 'pin', k: 'Doctorate', v: 'PhD, FAMU Prague · 2013' }
];

function FactIcon({ name }) {
  if (name === 'clock') return <ClockIcon size={15} />;
  if (name === 'mail') return <MailIcon size={15} />;
  return <PinIcon size={15} />;
}

function Ledger({ play }) {
  const [openRows, setOpenRows] = useState(() => new Set(['W01']));
  const allOpen = openRows.size === SCREENINGS.length;

  const toggle = (week) => {
    setOpenRows((prev) => {
      const next = new Set(prev);
      if (next.has(week)) next.delete(week);
      else next.add(week);
      return next;
    });
    play('ping');
  };
  const expandAll = () => { setOpenRows(new Set(SCREENINGS.map((l) => l.week))); play('clack'); };
  const collapseAll = () => { setOpenRows(new Set()); play('clack'); };

  return (
    <section className="sec sec--ice ledger" id="ledger" aria-labelledby="ledger-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker kicker--light">03 / Semester screening ledger</span>
          <h2 className="sec-title" id="ledger-title">Autumn 2026 —<br /><em>thirteen Thursdays.</em></h2>
          <p className="sec-lede">
            CN-201 core screenings · Thursdays 18:30, Screening Room 1. Expand any row for the note and the session
            material; one row per teaching week, including the reading week. 35mm and 16mm prints come from the Lumen archive.
          </p>
        </div>

        <div className="ledger-meta">
          <div className="ledger-meta__chips">
            <span className="chip chip--ice">13 sessions</span>
            <span className="chip chip--ice">7 screenings</span>
            <span className="chip chip--ice">1 guest</span>
            <span className="chip chip--ice">1 reading week</span>
          </div>
          <div className="ledger-meta__btns">
            <button type="button" className="link-arrow link-arrow--plain" onClick={expandAll} disabled={allOpen}>Expand all</button>
            <button type="button" className="link-arrow link-arrow--plain" onClick={collapseAll} disabled={openRows.size === 0}>Collapse all</button>
          </div>
        </div>

        <ol className="ledger-list" id="ledger-list">
          {SCREENINGS.map((l, i) => {
            const open = openRows.has(l.week);
            const recess = l.format === 'Recess';
            return (
              <li key={l.week} className={`ledger-row${open ? ' is-open' : ''}${recess ? ' is-recess' : ''}`} data-week={l.week}>
                <button
                  type="button"
                  className="ledger-btn"
                  aria-expanded={open}
                  aria-controls={`scr-${i}`}
                  onClick={() => toggle(l.week)}
                >
                  <span className="ledger-week">{l.week}</span>
                  <span className="ledger-date">{l.date}</span>
                  <span className="ledger-topic">{l.topic}</span>
                  <span className={`ledger-format ledger-format--${l.format.toLowerCase().replace(/\s+/g, '-')}`}>{l.format}</span>
                  <span className="ledger-chev" aria-hidden="true"><ChevronDown size={15} /></span>
                </button>
                <div className="ledger-body" id={`scr-${i}`} hidden={!open}>
                  <p>{l.abstract}</p>
                  <div className="ledger-tags">
                    {l.tags.map((t) => <span key={t} className="chip chip--ice">{t}</span>)}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="ledger-foot">
          Looking for the seminar behind the ledger? <a href="#/seminars">CN-201 The Anamorphic Frame is in the catalogue <ArrowUpRight size={13} /></a>
        </p>
      </div>
    </section>
  );
}

export default function Overview({ onScrollTo }) {
  const { play } = useAudio();

  return (
    <div className="view view--overview">
      <Hero onScrollTo={onScrollTo} />
      <Ticker />

      {/* ------------------------------------------------ 01 · The chair (ice) */}
      <section className="sec sec--ice about" id="about" aria-labelledby="about-title">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker kicker--light">01 / The chair</span>
            <h2 className="sec-title" id="about-title">I teach students to see light<br /><em>before they touch a camera.</em></h2>
          </div>

          <div className="about__grid">
            <div className="about__copy">
              <p className="about__lead">
                Elena Rostova has spent twenty years asking one question of every frame: where is the light coming
                from, and what does it want to say?
              </p>
              <p>
                She joined Lumen Academy of Film &amp; Media in 2017 to found the anamorphic strand and now lectures
                in cinematography and documentary practice. Her work follows the seam between tungsten and daylight —
                sodium streets and hard keys, window portraits and the long observational take, and the quiet ethics
                of pointing a lens at someone in their own room.
              </p>
              <p>
                In the classroom that becomes twelve seminars, a thirteen-week screening ledger on real 35mm and 16mm
                prints, and a rule she repeats in week one: <b>a grade is a decision, not a filter.</b> Bring a
                still, bring a meter reading, and expect to be asked which window lit the face.
              </p>
              <blockquote className="pullquote">
                “The audience never notices the key light — they only notice whether they believe the room.”
                <cite>— Dr. Elena Rostova, CN-201 seminar 01</cite>
              </blockquote>
            </div>

            <aside className="about__side" aria-label="Facts and photograph">
              <figure className="photo-frame filmstrip">
                <img
                  src={photo('lectureHall', 1200)}
                  alt={PHOTOS.lectureHall.alt}
                  width="1400"
                  height="934"
                  loading="lazy"
                  decoding="async"
                  data-photo="lectureHall"
                />
                <figcaption>CN-201, Week 09 — reading a tungsten night exterior. <span>Lecture hall 2</span></figcaption>
              </figure>
              <dl className="facts">
                {FACTS.map((f) => (
                  <div key={f.k} className="fact">
                    <dt><FactIcon name={f.icon} /> {f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 02 · Grade seam compare (dark) */}
      <section className="sec sec--dark compare" id="compare" aria-labelledby="compare-title">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker kicker--dark">02 / Tungsten ↔ anamorphic cyan</span>
            <h2 className="sec-title" id="compare-title">One negative.<br /><em>Drag the colour seam.</em></h2>
            <p className="sec-lede">
              A single photograph of a 2× anamorphic lens, graded twice. Left of the Voronoi crack: tungsten 3200K, amber soft-light
              and a warm halation bloom. Right of it: anamorphic cyan 5600K, teal shadow tint and cyan bloom. Move
              the jagged seam across the frame and read the colour temperature, halation and print contrast as they change.
            </p>
          </div>

          <GradeSeam />

          <div className="compare-notes">
            <div className="compare-note">
              <span className="compare-note__no">A</span>
              <p><b>Tungsten 3200K.</b> Sodium streetlights, a bare bulb and skin that stays amber: the night exterior of “Tram No. 9” lives at 3200K, where shadows stay warm and the frame feels lit from within.</p>
            </div>
            <div className="compare-note">
              <span className="compare-note__no">B</span>
              <p><b>Anamorphic cyan 5600K.</b> Daylight balance, teal shadows and a halation that blooms around every practical: the cool, oval-bokeh look of the documentary interviews shot through a window.</p>
            </div>
            <div className="compare-note">
              <span className="compare-note__no">C</span>
              <p><b>The seam is a decision.</b> Most films live in the split: warm skin, cool background. The Grade Lab is where that decision gets tested — shutter, T-stop, stock and grain, live.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 03 · Screening ledger (ice) */}
      <Ledger play={play} />

      {/* ------------------------------------------------ 04 · Selected films (dark) */}
      <section className="sec sec--dark films" id="films" aria-labelledby="films-title">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker kicker--dark">04 / Selected films &amp; festival notes</span>
            <h2 className="sec-title" id="films-title">Negative first,<br /><em>then the print.</em></h2>
            <p className="sec-lede">Three recent films from the Lumen stage — the ones this term’s seminars keep circling back to.</p>
          </div>

          <div className="films-grid">
            {FILMS.map((p) => (
              <article key={p.title} className="film-card">
                <div className="film-card__media">
                  <img src={photo(p.photo, 900)} alt={PHOTOS[p.photo].alt} width="900" height="600" loading="lazy" decoding="async" data-photo={p.photo} />
                  <span className="film-card__badge">{p.badge}</span>
                </div>
                <div className="film-card__body">
                  <div className="film-card__meta">
                    <span className="film-venue">{p.venue}</span>
                    <span className="film-dot" aria-hidden="true">·</span>
                    <span>2024–2026</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p className="film-authors">{p.authors}</p>
                  <p className="film-abstract">{p.abstract}</p>
                  <div className="film-card__tags">
                    <span className="chip chip--dark">Stills · press kit</span>
                    <span className="chip chip--dark">2.39 master</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="films-foot">
            Press kits and screening notes are shared in the ledger and reading sets — bring a question to critique hours.
            <a href="#/screenings">Book a critique slot <ArrowRight size={13} /></a>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ Closing CTA band */}
      <section className="cta-band" aria-labelledby="cta-title">
        <img className="cta-band__bg" src={photo('neonPlenio', 1600)} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className="cta-band__veil" aria-hidden="true" />
        <div className="wrap cta-band__in">
          <p className="kicker kicker--dark">Room F3.08, Screen Arts Wing</p>
          <h2 id="cta-title">Bring a reel.<br /><em>Leave with a lighting plan.</em></h2>
          <p className="cta-band__lede">Critique hours are open to every Lumen student — enrolled in a seminar or just curious about the Grade Lab.</p>
          <div className="cta-band__btns">
            <a className="btn btn--primary" href="#/screenings" onClick={() => play('nav')}>Book a critique <ArrowRight size={14} /></a>
            <a className="btn btn--ghost" href="#/seminars" onClick={() => play('nav')}>Browse the 12 seminars</a>
            <a className="btn btn--ghost" href="#/grade-lab" onClick={() => play('nav')}>Open the Grade Lab</a>
          </div>
        </div>
      </section>
    </div>
  );
}
