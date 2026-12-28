import { BRAND } from '../data/site.js';

export default function SiteFooter({ onOpenIndex, onOpenInquiry }) {
  return (
    <footer className="site-foot">
      <div className="container site-foot__inner">
        <div className="site-foot__brand">
          <p className="foot-mark">{BRAND.name}</p>
          <p className="foot-line">Winter Light, 2024 to 2026. Fine-art winter photography, Oslo.</p>
        </div>

        <nav className="site-foot__nav" aria-label="Footer">
          <a href="#winter-light">Back to top</a>
          <button type="button" className="foot-link" data-foot-index onClick={onOpenIndex}>
            Index
          </button>
          <button type="button" className="foot-link" data-foot-inquiry onClick={onOpenInquiry}>
            Print Inquiry
          </button>
        </nav>

        <p className="site-foot__legal">
          © 2026 {BRAND.name}. Photographs via Pexels, used under the Pexels license. Demo portfolio; inquiries stay in
          this browser.
        </p>
      </div>
    </footer>
  );
}
