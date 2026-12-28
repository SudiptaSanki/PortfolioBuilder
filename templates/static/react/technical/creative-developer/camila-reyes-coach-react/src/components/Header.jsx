export default function Header({ stuck, onOpenMenu, menuOpen }) {
  return (
    <header className="site-head" data-stuck={stuck ? '1' : '0'}>
      <a className="brand" href="#top" aria-label="Camila Reyes — back to top">
        <span className="brand__name">Camila Reyes</span>
        <span className="brand__role">Executive Coach &amp; Founder Advisor</span>
      </a>
      <button
        type="button"
        className="menu-link"
        onClick={onOpenMenu}
        aria-haspopup="dialog"
        aria-controls="menu-sheet"
        aria-expanded={menuOpen ? 'true' : 'false'}
        data-menu-btn
      >
        <span className="menu-link__dot" aria-hidden="true" />
        <span>Menu</span>
      </button>
    </header>
  );
}
