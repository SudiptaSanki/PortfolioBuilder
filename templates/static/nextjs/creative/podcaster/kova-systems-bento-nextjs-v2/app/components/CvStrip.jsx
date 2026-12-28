'use client';

import { FileText } from 'lucide-react';

export default function CvStrip({ onRead, onOpen }) {
  return (
    <article className="bento-card cv-strip" data-testid="cv-strip" data-reveal aria-labelledby="cv-strip-title">
      <header className="card-head">
        <div className="card-head__text">
          <h3 className="card-title" id="cv-strip-title">
            Nine years, three roles
          </h3>
          <p className="card-sub">Halcyon Pay, Northline Studio and independent practice.</p>
        </div>
        <FileText size={17} strokeWidth={1.75} className="card-head__icon" aria-hidden="true" />
      </header>
      <p className="cv-strip__note">
        The full CV is on this page, with a printable A4 copy when you need one for a shortlist.
      </p>
      <div className="cv-strip__actions">
        <button type="button" className="btn btn--solid" onClick={() => onRead('experience')} data-testid="cv-strip-read">
          Read the experience
        </button>
        <button
          type="button"
          className="link-quiet cv-strip__print"
          onClick={onOpen}
          aria-haspopup="dialog"
          data-testid="cv-strip-print"
        >
          Print CV
        </button>
      </div>
    </article>
  );
}
