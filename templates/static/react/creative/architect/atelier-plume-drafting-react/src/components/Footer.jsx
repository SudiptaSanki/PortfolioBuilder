export default function Footer({ onOpenBrief }) {
  return (
    <footer className="foot">
      <div className="wrap foot__row">
        <span className="foot__brand">
          <i aria-hidden="true" />
          Atelier Plume — Spatial &amp; Exhibition Design
        </span>
        <nav className="foot__links" aria-label="Footer">
          <a href="#model">01 Model</a>
          <a href="#commissions">02 Commissions</a>
          <a href="#studio">03 Studio</a>
          <button type="button" onClick={onOpenBrief}>
            04 Brief
          </button>
        </nav>
      </div>
      <div className="wrap foot__row foot__row--sub">
        <span>© 2026 Atelier Plume SAS · 14 Quai Turenne, Nantes · studio@atelierplume.fr</span>
        <span>Drawn in Nantes · 1:50</span>
      </div>
    </footer>
  );
}
