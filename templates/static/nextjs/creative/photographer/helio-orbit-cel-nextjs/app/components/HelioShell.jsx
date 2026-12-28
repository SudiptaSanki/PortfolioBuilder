'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, PLANET_BY_ID } from '../lib/data.js';
import useReducedMotion from './useReducedMotion.js';
import Preloader from './Preloader.jsx';
import ReticleCursor from './ReticleCursor.jsx';
import OrreryStage from './OrreryStage.jsx';
import TopBar from './TopBar.jsx';
import ChapterRail from './ChapterRail.jsx';
import MobileMenu from './MobileMenu.jsx';
import HeroChapter from './HeroChapter.jsx';
import StoryChapter from './StoryChapter.jsx';
import DetailsSheet from './DetailsSheet.jsx';
import SiteFooter from './SiteFooter.jsx';
import Dossier from './Dossier.jsx';
import InquiryDialog from './InquiryDialog.jsx';

/* One shared stage, five quiet chapters. Chapter copy stays a title + two sentences;
   everything denser (world index, shows, books, DOIs, calendar, press kit) opens in a sheet. */
export default function HelioShell() {
  const reduced = useReducedMotion();
  const [sparked, setSparked] = useState(false);
  const [active, setActive] = useState(0);
  const [dossierId, setDossierId] = useState(null);
  const [sheet, setSheet] = useState(null);
  const [inquiry, setInquiry] = useState({ open: false, type: 'Keynote', context: '' });
  const [menuOpen, setMenuOpen] = useState(false);

  const stageRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  const sparkedRef = useRef(sparked);
  sparkedRef.current = sparked;
  const dossierRef = useRef(dossierId);
  dossierRef.current = dossierId;
  const sheetRef = useRef(sheet);
  sheetRef.current = sheet;
  const menuRef = useRef(menuOpen);
  menuRef.current = menuOpen;
  const activeRef = useRef(active);
  activeRef.current = active;

  /* ---------------------------------------------------- scroll spy */
  useEffect(() => {
    let ticking = false;
    const compute = () => {
      ticking = false;
      const y = window.scrollY + window.innerHeight * 0.44;
      let idx = 0;
      for (let i = 0; i < CHAPTERS.length; i += 1) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= y) idx = i;
      }
      setActive((prev) => (prev === idx ? prev : idx));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(compute);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    compute();
    if (document.fonts?.ready) document.fonts.ready.then(compute).catch(() => {});
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  /* ---------------------------------------------------- chapter → stage + document flags */
  useEffect(() => {
    const st = stageRef.current;
    st?.setChapter(active);
    if (active > 0 && !sparkedRef.current) {
      setSparked(true);
      st?.spark({ instant: true });
    }
    if (dossierRef.current) {
      setDossierId(null);
      st?.releasePlanet();
    }
    setSheet(null);
    document.documentElement.dataset.chapter = String(active);
    return undefined;
  }, [active]);

  useEffect(() => {
    document.documentElement.dataset.sparked = sparked ? '1' : '0';
  }, [sparked]);

  useEffect(() => {
    const root = document.documentElement;
    if (dossierId) root.dataset.dossier = dossierId;
    else delete root.dataset.dossier;
  }, [dossierId]);

  /* ---------------------------------------------------- actions */
  const jumpTo = useCallback((i) => {
    const c = CHAPTERS[i];
    if (!c) return;
    const el = document.getElementById(c.id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, top), behavior: reducedRef.current ? 'auto' : 'smooth' });
    setMenuOpen(false);
    setSheet(null);
  }, []);

  const goTop = useCallback(() => {
    setDossierId(null);
    setSheet(null);
    setMenuOpen(false);
    setActive(0);
    stageRef.current?.resetOrbit();
    window.scrollTo({ top: 0, behavior: reducedRef.current ? 'auto' : 'smooth' });
  }, []);

  const handleSpark = useCallback(() => {
    if (sparkedRef.current) return;
    setSparked(true);
    const st = stageRef.current;
    if (reducedRef.current) st?.spark({ instant: true });
    else st?.spark();
  }, []);

  const selectPlanet = useCallback((id) => {
    if (!PLANET_BY_ID[id]) return;
    lastTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSheet(null);
    setDossierId(id);
    stageRef.current?.focusPlanet(id);
  }, []);

  const closeDossier = useCallback(() => {
    setDossierId(null);
    stageRef.current?.releasePlanet();
    const t = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (t && document.contains(t)) t.focus({ preventScroll: true });
  }, []);

  const openSheet = useCallback((key) => {
    setMenuOpen(false);
    setDossierId(null);
    stageRef.current?.releasePlanet();
    setSheet(key);
  }, []);

  const closeSheet = useCallback(() => setSheet(null), []);

  const openInquiry = useCallback((type = 'Keynote', context = '') => {
    setInquiry({ open: true, type, context });
  }, []);

  const closeInquiry = useCallback(() => {
    setInquiry((q) => (q.open ? { ...q, open: false } : q));
  }, []);

  const handleMenu = useCallback(() => {
    setMenuOpen((o) => {
      if (!o) {
        setSheet(null);
        setDossierId(null);
        stageRef.current?.releasePlanet();
      }
      return !o;
    });
  }, []);

  const handleStageReady = useCallback(() => {
    const st = stageRef.current;
    if (!st) return;
    if (activeRef.current > 0) st.setChapter(activeRef.current);
    if (dossierRef.current) st.focusPlanet(dossierRef.current);
  }, []);

  /* ---------------------------------------------------- global keys: Enter ignites, Escape layers back */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (document.querySelector('dialog[open]')) return; // native dialog handles its own cancel
        if (menuRef.current) {
          setMenuOpen(false);
          return;
        }
        if (sheetRef.current) {
          setSheet(null);
          return;
        }
        if (dossierRef.current) closeDossier();
        return;
      }
      if (e.key === 'Enter' && !sparkedRef.current && !menuRef.current) {
        const ae = document.activeElement;
        const idle = !ae || ae === document.body || ae === document.documentElement;
        if (idle) {
          e.preventDefault();
          handleSpark();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleSpark, closeDossier]);

  const dossierPlanet = dossierId ? PLANET_BY_ID[dossierId] : null;
  const inquiryPreset = useMemo(() => ({ type: inquiry.type, context: inquiry.context }), [inquiry.type, inquiry.context]);

  return (
    <>
      <a className="skip-link" href="#exoplanets">Skip to the chapters</a>
      <Preloader reduced={reduced} />
      <ReticleCursor reduced={reduced} />

      <OrreryStage
        ref={stageRef}
        reduced={reduced}
        sparked={sparked}
        chapter={active}
        onSelectPlanet={selectPlanet}
        onReady={handleStageReady}
      />

      <TopBar menuOpen={menuOpen} onBrand={goTop} onMenu={handleMenu} />

      <ChapterRail active={active} onJump={jumpTo} />

      <main id="main" tabIndex={-1}>
        <HeroChapter
          active={active}
          reduced={reduced}
          sparked={sparked}
          onSpark={handleSpark}
          onScrollNext={() => jumpTo(1)}
        />

        <StoryChapter
          active={active}
          index={1}
          id="exoplanets"
          testId="chapter-1"
          side="panel-right"
          num="02"
          label="Exoplanets"
          titleId="exo-title"
          title={<>Reading light <em>through</em> alien air.</>}
          lede="When a world crosses its star, a sliver of starlight carries its atmosphere to us. I work out how to read it."
          hint="or click any planet"
          linkLabel="Open the world index"
          linkTestId="open-sheet-worlds"
          sheetKey="worlds"
          onOpenSheet={openSheet}
        />

        <StoryChapter
          active={active}
          index={2}
          id="planetarium"
          testId="chapter-2"
          side="panel-left"
          num="03"
          label="Planetarium"
          titleId="dome-title"
          title={<>The dome at the edge of the <em>Pacific</em>.</>}
          lede="Eleven blocks from the water in Valparaíso, I direct the programme and still narrate two nights a week."
          linkLabel="Shows & dome specs"
          linkTestId="open-sheet-shows"
          sheetKey="shows"
          onOpenSheet={openSheet}
        />

        <StoryChapter
          active={active}
          index={3}
          id="publications"
          testId="chapter-3"
          side="panel-right"
          num="04"
          label="Publications"
          titleId="pub-title"
          title={<>Books, papers, and <em>other</em> ways of looking.</>}
          lede="The papers are where the arguments live. The books are where I get to say why they matter at midnight."
          linkLabel="Books & papers"
          linkTestId="open-sheet-pubs"
          sheetKey="pubs"
          onOpenSheet={openSheet}
        />

        <StoryChapter
          active={active}
          index={4}
          id="bookings"
          testId="chapter-4"
          side="panel-left"
          num="05"
          label="Bookings"
          titleId="bookings-title"
          title={<>Bring a <em>planet</em> to your room.</>}
          lede="Keynotes, workshops and dome commissions, usually confirmed four to six weeks ahead."
          linkLabel="Booking, calendar & press kit"
          linkTestId="open-sheet-booking"
          sheetKey="booking"
          onOpenSheet={openSheet}
        />
      </main>

      <SiteFooter onTop={goTop} />

      {sheet && (
        <DetailsSheet sheet={sheet} onClose={closeSheet} onSelectPlanet={selectPlanet} onBook={openInquiry} />
      )}

      {dossierPlanet && <Dossier planet={dossierPlanet} onClose={closeDossier} onInquire={openInquiry} />}

      <InquiryDialog open={inquiry.open} preset={inquiryPreset} onClose={closeInquiry} />

      <MobileMenu
        active={active}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onJump={jumpTo}
        onBook={(t) => openInquiry(t)}
      />

      <div className="sr-only" aria-live="polite" data-testid="reduced-indicator">{reduced ? 'reduced' : 'standard'}</div>
    </>
  );
}
