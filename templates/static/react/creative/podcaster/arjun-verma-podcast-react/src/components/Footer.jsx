import { SHOW } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <div className="footer__brand">
          <span className="footer__mark">
            Arjun Verma<span aria-hidden="true">.</span>
          </span>
          <span className="footer__line">
            Host and producer of {SHOW.name}. Recorded in {SHOW.city}.
          </span>
        </div>
        <div className="footer__links">
          <a href={`mailto:${SHOW.email}`}>{SHOW.email}</a>
          <a href="#top" className="footer__top">
            Back to top ↑
          </a>
        </div>
        <p className="footer__copy">© 2026 Arjun Verma. Episodes and guests shown here are a fictional demo.</p>
      </div>
    </footer>
  );
}
