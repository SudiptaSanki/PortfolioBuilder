import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CrtBackdrop from './components/CrtBackdrop.jsx';
import IndexCard from './components/IndexCard.jsx';
import HoldSwitch from './components/HoldSwitch.jsx';
import ProjectPlate from './components/ProjectPlate.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';
import ContactDialog from './components/ContactDialog.jsx';
import { NotesDialog, StudioDialog } from './components/InfoDialogs.jsx';
import { Ledger, IndexGrid } from './components/WorkViews.jsx';
import { ONGOING_COUNT, PROFILE, PROJECTS } from './data/content.js';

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

function useStudioClock(timeZone) {
  const fmt = useMemo(
    () =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hourCycle: 'h23',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }),
    [timeZone]
  );
  const [time, setTime] = useState(() => fmt.format(new Date()));
  useEffect(() => {
    setTime(fmt.format(new Date()));
    const id = window.setInterval(() => setTime(fmt.format(new Date())), 1000);
    return () => window.clearInterval(id);
  }, [fmt]);
  return time;
}

export default function App() {
  const reduced = useReducedMotion();
  const clock = useStudioClock(PROFILE.clockZone);

  const [view, setView] = useState('ledger');
  const [displayView, setDisplayView] = useState('ledger');
  const [phase, setPhase] = useState('idle');
  const [hovered, setHovered] = useState(null);
  const [hoverShown, setHoverShown] = useState(PROJECTS[0].id);
  const [cardOpen, setCardOpen] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px) and (min-height: 620px)').matches
  );

  const [projectIndex, setProjectIndex] = useState(null);
  const [info, setInfo] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSeed, setContactSeed] = useState(null);

  const backdropApi = useRef(null);
  const holdDebug = useRef({ progress: 0, holding: false });

  const viewRef = useRef('ledger');
  const displayRef = useRef('ledger');
  const phaseRef = useRef('idle');
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  const timers = useRef({ leave: 0 });
  const contactTimer = useRef(0);

  /* ---------------- View switch: Phosphor Ledger <-> Index Grid ---------------- */
  const doSwitch = useCallback((target, source = 'ui') => {
    const next =
      target === 'toggle' ? (viewRef.current === 'ledger' ? 'grid' : 'ledger') : target;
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
      window.clearTimeout(contactTimer.current);
    };
  }, []);

  /* ---------------- Hover preview ---------------- */
  useEffect(() => {
    if (hovered) setHoverShown(hovered);
  }, [hovered]);

  const onHover = useCallback((id) => setHovered(id), []);
  const onHoverEnd = useCallback((id) => {
    setHovered((current) => (id === undefined || current === id ? null : current));
  }, []);

  /* ---------------- Dialogs ---------------- */
  const openProject = useCallback((id) => {
    const idx = PROJECTS.findIndex((p) => p.id === id);
    if (idx >= 0) {
      setHovered(null);
      setProjectIndex(idx);
    }
  }, []);

  const openContact = useCallback((seed = null) => {
    setContactSeed(seed);
    setContactOpen(true);
  }, []);

  const handleCommission = useCallback(
    (p) => {
      setProjectIndex(null);
      const seed = {
        message: `Hi Taro,\n\nI'd like to talk about a project similar to ${p.title} (${p.year}, ${p.discipline.toLowerCase()}).\n\nWhat we're making: \nTimeline: \nBudget range: `
      };
      window.clearTimeout(contactTimer.current);
      contactTimer.current = window.setTimeout(
        () => openContact(seed),
        reducedRef.current ? 0 : 240
      );
    },
    [openContact]
  );

  const handleNav = useCallback(
    (action) => {
      const compactLayout = !window.matchMedia('(min-width: 768px) and (min-height: 620px)').matches;
      if (action === 'work') {
        doSwitch('ledger', 'nav');
        if (compactLayout) setCardOpen(false);
      } else if (action === 'archive') {
        doSwitch('grid', 'nav');
        if (compactLayout) setCardOpen(false);
      } else if (action === 'notes') {
        setInfo('notes');
      } else if (action === 'studio') {
        setInfo('studio');
      } else if (action === 'contact') {
        openContact(null);
      }
    },
    [doSwitch, openContact]
  );

  /* ---------------- Keyboard shortcut: G ---------------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      if (projectIndex !== null || info !== null || contactOpen) return;
      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        doSwitch('toggle', 'key');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doSwitch, projectIndex, info, contactOpen]);

  const activeDialog =
    projectIndex !== null ? 'project' : info !== null ? info : contactOpen ? 'contact' : null;

  // Lock page scroll while any dialog is open (Modal manages native showModal/close + focus).
  useEffect(() => {
    document.documentElement.classList.toggle('dialog-open', activeDialog !== null);
    return () => document.documentElement.classList.remove('dialog-open');
  }, [activeDialog]);

  /* ---------------- Debug API for the verification harness ---------------- */
  const debugState = useRef({});
  debugState.current = {
    view,
    displayView,
    phase,
    hovered,
    hoverShown,
    dialog: activeDialog,
    projectIndex,
    cardOpen,
    clock,
    reduced,
    ongoing: ONGOING_COUNT,
    projects: PROJECTS.length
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
  const hoverOn =
    displayView === 'ledger' && phase === 'idle' && !!hovered && !activeDialog && view === 'ledger';

  return (
    <div className="app" data-view={displayView} data-phase={phase}>
      <CrtBackdrop apiRef={backdropApi} reduced={reduced} />
      <h1 className="sr-only">Taro Vektor — Creative Technologist &amp; Shader Engineer</h1>

      <header className="top-meta">
        <span className="top-tagline">{PROFILE.tagline}</span>
        <span className="top-right">
          <span className="top-loc">{PROFILE.base}</span>
          <span className="top-clock tnum" aria-label={`Studio clock — ${clock} Japan Standard Time`}>
            {clock} {PROFILE.clockLabel}
          </span>
        </span>
      </header>

      <IndexCard
        open={cardOpen}
        onToggle={() => setCardOpen((o) => !o)}
        onNav={handleNav}
        onEmail={() => openContact(null)}
        ongoingCount={ONGOING_COUNT}
      />

      <main id="work" className="work-layout" data-view={displayView} data-phase={phase}>
        <div className="work-rail">
          <span className="chip">SELECTED WORK</span>
          <span className="view-label" data-mode-label>
            {displayView === 'grid'
              ? `INDEX GRID — ${String(PROJECTS.length).padStart(2, '0')} WORKS`
              : `PHOSPHOR LEDGER — ${String(PROJECTS.length).padStart(2, '0')} WORKS`}
          </span>
        </div>

        <div className="work-stage">
          {displayView === 'ledger' ? (
            <Ledger key="ledger" onHover={onHover} onHoverEnd={onHoverEnd} onOpenProject={openProject} />
          ) : (
            <IndexGrid key="grid" onOpenProject={openProject} />
          )}
        </div>
      </main>

      <div
        className={`hover-plate ${hoverOn ? 'is-on' : ''}`}
        data-hover-plate={hovered || ''}
        aria-hidden="true"
      >
        <span className="plate-tag">
          {hoverProject.index} — {hoverProject.title}
        </span>
        <ProjectPlate project={hoverProject} />
      </div>

      <footer className="bottom-bar">
        <span className="bottom-hint">
          <kbd>G</kbd> SWITCH VIEW
        </span>
        <span className="bottom-credit">{PROFILE.name} — INDEPENDENT PRACTICE — © 2026</span>
        <HoldSwitch
          view={view}
          onSwitch={() => doSwitch('toggle', 'hold')}
          reduced={reduced}
          holdDebug={holdDebug}
        />
      </footer>

      <ProjectDialog
        index={projectIndex}
        onClose={() => setProjectIndex(null)}
        onNavigate={(next) => setProjectIndex(next)}
        onCommission={handleCommission}
      />
      <StudioDialog
        open={info === 'studio'}
        onClose={() => setInfo(null)}
        onContact={() => {
          setInfo(null);
          window.setTimeout(() => openContact(null), reducedRef.current ? 0 : 240);
        }}
      />
      <NotesDialog open={info === 'notes'} onClose={() => setInfo(null)} />
      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} seed={contactSeed} />

      <p className="sr-only" aria-live="polite">
        {view === 'grid' ? 'Index Grid view' : 'Phosphor Ledger view'}
      </p>
    </div>
  );
}
