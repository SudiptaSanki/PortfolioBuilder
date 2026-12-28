import { Mark } from './Icons.jsx';

export default function Footer({ onOpenScope }) {
  return (
    <footer className="site-foot" aria-label="Studio footer" data-testid="footer">
      <div className="site-foot__in">
        <div className="site-foot__brand">
          <Mark size={30} />
          <p className="site-foot__line site-foot__line--one">
            <span className="site-foot__name">NORTHWIND DIGITAL</span> — Product design &amp;
            engineering for B2B teams
            <span className="site-foot__city"> · Copenhagen · Remote-first</span>
          </p>
        </div>
        <nav className="site-foot__nav" aria-label="Footer">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#studio">Studio</a>
          <button type="button" className="linklike" onClick={onOpenScope} data-testid="footer-scope">
            Scope a Project
          </button>
          <a href="mailto:hello@northwind.digital">hello@northwind.digital</a>
        </nav>
        <p className="site-foot__line site-foot__line--two">
          © 2026 Northwind Digital · CVR 41 20 88 16
          <span className="site-foot__cred"> · Photography via Pexels · Built in React 18</span>
        </p>
      </div>
    </footer>
  );
}
