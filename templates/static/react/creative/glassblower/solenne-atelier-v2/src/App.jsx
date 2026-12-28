import { useCallback, useRef, useState } from 'react';
import useReducedMotion from './hooks/useReducedMotion.js';
import { PROJECTS } from './data/projects.js';
import SiteHeader from './components/SiteHeader.jsx';
import HeroStage from './components/HeroStage.jsx';
import WorkGrid from './components/WorkGrid.jsx';
import StudioFooter from './components/StudioFooter.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(null);
  const lastRef = useRef(null);

  const openProject = useCallback((i) => {
    lastRef.current = i;
    setActive(i);
  }, []);

  const closeProject = useCallback(() => {
    const idx = lastRef.current;
    setActive(null);
    window.setTimeout(() => {
      if (idx === null) return;
      const el = document.querySelector(`[data-testid="plate-${idx}"]`);
      if (el && typeof el.focus === 'function') el.focus({ preventScroll: true });
    }, 40);
  }, []);

  const stepProject = useCallback((dir) => {
    setActive((cur) => {
      if (cur === null) return cur;
      const n = (cur + dir + PROJECTS.length) % PROJECTS.length;
      lastRef.current = n;
      return n;
    });
  }, []);

  return (
    <div className="app" data-testid="app" data-reduced={reduced ? '1' : '0'}>
      <a className="skip" href="#work">Skip to selected work</a>
      <SiteHeader />
      <main id="top">
        <HeroStage reduced={reduced} />
        <WorkGrid onOpen={openProject} reduced={reduced} />
      </main>
      <StudioFooter />
      <ProjectDialog index={active} onClose={closeProject} onStep={stepProject} reduced={reduced} />
    </div>
  );
}
