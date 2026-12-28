'use client';

import { useCallback, useEffect, useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import Experience from './Experience';
import StackMatrix from './StackMatrix';
import CaseStudies from './CaseStudies';
import Credentials from './Credentials';
import CvContact from './CvContact';
import Footer from './Footer';
import CvDialog from './CvDialog';
import ContactDialog from './ContactDialog';
import CaseDialog from './CaseDialog';
import CvSheet from './CvSheet';
import Preloader from './Preloader';
import HudCursor from './HudCursor';
import usePrefersReducedMotion from './usePrefersReducedMotion';

export default function Portfolio() {
  const reduced = usePrefersReducedMotion();
  const [cvOpen, setCvOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeCase, setActiveCase] = useState(null);

  const openCv = useCallback(() => setCvOpen(true), []);
  const closeCv = useCallback(() => setCvOpen(false), []);
  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const openCase = useCallback((c) => setActiveCase(c), []);
  const closeCase = useCallback(() => setActiveCase(null), []);
  const contactFromCase = useCallback(() => {
    setActiveCase(null);
    setContactOpen(true);
  }, []);

  /* Scroll reveal (Zero-CLS: only opacity + transform). Reduced motion reveals everything at once. */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-inview'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-inview');
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduced]);

  return (
    <div className="app" id="app">
      <Preloader reduced={reduced} />
      <HudCursor />
      <Header onOpenCv={openCv} onOpenContact={openContact} reduced={reduced} />
      <main id="main">
        <Hero reduced={reduced} onOpenContact={openContact} />
        <Experience />
        <StackMatrix />
        <CaseStudies onOpenCase={openCase} reduced={reduced} />
        <Credentials />
        <CvContact onOpenCv={openCv} onOpenContact={openContact} />
      </main>
      <Footer />
      <CvDialog open={cvOpen} onClose={closeCv} />
      <ContactDialog open={contactOpen} onClose={closeContact} />
      <CaseDialog item={activeCase} onClose={closeCase} onContact={contactFromCase} />
      <div className="cv-print-only" aria-hidden="true">
        <CvSheet />
      </div>
    </div>
  );
}
