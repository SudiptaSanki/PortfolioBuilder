import { useCallback, useEffect, useRef, useState } from 'react';
import { DeskStage } from '../lib/stage.js';
import { fontsReady } from '../lib/forms.js';
import { WORKS, PRACTICE_SHEETS, TOOLS } from '../data/profile.js';
import Chrome from './Chrome.jsx';
import ModelPanel from './ModelPanel.jsx';
import PracticeSheet from './PracticeSheet.jsx';
import ToolsPanel from './ToolsPanel.jsx';
import ContactPanel from './ContactPanel.jsx';
import WorkDialog from './WorkDialog.jsx';
import CvDialog from './CvDialog.jsx';
import AccessiblePortfolio from './AccessiblePortfolio.jsx';

const INITIAL_STATE = {
  view: 'desk',
  sheetIndex: 0,
  workIndex: 0,
  practiceIndex: 0,
  toolIndex: null,
  lamp: false,
  hover: null,
  reduced: false,
  portrait: false,
};

export default function DeskApp({ onFail }) {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const toastTimer = useRef(null);
  const pinnedTool = useRef(null);

  const [state, setState] = useState(INITIAL_STATE);
  const [ready, setReady] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [coarse] = useState(() => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : false));

  const showToast = useCallback((msg) => {
    setToast({ msg, id: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const onOpenWork = useCallback(() => setWorkOpen(true), []);
  const onChange = useCallback((s) => setState(s), []);

  useEffect(() => {
    let stage = null;
    let cancelled = false;
    (async () => {
      try {
        await fontsReady();
        if (cancelled) return;
        stage = new DeskStage(canvasRef.current, { onChange, onOpenWork });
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
          openWork: () => setWorkOpen(true),
          openCv: () => setCvOpen(true),
        };
        stage.emit(true);
        setReady(true);
      } catch (err) {
        console.error('Drafting desk failed to start', err);
        if (!cancelled && onFail) onFail();
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(toastTimer.current);
      if (stage) stage.dispose();
      stageRef.current = null;
    };
  }, [onChange, onFail, onOpenWork]);

  // leaving the tools view drops any pinned row
  useEffect(() => {
    if (state.view !== 'tools') pinnedTool.current = null;
  }, [state.view]);

  const handleNav = useCallback((key) => {
    const st = stageRef.current;
    if (!st) return;
    st.go(key);
  }, []);

  const handleBack = useCallback(() => {
    const st = stageRef.current;
    if (st) st.back();
  }, []);

  const handleLamp = useCallback(() => {
    const st = stageRef.current;
    if (st) st.toggleLamp();
  }, []);

  const handleSheet = useCallback((i) => {
    const st = stageRef.current;
    if (st) st.setSheet(i);
  }, []);

  const handleWork = useCallback((i) => {
    const st = stageRef.current;
    if (st) st.setWork(i);
  }, []);

  const handlePractice = useCallback((i) => {
    const st = stageRef.current;
    if (st) st.setPractice(i);
  }, []);

  const handleTool = useCallback((i, how) => {
    const st = stageRef.current;
    if (!st) return;
    if (how === 'click') {
      if (pinnedTool.current === i) {
        pinnedTool.current = null;
        st.setTool(null);
      } else {
        pinnedTool.current = i;
        st.setTool(i);
      }
      return;
    }
    // hover / focus
    if (pinnedTool.current != null) return;
    st.setTool(i);
  }, []);

  const { view } = state;

  return (
    <div
      className="desk-app"
      data-ready={ready ? '1' : '0'}
      data-view={view}
      data-lamp={state.lamp ? '1' : '0'}
      data-portrait={state.portrait ? '1' : '0'}
    >
      <canvas
        ref={canvasRef}
        className="desk-canvas"
        role="img"
        aria-label="Interactive top-down 3D drafting desk: rolled blueprints, a foam-and-timber scale model, a tracing-paper stack, a brass compass and scale ruler, a swing-arm lamp and a redline contact card. The full text version follows below."
      />

      {ready && view === 'model' && (
        <ModelPanel
          state={state}
          works={WORKS}
          coarse={coarse}
          onSelect={handleWork}
          onOpen={onOpenWork}
        />
      )}

      {ready && view === 'practice' && (
        <PracticeSheet
          state={state}
          sheets={PRACTICE_SHEETS}
          coarse={coarse}
          onSelect={handlePractice}
          onTurn={(dir) => handlePractice(state.practiceIndex + dir)}
        />
      )}

      {ready && view === 'tools' && (
        <ToolsPanel
          state={state}
          tools={TOOLS}
          coarse={coarse}
          onActivate={handleTool}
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
        onLamp={handleLamp}
        onSheet={handleSheet}
        toast={toast}
      />

      <WorkDialog
        index={state.workIndex}
        open={workOpen}
        onClose={() => setWorkOpen(false)}
        onSelect={handleWork}
      />
      <CvDialog open={cvOpen} onClose={() => setCvOpen(false)} />

      <AccessiblePortfolio mode="sr" />
    </div>
  );
}
