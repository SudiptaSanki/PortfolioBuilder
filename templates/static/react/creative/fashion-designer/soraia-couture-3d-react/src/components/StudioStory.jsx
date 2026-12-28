import { PRESS } from '../data/commissions';
import { pexels } from '../data/looks';

const STUDIO_MAIN = pexels(7147602, 1100);
const STUDIO_DRAPING = pexels(8516199, 1200);
const STUDIO_DESIGNER = pexels(7147967, 900);

export default function StudioStory() {
  return (
    <section id="studio" className="studio section" data-studio>
      <div className="section-inner">
        <header className="section-head">
          <div>
            <span className="mono-label">05 — STUDIO STORY</span>
            <h2 className="section-title">
              A house built <em>seam by seam.</em>
            </h2>
          </div>
          <p className="section-lede">
            Founded in 2021 in a former tailor’s workshop above Príncipe Real, Soraia Atelier sits at the
            seam between the loom and the graphics card.
          </p>
        </header>

        <div className="studio-grid">
          <figure className="studio-figure studio-figure-main">
            <img
              src={STUDIO_MAIN}
              alt="Hands pinning black cloth onto a dress form in the Soraia Atelier workshop"
              width="1100"
              height="1375"
              decoding="async"
              draggable="false"
            />
            <figcaption>
              <span className="mono-label">FIG. 01 — THE FINAL PIN</span>
              <span>Príncipe Real atelier, Lisbon</span>
            </figcaption>
          </figure>

          <div className="studio-story">
            <p className="studio-lead">
              Soraia Vale began as a knit technician, programming flat-bed looms in northern Portugal before
              moving to Lisbon to build something no loom could make alone.
            </p>
            <p>
              Today the atelier works in two languages at once: yarn that can be touched, and a live drape
              solver that lets a cloth fall in real time before it is cut. Every collection begins as a
              simulated cloth — the same waves you can pull on the hero — and ends as a hand-finished garment
              made in an edition of one.
            </p>
            <p>
              We keep our circle deliberately small: four house textiles, three fitting rooms, one pattern
              cutter, and a commitment that every metre of yarn is traceable back to the herd, the mill or the
              recycled filament it came from.
            </p>

            <blockquote className="studio-quote">
              “We don’t print cloth. We simulate how it wants to fall — then we sew it.”
            </blockquote>
            <div className="studio-signature">
              <b>Soraia Vale</b>
              <span>Founder &amp; Creative Director</span>
            </div>

            <dl className="studio-stats">
              <div>
                <dt>Founded</dt>
                <dd>2021 · Lisbon</dd>
              </div>
              <div>
                <dt>SS26 collections</dt>
                <dd>06</dd>
              </div>
              <div>
                <dt>House textiles</dt>
                <dd>04</dd>
              </div>
              <div>
                <dt>Fitting rooms</dt>
                <dd>Lisbon · Paris · Milan</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="studio-strip">
          <figure className="studio-figure studio-figure-draping">
            <img
              src={STUDIO_DRAPING}
              alt="Draping raw cloth over a dress form beside a sunlit atelier window"
              width="1200"
              height="800"
              decoding="async"
              draggable="false"
            />
            <figcaption>
              <span className="mono-label">FIG. 02 — DRAPING THE SS26 TOILE</span>
            </figcaption>
          </figure>

          <div className="studio-press">
            <span className="mono-label">PRESS &amp; CREDITS</span>
            <ul>
              {PRESS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="studio-press-note">
              Featured for “digital couture that stays wearable” — SS26 <em>Substrate Studies</em> shown by
              appointment at Lisbon Fashion Week.
            </p>
          </div>

          <figure className="studio-figure studio-figure-designer">
            <img
              src={STUDIO_DESIGNER}
              alt="Soraia Vale working at the atelier table with pattern paper and a dress form"
              width="900"
              height="1125"
              decoding="async"
              draggable="false"
            />
            <figcaption>
              <span className="mono-label">FIG. 03 — SORAIA VALE</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
