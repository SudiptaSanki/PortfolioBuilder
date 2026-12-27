import { NAV } from '../data/content.js';
import { useAudio } from '../hooks/useAudio.jsx';
import { ArrowUpRight } from './Icons.jsx';

export default function Footer() {
  const { play } = useAudio();
  return (
    <footer className="site-foot" id="colophon">
      <div className="wrap">
        <div className="site-foot__top">
          <span className="kicker kicker--dark">Colophon</span>
          <a className="to-top" href="#/" onClick={() => { play('nav'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            Back to overview <ArrowUpRight size={13} />
          </a>
        </div>

        <p className="site-foot__mark" aria-hidden="true">SOLBERG · CS</p>

        <div className="site-foot__grid">
          <div className="site-foot__col">
            <h2>Prof. Henrik Solberg</h2>
            <p>Chair of Distributed Systems, Department of Computer Science, Nordhavn Institute of Technology. Consensus, datacenter networks and the systems that refuse to go down.</p>
          </div>
          <div className="site-foot__col">
            <h2>Views</h2>
            <ul>
              {NAV.map((n) => (
                <li key={n.id}><a href={n.route} onClick={() => play('nav')}>{n.no} — {n.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="site-foot__col">
            <h2>Find the office</h2>
            <ul>
              <li>Building C, Room 4.12 — Systems Wing</li>
              <li>Nordhavn Campus, 2150 København Ø</li>
              <li>Tue &amp; Thu · 14:00–16:00</li>
              <li><a href="mailto:h.solberg@nit.example">h.solberg@nit.example</a></li>
            </ul>
          </div>
          <div className="site-foot__col">
            <h2>Colophon</h2>
            <ul>
              <li>React 18 · Vite 5 · no UI library</li>
              <li>Photography: Pexels licence · cut-out via rembg</li>
              <li>Type: Syne, Manrope, Instrument Serif, IBM Plex Mono (OFL)</li>
              <li>Prof. Henrik Solberg is a fictional persona, built as a portfolio template.</li>
            </ul>
          </div>
        </div>

        <div className="site-foot__bar">
          <span>© 2026 Nordhavn Institute of Technology — fictional.</span>
          <span>55.7062° N · 12.5964° E</span>
        </div>
      </div>
    </footer>
  );
}
