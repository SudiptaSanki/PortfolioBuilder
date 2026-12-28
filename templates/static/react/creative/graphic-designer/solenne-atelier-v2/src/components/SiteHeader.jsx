import { useEffect, useState } from 'react';

/* Fixed minimal header: prism-droplet mark + wordmark, a live Biot clock, and
   two links. Gains a deep-navy plate once the page leaves the hero. */
export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    const tick = () => {
      try {
        setTime(new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hour12: false
        }).format(new Date()));
      } catch (e) {
        setTime('--:--');
      }
    };
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > Math.min(560, window.innerHeight * 0.72));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-head${solid ? ' is-solid' : ''}`} data-testid="site-header">
      <a className="brand" href="#top" data-testid="nav-brand" aria-label="Solenne Atelier — back to top">
        <svg className="brand__mark" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.2 21.2 8.8 12 21.8 2.8 8.8Z" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
          <path d="M2.8 8.8h18.4M12 2.2v19.6" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <path d="M12 9.2c1.75 1.9 2.65 3.2 2.65 4.35a2.65 2.65 0 1 1-5.3 0c0-1.15.9-2.45 2.65-4.35Z" fill="currentColor" stroke="none" />
        </svg>
        <span className="brand__name">SOLENNE ATELIER</span>
        <span className="brand__sup">®</span>
      </a>

      <span className="site-head__clock" data-testid="nav-clock">
        <i aria-hidden="true" />BIOT {time} CET
      </span>

      <nav className="site-head__nav" aria-label="Primary">
        <a href="#work" data-testid="nav-work">WORK</a>
        <a href="mailto:bonjour@solenne-atelier.fr" data-testid="nav-email">EMAIL</a>
      </nav>
    </header>
  );
}
