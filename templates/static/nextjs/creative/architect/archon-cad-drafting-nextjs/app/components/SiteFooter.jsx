'use client';

import { useDemo } from './AppProvider.jsx';

export default function SiteFooter() {
  const { openDemo } = useDemo();
  return (
    <footer className="site-footer">
      <div className="site-footer__cell site-footer__brand">
        <strong>ARCHON CAD</strong>
        <span>VEKTOR SPATIAL LAB · SHEET A-101 · REV 1.4</span>
      </div>
      <div className="site-footer__cell site-footer__links">
        <a href="#sheet">Sheet</a>
        <a href="#plan-lab">Plan Lab</a>
        <button type="button" onClick={openDemo}>Book Demo</button>
      </div>
      <div className="site-footer__cell site-footer__meta">
        <span>© 2026 · ORIGINAL DEMO SHEET</span>
        <span>SCALE 1:50 · UNITS MM</span>
      </div>
    </footer>
  );
}
