import { STUDIO_PHOTO, TEAM } from '../data/content.js';

export default function StudioTeam() {
  return (
    <section id="studio" className="section studio" aria-labelledby="studio-title">
      <div className="section-head" data-reveal>
        <div className="section-head-left">
          <p className="eyebrow">
            <span className="eyebrow-num">05</span> STUDIO &amp; TEAM
          </p>
          <h2 className="section-title" id="studio-title">
            Nine people, two hubs,
            <br />
            one <em>specific taste.</em>
          </h2>
        </div>
        <div className="section-head-right">
          <p className="section-lead">
            Small on purpose. Four leads steer the craft, five more designers, engineers and composers join
            them across Kyoto and Lisbon. Nobody hides behind a pipeline.
          </p>
        </div>
      </div>

      <div className="studio-story" data-reveal>
        <div className="studio-story-copy">
          <p className="studio-story-lead">
            Aiko and Rafael started Nyx &amp; Voxel in 2019 with one rule: <em>build the place before the
            pitch.</em> Every project still begins as a paper diorama on Aiko’s desk and a one-page
            simulation sketch from Rafael’s notebook.
          </p>
          <p>
            That habit kept us honest through four releases. It also shaped how we partner — publishers get
            a vertical slice before a deck, and brands get a playable world before a moodboard. We work in
            eight-to-twelve week blocks, show the build every Friday, and ship with the same small crew that
            started it.
          </p>
          <div className="studio-facts">
            <div>
              <strong>2019</strong>
              <span>Founded in Kyoto</span>
            </div>
            <div>
              <strong>09</strong>
              <span>Craftspeople across 6 time zones</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Studios: Kyoto &amp; Lisbon</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>In-house art, code &amp; audio</span>
            </div>
          </div>
        </div>

        <figure className="studio-photo" data-reveal>
          <div className="studio-photo-frame">
            <img
              src={STUDIO_PHOTO.src}
              alt={STUDIO_PHOTO.alt}
              width="1400"
              height="934"
              loading="lazy"
              decoding="async"
            />
            <div className="studio-photo-scan" aria-hidden="true" />
            <span className="studio-photo-badge">EST. 2019 · KYOTO</span>
          </div>
          <figcaption>
            <span>STUDIO FLOOR // 02:14 AM</span>
            <span>PLAYTEST BUILD 0.9.4</span>
          </figcaption>
        </figure>
      </div>

      <div className="team-grid">
        {TEAM.map((m, i) => (
          <article
            key={m.id}
            className={`team-card team-card-${i % 2 ? 'offset' : 'flush'}`}
            data-team-card={m.id}
            data-reveal
            style={{ '--i': i }}
          >
            <div className="team-photo-wrap" data-cursor-label="MEET">
              <img
                src={m.img}
                alt={m.imgAlt}
                width="900"
                height="1200"
                loading="lazy"
                decoding="async"
              />
              <span className="team-index">0{i + 1}</span>
              <span className="team-city">{m.city.toUpperCase()}</span>
              <div className="team-quote">
                <span aria-hidden="true">“</span>
                {m.quote}
              </div>
            </div>
            <div className="team-info">
              <h3>{m.name}</h3>
              <p className="team-role">{m.role}</p>
              <p className="team-bio">{m.bio}</p>
              <div className="team-tags">
                {m.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              <p className="team-now">
                <span className="team-now-dot" aria-hidden="true" />
                NOW // {m.now}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
