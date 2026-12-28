import { BRAND } from '../lib/data.js';

/* Closing band: one statement, one button, studio facts. */
export default function VisitCta({ onInquire }) {
  return (
    <section className="visit section" id="visit" aria-labelledby="visit-title">
      <div className="wrap visit__inner">
        <div className="visit__copy">
          <p className="kicker"><span>05</span> Private viewing</p>
          <h2 className="h2" id="visit-title">See the light<br /><em>before you commit.</em></h2>
          <p className="lede">Viewings are held at the Komaba study pavilion, Tuesday to Saturday at 10:00 and 15:00. One of the architects who drew your residence walks the plan with you.</p>
          <button type="button" className="btn btn--amber" onClick={onInquire} data-testid="visit-cta" data-hover data-cursor="REQUEST">
            Request private viewing <span aria-hidden="true">↗</span>
          </button>
        </div>
        <dl className="visit__facts">
          <div><dt>Studio</dt><dd>{BRAND.address}</dd></div>
          <div><dt>Hours</dt><dd>{BRAND.hours}</dd></div>
          <div><dt>Call</dt><dd><a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} data-hover data-cursor="CALL">{BRAND.phone}</a></dd></div>
          <div><dt>Write</dt><dd><a href={`mailto:${BRAND.email}`} data-hover data-cursor="MAIL">{BRAND.email}</a></dd></div>
          <div><dt>Survey</dt><dd>{BRAND.coords}</dd></div>
        </dl>
      </div>
    </section>
  );
}
