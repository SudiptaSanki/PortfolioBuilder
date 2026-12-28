import React from 'react';
import { BRAND } from '../data/content.js';
import { LilyMark } from './TopBar.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a className="brand footer-brand-link" href="#top" aria-label="Giverny Echo — back to the top">
            <LilyMark />
            <span className="brand-name">
              Giverny <em>Echo</em>
            </span>
          </a>
          <p className="footer-disclaimer">
            Giverny Echo is an imagined centennial exhibition created as a design concept. It is not affiliated
            with any museum, estate or artist. All plates, notes and visitor details are original works made
            for this template.
          </p>
        </div>

        <div className="footer-col">
          <p className="footer-label">Visiting</p>
          <p>{BRAND.season}</p>
          <p>{BRAND.hours}</p>
          <p>{BRAND.address}</p>
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        </div>

        <div className="footer-col footer-end">
          <a className="text-link" href="#top">
            Back to top
          </a>
          <p className="footer-copy">© 2026 Giverny Echo</p>
          <p className="footer-copy">Light &amp; Water Centennial</p>
        </div>
      </div>
    </footer>
  );
}
