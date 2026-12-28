import { NAV, SHOW } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__inner shell">
        <div className="foot__brand">
          <span className="topbar__dots" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="foot__name">{SHOW.name}</span>
          <span className="foot__tag">{SHOW.tagline}</span>
        </div>

        <nav className="foot__nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
          <a href="#top">Top ↑</a>
        </nav>

        <p className="foot__small">
          © 2026 {SHOW.name} · {SHOW.studio} · {SHOW.schedule}
          <br />
          A fictional show, built as a portfolio template.
        </p>
      </div>
    </footer>
  );
}
