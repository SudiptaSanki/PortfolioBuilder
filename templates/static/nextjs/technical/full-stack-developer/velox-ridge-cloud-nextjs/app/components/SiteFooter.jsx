'use client';

export default function SiteFooter({ navRef }) {
  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  const goAnatomy = (e) => {
    e.preventDefault();
    if (navRef.current?.goMode) navRef.current.goMode(1);
    else document.getElementById('stage')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-foot">
      <div className="section-inner foot-inner">
        <div className="foot-brand">
          <p className="foot-word">Velox Ridge</p>
          <p className="foot-line">Technical trail running shoes, made for the long way down.</p>
          <p className="foot-note">A fictional brand and storefront, built as a template. No real orders are taken.</p>
        </div>
        <nav className="foot-col" aria-label="Explore">
          <p className="foot-col-title">Explore</p>
          <a href="#anatomy" onClick={goAnatomy}>
            Anatomy
          </a>
          <a href="#colorways" onClick={go('colorways')}>
            Colorways
          </a>
          <a href="#field-notes" onClick={go('field-notes')}>
            Field notes
          </a>
          <a href="#reserve" onClick={go('reserve')}>
            Reserve
          </a>
        </nav>
        <div className="foot-col">
          <p className="foot-col-title">Contact</p>
          <a href="mailto:reserve@veloxridge.example">reserve@veloxridge.example</a>
          <span>Replies within one working day</span>
          <span>Ships from Boulder, Colorado</span>
        </div>
      </div>
      <div className="section-inner foot-base">
        <span>© 2026 Velox Ridge</span>
        <span>VR-01 Summit, first run of 600 pairs</span>
      </div>
    </footer>
  );
}
