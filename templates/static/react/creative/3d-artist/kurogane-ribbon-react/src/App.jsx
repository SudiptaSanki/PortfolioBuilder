import { useCallback, useEffect, useRef, useState } from 'react';
import Ribbon from './components/Ribbon.jsx';
import FullIndex from './components/FullIndex.jsx';
import ProjectSheet from './components/ProjectSheet.jsx';
import ProfileModal from './components/ProfileModal.jsx';
import ContactModal from './components/ContactModal.jsx';
import useReducedMotion from './hooks/useReducedMotion.js';
import { FEATURED, PROJECTS, pad2 } from './data/projects.js';

const FEATURED_COUNT = FEATURED.length;
const TOTAL = PROJECTS.length;

export default function App() {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState('featured');
  const [idx, setIdx] = useState(0);
  const [active, setActive] = useState(null); // { index, rect, source }
  const [modal, setModal] = useState(null); // 'profile' | 'contact' | null

  const ribbonApi = useRef(null);
  const startIndexRef = useRef(0);
  const idxRef = useRef(0);
  const activeRef = useRef(null);
  idxRef.current = idx;
  activeRef.current = active;

  useEffect(() => {
    document.documentElement.dataset.reduced = reduced ? '1' : '0';
  }, [reduced]);

  const onIndex = useCallback((i) => {
    setIdx(i);
    startIndexRef.current = i;
  }, []);

  const openProject = useCallback((index, rect, source = 'card') => {
    setModal(null);
    setActive({ index, rect: rect || null, source });
  }, []);

  const closeSheet = useCallback(() => {
    const cur = activeRef.current;
    if (cur && mode === 'featured' && cur.index < FEATURED_COUNT) {
      if (ribbonApi.current) ribbonApi.current.snapTo(cur.index);
    }
    setActive(null);
  }, [mode]);

  const navigateSheet = useCallback((dir) => {
    setActive((cur) => {
      if (!cur) return cur;
      return { index: (cur.index + dir + TOTAL) % TOTAL, rect: null, source: cur.source };
    });
  }, []);

  const toggleMode = useCallback((next) => {
    setMode((m) => {
      const target = next || (m === 'featured' ? 'full' : 'featured');
      if (target === 'featured') startIndexRef.current = idxRef.current;
      return target;
    });
  }, []);

  const resetView = useCallback(() => {
    setModal(null);
    if (active) {
      setActive(null);
    }
    if (mode === 'full') {
      startIndexRef.current = 0;
      setIdx(0);
      setMode('featured');
    } else {
      window.requestAnimationFrame(() => {
        if (ribbonApi.current) ribbonApi.current.reset();
      });
    }
  }, [active, mode]);

  const openContactFromProfile = useCallback(() => {
    setModal('contact');
  }, []);

  const showIndexFromProfile = useCallback(() => {
    setModal(null);
    if (mode !== 'full') {
      startIndexRef.current = idxRef.current;
      setMode('full');
    }
  }, [mode]);

  /* Global keyboard: arrows flow the ribbon, or step through the open sheet. */
  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented) return;
      const tag = (e.target && e.target.tagName) || '';
      const typing = tag === 'INPUT' || tag === 'TEXTAREA';
      if (modal) return;
      if (active) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeSheet();
        } else if (!typing && e.key === 'ArrowLeft') {
          e.preventDefault();
          navigateSheet(-1);
        } else if (!typing && e.key === 'ArrowRight') {
          e.preventDefault();
          navigateSheet(1);
        }
        return;
      }
      if (mode === 'featured' && !typing) {
        if (e.key === 'ArrowLeft' && ribbonApi.current) {
          e.preventDefault();
          ribbonApi.current.go(-1);
        } else if (e.key === 'ArrowRight' && ribbonApi.current) {
          e.preventDefault();
          ribbonApi.current.go(1);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, modal, mode, closeSheet, navigateSheet]);

  const locked = !!active || !!modal;

  return (
    <div
      className="app"
      data-testid="app"
      data-mode={mode}
      data-reduced={reduced ? '1' : '0'}
      data-sheet={active ? '1' : '0'}
      data-modal={modal || ''}
    >
      <div className="void" aria-hidden="true" />

      {mode === 'featured' ? (
        <Ribbon
          startIndex={startIndexRef.current}
          locked={locked}
          reduced={reduced}
          onIndex={onIndex}
          open={openProject}
          apiRef={ribbonApi}
        />
      ) : (
        <FullIndex openProject={openProject} reduced={reduced} />
      )}

      {!active && (
        <nav className="corners" data-testid="corners" aria-label="Studio navigation">
          <button type="button" className="corner corner--tl" data-testid="nav-brand" onClick={resetView}>
            KUROGANE
          </button>

          <button
            type="button"
            className="corner corner--tr"
            data-testid="nav-profile"
            onClick={() => setModal('profile')}
            aria-haspopup="dialog"
          >
            PROFILE
          </button>

          <div className="corner corner--bl mode-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              data-testid="toggle-featured"
              className={mode === 'featured' ? 'is-active' : ''}
              aria-pressed={mode === 'featured'}
              onClick={() => toggleMode('featured')}
            >
              FEATURED
            </button>
            <span className="mode-slash" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              data-testid="toggle-full"
              className={mode === 'full' ? 'is-active' : ''}
              aria-pressed={mode === 'full'}
              onClick={() => toggleMode('full')}
            >
              FULL
            </button>
          </div>

          <button
            type="button"
            className="corner corner--br"
            data-testid="nav-contact"
            onClick={() => setModal('contact')}
            aria-haspopup="dialog"
          >
            CONTACT
          </button>
        </nav>
      )}

      {!active && mode === 'featured' && (
        <div className="counter" data-testid="counter" aria-hidden="true">
          <span>{pad2(idx + 1)}</span>
          <i>/</i>
          <span className="counter__total">{pad2(FEATURED_COUNT)}</span>
        </div>
      )}

      {active && (
        <ProjectSheet
          index={active.index}
          origin={active.rect}
          reduced={reduced}
          onClose={closeSheet}
          onNavigate={navigateSheet}
          onBrandReset={resetView}
        />
      )}

      {modal === 'profile' && (
        <ProfileModal
          onClose={() => setModal(null)}
          onShowIndex={showIndexFromProfile}
          onContact={openContactFromProfile}
        />
      )}
      {modal === 'contact' && <ContactModal onClose={() => setModal(null)} />}
    </div>
  );
}
