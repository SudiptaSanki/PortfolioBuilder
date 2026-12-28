import { useCallback, useEffect, useRef, useState } from 'react';
import LedPixelStage from './components/LedPixelStage.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import HeroSection from './components/HeroSection.jsx';
import StagesSection from './components/StagesSection.jsx';
import ShowsSection from './components/ShowsSection.jsx';
import ShowDialog from './components/ShowDialog.jsx';
import RigSection from './components/RigSection.jsx';
import StudioSection from './components/StudioSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import useReducedMotion from './hooks/useReducedMotion.js';
import useAudioPulse from './hooks/useAudioPulse.js';
import { SHOWS } from './data/content.js';

const SECTION_IDS = ['stages', 'shows', 'rig', 'studio', 'contact'];

export default function App() {
  const reduced = useReducedMotion();
  const [bpm, setBpm] = useState(120);
  const [active, setActive] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogIndex, setDialogIndex] = useState(null);
  const [receiptCode, setReceiptCode] = useState(null);

  const stageApi = useRef(null);
  const eqApi = useRef(null);
  const scrollRef = useRef({ veil: 0, y: 0 });

  const { audioOn, toggle: toggleAudio, audioDebugRef } = useAudioPulse(bpm);

  const uiRef = useRef({});
  uiRef.current = { bpm, active, menuOpen, dialogIndex, receiptCode, reduced, audioOn };

  /* Smooth anchor navigation with the fixed header offset. */
  const onNav = useCallback((id, event) => {
    if (event && event.preventDefault) event.preventDefault();
    setMenuOpen(false);
    const reducedNow = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: reducedNow ? 'auto' : 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.querySelector('.site-header');
    const offset = (header ? header.offsetHeight : 64) + 10;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: reducedNow ? 'auto' : 'smooth' });
  }, []);

  /* Scroll-spy active section + scroll-driven LED veil. */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const vh = window.innerHeight || 1;
      const y = window.scrollY || window.pageYOffset || 0;

      const stagesEl = document.getElementById('stages');
      const stagesTop = stagesEl ? stagesEl.getBoundingClientRect().top + y : vh;
      const span = Math.max(1, stagesTop - vh * 0.22);
      const p = Math.max(0, Math.min(1, y / span));
      const veil = Math.pow(p, 1.2) * 0.94;
      doc.style.setProperty('--veil', veil.toFixed(3));

      const line = y + vh * 0.36;
      let cur = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (top <= line) cur = id;
      }
      if (y + vh >= doc.scrollHeight - 6) cur = 'contact';
      scrollRef.current = { veil, y };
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

  /* Lock page scroll behind the production-sheet dialog. */
  useEffect(() => {
    document.documentElement.classList.toggle('dialog-open', dialogIndex !== null);
    return () => document.documentElement.classList.remove('dialog-open');
  }, [dialogIndex]);

  /* Verification API. */
  useEffect(() => {
    window.__voltaic = {
      getDebug() {
        const ui = uiRef.current;
        const s = stageApi.current
          ? stageApi.current.getDebug()
          : { webgl: false, failed: true, frames: 0, phase: 0, bpm: ui.bpm, pulseHz: ui.bpm / 60, uniformBpm: ui.bpm, reduced: ui.reduced };
        const eq = eqApi.current || { frames: 0, mode: null, bpm: ui.bpm, reduced: ui.reduced };
        const rigEl = document.querySelector('.rig-panel');
        const stageEl = document.querySelector('.stage-panel.is-active, .stage-item.is-open');
        return {
          ...s,
          audioOn: !!ui.audioOn,
          audioState: audioDebugRef.current.audioState,
          audioContexts: audioDebugRef.current.contextsCreated,
          beatsScheduled: audioDebugRef.current.beatsScheduled,
          active: ui.active,
          menuOpen: ui.menuOpen,
          dialogOpen: ui.dialogIndex !== null,
          dialogIndex: ui.dialogIndex,
          receipt: ui.receiptCode,
          rigMode: rigEl ? rigEl.getAttribute('data-rig-mode') : null,
          eqFrames: eq.frames,
          eqMode: eq.mode,
          stagesMode: document.querySelector('.stage-rail') ? 'rail' : document.querySelector('.stage-list') ? 'list' : null,
          stageActive: stageEl ? stageEl.getAttribute('data-stage') : null,
          reduced: ui.reduced,
          scrollY: Math.round(window.scrollY || 0),
          veil: Number((scrollRef.current.veil || 0).toFixed(3))
        };
      },
      sample() {
        return stageApi.current && stageApi.current.sample ? stageApi.current.sample() : null;
      }
    };
    return () => {
      delete window.__voltaic;
    };
  }, [audioDebugRef]);

  const stepShow = useCallback((dir) => {
    setDialogIndex((cur) => {
      if (cur === null) return cur;
      return (cur + dir + SHOWS.length) % SHOWS.length;
    });
  }, []);

  return (
    <div className="app">
      <LedPixelStage bpm={bpm} reduced={reduced} apiRef={stageApi} />
      <div className="led-veil" aria-hidden="true" />

      <a className="skip-link" href="#stages" onClick={(e) => onNav('stages', e)}>
        Skip to the stages
      </a>

      <SiteHeader active={active} onNav={onNav} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main>
        <HeroSection
          bpm={bpm}
          onChangeBpm={setBpm}
          audioOn={audioOn}
          onToggleAudio={toggleAudio}
          onNav={onNav}
        />

        <div className="page-body">
          <StagesSection reduced={reduced} />
          <ShowsSection onOpenShow={setDialogIndex} reduced={reduced} />
          <RigSection bpm={bpm} reduced={reduced} eqApiRef={eqApi} />
          <StudioSection reduced={reduced} />
          <ContactSection reduced={reduced} onReceiptChange={setReceiptCode} />
        </div>
      </main>

      <SiteFooter onNav={onNav} />

      <ShowDialog
        shows={SHOWS}
        index={dialogIndex}
        onClose={() => setDialogIndex(null)}
        onStep={stepShow}
      />
    </div>
  );
}
