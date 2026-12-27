import { useState } from 'react';
import Hero from './Hero.jsx';
import Ticker from './Ticker.jsx';
import VoronoiCompare from './VoronoiCompare.jsx';
import { LECTURES, PAPERS, PHOTOS, photo } from '../data/content.js';
import { useAudio } from '../hooks/useAudio.jsx';
import { ArrowRight, ArrowUpRight, ArrowDown, ChevronDown, CalendarIcon, ClockIcon, PinIcon, MailIcon } from './Icons.jsx';

const FACTS = [
  { icon: 'pin', k: 'Office', v: 'Building C, Room 4.12 — Systems Wing' },
  { icon: 'clock', k: 'Office hours', v: 'Tue & Thu · 14:00–16:00' },
  { icon: 'pin', k: 'Lab', v: 'Nordhavn Systems Lab, Room C2.08' },
  { icon: 'mail', k: 'Email', v: 'h.solberg@nit.example' },
  { icon: 'clock', k: 'At NIT since', v: '2016 — Chair of Distributed Systems' },
  { icon: 'pin', k: 'Doctorate', v: 'PhD, ETH Zürich · 2014' }
];

function FactIcon({ name }) {
  if (name === 'clock') return <ClockIcon size={15} />;
  if (name === 'mail') return <MailIcon size={15} />;
  return <PinIcon size={15} />;
}

function Ledger({ play }) {
  const [openRows, setOpenRows] = useState(() => new Set(['W01']));
  const allOpen = openRows.size === LECTURES.length;

  const toggle = (week) => {
    setOpenRows((prev) => {
      const next = new Set(prev);
      if (next.has(week)) next.delete(week);
      else next.add(week);
      return next;
    });
    play('ping');
  };
  const expandAll = () => { setOpenRows(new Set(LECTURES.map((l) => l.week))); play('clack'); };
  const collapseAll = () => { setOpenRows(new Set()); play('clack'); };

  return (
    <section className="sec sec--ice ledger" id="ledger" aria-labelledby="ledger-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker kicker--light">03 / Lecture ledger</span>
          <h2 className="sec-title" id="ledger-title">Autumn 2026 —<br /><em>thirteen Wednesdays.</em></h2>
          <p className="sec-lede">
            CS-411 Distributed Systems · Wed 09:15–12:00, Lecture hall 2. Expand any row for the abstract and
            the session materials; one row per teaching week, including the reading week.
          </p>
        </div>

        <div className="ledger-meta">
          <div className="ledger-meta__chips">
            <span className="chip chip--ice">13 sessions</span>
            <span className="chip chip--ice">3 labs</span>
            <span className="chip chip--ice">1 guest lecture</span>
            <span className="chip chip--ice">1 reading week</span>
          </div>
          <div className="ledger-meta__btns">
            <button type="button" className="link-arrow link-arrow--plain" onClick={expandAll} disabled={allOpen}>Expand all</button>
            <button type="button" className="link-arrow link-arrow--plain" onClick={collapseAll} disabled={openRows.size === 0}>Collapse all</button>
          </div>
        </div>

        <ol className="ledger-list" id="lecture-list">
          {LECTURES.map((l, i) => {
            const open = openRows.has(l.week);
            const recess = l.format === 'Recess';
            return (
              <li key={l.week} className={`ledger-row${open ? ' is-open' : ''}${recess ? ' is-recess' : ''}`} data-week={l.week}>
                <button
                  type="button"
                  className="ledger-btn"
                  aria-expanded={open}
                  aria-controls={`lec-${i}`}
                  onClick={() => toggle(l.week)}
                >
                  <span className="ledger-week">{l.week}</span>
                  <span className="ledger-date">{l.date}</span>
                  <span className="ledger-topic">{l.topic}</span>
                  <span className={`ledger-format ledger-format--${l.format.toLowerCase().replace(/\s+/g, '-')}`}>{l.format}</span>
                  <span className="ledger-chev" aria-hidden="true"><ChevronDown size={15} /></span>
                </button>
                <div className="ledger-body" id={`lec-${i}`} hidden={!open}>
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
          Looking for the module behind the ledger? <a href="#/courses">CS-411 Distributed Systems is in the catalogue <ArrowUpRight size={13} /></a>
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
            <h2 className="sec-title" id="about-title">I teach machines to agree<br /><em>— and students to doubt.</em></h2>
          </div>

          <div className="about__grid">
            <div className="about__copy">
              <p className="about__lead">
                Henrik Solberg has spent eighteen years asking one question: how can a handful of ordinary,
                forgetful computers behave like one dependable system?
              </p>
              <p>
                He joined Nordhavn Institute of Technology in 2016 to found the Systems Lab, and now chairs the
                Distributed Systems group. His research follows the seams — consensus protocols under clock skew,
                quorum behaviour at the edge, and the long tail that shows up the moment a network is honest about
                its queues.
              </p>
              <p>
                In the classroom that work becomes twelve modules, a paper Raft implementation every autumn, and a
                rule he repeats in week one: <b>a distributed system is a system where a computer you didn’t know
                existed can ruin your afternoon.</b> Bring a pen, bring a trace, and expect to be asked which node
                was wrong.
              </p>
              <blockquote className="pullquote">
                “The interesting bug is never in the code you read. It is in the clock you assumed.”
                <cite>— Dr. Henrik Solberg, CS-411 lecture 01</cite>
              </blockquote>
            </div>

            <aside className="about__side" aria-label="Facts and photograph">
              <figure className="photo-frame">
                <img
                  src={photo('lectureHall', 1200)}
                  alt={PHOTOS.lectureHall.alt}
                  width="1400"
                  height="934"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>CS-411, Week 09 — replication without tears. <span>Lecture hall 2</span></figcaption>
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

      {/* ------------------------------------------------ 02 · Voronoi compare (dark) */}
      <section className="sec sec--dark compare" id="compare" aria-labelledby="compare-title">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker kicker--dark">02 / Monolith → distributed</span>
            <h2 className="sec-title" id="compare-title">Cracks in the monolith.<br /><em>Drag the seam.</em></h2>
            <p className="sec-lede">
              One node is easy to reason about until it isn’t. Move the jagged seam across the field to trade a
              single cracked monolith — one queue, one spike, one blast radius — for a five-node quorum of
              Voronoi cells and three steady replica traces.
            </p>
          </div>

          <VoronoiCompare />

          <div className="compare-notes">
            <div className="compare-note">
              <span className="compare-note__no">A</span>
              <p><b>The monolith.</b> One primary serves every request. Its trace is calm for sixty samples, then one queue fills and p99 climbs past 400 ms while availability quietly falls to 99.91%.</p>
            </div>
            <div className="compare-note">
              <span className="compare-note__no">B</span>
              <p><b>The quorum.</b> Five nodes, three of them needed to commit. Latency stays near 38 ms at the 99th percentile and the cluster tolerates two nodes — or a leader — going silent.</p>
            </div>
            <div className="compare-note">
              <span className="compare-note__no">C</span>
              <p><b>The seam is a decision.</b> Most systems live somewhere in the middle: split the read path, keep the write path whole. The simulator in the Systems Lab is where that decision gets tested.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 03 · Lecture ledger (ice) */}
      <Ledger play={play} />

      {/* ------------------------------------------------ 04 · Selected papers (dark) */}
      <section className="sec sec--dark papers" id="papers" aria-labelledby="papers-title">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker kicker--dark">04 / Selected papers</span>
            <h2 className="sec-title" id="papers-title">Proof, then postmortem.</h2>
            <p className="sec-lede">Three recent results from the Nordhavn Systems Lab — the ones this term’s modules keep circling back to.</p>
          </div>

          <div className="papers-grid">
            {PAPERS.map((p) => (
              <article key={p.title} className="paper-card">
                <div className="paper-card__media">
                  <img src={photo(p.photo, 900)} alt={PHOTOS[p.photo].alt} width="900" height="600" loading="lazy" decoding="async" />
                  <span className="paper-card__badge">{p.badge}</span>
                </div>
                <div className="paper-card__body">
                  <div className="paper-card__meta">
                    <span className="paper-venue">{p.venue}</span>
                    <span className="paper-dot" aria-hidden="true">·</span>
                    <span>2024–2026</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p className="paper-authors">{p.authors}</p>
                  <p className="paper-abstract">{p.abstract}</p>
                  <div className="paper-card__tags">
                    <span className="chip chip--dark">PDF · 1.2 MB</span>
                    <span className="chip chip--dark">Artifact · open</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="papers-foot">
            Preprints and artifacts are shared with students in the lecture ledger and reading sets — bring a question to office hours.
            <a href="#/office-hours">Book a slot <ArrowRight size={13} /></a>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ Closing CTA band */}
      <section className="cta-band" aria-labelledby="cta-title">
        <img className="cta-band__bg" src={photo('fiberGreen', 1600)} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className="cta-band__veil" aria-hidden="true" />
        <div className="wrap cta-band__in">
          <p className="kicker kicker--dark">Room C4.12, Systems Wing</p>
          <h2 id="cta-title">Bring a question.<br /><em>Leave with a smaller one.</em></h2>
          <p className="cta-band__lede">Office hours are open to every NIT student — enrolled in CS-411 or just curious about the lab.</p>
          <div className="cta-band__btns">
            <a className="btn btn--primary" href="#/office-hours" onClick={() => play('nav')}>Book office hours <ArrowRight size={14} /></a>
            <a className="btn btn--ghost" href="#/courses" onClick={() => play('nav')}>Browse the 12 modules</a>
            <a className="btn btn--ghost" href="#/lab" onClick={() => play('nav')}>Open the Systems Lab</a>
          </div>
        </div>
      </section>
    </div>
  );
}
