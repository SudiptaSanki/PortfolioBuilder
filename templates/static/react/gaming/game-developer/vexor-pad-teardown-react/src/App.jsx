import { useCallback, useEffect, useRef, useState } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import Stage from './components/Stage.jsx';
import LayersSection from './components/LayersSection.jsx';
import SpecsSection from './components/SpecsSection.jsx';
import EditionsSection from './components/EditionsSection.jsx';
import ReserveSection from './components/ReserveSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import useReducedMotion from './hooks/useReducedMotion.js';

const SECTION_IDS = ['stage', 'layers', 'specs', 'editions', 'reserve'];

export default function App() {
  const reduced = useReducedMotion();
  const [stuck, setStuck] = useState(false);
  const [activeSection, setActiveSection] = useState('stage');
  const [pinnedLayer, setPinnedLayer] = useState(null);
  const [stageHover, setStageHover] = useState(null);
  const [rowHover, setRowHover] = useState(null);
  const [presetFinish, setPresetFinish] = useState(null);
  const presetCount = useRef(0);
  const stageRef = useRef(null);

  const highlight = rowHover ?? stageHover ?? pinnedLayer;

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        setStuck(window.scrollY > 24);
        let current = 'stage';
        for (let i = 0; i < SECTION_IDS.length; i += 1) {
          const el = document.getElementById(SECTION_IDS[i]);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= 150) current = SECTION_IDS[i];
        }
        const doc = document.documentElement;
        if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) current = 'reserve';
        setActiveSection((prev) => (prev === current ? prev : current));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleOverlay = useCallback((st) => {
    setStageHover(null);
    if (st === 'hero') {
      setPinnedLayer(null);
      setRowHover(null);
    }
  }, []);

  const handleStageHover = useCallback((layer) => {
    setStageHover(layer);
  }, []);

  const handlePick = useCallback((layer) => {
    setStageHover(null);
    setPinnedLayer((prev) => (layer == null ? null : prev === layer ? null : layer));
  }, []);

  const handleIsolate = useCallback((i) => {
    setRowHover(null);
    setPinnedLayer(i);
    if (stageRef.current) stageRef.current.isolate();
  }, []);

  const handleReserveEdition = useCallback(
    (id) => {
      presetCount.current += 1;
      setPresetFinish({ id, n: presetCount.current });
      const el = document.getElementById('reserve');
      if (el) {
        try {
          el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        } catch (err) {
          el.scrollIntoView();
        }
      }
    },
    [reduced]
  );

  return (
    <>
      <a className="skip-link" href="#layers">
        Skip to the teardown details
      </a>
      <span id="top" aria-hidden="true" />
      <SiteHeader stuck={stuck} activeSection={activeSection} />
      <main>
        <Stage
          ref={stageRef}
          highlight={highlight}
          onHoverLayer={handleStageHover}
          onPickLayer={handlePick}
          onOverlayChange={handleOverlay}
        />
        <LayersSection pinnedLayer={pinnedLayer} rowHover={rowHover} setRowHover={setRowHover} onIsolate={handleIsolate} />
        <SpecsSection />
        <EditionsSection onReserveEdition={handleReserveEdition} />
        <ReserveSection presetFinish={presetFinish} reduced={reduced} />
      </main>
      <SiteFooter />
    </>
  );
}
