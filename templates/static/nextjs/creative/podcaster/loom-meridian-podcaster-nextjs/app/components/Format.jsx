import { FORMAT, SHOW } from '../lib/data';
import SectionHead from './SectionHead';
import MailLink from './MailLink';

export default function Format({ onInquire }) {
  return (
    <section className="section format-sec" id="format" data-testid="format">
      <div className="wrap">
        <SectionHead
          num="03"
          kicker="Show format"
          title={
            <>
              How the show is <em>made</em>
            </>
          }
          note="Format and recording notes, updated December 2026. Every line here is true of every episode."
        />
        <div className="format-sheet" data-reveal data-testid="format-sheet">
          {FORMAT.columns.map((col, ci) => (
            <div className="format-col" key={col.title}>
              <h3 className="format-col__title">
                <span className="format-col__idx">{String(ci + 1).padStart(2, '0')}</span>
                {col.title}
              </h3>
              <dl className="format-rows">
                {col.rows.map(([term, text]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <div className="format-sheet__foot">
            <p className="format-press">
              Press, syndication and sponsorship: <MailLink email={SHOW.email} className="format-mail" testid="format-mail" />
            </p>
            <p className="format-note">Rates and listener figures on request. {SHOW.nextSeason}.</p>
            <button type="button" className="btn btn--lav" data-testid="format-inquire" onClick={onInquire} aria-haspopup="dialog">
              Open the inquiry
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
