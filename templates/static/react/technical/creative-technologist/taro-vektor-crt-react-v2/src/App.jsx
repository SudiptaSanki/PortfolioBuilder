import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CrtBackdrop from './components/CrtBackdrop.jsx';
import IndexCard from './components/IndexCard.jsx';
import HoldSwitch from './components/HoldSwitch.jsx';
import ProjectPlate from './components/ProjectPlate.jsx';
import DetailDialog from './components/DetailDialog.jsx';
import NoteDialog from './components/NoteDialog.jsx';
import ArchiveSection from './components/ArchiveSection.jsx';
import NotesSection from './components/NotesSection.jsx';
import StudioSection from './components/StudioSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Reveal from './components/Reveal.jsx';
import { Ledger, IndexGrid } from './components/WorkViews.jsx';
import { ARCHIVE, FOOTER, HERO, NAV, NOTES, PROFILE, PROJECTS, WORK } from './data/content.js';

const SECTION_IDS = ['work', 'archive', 'notes', 'studio', 'contact'];

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else mq.removeListener(onChange);
    };
  }, []);
  return reduced;
}

const wideLayout = () =>
  typeof window !== 'undefined' && window.matchMedia('(min-width: 1180px) and (min-height: 620px)').matches;

export default function App() {
  const reduced = useReducedMotion();

  const [view, setView] = useState('ledger');
  const [displayView, setDisplayView] = useState('ledger');
  const [phase, setPhase] = useState('idle');
  const [hovered, setHovered] = useState(null);
  const [hoverShown, setHoverShown] = useState(PROJECTS[0].id);
  const [cardOpen, setCardOpen] = useState(() => wideLayout());
  const [active, setActive] = useState('work');

  const [detail, setDetail] = useState(null); // { mode: 'project' | 'archive', index }
  const [noteIndex, setNoteIndex] = useState(null);
  const [contactSeed, setContactSeed] = useState(null);

  const backdropApi = useRef(null);
  const holdDebug = useRef({ progress: 0, holding: false });

  const viewRef = useRef('ledger');
  const displayRef = useRef('ledger');
  const phaseRef = useRef('idle');
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  const timers = useRef({ leave: 0, contact: 0 });

  /* ---------------- View switch: Ledger <-> Grid ---------------- */
  const doSwitch = useCallback((target, source = 'ui') => {
    const next = target === 'toggle' ? (viewRef.current === 'ledger' ? 'grid' : 'ledger') : target;
    if (next !== 'ledger' && next !== 'grid') return;
    if (next === viewRef.current && phaseRef.current === 'idle') return;

    viewRef.current = next;
    setView(next);
    document.documentElement.dataset.view = next;
    setHovered(null);

    window.clearTimeout(timers.current.leave);
    if (displayRef.current === next) {
      phaseRef.current = 'idle';
      setPhase('idle');
      return;
    }
    const leaveMs = reducedRef.current ? 0 : 130;
    phaseRef.current = 'leaving';
    setPhase('leaving');
    timers.current.leave = window.setTimeout(() => {
      displayRef.current = next;
      setDisplayView(next);
      phaseRef.current = 'idle';
      setPhase('idle');
    }, leaveMs);
  }, []);

  useEffect(() => {
    return () => {
      window.clearTimeout(timers.current.leave);
      window.clearTimeout(timers.current.contact);
    };
  }, []);

  /* ---------------- Hover preview (ledger rows, desktop pointer) ---------------- */
  useEffect(() => {
    if (hovered) setHoverShown(hovered);
  }, [hovered]);

  const onHover = useCallback((id) => setHovered(id), []);
  const onHoverEnd = useCallback((id) => {
    setHovered((current) => (id === undefined || current === id ? null : current));
  }, []);

  /* ---------------- Drawers ---------------- */
  const openDetail = useCallback((mode, index) => {
    setHovered(null);
    setDetail({ mode, index });
  }, []);

  const openProject = useCallback(
    (id) => {
      const idx = PROJECTS.findIndex((p) => p.id === id);
      if (idx >= 0) openDetail('project', idx);
    },
    [openDetail]
  );

  const openArchive = useCallback((idx) => openDetail('archive', idx), [openDetail]);

  const openNote = useCallback((idx) => setNoteIndex(idx), []);

  const handleCommission = useCallback((item) => {
    const kindWord = item.kind ? item.kind.toLowerCase() : item.discipline.toLowerCase();
    const text = `Hi Taro,\n\nI'd like to talk about a project similar to ${item.title} (${item.year}, ${kindWord}).\n\nWhat we're making: \nTimeline: \nBudget range: `;
    setDetail(null);
    window.clearTimeout(timers.current.contact);
    timers.current.contact = window.setTimeout(
      () => {
        setContactSeed({ text, n: Date.now() });
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: reducedRef.current ? 'auto' : 'smooth', block: 'start' });
      },
      reducedRef.current ? 40 : 260
    );
  }, []);

  /* ---------------- Navigation + scroll state ---------------- */
  const handleNav = useCallback((id, e) => {
    if (!wideLayout()) setCardOpen(false);
    // At the very top, Work skips the hero and goes straight to the selected work list.
    if (id === 'work' && window.scrollY < 40) {
      if (e && e.preventDefault) e.preventDefault();
      const list = document.getElementById('work-list');
      if (list) list.scrollIntoView({ behavior: reducedRef.current ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const vh = window.innerHeight || 1;
      const y = window.scrollY || window.pageYOffset || 0;
      const p = y / vh;

      // CRT backdrop dims as the hero leaves: ambient depth behind the reading sections.
      let veil;
      if (p <= 0.45) veil = 0;
      else if (p <= 1) veil = ((p - 0.45) / 0.55) * 0.6;
      else veil = 0.6 + Math.min(1, (p - 1) / 0.5) * 0.22;
      document.documentElement.style.setProperty('--veil', Math.min(0.86, veil).toFixed(3));

      const line = y + vh * 0.38;
      let cur = 'work';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (top <= line) cur = id;
      }
      if (y + vh >= doc.scrollHeight - 4) cur = 'contact';
      setActive((prev) => (prev === cur ? prev : cur));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  /* ---------------- Keyboard shortcut: G ---------------- */
  const dialogOpen = detail !== null || noteIndex !== null;

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      if (detail !== null || noteIndex !== null) return;
      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        doSwitch('toggle', 'key');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doSwitch, detail, noteIndex]);

  useEffect(() => {
    document.documentElement.classList.toggle('dialog-open', dialogOpen);
    return () => document.documentElement.classList.remove('dialog-open');
  }, [dialogOpen]);

  /* ---------------- Debug API for the verification harness ---------------- */
  const debugState = useRef({});
  debugState.current = {
    view,
    displayView,
    phase,
    hovered,
    hoverShown,
    dialog: detail ? detail.mode : noteIndex !== null ? 'note' : null,
    detailMode: detail ? detail.mode : null,
    detailIndex: detail ? detail.index : null,
    noteIndex,
    cardOpen,
    active,
    reduced,
    projects: PROJECTS.length,
    archive: ARCHIVE.length,
    notes: NOTES.length
  };

  useEffect(() => {
    window.__taro = {
      getDebug() {
        const b = backdropApi.current
          ? backdropApi.current.getDebug()
          : { webgl: false, failed: true, frames: 0, time: 0, mouseAmp: 0, reduced: reducedRef.current };
        return {
          ...b,
          ...debugState.current,
          scrollY: Math.round(window.scrollY || 0),
          holdProgress: holdDebug.current.progress,
          holdHolding: holdDebug.current.holding
        };
      },
      sample() {
        return backdropApi.current && backdropApi.current.sample ? backdropApi.current.sample() : null;
      },
      setView(target) {
        doSwitch(target, 'api');
      }
    };
    return () => {
      delete window.__taro;
    };
  }, [doSwitch]);

  const hoverProject = PROJECTS.find((p) => p.id === hoverShown) || PROJECTS[0];
  const hoverOn = displayView === 'ledger' && phase === 'idle' && !!hovered && !dialogOpen && view === 'ledger';

  const detailItems = detail && detail.mode === 'archive' ? ARCHIVE : PROJECTS;

  return (
    <div className="app" id="top" data-view={displayView} data-phase={phase}>
      <CrtBackdrop apiRef={backdropApi} reduced={reduced} />
      <div className="crt-veil" aria-hidden="true" />

      <a className="skip-link" href="#work-list">
        Skip to selected work
      </a>

      <IndexCard
        open={cardOpen}
        onToggle={() => setCardOpen((o) => !o)}
        active={active}
        onNav={handleNav}
      />

      <main>
        <section id="work" className="work-section" aria-labelledby="work-heading">
          <div className="hero">
            <div className="col hero-inner">
              <h1 className="hero-title">{HERO.title}</h1>
              <p className="hero-lede">{HERO.lede}</p>
              <a className="scroll-cue" href="#work-list" aria-label="Scroll to selected work" onClick={(e) => handleNav('work', e)}>
                <span className="scroll-cue__label">{HERO.scrollLabel}</span>
                <span className="scroll-cue__line" aria-hidden="true">
                  <span className="scroll-cue__dot" />
                </span>
              </a>
            </div>
          </div>

          <div id="work-list" className="band band--work">
            <div className="col">
              <Reveal className="work-head">
                <div className="work-head__text">
                  <h2 id="work-heading">{WORK.heading}</h2>
                  <p className="lede">{WORK.lede}</p>
                </div>
                <div className="work-controls">
                  <HoldSwitch
                    view={view}
                    onSwitch={() => doSwitch('toggle', 'hold')}
                    reduced={reduced}
                    holdDebug={holdDebug}
                  />
                  <span className="kbd-hint">
                    or press <kbd>G</kbd>
                  </span>
                </div>
              </Reveal>

              <div className="work-stage" data-view={displayView} data-phase={phase}>
                {displayView === 'ledger' ? (
                  <Ledger key="ledger" onHover={onHover} onHoverEnd={onHoverEnd} onOpenProject={openProject} />
                ) : (
                  <IndexGrid key="grid" onOpenProject={openProject} />
                )}
              </div>
            </div>
          </div>
        </section>

        <ArchiveSection onOpenArchive={openArchive} />
        <NotesSection onOpenNote={openNote} />
        <StudioSection />
        <ContactSection seed={contactSeed} />
      </main>

      <footer className="footer">
        <div className="col footer-inner">
          <p className="footer-credit">{FOOTER.credit} No trackers, no analytics.</p>
          <nav className="footer-nav" aria-label="Footer">
            {NAV.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={(e) => handleNav(item.id, e)}>
                {item.label}
              </a>
            ))}
            <a href="#top" className="footer-top">
              Back to top
            </a>
          </nav>
        </div>
      </footer>

      <div
        className={`hover-plate ${hoverOn ? 'is-on' : ''}`}
        data-hover-plate={hovered || ''}
        aria-hidden="true"
      >
        <span className="plate-tag">{hoverProject.title}</span>
        <ProjectPlate project={hoverProject} />
      </div>

      <DetailDialog
        items={detailItems}
        index={detail ? detail.index : null}
        mode={detail ? detail.mode : 'project'}
        onClose={() => setDetail(null)}
        onNavigate={(next) => setDetail((d) => (d ? { ...d, index: next } : d))}
        onCommission={handleCommission}
      />
      <NoteDialog notes={NOTES} index={noteIndex} onClose={() => setNoteIndex(null)} />

      <p className="sr-only" aria-live="polite">
        {view === 'grid' ? 'Grid view' : 'Ledger view'}
      </p>
    </div>
  );
}
