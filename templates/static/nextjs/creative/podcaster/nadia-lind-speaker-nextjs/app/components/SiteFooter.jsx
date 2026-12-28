import { FOOTER, NAV, SITE } from '../lib/data';
import MailLink from './MailLink';

export default function SiteFooter({ onInquire }) {
  return (
    <footer className="site-footer" data-testid="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-wordmark">
              Nadia Lind<span className="wordmark__dot">.</span>
            </p>
            <p className="footer-role">
              Keynote speaker & brand strategist
              <br />
              {SITE.base}
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
              <li>
                <button type="button" className="footer-linkbtn" data-testid="footer-inquire" onClick={onInquire}>
                  Speaking inquiry
                </button>
              </li>
            </ul>
          </nav>

          <div className="footer-col">
            <p>
              <MailLink email={SITE.email} />
            </p>
            <p>
              Represented by {SITE.bureau}
              <br />
              <MailLink email={SITE.bureauEmail} />
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{FOOTER.copyright}</span>
          <span>Stockholm, SE</span>
          <a className="footer-top" href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
