import { CREDITS, STUDIO } from '../data/content.js';

export function CreditsBand() {
  return (
    <aside className="credits-band" aria-label="Selected clients">
      <span className="credits-label">Selected work for</span>
      <ul className="credits-list">
        {CREDITS.map((c) => (
          <li key={c.client}>{c.client}</li>
        ))}
      </ul>
    </aside>
  );
}

export default function StudioProfile() {
  return (
    <section id="studio" className="section dw-studio reveal" aria-labelledby="studio-title">
      <div className="studio-grid">
        <div className="studio-intro">
          <p className="kicker">The studio</p>
          <h2 id="studio-title">A one-room studio with a wide range of work.</h2>
          <p className="studio-quote">
            “Most briefs need a clear idea, not a bigger orchestra.”
          </p>
        </div>

        <div className="studio-body">
          <p>
            Driftwave Synth is the studio of {STUDIO.owner}, a sound designer and composer in Porto.
            Since {STUDIO.since} she has scored games and short films, designed station chimes and
            installation loops, and built the stem console on this page as a working demo of how the
            studio thinks about sound.
          </p>
          <p>
            The room holds one rack of analogue and modular gear, a prepared upright piano and a treated
            booth for foley and voice. Sessions run remotely with picture-locked review links, and every
            delivery includes stems, metadata and a cue sheet, so editors and game teams never have to
            ask twice for a file.
          </p>

          <dl className="facts">
            <div>
              <dt>Based</dt>
              <dd>{STUDIO.city} · remote worldwide</dd>
            </div>
            <div>
              <dt>Working since</dt>
              <dd>{STUDIO.since}</dd>
            </div>
            <div>
              <dt>Sessions</dt>
              <dd>Monday to Friday, Lisbon time</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>24-bit WAV, stems, cue sheet</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>English, Portuguese, Spanish</dd>
            </div>
            <div>
              <dt>Studio email</dt>
              <dd>
                <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
              </dd>
            </div>
          </dl>

          <h3 className="credits-title">Selected credits</h3>
          <ul className="credits-table">
            {CREDITS.map((c) => (
              <li key={c.client + c.year}>
                <span className="credit-year">{c.year}</span>
                <span className="credit-main">
                  <strong>{c.client}</strong>
                  <span>{c.project}</span>
                </span>
                <span className="credit-role">{c.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
