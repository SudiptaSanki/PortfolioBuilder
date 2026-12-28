'use client';

import { EMAIL } from '../lib/data';
import MailLink from './MailLink';
import NotchMark from './NotchMark';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'play', label: 'Play' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function SiteFooter({ onNav, onTop }) {
  return (
    <footer className="site-foot" data-testid="site-foot">
      <div className="site-foot__brand">
        <NotchMark size={15} className="site-foot__mark" />
        <span>Kova Systems</span>
      </div>
      <nav className="site-foot__nav" aria-label="Footer">
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNav(l.id);
            }}
          >
            {l.label}
          </a>
        ))}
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
