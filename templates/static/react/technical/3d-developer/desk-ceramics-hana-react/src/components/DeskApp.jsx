import { useCallback, useEffect, useRef, useState } from 'react';
import { DeskStage } from '../lib/stage.js';
import { fontsReady } from '../lib/forms.js';
import { VESSELS, GLAZES, PROCESS, FIRING_TIMETABLE, FIRING_LOG, NOTEBOOK } from '../data/profile.js';
import Chrome from './Chrome.jsx';
import VesselsPanel from './VesselsPanel.jsx';
import GlazePanel from './GlazePanel.jsx';
import ProcessPanel from './ProcessPanel.jsx';
import NotebookPanel from './NotebookPanel.jsx';
import ContactPanel from './ContactPanel.jsx';
import VesselDialog from './VesselDialog.jsx';
import ScheduleDialog from './ScheduleDialog.jsx';
import AccessiblePortfolio from './AccessiblePortfolio.jsx';

const INITIAL_STATE = {
  view: 'desk',
  vesselIndex: 0,
  tileIndex: 0,
  notesTab: 'exhibitions',
  kiln: false,
  hover: null,
  reduced: false,
  portrait: false,
};

export default function DeskApp({ onFail }) {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const toastTimer = useRef(null);

  const [state, setState] = useState(INITIAL_STATE);
  const [ready, setReady] = useState(false);
  const [vesselOpen, setVesselOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [coarse] = useState(() => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : false));

  const showToast = useCallback((msg) => {
    setToast({ msg, id: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const onOpenVessel = useCallback(() => setVesselOpen(true), []);
  const onChange = useCallback((s) => setState(s), []);

  useEffect(() => {
    let stage = null;
    let cancelled = false;
    (async () => {
      try {
        await fontsReady();
        if (cancelled) return;
        stage = new DeskStage(canvasRef.current, { onChange, onOpenVessel });
        await stage.init();
        if (cancelled) {
          stage.dispose();
          return;
        }
        stageRef.current = stage;
        window.__deskDebug = {
          get: () => stage.debug(),
          stage,
          project: (x, y, z) => stage.projectPoint(x, y, z),
          propPoint: (key) => stage.propScreenPoint(key),
          openVessel: () => setVesselOpen(true),
          openSchedule: () => setScheduleOpen(true),
        };
        stage.emit(true);
        setReady(true);
      } catch (err) {
        console.error('Glaze workbench failed to start', err);
        if (!cancelled && onFail) onFail();
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(toastTimer.current);
      if (stage) stage.dispose();
      stageRef.current = null;
    };
  }, [onChange, onFail, onOpenVessel]);

  const handleNav = useCallback((key) => {
    const st = stageRef.current;
    if (st) st.go(key);
  }, []);

  const handleBack = useCallback(() => {
    const st = stageRef.current;
    if (st) st.back();
  }, []);

  const handleKiln = useCallback(() => {
    const st = stageRef.current;
    if (st) st.toggleKiln();
  }, []);

  const handleVessel = useCallback((i) => {
    const st = stageRef.current;
    if (st) st.setVessel(i);
  }, []);

  const handleTile = useCallback((i) => {
    const st = stageRef.current;
    if (st) st.setTile(i);
  }, []);

  const handleTab = useCallback((tab) => {
    const st = stageRef.current;
    if (st) st.setNotesTab(tab);
  }, []);

  const { view } = state;

  return (
    <div
      className="desk-app"
      data-ready={ready ? '1' : '0'}
      data-view={view}
      data-kiln={state.kiln ? '1' : '0'}
      data-portrait={state.portrait ? '1' : '0'}
    >
      <canvas
        ref={canvasRef}
        className="desk-canvas"
        role="img"
        aria-label="Interactive top-down 3D glaze workbench: a walnut banding wheel holding a thrown stoneware vessel, a glaze test-tile board, a wire clay cutter and wooden ribs, a cloth-bound firing notebook and a stamped packing tag with wax seal. The full text version follows below."
      />

      {ready && view === 'vessels' && (
        <VesselsPanel
          state={state}
          vessels={VESSELS}
          coarse={coarse}
          onSelect={handleVessel}
          onOpen={onOpenVessel}
        />
      )}

      {ready && view === 'glazes' && (
        <GlazePanel
          state={state}
          glazes={GLAZES}
          log={FIRING_LOG}
          onSelect={handleTile}
          onKiln={handleKiln}
        />
      )}

      {ready && view === 'process' && (
        <ProcessPanel process={PROCESS} timetable={FIRING_TIMETABLE} />
      )}

      {ready && view === 'notes' && (
        <NotebookPanel state={state} notebook={NOTEBOOK} onSelect={handleTab} />
      )}

      {ready && view === 'contact' && (
        <ContactPanel onToast={showToast} onOpenSchedule={() => setScheduleOpen(true)} />
      )}

      <Chrome
        state={state}
        coarse={coarse}
        onNav={handleNav}
        onBack={handleBack}
        onKiln={handleKiln}
        onVessel={handleVessel}
        toast={toast}
      />

      <VesselDialog
        index={state.vesselIndex}
        open={vesselOpen}
        onClose={() => setVesselOpen(false)}
        onSelect={handleVessel}
      />
      <ScheduleDialog open={scheduleOpen} onClose={() => setScheduleOpen(false)} />

      <AccessiblePortfolio mode="sr" />
    </div>
  );
}
