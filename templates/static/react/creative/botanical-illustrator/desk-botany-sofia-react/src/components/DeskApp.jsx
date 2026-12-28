import { useCallback, useEffect, useRef, useState } from 'react';
import { DeskStage } from '../lib/stage.js';
import { fontsReady } from '../lib/forms.js';
import { SPECIMENS, EXPEDITIONS, GRANTS, NOTES } from '../data/profile.js';
import Chrome from './Chrome.jsx';
import SpecimensPanel from './SpecimensPanel.jsx';
import FieldPanel from './FieldPanel.jsx';
import NotesPanel from './NotesPanel.jsx';
import ContactPanel from './ContactPanel.jsx';
import SpecimenDialog from './SpecimenDialog.jsx';
import CvDialog from './CvDialog.jsx';
import AccessiblePortfolio from './AccessiblePortfolio.jsx';

const INITIAL_STATE = {
  view: 'desk',
  sheetIndex: 0,
  fieldIndex: 0,
  notesTab: 'method',
  sun: false,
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
  const [specimenOpen, setSpecimenOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [coarse] = useState(() => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : false));

  const showToast = useCallback((msg) => {
    setToast({ msg, id: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const onOpenSpecimen = useCallback(() => setSpecimenOpen(true), []);
  const onChange = useCallback((s) => setState(s), []);

  useEffect(() => {
    let stage = null;
    let cancelled = false;
    (async () => {
      try {
        await fontsReady();
        if (cancelled) return;
        stage = new DeskStage(canvasRef.current, { onChange, onOpenSpecimen });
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
          openSpecimen: () => setSpecimenOpen(true),
          openCv: () => setCvOpen(true),
        };
        stage.emit(true);
        setReady(true);
      } catch (err) {
        console.error('Herbarium desk failed to start', err);
        if (!cancelled && onFail) onFail();
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(toastTimer.current);
      if (stage) stage.dispose();
      stageRef.current = null;
    };
  }, [onChange, onFail, onOpenSpecimen]);

  const handleNav = useCallback((key) => {
    const st = stageRef.current;
    if (st) st.go(key);
  }, []);

  const handleBack = useCallback(() => {
    const st = stageRef.current;
    if (st) st.back();
  }, []);

  const handleSun = useCallback(() => {
    const st = stageRef.current;
    if (st) st.toggleSun();
  }, []);

  const handleSheet = useCallback((i) => {
    const st = stageRef.current;
    if (st) st.setSheet(i);
  }, []);

  const handleField = useCallback((i) => {
    const st = stageRef.current;
    if (st) st.setField(i);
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
      data-sun={state.sun ? '1' : '0'}
      data-portrait={state.portrait ? '1' : '0'}
    >
      <canvas
        ref={canvasRef}
        className="desk-canvas"
        role="img"
        aria-label="Interactive top-down 3D herbarium desk: a slatted oak plant press holding six mounted specimen sheets, a greenhouse sun-lamp, glass seed jars with a brass magnifier, a linen field notebook and a brass herbarium tag. The full text version follows below."
      />

      {ready && view === 'specimens' && (
        <SpecimensPanel
          state={state}
          specimens={SPECIMENS}
          coarse={coarse}
          onSelect={handleSheet}
          onOpen={onOpenSpecimen}
        />
      )}

      {ready && view === 'field' && (
        <FieldPanel
          state={state}
          expeditions={EXPEDITIONS}
          grants={GRANTS}
          onSelect={handleField}
        />
      )}

      {ready && view === 'notes' && (
        <NotesPanel
          state={state}
          notes={NOTES}
          onSelect={handleTab}
        />
      )}

      {ready && view === 'contact' && (
        <ContactPanel
          onToast={showToast}
          onOpenCv={() => setCvOpen(true)}
        />
      )}

      <Chrome
        state={state}
        coarse={coarse}
        onNav={handleNav}
        onBack={handleBack}
        onSun={handleSun}
        onSheet={handleSheet}
        toast={toast}
      />

      <SpecimenDialog
        index={state.sheetIndex}
        open={specimenOpen}
        onClose={() => setSpecimenOpen(false)}
        onSelect={handleSheet}
      />
      <CvDialog open={cvOpen} onClose={() => setCvOpen(false)} />

      <AccessiblePortfolio mode="sr" />
    </div>
  );
}
