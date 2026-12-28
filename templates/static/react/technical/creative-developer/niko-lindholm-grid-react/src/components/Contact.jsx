import { NAV, PROFILE } from '../data/content.js';

/* 06 — Contact + footer. The commission dialog is the main door; the email
   link is there for anyone who prefers plain mail. */
export default function Contact({ onTalk }) {
  return (
    <>
      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact__box reveal">
            <p className="sec-eyebrow">
              <span>06</span> CONTACT
            </p>
            <h2 id="contact-title" className="contact__title">
              Have a build in mind?
            </h2>
            <p className="contact__lede">
              Tell me what you are making and when it needs to be live. I answer every brief myself, usually
              within one working day.
            </p>
            <div className="contact__actions">
              <button
                type="button"
                className="pill pill--red pill--lg"
                onClick={onTalk}
                data-cursor="pill"
                data-magnetic
                data-open-commission
              >
                START A PROJECT →
              </button>
              <a href={`mailto:${PROFILE.email}`} className="contact__mail" data-cursor="pill">
                {PROFILE.email}
              </a>
            </div>
            <p className="contact__status">
              <i className="dot" aria-hidden="true" />
              {PROFILE.availability} · booking from 5 Jan 2027
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer__row">
          <div className="footer__brand">
            <p className="footer__name">{PROFILE.name}</p>
            <p className="footer__role">{PROFILE.role} · {PROFILE.location}</p>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} data-cursor="pill">
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#top" className="footer__top" data-cursor="pill">
            BACK TO TOP ↑
          </a>
        </div>
        <div className="wrap footer__base">
          <span>© 2026 {PROFILE.name}</span>
          <span>{PROFILE.coords}</span>
        </div>
      </footer>
    </>
  );
}
