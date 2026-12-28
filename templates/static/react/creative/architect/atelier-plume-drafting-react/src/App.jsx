import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion, useFinePointer } from './hooks/useReducedMotion';
import { COMMISSIONS } from './data/commissions';
import { measureScrollbar, setLock } from './lib/scrollLock';
import Preloader from './components/Preloader';
import Crosshair from './components/Crosshair';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Commissions from './components/Commissions';
import Studio from './components/Studio';
import Brief from './components/Brief';
import Footer from './components/Footer';
import CommissionDialog from './components/CommissionDialog';
import BriefDialog from './components/BriefDialog';

const PIN_DATA = COMMISSIONS.map((c) => ({
  id: c.no,
  title: c.title,
  commissionId: c.id,
  pos: c.pin
}));

const SECTION_IDS = ['model', 'commissions', 'studio', 'brief'];

export default function App() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const [preDone, setPreDone] = useState(false);
  const [stageReady, setStageReady] = useState(false);
  const [active, setActive] = useState('model');
  const [sheetId, setSheetId] = useState(null);
  const [brief, setBrief] = useState({ open: false, prefill: null });

  const loading = !reduced && !preDone;
  const ready = !loading;

  useEffect(() => {
    if (reduced) setPreDone(true);
  }, [reduced]);

  useEffect(() => {
    setLock('is-loading', loading);
    return () => setLock('is-loading', false);
  }, [loading]);

  useEffect(() => {
    measureScrollbar();
    window.addEventListener('resize', measureScrollbar);
    return () => window.removeEventListener('resize', measureScrollbar);
  }, []);

  // Scroll-spy for the sheet tabs
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => {
      if (window.scrollY < 120) setActive('model');
    };
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, []);

  const openBrief = useCallback((prefill = null) => {
    setBrief({ open: true, prefill });
  }, []);

  const closeBrief = useCallback(() => {
    setBrief((b) => ({ ...b, open: false }));
  }, []);

  const openCommission = useCallback((id) => setSheetId(id), []);
  const closeCommission = useCallback(() => setSheetId(null), []);

  const briefFromCommission = useCallback((commission) => {
    setSheetId(null);
    setBrief({
      open: true,
      prefill: {
        type: commission.typeKey,
        ref: `Commission ${commission.no} — ${commission.title}`
      }
    });
  }, []);

  const stageReadyCb = useCallback(() => setStageReady(true), []);
  const sheet = sheetId ? COMMISSIONS.find((c) => c.id === sheetId) || null : null;

  return (
    <div className="app" data-ready={ready ? '1' : '0'} data-reduced={reduced ? '1' : '0'}>
      {loading && <Preloader ready={stageReady} onDone={() => setPreDone(true)} />}
      <Crosshair enabled={fine} />
      <Navbar active={active} onOpenBrief={() => openBrief(null)} />
      <main id="top">
        <Hero
          ready={ready}
          reduced={reduced}
          pins={PIN_DATA}
          onOpenCommission={openCommission}
          onStageReady={stageReadyCb}
        />
        <Commissions onOpenCommission={openCommission} />
        <Studio />
        <Brief onOpenBrief={() => openBrief(null)} />
      </main>
      <Footer onOpenBrief={() => openBrief(null)} />
      <CommissionDialog commission={sheet} onClose={closeCommission} onBriefFrom={briefFromCommission} />
      <BriefDialog open={brief.open} prefill={brief.prefill} onClose={closeBrief} />
    </div>
  );
}
