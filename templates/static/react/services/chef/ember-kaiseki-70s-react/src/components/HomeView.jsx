import { photo } from '../data/content.js';
import Hero from './Hero.jsx';
import CompareSeam from './CompareSeam.jsx';
import Ledger from './Ledger.jsx';
import { ArrowRight, ArrowUpRight } from './Icons.jsx';

function Ticker() {
  const items = [
    'Kishu binchōtan',
    '842°C hearth',
    '48-hour dashi',
    'House koji since 1974',
    'Twelve seats',
    'Nine courses',
    'One season at a time',
    'Nakagyō-ku, Kyoto'
  ];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((copy) => (
          <div className="ticker__run" key={copy}>
            {items.map((it) => (
              <span key={it}>
                {it} <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomeView({ onScrollTo }) {
  return (
    <>
      <Hero onScrollTo={onScrollTo} />
      <Ticker />

      {/* 02 — Manifesto / the house (Warm Rice Mist 30%) */}
      <section className="section section--rice manifesto" id="manifesto" aria-labelledby="manifesto-title">
        <div className="container">
          <div className="section-top reveal">
            <p className="kicker kicker--ink"><span>02</span> The house — Nakagyō-ku, Kyoto</p>
            <p className="section-top__index" aria-hidden="true">1974 — 2026</p>
          </div>

          <div className="manifesto-grid">
            <figure className="manifesto-photo reveal">
              <div className="frame frame--portrait">
                <img
                  src={photo('chef', 900)}
                  alt="A Japanese chef preparing noodles in a narrow, warmly lit kitchen."
                  width="1000"
                  height="1779"
                  loading="lazy"
                />
              </div>
              <figcaption>PL. 02 — CHEF KENJI TAKAHASHI AT THE HEARTH, 05:40</figcaption>
            </figure>

            <div className="manifesto-copy">
              <h2 className="h-serif reveal" id="manifesto-title">
                One fire, <em>one counter</em>, fifty-one winters of Kyoto cooking.
              </h2>
              <p className="lead reveal">
                Chef Kenji Takahashi apprenticed in the narrow kitchens of Pontochō from 1968, then opened
                Ember &amp; Kaiseki in the autumn of 1974 with one L-shaped hinoki counter and a sunken hearth.
              </p>
              <p className="reveal">
                Half a century later the room has not moved. The menu is still rewritten every fortnight around
                Kyoto’s micro-seasons, the dashi still begins the night before, and the binchōtan is still lit at
                four-thirty each morning. Every plate crosses the same counter it did in 1974.
              </p>
              <ul className="manifesto-list reveal">
                <li><b>04:30</b><span>Embers lit in the sunken hearth; dashi begins its cold infusion.</span></li>
                <li><b>12 seats</b><span>A single hinoki counter, cooked for and served by name.</span></li>
                <li><b>9 courses</b><span>Kaiseki written every fourteen days to the Kyoto season.</span></li>
                <li><b>Since 1974</b><span>House koji, cedar pantry and eight alumni counters across Kansai.</span></li>
              </ul>
              <div className="manifesto-actions reveal">
                <a className="btn btn--dark" href="#/courses" data-testid="manifesto-cta-courses">
                  See the twelve courses <ArrowRight />
                </a>
                <a className="btn btn--line-ink" href="#/fermentation-lab" data-testid="manifesto-cta-lab">
                  Enter the lab <ArrowUpRight />
                </a>
              </div>
            </div>

            <aside className="manifesto-stats reveal" aria-label="Ember and Kaiseki in numbers">
              <p className="seal" aria-hidden="true"><span>74</span><small>EST.</small></p>
              <dl>
                <div><dt>Years at the hearth</dt><dd>51</dd></div>
                <div><dt>Seats at the counter</dt><dd>12</dd></div>
                <div><dt>Courses per evening</dt><dd>9</dd></div>
                <div><dt>Local produce</dt><dd>68%</dd></div>
                <div><dt>Embers lit each morning</dt><dd>04:30</dd></div>
              </dl>
              <p className="manifesto-stamp mono">HANKO 74 — REG. HEISEI NO. 1974</p>
            </aside>
          </div>
        </div>
      </section>

      {/* 03 — Voronoi Crack-Seam Compare (Deep Charcoal) */}
      <section className="section section--ink compare-section" id="compare" aria-labelledby="compare-title">
        <div className="container">
          <div className="section-top reveal">
            <p className="kicker"><span>03</span> The seam — heat &amp; craft</p>
            <p className="section-top__index" aria-hidden="true">A/B — 54 VORONOI CELLS</p>
          </div>
          <div className="compare-head">
            <h2 className="h-display reveal" id="compare-title">
              Binchōtan sear <span className="vs">vs</span> induction precision.
            </h2>
            <p className="section-lede reveal">
              The same 28-day ribeye, two heat sources. Drag the Voronoi crack-seam (or use the slider and arrow
              keys) to move along the fracture: left is Kishu charcoal at 842°C, right is a 230°C induction
              griddle. The clip boundary recomputes live from the Voronoi diagram.
            </p>
          </div>
          <div className="reveal">
            <CompareSeam />
          </div>
        </div>
      </section>

      {/* 04 — Service & Sourcing Ledger (Warm Rice Mist) */}
      <section className="section section--rice ledger-section" id="ledger" aria-labelledby="ledger-title">
        <div className="container">
          <div className="section-top reveal">
            <p className="kicker kicker--ink"><span>04</span> Service &amp; sourcing ledger</p>
            <p className="section-top__index" aria-hidden="true">07 ENTRIES — 12 / 2026</p>
          </div>
          <div className="ledger-head reveal">
            <h2 className="h-display" id="ledger-title">Seven entries behind one dinner.</h2>
            <p className="section-lede section-lede--ink">
              The studio’s working ledger — fuel, pantry, seasons, seating, growers, apprenticeship and vessels.
              Open any row to read the note kept beside the counter.
            </p>
          </div>
          <div className="reveal">
            <Ledger />
          </div>
        </div>
      </section>

      {/* 05 — Chef's note & call to action (Deep Charcoal + photograph) */}
      <section className="chef-note" aria-labelledby="chef-note-title">
        <div className="chef-note__bg" aria-hidden="true">
          <img
            src={photo('kitchen', 1400)}
            alt=""
            width="1400"
            height="933"
            loading="lazy"
          />
        </div>
        <div className="container chef-note__in">
          <blockquote className="chef-quote reveal">
            <span className="chef-quote__mark" aria-hidden="true">“</span>
            <p className="chef-quote__line" id="chef-note-title">
              The fire does most of the cooking. <em>My job is to listen to it.</em>
            </p>
            <footer>
              <span>Chef Kenji Takahashi</span>
              <small>Head chef &amp; owner — Ember &amp; Kaiseki, est. 1974</small>
            </footer>
          </blockquote>
          <div className="chef-note__cta reveal">
            <p className="mono-label">Twelve seats · Tue–Sat · 18:00 &amp; 20:30</p>
            <h2>Eat at the counter <em>this season.</em></h2>
            <p>
              The winter menu is open for reservations through February. Nine courses over binchōtan, a private
              cedar room for six, and a bowl of matcha to close.
            </p>
            <div className="hero-actions">
              <a className="btn btn--ember" href="#/bookings" data-testid="home-cta-book">
                Reserve the counter <ArrowRight />
              </a>
              <a className="btn btn--ghost" href="#/courses">
                Browse courses <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
