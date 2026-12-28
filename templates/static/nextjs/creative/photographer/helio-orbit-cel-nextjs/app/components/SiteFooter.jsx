'use client';

import { BRAND } from '../lib/data.js';

export default function SiteFooter({ onTop }) {
  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__mark">Helio <em>&amp;</em> Orbit</p>
        <p className="site-footer__note">
          A fictional portfolio for Dr. Tomás Herrera — every book, paper, DOI and show is invented
          for this template.
        </p>
        <p className="site-footer__side">
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          <button type="button" className="textlink textlink--light" data-testid="back-to-top" onClick={onTop}>
            Back to the top ↑
          </button>
        </p>
      </div>
    </footer>
  );
}
