import { SHOW } from '../lib/data';
import MailLink from './MailLink';

export default function SiteFooter({ onInquire }) {
  return (
    <footer className="site-footer" data-testid="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-wordmark">
              Loom <span className="wordmark__amp">&amp;</span> Meridian
            </p>
            <p className="footer-role">
              A fortnightly podcast and essay series about people who make things slowly. Recorded in Glasgow, heard
              everywhere.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <ul>
              <li>
                <a href="#episodes">Episodes</a>
              </li>
              <li>
                <a href="#guests">Guests</a>
              </li>
              <li>
                <a href="#format">Format</a>
              </li>
              <li>
                <button type="button" className="footer-linkbtn" data-testid="footer-inquire" onClick={onInquire}>
                  Inquiry
                </button>
              </li>
            </ul>
          </nav>
          <div className="footer-col">
            <MailLink email={SHOW.email} />
            <p>{SHOW.nextSeason}</p>
            <p>Every other Thursday</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Loom &amp; Meridian. A fictional show, built as a portfolio template.</span>
          <a className="footer-top" href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
