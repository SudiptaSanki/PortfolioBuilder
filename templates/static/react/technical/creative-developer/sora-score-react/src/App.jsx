import React, { useCallback, useEffect, useRef, useState } from 'react';
import Rails from './components/Rails.jsx';
import ScoreStage from './components/ScoreStage.jsx';
import MenuOverlay from './components/MenuOverlay.jsx';
import CaseView from './components/CaseView.jsx';
import useReducedMotion from './hooks/useReducedMotion.js';
import useAudioEngine from './hooks/useAudioEngine.js';
import { PROJECTS } from './data/projects.js';

export default function App() {
  const reduced = useReducedMotion();
  const audio = useAudioEngine();

  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTab, setMenuTab] = useState('tracks');
  const [caseIdx, setCaseIdx] = useState(null);
  const [soundOn, setSoundOn] = useState(false);
  const [notesOn, setNotesOn] = useState(true);
  const [soundPulsing, setSoundPulsing] = useState(false);
  const pulseTimer = useRef(null);

  const view = caseIdx !== null ? 'case' : menuOpen ? 'menu' : 'score';

  /* reflection of state on <html> makes verification + theme hooks trivial */
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.view = view;
    root.dataset.sound = soundOn ? 'on' : 'off';
    root.dataset.notes = notesOn ? 'on' : 'off';
    root.dataset.inverted = menuOpen ? 'true' : 'false';
  }, [view, soundOn, notesOn, menuOpen]);

  /* Escape closes the case first, then the menu */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (caseIdx !== null) setCaseIdx(null);
      else if (menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [caseIdx, menuOpen]);

  useEffect(() => {
    return () => {
      if (pulseTimer.current) clearTimeout(pulseTimer.current);
      audio.suspend();
    };
  }, [audio]);

  /* ---------- rail controls ---------- */
  const toggleSound = useCallback(() => {
    if (!soundOn) {
      audio.ensure();
      audio.playTick();
      setSoundOn(true);
      setSoundPulsing(true);
      if (pulseTimer.current) clearTimeout(pulseTimer.current);
      pulseTimer.current = setTimeout(() => setSoundPulsing(false), 520);
    } else {
      audio.suspend();
      setSoundOn(false);
      setSoundPulsing(false);
    }
  }, [soundOn, audio]);

  const toggleNotes = useCallback(() => setNotesOn((v) => !v), []);

  const pulseSound = useCallback(() => {
    if (reduced) return;
    setSoundPulsing(true);
    if (pulseTimer.current) clearTimeout(pulseTimer.current);
    pulseTimer.current = setTimeout(() => setSoundPulsing(false), 520);
  }, [reduced]);

  const handlePlayProject = useCallback(
    (i) => {
      if (!soundOn) return;
      const played = audio.playChord(i);
      if (played) pulseSound();
    },
    [soundOn, audio, pulseSound]
  );

  /* ---------- navigation ---------- */
  const openMenu = useCallback((tab = 'tracks') => {
    setCaseIdx(null);
    setMenuTab(tab);
    setMenuOpen(true);
  }, []);

  const handleMenuToggle = useCallback(() => {
    if (caseIdx !== null) {
      openMenu('tracks');
    } else if (menuOpen) {
      setMenuOpen(false);
    } else {
      openMenu('tracks');
    }
  }, [caseIdx, menuOpen, openMenu]);

  const handleSelectTab = useCallback((tab) => {
    if (tab === 'score') {
      setMenuOpen(false);
      return;
    }
    setMenuTab(tab);
  }, []);

  const openCase = useCallback((i) => {
    setMenuOpen(false);
    setCaseIdx(((i % PROJECTS.length) + PROJECTS.length) % PROJECTS.length);
  }, []);

  const closeCase = useCallback(() => setCaseIdx(null), []);
  const nextCase = useCallback(() => {
    setCaseIdx((i) => (i === null ? 0 : (i + 1) % PROJECTS.length));
  }, []);

  return (
    <div
      className={`app ${menuOpen ? 'is-inverted' : ''} ${view === 'score' ? 'is-score' : ''}`}
      data-testid="app"
      data-view={view}
      data-menu-tab={menuOpen ? menuTab : 'none'}
      data-sound={soundOn ? 'on' : 'off'}
      data-notes={notesOn ? 'on' : 'off'}
      data-reduced={reduced ? 'true' : 'false'}
    >
      <Rails
        menuOpen={menuOpen}
        soundOn={soundOn}
        notesOn={notesOn}
        soundPulsing={soundPulsing}
        onMenu={handleMenuToggle}
        onSound={toggleSound}
        onNotes={toggleNotes}
      />

      <ScoreStage
        visible={view === 'score'}
        notesOn={notesOn}
        reduced={reduced}
        onOpen={openCase}
        onPlayProject={handlePlayProject}
      />

      {menuOpen && <MenuOverlay tab={menuTab} onSelectTab={handleSelectTab} onOpenCase={openCase} />}

      {caseIdx !== null && <CaseView index={caseIdx} onClose={closeCase} onNext={nextCase} />}
    </div>
  );
}
