import { STUDIO } from '../data/studio';
import { useInView } from '../hooks/useInView';
import SheetMeta from './SheetMeta';

export default function Brief({ onOpenBrief }) {
  const [wrapRef, inView] = useInView({ threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

  return (
    <section id="brief" className="section section--brief" aria-labelledby="brief-title">
      <SheetMeta sheet="SHEET A-04" title="Project brief & consultation" note="NEXT INTAKE · SPRING 2027 · TWO SLOTS" />
      <div className={`wrap brief${inView ? ' is-in' : ''}`} ref={wrapRef}>
        <header className="sec-head">
          <p className="sec-kicker">
            <span>04</span> Brief
          </p>
          <div className="sec-head__row">
            <h2 id="brief-title" className="sec-title">
              Bring us a room
              <br />
              and <em>a reason.</em>
            </h2>
            <div className="hand-anno sec-head__note sec-head__note--brief" aria-hidden="true">
              <span>five working days, honest answer</span>
              <svg viewBox="0 0 130 34">
                <path pathLength="1" d="M6 24C40 2 84 2 124 20M124 20l-12-1M124 20l-3-11" />
              </svg>
            </div>
          </div>
          <p className="sec-lede">
            Tell us about the site, the story and the budget band. A short brief is fine; we will ask for the rest on
            the call. There is no charge for the first sketch or the fee band.
          </p>
        </header>

        <div className="brief__panel">
          <div className="brief__steps">
            <h3>What happens after you send it</h3>
            <ol className="brief__list">
              <li>
                <span className="brief__no">01</span>
                <div>
                  <b>We read it properly</b>
                  <p>One of the two partners answers, usually within two working days.</p>
                </div>
              </li>
              <li>
                <span className="brief__no">02</span>
                <div>
                  <b>A 30-minute call</b>
                  <p>Site, budget, opening date, who signs off. No slide deck.</p>
                </div>
              </li>
              <li>
                <span className="brief__no">03</span>
                <div>
                  <b>A first sketch and a fee band</b>
                  <p>One page within five working days: programme, two sketches, a cost range and a programme of dates.</p>
                </div>
              </li>
            </ol>
            <p className="brief__honest">
              If it is not a fit, we say so in the first reply and point you to a studio that builds that kind of room
              better.
            </p>
          </div>

          <div className="brief__card">
            <p className="brief__card-head">
              <span>SHEET A-04</span>
              <span>BRIEF &amp; CONSULTATION</span>
            </p>
            <dl className="brief__rows">
              <div>
                <dt>EMAIL</dt>
                <dd>
                  <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
                </dd>
              </div>
              <div>
                <dt>STUDIO</dt>
                <dd>{STUDIO.address}</dd>
              </div>
              <div>
                <dt>HOURS</dt>
                <dd>{STUDIO.hours}</dd>
              </div>
              <div>
                <dt>NEXT INTAKE</dt>
                <dd>{STUDIO.intake}</dd>
              </div>
            </dl>
            <button type="button" className="btn btn--red btn--xl btn--wide" onClick={onOpenBrief} data-open-brief>
              Open the brief sheet <span aria-hidden="true">↗</span>
            </button>
            <p className="brief__card-note">Seven fields, two minutes. Nothing is sent until you press send.</p>
            <div className="brief__stamp" aria-hidden="true">
              <span>PLUME</span>
              <b>1:50</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
