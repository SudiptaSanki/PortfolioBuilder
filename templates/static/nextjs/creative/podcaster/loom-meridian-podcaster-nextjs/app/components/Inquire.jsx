import { SHOW } from '../lib/data';
import MailLink from './MailLink';

export default function Inquire({ onInquire }) {
  return (
    <section className="inquire" id="inquire" data-testid="inquire">
      <div className="wrap inquire__inner">
        <div>
          <p className="kicker">
            <span className="kicker__num">04</span> Get in touch
          </p>
          <h2 className="inquire__line" data-reveal>
            Who should we <em>hear</em> next?
          </h2>
        </div>
        <div className="inquire__aside" data-reveal>
          <p className="inquire__text">
            Do you know someone who works slowly and well? Pitch a guest for Season 4, or ask about sponsoring an
            episode. Mara reads every note.
          </p>
          <button
            type="button"
            className="btn btn--lav"
            data-testid="inquire-open"
            onClick={onInquire}
            aria-haspopup="dialog"
          >
            Guest / sponsor inquiry
          </button>
          <MailLink email={SHOW.email} className="inquire__mail" testid="inquire-mail" />
        </div>
      </div>
    </section>
  );
}
