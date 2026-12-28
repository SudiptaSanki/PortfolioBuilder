import { NAV } from '../data/content.js';
import { ArrowUpRight, LocationIcon, ClockIcon } from './Icons.jsx';

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="container">
        <div className="site-foot__top">
          <div className="site-foot__brand">
            <p className="foot-word">EMBER <span>·</span> 74</p>
            <p className="foot-line">
              A Kyoto kaiseki &amp; open-hearth studio kept by Chef Kenji Takahashi at a twelve-seat hinoki counter
              since 1974.
            </p>
            <p className="foot-credit mono">Photography — Pexels (free licence) · Type — OFL, self-hosted WOFF2 data URIs · React 18 + Vite</p>
          </div>
          <div className="site-foot__col">
            <p className="foot-h">Explore</p>
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={n.route}>{n.label} <ArrowUpRight size={12} /></a>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-foot__col">
            <p className="foot-h">Visit</p>
            <ul className="foot-contact">
              <li><LocationIcon size={14} /> Sanjō-dōri, Nakagyō-ku, Kyoto</li>
              <li><ClockIcon size={14} /> Tue–Sat · 18:00 &amp; 20:30 seatings</li>
              <li>hello@emberkaiseki.studio</li>
              <li className="foot-closed">Closed Sundays &amp; Mondays</li>
            </ul>
          </div>
        </div>
        <div className="site-foot__base">
          <span>© 2026 Ember &amp; Kaiseki Culinary Studio — Chef Kenji Takahashi</span>
          <span className="mono">Kyoto 35.0116° N · 135.7681° E · EST. 1974</span>
        </div>
      </div>
    </footer>
  );
}
