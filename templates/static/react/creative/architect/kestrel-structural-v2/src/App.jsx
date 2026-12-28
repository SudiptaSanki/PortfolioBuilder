import { useCallback, useRef, useState } from 'react';
import useReducedMotion from './hooks/useReducedMotion.js';
import { PLATES } from './data/site.js';
import Header from './components/Header.jsx';
import HeroAccordion from './components/HeroAccordion.jsx';
import PlatesSection from './components/PlatesSection.jsx';
import Footer from './components/Footer.jsx';
import PlateDialog from './components/PlateDialog.jsx';
import BriefDialog from './components/BriefDialog.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const [plateIndex, setPlateIndex] = useState(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const lastPlateTrigger = useRef(null);

  const openPlate = useCallback((i, el) => {
    lastPlateTrigger.current = el || null;
    setPlateIndex(i);
  }, []);

  const closePlate = useCallback(() => {
    setPlateIndex((cur) => {
      if (cur === null) return cur;
      const trigger = lastPlateTrigger.current;
      lastPlateTrigger.current = null;
      if (trigger && typeof trigger.focus === 'function') {
        requestAnimationFrame(() => trigger.focus());
      }
      return null;
    });
  }, []);

  const prevPlate = useCallback(() => {
    setPlateIndex((i) => (i === null ? null : (i + PLATES.length - 1) % PLATES.length));
  }, []);

  const nextPlate = useCallback(() => {
    setPlateIndex((i) => (i === null ? null : (i + 1) % PLATES.length));
  }, []);

  const jumpPlate = useCallback((i) => {
    setPlateIndex(i);
  }, []);

  return (
    <div className="app" data-reduced={reduced ? 'true' : 'false'}>
      <a className="skip" href="#plates">
        Skip to the plates
      </a>
      <Header onOpenBrief={() => setBriefOpen(true)} />
      <main id="main">
        <HeroAccordion reduced={reduced} onInspect={openPlate} />
        <PlatesSection onInspect={openPlate} />
      </main>
      <Footer />
      <PlateDialog
        index={plateIndex}
        onClose={closePlate}
        onPrev={prevPlate}
        onNext={nextPlate}
        onJump={jumpPlate}
      />
      <BriefDialog open={briefOpen} onClose={() => setBriefOpen(false)} />
    </div>
  );
}
