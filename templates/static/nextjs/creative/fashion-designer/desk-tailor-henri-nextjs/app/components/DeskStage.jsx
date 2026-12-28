'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { TailorStage } from '../lib/stage.js';
import { fontsReady } from '../lib/forms.js';
import { tick as playSound } from '../lib/audio.js';
import Chrome from './Chrome.jsx';
import ProcessPanel from './ProcessPanel.jsx';
import AtelierPanel from './AtelierPanel.jsx';
import FittingPanel from './FittingPanel.jsx';
import DossierDialog from './DossierDialog.jsx';
import GuideDialog from './GuideDialog.jsx';
import { SrContent } from './AccessibleContent.jsx';

const INITIAL = { view: 'desk', swatch: 0, lamp: false, hover: null, reduced: false, portrait: false };

export default function DeskStage() {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const processRef = useRef(null);
  const atelierRef = useRef(null);
  const fittingRef = useRef(null);
  const toastTimer = useRef(null);
  const soundRef = useRef(false);

  const [snap, setSnap] = useState(INITIAL);
  const [ready, setReady] = useState(false);
  const [dossier, setDossier] = useState(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [soundOn, setSoundOn] = useState(false);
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
        stage = new TailorStage(canvasRef.current, {
          onChange: (s) => setSnap(s),
          onOpenDossier: (i) => setDossier(i),
          onTick: (kind) => { if (soundRef.current) playSound(kind); },
        });
        await stage.init();
        if (cancelled) {
          stage.dispose();
          return;
        }
        stageRef.current = stage;
        window.__tailorDebug = {
          get: () => stage.debug(),
          point: (n) => stage.point(n),
          stage,
          setDossier: (i) => setDossier(i),
          openGuide: () => setGuideOpen(true),
        };
        stage.emit(true);
        setReady(true);
      } catch (err) {
        console.error('Tailor stage failed to start', err);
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
    if (st) st.attachOverlays({ process: processRef.current, atelier: atelierRef.current, fitting: fittingRef.current });
  }, [snap.view, ready]);

  const onShortcut = useCallback((key) => {
    const st = stageRef.current;
    if (!st) return;
    st.go(key, key === 'book' ? { swatch: 0 } : {});
  }, []);

  const onBack = useCallback(() => {
    const st = stageRef.current;
    if (st) st.back();
  }, []);

  const onToggleLamp = useCallback(() => {
    const st = stageRef.current;
    if (st) st.toggleLamp();
  }, []);

  const onToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      soundRef.current = next;
      if (next) playSound('lamp');
      return next;
    });
  }, []);

  const setDossierIndex = useCallback((i) => {
    setDossier(i);
    const st = stageRef.current;
    if (st && st.state.view === 'book') st.setSwatch(i);
  }, []);

  return (
    <div
      className="desk-app"
      data-ready={ready ? '1' : '0'}
      data-view={snap.view}
      data-lamp={snap.lamp ? '1' : '0'}
      data-swatch={snap.swatch}
      data-portrait={snap.portrait ? '1' : '0'}
    >
      <canvas
        ref={canvasRef}
        className="desk-canvas"
        role="img"
        aria-label="Top-down 3D tailor’s cutting table: a linen-bound swatch book in the centre, heavy nickel shears and a chalk block top left, a manila pattern card and coiled tape measure top right, a brass spool tray with burgundy silk lining bottom left, and a stamped fitting ticket bottom right. The full text version follows."
      />
      {!ready && <p className="desk-boot">Laying the cloth on the cutting table…</p>}

      {ready && snap.view === 'process' && (
        <ProcessPanel panelRef={processRef} onClose={onBack} />
      )}

      {ready && snap.view === 'atelier' && (
        <AtelierPanel panelRef={atelierRef} onClose={onBack} />
      )}

      {ready && snap.view === 'fitting' && (
        <FittingPanel
          panelRef={fittingRef}
          onClose={onBack}
          onOpenGuide={() => setGuideOpen(true)}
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
        onToggleLamp={onToggleLamp}
        onToggleSound={onToggleSound}
        toast={toast}
      />

      <DossierDialog index={dossier} onClose={() => setDossier(null)} onChange={setDossierIndex} />
      <GuideDialog open={guideOpen} onClose={() => setGuideOpen(false)} />

      <SrContent />
    </div>
  );
}
