import BookingOpenButton from '../components/BookingOpenButton.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { CtaBand } from '../components/CtaBand.jsx';
import { BRAND, PROCESS_PHOTO, px } from '../lib/data.js';

export const metadata = {
  title: 'Book a Wrap Kickoff',
  description:
    'Book a free 30-minute wrap kickoff with Verve & Tally. Mon–Fri, Lisbon time, 60 days ahead, closed 24 Dec–1 Jan. Six answers to the questions teams ask before they book.',
};

const SLOTS = [
  { day: 'Mon 21 Dec', note: '09:00 · 11:30 · 15:00 WET' },
  { day: 'Tue 22 Dec', note: '09:00 · 11:30 · 15:00 WET' },
  { day: 'Wed 23 Dec', note: '09:00 · 11:30 WET' },
  { day: 'From Mon 4 Jan', note: 'Studio reopens — full calendar' },
];

export default function BookingPage() {
  return (
    <>
      <section className="pagehead pagehead--booking" aria-labelledby="bookingpage-title">
        <div className="pagehead__inner">
          <p className="pagehead__kicker">Booking · 2026 wrap season</p>
          <h1 id="bookingpage-title" className="pagehead__h1">Book a 30-minute wrap kickoff.</h1>
          <p className="pagehead__sub">
            Free, no deck required. Bring last year’s numbers — messy is normal. We reply within one working day.
          </p>
        </div>
      </section>

      <section className="booking-page" aria-label="Kickoff details">
        <div className="booking-page__inner">
          <div className="booking-page__lead">
            <h2 className="booking-page__h2">Thirty minutes, four questions, one honest answer.</h2>
            <p className="booking-page__p">
              We ask what you counted this year, who needs to see it and when it has to be live. You leave with a
              chapter-outline sketch and a fixed quote range — whether or not you book the build.
            </p>
            <ol className="booking-page__list">
              <li><span>01</span><div><b>What you counted</b><i>Receipts, plays, laps, members, nights, orders — anything with a number.</i></div></li>
              <li><span>02</span><div><b>Who needs to share it</b><i>Customers, members, crew or the whole internet.</i></div></li>
              <li><span>03</span><div><b>When it goes live</b><i>Wrap season, a launch date, an awards night or a quiet Tuesday.</i></div></li>
              <li><span>04</span><div><b>What you can spend</b><i>A range is enough. We quote fixed, not hourly.</i></div></li>
            </ol>
            <div className="booking-page__actions">
              <BookingOpenButton label="Open the booking form" />
              <a href={`mailto:${BRAND.email}`} className="booking-page__mail">or email {BRAND.email}</a>
            </div>
            <p className="booking-page__fine">Free · Mon–Fri · Lisbon time (WET) · closed 24 Dec–1 Jan · up to 60 days ahead</p>
          </div>

          <figure className="booking-page__photo">
            <img
              src={px(PROCESS_PHOTO.id, 1000)}
              alt={PROCESS_PHOTO.alt}
              width="1000"
              height="667"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Kickoffs happen over coffee in the Lisbon studio or on a 30-minute video call.</figcaption>
          </figure>

          <aside className="booking-page__side" aria-label="Availability and contact">
            <h3 className="booking-page__side-h">Next kickoff slots</h3>
            <ul className="slots">
              {SLOTS.map((s) => (
                <li key={s.day}>
                  <b>{s.day}</b>
                  <span>{s.note}</span>
                </li>
              ))}
            </ul>
            <h3 className="booking-page__side-h">The studio</h3>
            <p className="booking-page__addr">
              {BRAND.address}<br />
              {BRAND.phone}<br />
              {BRAND.hours}
            </p>
            <p className="booking-page__founders">Founded {BRAND.founded} by {BRAND.founders}.</p>
            <img
              className="booking-page__timer"
              src="/verve-timer-cut.webp"
              alt=""
              width="467"
              height="541"
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
          </aside>
        </div>
      </section>

      <section className="faq-section" aria-labelledby="faq-title" data-testid="faq-section">
        <div className="faq-section__inner">
          <header className="faq-section__head">
            <p className="faq-section__kicker">Good to know</p>
            <h2 id="faq-title" className="faq-section__h2">Questions teams ask before they book.</h2>
          </header>
          <FaqAccordion />
        </div>
      </section>

      <CtaBand
        title="Ready when your numbers are."
        copy="Hold a kickoff slot now — it takes a minute, costs nothing and we reply within one working day."
      />
    </>
  );
}
