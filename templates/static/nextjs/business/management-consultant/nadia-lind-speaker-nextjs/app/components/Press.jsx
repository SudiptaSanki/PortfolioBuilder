import { PRESS, SITE } from '../lib/data';
import SectionHead from './SectionHead';
import MailLink from './MailLink';

export default function Press({ onOpen }) {
  return (
    <section className="section press-sec" id="press" data-testid="press">
      <div className="wrap">
        <SectionHead kicker={PRESS.kicker} script={PRESS.script} caps={PRESS.caps} />
        <div className="press-grid">
          <div className="press-col" data-reveal>
            <p className="press-bio">{PRESS.bioPage}</p>
            <dl className="press-facts">
              {PRESS.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="press-actions">
              <button
                type="button"
                className="btn btn--gold"
                data-testid="press-open"
                onClick={onOpen}
                aria-haspopup="dialog"
              >
                Open press kit
              </button>
              <MailLink className="btn btn--text" testid="press-mail" email={SITE.pressEmail} />
            </div>
          </div>
          <figure className="press-quote" data-reveal>
            <blockquote>{PRESS.quote}</blockquote>
            <figcaption>{PRESS.quoteBy}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
