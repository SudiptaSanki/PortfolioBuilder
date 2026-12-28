import { NAV } from '../data/content.js';
import { PeakMark, ArrowUpRight } from './Icons.jsx';

export default function Footer() {
  return (
    <footer className="site-foot" data-testid="footer">
      <div className="wrap site-foot__in">
        <div className="site-foot__brand">
          <span className="site-foot__mark" aria-hidden="true"><PeakMark size={46} /></span>
          <div>
            <p className="site-foot__name">ZERMATT <span>&amp;</span> ICE</p>
            <p className="site-foot__tag">Alpine architecture &amp; glacial engineering — building where the snowline moves since 2012.</p>
          </div>
        </div>

        <div className="site-foot__cols">
          <div>
            <p className="site-foot__h">Explore</p>
            <ul className="site-foot__list">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={n.route}>{n.no} — {n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="site-foot__h">Studio</p>
            <ul className="site-foot__list">
              <li>Bahnhofstrasse 26</li>
              <li>3920 Zermatt, Valais, CH</li>
              <li>47.4206° N · 7.8590° E</li>
              <li>2,588 m above sea level</li>
            </ul>
          </div>
          <div>
            <p className="site-foot__h">Enquiries</p>
            <ul className="site-foot__list">
              <li><a href="#/bookings">Reserve the Ice Loft <ArrowUpRight size={12} /></a></li>
              <li><a href="#/lab">Open the Snow-Load Lab <ArrowUpRight size={12} /></a></li>
              <li><a href="#/projects">Twelve built sites <ArrowUpRight size={12} /></a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="wrap site-foot__base">
        <p>© 2026 Zermatt &amp; Ice — a fictional studio template. Photography via Pexels (free licence) · Type: Familjen Grotesk, Switzer, Commit Mono (self-hosted WOFF2).</p>
        <p className="site-foot__stamp">ZI · 26 · 2,588 M</p>
      </div>
    </footer>
  );
}
