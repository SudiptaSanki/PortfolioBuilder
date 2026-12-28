import { ArrowUp } from 'lucide-react';
import { STUDIO } from '../data/content.js';
import { WaveMark } from './SiteHeader.jsx';

const LINKS = [
  ['Studio', '#studio'],
  ['Remix deck', '#mixer'],
  ['Services', '#services'],
  ['Archive', '#archive'],
  ['Booking', '#booking'],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="Driftwave Synth, back to top">
            <WaveMark size={26} />
            <span className="brand-name">Driftwave</span>
            <span className="brand-sub">Synth</span>
          </a>
          <p>Sound design and composition from {STUDIO.city}. Remote sessions worldwide.</p>
          <p className="footer-note">
            No audio plays until you press Play. Every sound on this page is synthesised live in your
            browser; there are no audio files and no external requests.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <ul>
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-contact">
          <p className="footer-label">Write to the studio</p>
          <a className="footer-mail" href={`mailto:${STUDIO.email}`}>
            {STUDIO.email}
          </a>
          <a className="footer-top" href="#top">
            <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
      <div className="footer-base">
        <span>© 2026 Driftwave Synth · {STUDIO.owner}</span>
        <span>Template #179 · fictional studio, original copy and code</span>
      </div>
    </footer>
  );
}
