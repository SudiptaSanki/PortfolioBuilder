import { useCallback, useEffect, useRef, useState } from 'react';
import { DeskStage } from '../lib/stage.js';
import { fontsReady, copyText } from '../lib/forms.js';
import { PERSON } from '../data/portfolio.js';
import Chrome from './Chrome.jsx';
import WorkBrowser from './WorkBrowser.jsx';
import PhoneScreen from './PhoneScreen.jsx';
import ProjectDialog from './ProjectDialog.jsx';
import ResumeDialog from './ResumeDialog.jsx';
import AccessiblePortfolio from './AccessiblePortfolio.jsx';

const INITIAL_STATE = { view: 'desk', sheetIndex: 0, flip: false, hover: null, tool: null, spreadDone: false, reduced: false };

export default function DeskApp({ onFail }) {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const laptopRef = useRef(null);
  const phoneRef = useRef(null);
  const toastTimer = useRef(null);
  const copyTimer = useRef(null);

  const [state, setState] = useState(INITIAL_STATE);
  const [ready, setReady] = useState(false);
  const [cat, setCat] = useState('All');
  const [projectId, setProjectId] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [coarse] = useState(() => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : false));

  const showToast = useCallback((msg) => {
    setToast({ msg, id: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const copyHandle = useCallback(async () => {
    const ok = await copyText(PERSON.handle);
    showToast(ok ? `Copied ${PERSON.handle}` : `Copy blocked — it's ${PERSON.handle}`);
    if (ok) {
      setCopiedHandle(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedHandle(false), 2200);
    }
  }, [showToast]);

  useEffect(() => {
    let stage = null;
    let cancelled = false;
    (async () => {
      try {
        await fontsReady();
        if (cancelled) return;
        stage = new DeskStage(canvasRef.current, { onChange: (s) => setState(s) });
        stage.onCopyHandle = copyHandle;
        stage.onResume = () => setResumeOpen(true);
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
          openProject: (id) => setProjectId(id),
          openResume: () => setResumeOpen(true),
        };
        stage.emit(true);
        setReady(true);
      } catch (err) {
        console.error('Desk stage failed to start', err);
        if (!cancelled && onFail) onFail();
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(toastTimer.current);
      clearTimeout(copyTimer.current);
      if (stage) stage.dispose();
      stageRef.current = null;
    };
  }, [copyHandle, onFail]);

  // hand the overlay elements to the stage so it can position them over the 3D screen
  useEffect(() => {
    const st = stageRef.current;
    if (st) st.attachOverlays({ laptop: laptopRef.current, phone: phoneRef.current });
  }, [state.view, ready]);

  const onShortcut = useCallback((key) => {
    const st = stageRef.current;
    if (!st) return;
    if (key === 'laptop') st.go('laptop');
    else if (key === 'folder') st.go('folder', { spread: 1 });
    else if (key === 'tools') st.go('tools');
    else if (key === 'phone') st.go('phone');
  }, []);

  const onBack = useCallback(() => {
    const st = stageRef.current;
    if (st) st.back();
  }, []);

  return (
    <div className="desk-app" data-ready={ready ? '1' : '0'} data-view={state.view}>
      <canvas
        ref={canvasRef}
        className="desk-canvas"
        role="img"
        aria-label="Interactive top-down 3D desk with a laptop, a PORT FOLIO folder, an acrylic ID badge, a tools sheet and a phone. The full text version is below."
      />

      {ready && state.view === 'laptop' && (
        <WorkBrowser ref={laptopRef} cat={cat} onCat={setCat} onOpen={(id) => setProjectId(id)} />
      )}

      {ready && state.view === 'phone' && (
        <PhoneScreen ref={phoneRef} onResume={() => setResumeOpen(true)} onToast={showToast} />
      )}

      <Chrome
        state={state}
        coarse={coarse}
        onShortcut={onShortcut}
        onBack={onBack}
        onCopyHandle={copyHandle}
        copied={copiedHandle}
        toast={toast}
      />

      <ProjectDialog projectId={projectId} onClose={() => setProjectId(null)} onChange={setProjectId} />
      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <AccessiblePortfolio mode="sr" />
    </div>
  );
}
