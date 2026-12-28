'use client';

import { EMAIL } from '../lib/data';
import MailLink from './MailLink';
import NotchMark from './NotchMark';

export default function SiteFooter({ onNav, onOpenCV, onTop }) {
  return (
    <footer className="site-foot" data-testid="site-foot">
      <div className="site-foot__brand">
        <NotchMark size={15} className="site-foot__mark" />
        <span>Kova Systems</span>
      </div>
      <nav className="site-foot__nav" aria-label="Footer">
        <a
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            onNav('work');
          }}
        >
          Work
        </a>
        <a
          href="#play"
          onClick={(e) => {
            e.preventDefault();
            onNav('play');
          }}
        >
          Play
        </a>
        <button type="button" onClick={onOpenCV} aria-haspopup="dialog">
          CV
        </button>
      </nav>
      <p className="site-foot__meta">
        <MailLink email={EMAIL} className="site-foot__mail" testid="foot-email" />
        <span className="mono">© 2026 Kova Systems</span>
      </p>
      <button type="button" className="site-foot__top link-quiet" onClick={onTop}>
        Back to top
      </button>
    </footer>
  );
}
