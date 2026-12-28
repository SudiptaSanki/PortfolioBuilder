import VisitBooking from '../components/VisitBooking.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { PHOTOS, px, BRAND, ATELIER_HOURS } from '../lib/data.js';

export const metadata = {
  title: { absolute: 'Appointments — A Private Scent Fitting | Solvay & Bloom' },
  description:
    'Request a private bespoke scent fitting at Solvay & Bloom, 26 Rue de l’Iris, Le Marais, Paris. Date-validated request form, atelier hours and six answers before you come.',
};

export default function AppointmentsPage() {
  const head = PHOTOS.visitHead;
  const side = PHOTOS.mortar;
  return (
    <>
      <section className="page-head" aria-labelledby="visit-title">
        <div className="page-head__bg" aria-hidden="true">
          <img src={px(head.id, 1400)} alt="" width="1600" height="1067" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-head__inner">
          <p className="kicker">04 — Rendez-vous</p>
          <h1 id="visit-title">A private scent fitting, <em>by appointment.</em></h1>
          <p className="page-head__lede">
            The salon takes one guest at a time. Ninety minutes at the organ, eight reference accords to calibrate
            your nose, and a 5 ml trial vial to take home and live with for a week.
          </p>
          <div className="page-head__chips mono">
            <span>Tue–Sat only</span>
            <span>90 min bespoke fitting</span>
            <span>From €180</span>
            <span>26 Rue de l’Iris, Le Marais</span>
          </div>
        </div>
      </section>

      <section className="appt-section" aria-labelledby="appt-form-title">
        <div className="wrap appt__grid">
          <div className="appt__form-col">
            <header className="section-head appt__head">
              <p className="kicker">Request a seat</p>
              <h2 id="appt-form-title">Tell us who you are <em>and what you would like to smell.</em></h2>
            </header>
            <VisitBooking />
          </div>

          <aside className="appt-aside" aria-label="The atelier">
            <div className="appt-card">
              <span className="appt-card__k mono">L’Atelier</span>
              <h3>26 Rue de l’Iris</h3>
              <p className="appt-card__addr">Le Marais · Paris 75003<br />First floor, above the apothecary — lift entrance on the street.</p>
              <dl className="appt-card__contact">
                <div><dt className="mono">Tel</dt><dd><a href="tel:+33184552626">{BRAND.phone}</a></dd></div>
                <div><dt className="mono">Mail</dt><dd><a href="mailto:atelier@solvaybloom.fr">{BRAND.email}</a></dd></div>
                <div><dt className="mono">Métro</dt><dd>Saint-Paul (Line 1) · 4 min walk</dd></div>
              </dl>
              <div className="appt-hours">
                <span className="appt-hours__k mono">Opening hours</span>
                <ul>
                  {ATELIER_HOURS.map((h) => (
                    <li key={h.day} className={h.closed ? 'is-closed' : ''}>
                      <span>{h.day}</span>
                      <span className="mono">{h.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <figure className="appt-card__plate">
                <img src={px(side.id, 560)} alt={side.alt} width="700" height="900" loading="lazy" decoding="async" />
                <figcaption className="mono">The fitting table — mortar, phials, trial cards</figcaption>
              </figure>
              <p className="appt-card__fine">
                Fitting fees are settled on the day and redeemed in full against a 50 ml extrait commissioned
                within six months. Reschedule or cancel free of charge up to 48 hours before.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="faq-section light-band" aria-labelledby="faq-title">
        <div className="wrap faq__grid">
          <header className="section-head faq__head">
            <p className="kicker">Before you come</p>
            <h2 id="faq-title">Six questions <em>we are asked most.</em></h2>
            <p className="section-head__lede">
              Anything else, write to <a href="mailto:atelier@solvaybloom.fr" className="inline-link">atelier@solvaybloom.fr</a> —
              the atelier answers within one working day.
            </p>
          </header>
          <FaqAccordion />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker">While you wait</p>
            <h2>Read the shelf. <em>Start building your triangle.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/accord-lab/" className="btn btn--amber">Open the Accord Lab <span aria-hidden="true">→</span></a>
            <a href="/accords/" className="btn btn--ghost">Browse the accords</a>
          </div>
        </div>
      </section>
    </>
  );
}
