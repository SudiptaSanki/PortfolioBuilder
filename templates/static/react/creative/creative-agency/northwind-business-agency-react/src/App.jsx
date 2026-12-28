import { useCallback, useRef, useState } from 'react';
import useReducedMotion from './hooks/useReducedMotion.js';
import { CASES } from './data/site.js';
import Header from './components/Header.jsx';
import HeroAccordion from './components/HeroAccordion.jsx';
import CaseStudies from './components/CaseStudies.jsx';
import Services from './components/Services.jsx';
import Process from './components/Process.jsx';
import Leadership from './components/Leadership.jsx';
import Clients from './components/Clients.jsx';
import Footer from './components/Footer.jsx';
import CaseDialog from './components/CaseDialog.jsx';
import ScopeDialog from './components/ScopeDialog.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const [caseIndex, setCaseIndex] = useState(null);
  const [scopeOpen, setScopeOpen] = useState(false);
  const [scopePreset, setScopePreset] = useState(null);
  const lastCaseTrigger = useRef(null);

  const openCase = useCallback((i, el) => {
    lastCaseTrigger.current = el || null;
    setCaseIndex(i);
  }, []);

  const closeCase = useCallback(() => {
    setCaseIndex((cur) => {
      if (cur === null) return cur;
      const trigger = lastCaseTrigger.current;
      lastCaseTrigger.current = null;
      if (trigger && typeof trigger.focus === 'function') {
        requestAnimationFrame(() => trigger.focus());
      }
      return null;
    });
  }, []);

  const prevCase = useCallback(() => {
    setCaseIndex((i) => (i === null ? null : (i + CASES.length - 1) % CASES.length));
  }, []);

  const nextCase = useCallback(() => {
    setCaseIndex((i) => (i === null ? null : (i + 1) % CASES.length));
  }, []);

  const jumpCase = useCallback((i) => {
    setCaseIndex(i);
  }, []);

  const openScope = useCallback((preset = null) => {
    setScopePreset(preset && typeof preset === 'object' ? preset : null);
    setScopeOpen(true);
  }, []);

  const closeScope = useCallback(() => {
    setScopeOpen(false);
  }, []);

  return (
    <div className="app" data-reduced={reduced ? 'true' : 'false'}>
      <a className="skip" href="#work">
        Skip to case studies
      </a>
      <Header onOpenScope={() => openScope(null)} />
      <main id="main">
        <HeroAccordion reduced={reduced} onOpenCase={openCase} onOpenScope={() => openScope(null)} />
        <CaseStudies onOpenCase={openCase} />
        <Services onOpenScope={openScope} />
        <Process />
        <Leadership />
        <Clients />
      </main>
      <Footer onOpenScope={() => openScope(null)} />
      <CaseDialog
        index={caseIndex}
        onClose={closeCase}
        onPrev={prevCase}
        onNext={nextCase}
        onJump={jumpCase}
      />
      <ScopeDialog open={scopeOpen} preset={scopePreset} onClose={closeScope} />
    </div>
  );
}
