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
            Back to the stage <ArrowUpRight size={13} />
          </a>
        </div>

        <p className="site-foot__mark" aria-hidden="true">ROSTOVA · 2.39</p>

        <div className="site-foot__grid">
          <div className="site-foot__col">
            <h2>Prof. Elena Rostova</h2>
            <p>Lecturer in Cinema &amp; Documentary Cinematography, Lumen Academy of Film &amp; Media. Anamorphic optics, tungsten nights, the interview portrait and the long observational take.</p>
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
            <h2>Find the room</h2>
            <ul>
              <li>Screen Arts Wing, Room F3.08 — the Cutting Room</li>
              <li>Lumen Academy, Tallinn Old Town</li>
              <li>Tue &amp; Thu · 14:00–16:00</li>
              <li><a href="mailto:e.rostova@lumen.example">e.rostova@lumen.example</a></li>
            </ul>
          </div>
          <div className="site-foot__col">
            <h2>Colophon</h2>
            <ul>
              <li>React 18 · Vite 5 · no UI library</li>
              <li>Photography: Pexels licence · cut-out via rembg</li>
              <li>Type: Bebas Neue, Playfair Display, DM Sans, JetBrains Mono (OFL)</li>
              <li>Prof. Elena Rostova is a fictional persona, built as a portfolio template.</li>
            </ul>
          </div>
        </div>

        <div className="site-foot__bar">
          <span>© 2026 Lumen Academy of Film &amp; Media — fictional.</span>
          <span>59.4370° N · 24.7536° E</span>
        </div>
      </div>
    </footer>
  );
}
