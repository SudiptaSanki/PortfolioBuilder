export default function Footer({ onOpenConsult }) {
  return (
    <footer className="site-foot">
      <div className="site-foot__inner">
        <div className="site-foot__brand">
          <span className="site-foot__name">Camila Reyes</span>
          <span className="site-foot__role">Executive Coach &amp; Founder Advisor</span>
        </div>
        <p className="site-foot__copy">
          © 2026 Camila Reyes · Mexico City ·{' '}
          <a href="mailto:hello@camilareyes.co">hello@camilareyes.co</a>
        </p>
        <div className="site-foot__links">
          <button type="button" className="site-foot__link" onClick={onOpenConsult}>
            Consultation
          </button>
          <a className="site-foot__link" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
