import VisitBooking from '../components/VisitBooking.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { PHOTOS, px, BRAND } from '../lib/data.js';

export const metadata = {
  title: 'Book a Visit',
  description:
    'Request a clinic appointment at Chen Veterinary & Companion Animal Hospital — date-checked booking form with a confirmation reference, clinic details and six owner FAQs.',
};

export default function VisitPage() {
  const head = PHOTOS.visitHead;
  const desk = PHOTOS.frontDesk;
  return (
    <>
      <section className="page-head page-head--visit">
        <div className="page-head__bg" aria-hidden="true">
          <img src={px(head.id, 1600)} alt={head.alt} width="2000" height="1334" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-head__inner">
          <p className="kicker kicker--emerald">04 — Book a visit</p>
          <h1>Tell us who’s coming, <em>we’ll hold the room.</em></h1>
          <p className="page-head__lede">
            Request a routine, exotic or diagnostic appointment. The form checks the diary rules before it confirms, and
            the front desk replies within one working hour.
          </p>
          <div className="page-head__chips mono">
            <span>Mon–Sat</span>
            <span>1–45 days ahead</span>
            <span>Reply in 1 working hour</span>
          </div>
        </div>
      </section>

      <section className="visit-section light-band" aria-labelledby="visit-title">
        <div className="wrap visit-layout">
          <div className="visit-layout__form">
            <p className="kicker">Appointment request</p>
            <h2 id="visit-title">Request a visit</h2>
            <VisitBooking />
          </div>

          <aside className="visit-aside" aria-label="Clinic details">
            <figure className="visit-aside__photo">
              <img src={px(desk.id, 900)} alt={desk.alt} width="1100" height="733" loading="lazy" decoding="async" />
            </figure>
            <div className="visit-aside__card">
              <h3>{BRAND.clinic}</h3>
              <ul>
                <li><span className="mono">Address</span>{BRAND.address}</li>
                <li><span className="mono">Front desk</span>{BRAND.phone}</li>
                <li><span className="mono">Triage line</span>{BRAND.triageLine} · 24 h</li>
                <li><span className="mono">Hours</span>Mon–Fri 07:30–19:00 · Sat 08:00–16:00 · Sun urgent only</li>
              </ul>
              <p className="visit-aside__note">
                Bring any previous records, medicine packets and a favourite treat. Cats travel best in a carrier under
                a towel; dogs on a short lead.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="faq-section" aria-labelledby="faq-title">
        <div className="wrap faq-layout">
          <header className="section-head">
            <p className="kicker kicker--emerald">Good to know</p>
            <h2 id="faq-title">Questions owners ask <em>before the first visit.</em></h2>
          </header>
          <FaqAccordion />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker kicker--emerald">Urgent?</p>
            <h2>Not sure it can wait? <em>Call the triage line.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/medical/veterinarian/dr-chen-vet-nextjs/triage-lab/" className="btn btn--amber">Open Triage Lab <span aria-hidden="true">→</span></a>
            <a href="/medical/veterinarian/dr-chen-vet-nextjs/services/" className="btn btn--ghost">Browse care modules</a>
          </div>
        </div>
      </section>
    </>
  );
}
