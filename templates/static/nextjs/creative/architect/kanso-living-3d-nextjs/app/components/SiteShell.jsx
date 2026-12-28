'use client';

import { useCallback, useEffect, useState } from 'react';
import useReducedMotion from './useReducedMotion.js';
import Preloader from './Preloader.jsx';
import DimensionCursor from './DimensionCursor.jsx';
import SiteHeader from './SiteHeader.jsx';
import HeroStage from './HeroStage.jsx';
import MaterialLab from './MaterialLab.jsx';
import ResidenceShowcase from './ResidenceShowcase.jsx';
import ProcessMetrics from './ProcessMetrics.jsx';
import VisitCta from './VisitCta.jsx';
import SiteFooter from './SiteFooter.jsx';
import InquiryDialog from './InquiryDialog.jsx';

export default function SiteShell() {
  const reduced = useReducedMotion();
  const [inquiry, setInquiry] = useState({ open: false, residence: null });

  const openInquiry = useCallback((residence = null) => {
    setInquiry({ open: true, residence });
  }, []);
  const closeInquiry = useCallback(() => {
    setInquiry({ open: false, residence: null });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.reduced = reduced ? 'true' : 'false';
  }, [reduced]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Preloader reduced={reduced} />
      <DimensionCursor />
      <div className="corners" aria-hidden="true"><i /><i /><i /><i /></div>
      <SiteHeader reduced={reduced} onInquire={() => openInquiry(null)} />

      <main id="main" tabIndex={-1}>
        <HeroStage reduced={reduced} onInquire={() => openInquiry(null)} />
        <MaterialLab reduced={reduced} />
        <ResidenceShowcase reduced={reduced} onInquire={openInquiry} />
        <ProcessMetrics reduced={reduced} />
        <VisitCta onInquire={() => openInquiry(null)} />
      </main>

      <SiteFooter />
      <InquiryDialog open={inquiry.open} residence={inquiry.residence} reduced={reduced} onClose={closeInquiry} />
      <div className="sr-only" aria-live="polite" data-testid="reduced-indicator">{reduced ? 'reduced' : 'standard'}</div>
    </>
  );
}
