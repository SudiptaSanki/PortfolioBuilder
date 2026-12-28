import { useEffect, useState } from 'react';

/* Fixed minimal header: snow-mark wordmark, a live Tokyo clock, and two links.
   Gains a frosted midnight plate once the page leaves the hero. */
export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    const tick = () => {
      try {
        setTime(new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', hour12: false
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
      <a className="brand" href="#top" data-testid="nav-brand" aria-label="Yuki Sato — back to top">
        <svg className="brand__mark" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1.5v21M3 6.75l18 10.5M21 6.75L3 17.25M12 4.6l3 2.9h-6l3-2.9ZM12 19.4l-3-2.9h6l-3 2.9Z" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
        </svg>
        <span className="brand__name">YUKI SATO</span>
        <span className="brand__sup">®</span>
      </a>

      <span className="site-head__clock" data-testid="nav-clock">
        <i aria-hidden="true" />TOKYO {time} JST
      </span>

      <nav className="site-head__nav" aria-label="Primary">
        <a href="#work" data-testid="nav-work">WORK</a>
        <a href="mailto:studio@yukisato.jp" data-testid="nav-email">EMAIL</a>
      </nav>
    </header>
  );
}
