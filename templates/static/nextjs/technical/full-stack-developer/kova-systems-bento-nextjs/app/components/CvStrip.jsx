'use client';

import { ArrowUpRight, FileText } from 'lucide-react';

export default function CvStrip({ onOpen }) {
  return (
    <article className="bento-card cv-strip" data-testid="cv-strip" data-reveal aria-labelledby="cv-strip-title">
      <header className="card-head">
        <div className="card-head__text">
          <p className="card-label">Curriculum vitae</p>
          <h3 className="card-title" id="cv-strip-title">
            Nine years, three chapters
          </h3>
        </div>
        <FileText size={17} strokeWidth={1.75} className="card-head__icon" aria-hidden="true" />
      </header>
      <p className="cv-strip__note">
        From independent practice to design systems lead. Roles, capabilities, education and a printable page ready for PDF.
      </p>
      <div className="cv-strip__actions">
        <button type="button" className="btn btn--solid btn--icon" onClick={onOpen} data-testid="cv-open" aria-haspopup="dialog">
          <span>Open the CV</span>
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </button>
        <span className="cv-strip__meta mono">Updated Nov 2026</span>
      </div>
    </article>
  );
}
