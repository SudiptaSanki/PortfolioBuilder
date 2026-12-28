import { useCallback, useEffect, useState } from 'react';
import { PLATES } from './data/site.js';
import useReducedMotion from './hooks/useReducedMotion.js';
import SiteHeader from './components/SiteHeader.jsx';
import Corridor from './components/Corridor.jsx';
import SeriesLedger from './components/SeriesLedger.jsx';
import Exhibitions from './components/Exhibitions.jsx';
import AboutNote from './components/AboutNote.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import IndexSheet from './components/IndexSheet.jsx';
import MonographDialog from './components/MonographDialog.jsx';
import InquiryDialog from './components/InquiryDialog.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const [stageReady, setStageReady] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [monographId, setMonographId] = useState(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [presetPlate, setPresetPlate] = useState('');

  const ready = stageReady && fontsReady;

  // Fonts: the data-URI faces should be ready almost immediately, but never let a
  // missing font face hold the ready flag past 2.2 s.
  useEffect(() => {
    let alive = true;
    const done = () => {
      if (alive) setFontsReady(true);
    };
    if (document.fonts && document.fonts.load) {
      Promise.race([
        Promise.all([
          document.fonts.load('500 13px Switzer'),
          document.fonts.load('400 40px Newsreader'),
          document.fonts.load('italic 400 16px Tinos')
        ]).then(() => document.fonts.ready),
        new Promise((resolve) => setTimeout(resolve, 2200))
      ]).then(done, done);
    } else {
      done();
    }
    return () => {
      alive = false;
    };
  }, []);

  // Header state
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // One scroll lock for any open dialog
  const anyDialogOpen = indexOpen || monographId !== null || inquiryOpen;
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', anyDialogOpen);
  }, [anyDialogOpen]);

  // Scroll reveals for below-the-fold blocks
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduced || !('IntersectionObserver' in window)) {
      blocks.forEach((b) => b.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    blocks.forEach((b) => {
      if (!b.classList.contains('is-in')) io.observe(b);
    });
    return () => io.disconnect();
  }, [reduced]);

  const handleStageReady = useCallback(() => setStageReady(true), []);

  const openPlate = useCallback((id) => setMonographId(id), []);
  const closeMonograph = useCallback(() => setMonographId(null), []);

  const openInquiry = useCallback((plateId = '') => {
    setPresetPlate(plateId);
    setInquiryOpen(true);
  }, []);
  const closeInquiry = useCallback(() => setInquiryOpen(false), []);

  const inquireFromMonograph = useCallback((plateId) => {
    setMonographId(null);
    setPresetPlate(plateId || '');
    setInquiryOpen(true);
  }, []);

  const openIndex = useCallback(() => setIndexOpen(true), []);
  const closeIndex = useCallback(() => setIndexOpen(false), []);

  const scrollToSection = useCallback(
    (id) => {
      setIndexOpen(false);
      document.documentElement.classList.remove('is-locked');
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }, 40);
    },
    [reduced]
  );

  const inquireFromIndex = useCallback(() => {
    setIndexOpen(false);
    setPresetPlate('');
    setInquiryOpen(true);
  }, []);

  const monographPlate = monographId ? PLATES.find((p) => p.id === monographId) || null : null;

  return (
    <div className="app" data-ready={ready ? '1' : '0'} data-reduced={reduced ? '1' : '0'}>
      <a className="skip-link" href="#series">
        Skip to the series
      </a>

      <SiteHeader stuck={stuck} onOpenIndex={openIndex} indexOpen={indexOpen} />

      <main>
        <Corridor reduced={reduced} onOpenPlate={openPlate} onStageReady={handleStageReady} />
        <SeriesLedger onOpenPlate={openPlate} />
        <Exhibitions onOpenInquiry={() => openInquiry('')} />
        <AboutNote />
      </main>

      <SiteFooter onOpenIndex={openIndex} onOpenInquiry={() => openInquiry('')} />

      <IndexSheet open={indexOpen} onClose={closeIndex} onNavigate={scrollToSection} onInquire={inquireFromIndex} />
      <MonographDialog plate={monographPlate} onClose={closeMonograph} onInquire={inquireFromMonograph} />
      <InquiryDialog open={inquiryOpen} presetPlate={presetPlate} onClose={closeInquiry} />
    </div>
  );
}
