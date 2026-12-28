'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CounterStage } from '../lib/stage.js';
import { fontsReady } from '../lib/forms.js';
import { tick as playTickSound } from '../lib/audio.js';
import Chrome from './Chrome.jsx';
import CalendarPanel from './CalendarPanel.jsx';
import ReservePanel from './ReservePanel.jsx';
import RecipeDialog from './RecipeDialog.jsx';
import MenuDialog from './MenuDialog.jsx';
import { SrContent } from './AccessibleContent.jsx';

const INITIAL = { view: 'desk', card: 0, service: false, page: 0, hover: null, reduced: false, portrait: false };

export default function CounterDesk() {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const mokaRef = useRef(null);
  const reserveRef = useRef(null);
  const toastTimer = useRef(null);
  const soundRef = useRef(false);

  const [snap, setSnap] = useState(INITIAL);
  const [ready, setReady] = useState(false);
  const [recipe, setRecipe] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [soundOn, setSoundOn] = useState(false);
  const [prefill, setPrefill] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [coarse] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : false
  );

  const showToast = useCallback((msg) => {
    setToast({ msg, id: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    let stage = null;
    let cancelled = false;
    (async () => {
      try {
        await fontsReady();
        if (cancelled) return;
        stage = new CounterStage(canvasRef.current, {
          onChange: (s) => setSnap(s),
          onOpenRecipe: (i) => setRecipe(i),
          onTick: (kind) => { if (soundRef.current) playTickSound(kind); },
        });
        await stage.init();
        if (cancelled) {
          stage.dispose();
          return;
        }
        stageRef.current = stage;
        window.__chefDebug = {
          get: () => stage.debug(),
          point: (n) => stage.point(n),
          stage,
          setRecipe: (i) => setRecipe(i),
          openMenu: () => setMenuOpen(true),
        };
        stage.emit(true);
        setReady(true);
      } catch (err) {
        console.error('Counter stage failed to start', err);
        if (!cancelled) window.location.replace('?no3d=1');
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(toastTimer.current);
      if (stage) stage.dispose();
      stageRef.current = null;
    };
  }, []);

  useEffect(() => {
    const st = stageRef.current;
    if (st) st.attachOverlays({ moka: mokaRef.current, reserve: reserveRef.current });
  }, [snap.view, ready]);

  const onShortcut = useCallback((key) => {
    const st = stageRef.current;
    if (!st) return;
    st.go(key, key === 'journal' ? { page: 0 } : {});
  }, []);

  const onBack = useCallback(() => {
    const st = stageRef.current;
    if (st) st.back();
  }, []);

  const onToggleService = useCallback(() => {
    const st = stageRef.current;
    if (st) st.toggleService();
  }, []);

  const onToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      soundRef.current = next;
      if (next) playTickSound('timer');
      return next;
    });
  }, []);

  const pickEvent = useCallback((ev) => {
    const st = stageRef.current;
    if (!st) return;
    setReceipt(null);
    setPrefill({
      iso: ev.iso,
      notes: `${ev.title} — ${ev.city} (${ev.day} ${ev.month})`,
      format: 'Counter tasting',
      guests: 2,
      stamp: Date.now(),
    });
    st.go('reserve');
  }, []);

  const setRecipeIndex = useCallback((i) => {
    setRecipe(i);
    const st = stageRef.current;
    if (st && st.state.view === 'tin') st.setCard(i);
  }, []);

  return (
    <div
      className="desk-app"
      data-ready={ready ? '1' : '0'}
      data-view={snap.view}
      data-service={snap.service ? '1' : '0'}
      data-card={snap.card}
      data-portrait={snap.portrait ? '1' : '0'}
    >
      <canvas
        ref={canvasRef}
        className="desk-canvas"
        role="img"
        aria-label="Top-down 3D chef’s counter: a hinged brass recipe tin in the centre, a copper kitchen timer top right, a moka pot and espresso cup top left, a linen pantry journal bottom left and a knife roll bottom right. The full text version follows."
      />
      {!ready && <p className="desk-boot">Warming the counter…</p>}

      {ready && snap.view === 'moka' && (
        <CalendarPanel panelRef={mokaRef} onClose={onBack} onPickEvent={pickEvent} />
      )}

      {ready && snap.view === 'reserve' && (
        <ReservePanel
          panelRef={reserveRef}
          onClose={onBack}
          onOpenMenu={() => setMenuOpen(true)}
          prefill={prefill}
          onToast={showToast}
          receipt={receipt}
          setReceipt={setReceipt}
        />
      )}

      <Chrome
        snap={snap}
        coarse={coarse}
        soundOn={soundOn}
        onShortcut={onShortcut}
        onBack={onBack}
        onToggleService={onToggleService}
        onToggleSound={onToggleSound}
        toast={toast}
      />

      <RecipeDialog index={recipe} onClose={() => setRecipe(null)} onChange={setRecipeIndex} />
      <MenuDialog open={menuOpen} onClose={() => setMenuOpen(false)} />

      <SrContent />
    </div>
  );
}
