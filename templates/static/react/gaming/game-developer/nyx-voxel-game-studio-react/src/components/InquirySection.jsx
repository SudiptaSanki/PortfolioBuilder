import Magnetic from './Magnetic.jsx';
import { CLOSING_PHOTO, STUDIO } from '../data/content.js';

export default function InquirySection({ onOpenInquiry }) {
  return (
    <section id="inquiry" className="section inquiry" aria-labelledby="inquiry-title">
      <div className="inquiry-panel" data-reveal>
        <div className="inquiry-bg-grid" aria-hidden="true" />
        <div className="inquiry-top">
          <div className="inquiry-left">
            <p className="eyebrow">
              <span className="eyebrow-num">06</span> PUBLISHER &amp; CLIENT INQUIRY
            </p>
            <h2 className="section-title inquiry-title" id="inquiry-title">
              Have a <em>world</em>
              <br />
              in mind?
            </h2>
            <p className="section-lead inquiry-lead">
              We take on three to four partnerships a year — publishing a self-funded prototype, co-developing
              a vertical slice, or building a playable world for a brand, museum or launch. Bring the idea;
              we will bring the diorama.
            </p>
            <div className="inquiry-ctas">
              <Magnetic
                as="button"
                type="button"
                className="btn btn-primary inquiry-open-main"
                onClick={onOpenInquiry}
                data-open-inquiry
                data-cursor-label="BRIEF"
              >
                <span>Open Project Brief</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </Magnetic>
              <a href={`mailto:${STUDIO.email}`} className="btn btn-ghost inquiry-mail" data-cursor-label="EMAIL">
                {STUDIO.email}
              </a>
            </div>
            <div className="inquiry-avail">
              <span className="hud-live-dot" aria-hidden="true" />
              <span>{STUDIO.season.toUpperCase()}</span>
            </div>
          </div>

          <div className="inquiry-tracks">
            <article className="track-card">
              <div className="track-top">
                <span className="track-num">A</span>
                <span className="track-tag">PUBLISHING · CO-DEV</span>
              </div>
              <h3>Publisher &amp; Co-Dev Pitch</h3>
              <p>
                You have a prototype, a deck, or a world that needs a senior team. We run a two-week feel
                pass, then quote a vertical slice with clear milestones and shared code ownership.
              </p>
              <ul>
                <li>Two-week paid prototype sprint</li>
                <li>6–12 week vertical slice with Friday builds</li>
                <li>Full production or work-for-hire crews</li>
              </ul>
              <div className="track-foot">
                <span>FROM $60K</span>
                <span>6–24 WEEKS</span>
              </div>
            </article>

            <article className="track-card track-card-coral">
              <div className="track-top">
                <span className="track-num">B</span>
                <span className="track-tag">BRAND · INSTALLATION</span>
              </div>
              <h3>Brand &amp; Interactive Commission</h3>
              <p>
                Playable campaign worlds, museum installations and reactive stage visuals. We handle the
                shaders, controllers, sound and hardware hand-off — built to survive a public show floor.
              </p>
              <ul>
                <li>Interactive diorama &amp; WebGL installation</li>
                <li>Kiosk / controller hardware integration</li>
                <li>Original score, sound design &amp; press kit</li>
              </ul>
              <div className="track-foot">
                <span>FROM $25K</span>
                <span>4–10 WEEKS</span>
              </div>
            </article>
          </div>
        </div>

        <figure className="inquiry-photo">
          <img
            src={CLOSING_PHOTO.src}
            alt={CLOSING_PHOTO.alt}
            width="1400"
            height="934"
            loading="lazy"
            decoding="async"
          />
          <div className="inquiry-photo-scrim" aria-hidden="true" />
          <figcaption>
            <span>PLAYTEST NIGHT // KYOTO STUDIO</span>
            <span>BUILD 0.9.4 · 4 GARDENERS, ONE WOBBLY MOON</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
