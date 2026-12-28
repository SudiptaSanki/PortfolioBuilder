import { useCallback } from 'react';

const LINKS = [
  { href: '#hero', label: 'Cloth Study' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#commissions', label: 'Commissions' },
  { href: '#archive', label: 'Archive' },
  { href: '#studio', label: 'Studio' }
];

export default function Footer({ reduced }) {
  const go = useCallback(
    (e, href) => {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: reduced ? 'auto' : 'smooth' });
    },
    [reduced]
  );

  return (
    <footer className="footer" data-footer>
      <div className="footer-line footer-line-top">
        <span className="footer-brand">SORAIA ATELIER</span>
        <nav className="footer-nav" aria-label="Footer">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="footer-mail" href="mailto:atelier@soraia.studio">
          atelier@soraia.studio
        </a>
      </div>
      <div className="footer-line footer-line-bottom">
        <span>© 2026 Soraia Atelier · Príncipe Real, Lisbon</span>
        <span>Computational knitwear &amp; digital couture · cloth simulated live in WebGL</span>
      </div>
    </footer>
  );
}
