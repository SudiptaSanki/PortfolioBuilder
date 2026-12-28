import { FOOTER, SITE } from '../lib/data';
import MailLink from './MailLink';

export default function Inquire({ onInquire }) {
  return (
    <section className="inquire" id="inquire" data-testid="inquire">
      <div className="wrap inquire__inner">
        <h2 className="inquire__line" data-reveal>
          Have a room <em>in mind?</em>
        </h2>
        <div className="inquire__aside" data-reveal>
          <p className="inquire__text">Keynotes, workshops and fireside conversations for 2027 and beyond.</p>
          <button
            type="button"
            className="btn btn--gold"
            data-testid="inquire-open"
            onClick={onInquire}
            aria-haspopup="dialog"
          >
            {FOOTER.cta}
          </button>
          <MailLink className="inquire__mail" email={SITE.email} />
        </div>
      </div>
    </section>
  );
}
