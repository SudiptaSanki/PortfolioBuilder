import { useEffect, useState } from 'react';

/* Fixed minimal header: ring-ember wordmark, a live Lisbon clock, and two links.
   Gains a frosted indigo plate once the page leaves the hero. */
export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    const tick = () => {
      try {
        setTime(new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Lisbon', hour: '2-digit', minute: '2-digit', hour12: false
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
      <a className="brand" href="#top" data-testid="nav-brand" aria-label="Tallow and Stone — back to top">
        <svg className="brand__mark" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="3.6" fill="var(--coral)" />
          <path d="M12 1.8v3.4M12 18.8v3.4M1.8 12h3.4M18.8 12h3.4" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        <span className="brand__name">Tallow &amp; Stone</span>
        <span className="brand__sup">®</span>
      </a>

      <span className="site-head__clock" data-testid="nav-clock">
        <i aria-hidden="true" />LISBON {time} WET
      </span>

      <nav className="site-head__nav" aria-label="Primary">
        <a href="#work" data-testid="nav-work">WORK</a>
        <a href="mailto:studio@tallowandstone.pt" data-testid="nav-email">EMAIL</a>
      </nav>
    </header>
  );
}
