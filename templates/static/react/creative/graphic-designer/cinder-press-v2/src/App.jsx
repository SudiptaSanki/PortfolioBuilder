import { useCallback, useRef, useState } from 'react';
import useReducedMotion from './hooks/useReducedMotion.js';
import { PLATES } from './data/plates.js';
import Header from './components/Header.jsx';
import HeroBento from './components/HeroBento.jsx';
import PlatesSection from './components/PlatesSection.jsx';
import Footer from './components/Footer.jsx';
import PlateDialog from './components/PlateDialog.jsx';
import CommissionDialog from './components/CommissionDialog.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const [plateIndex, setPlateIndex] = useState(null);
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [commissionIntent, setCommissionIntent] = useState('commission');
  const lastPlateTrigger = useRef(null);

  const openCommission = useCallback((intent = 'commission') => {
    setCommissionIntent(intent);
    setCommissionOpen(true);
  }, []);

  const openPlate = useCallback((i, el) => {
    lastPlateTrigger.current = el || null;
    setPlateIndex(i);
  }, []);

  const closePlate = useCallback(() => {
    setPlateIndex(null);
    const trigger = lastPlateTrigger.current;
    lastPlateTrigger.current = null;
    if (trigger) requestAnimationFrame(() => trigger.focus());
  }, []);

  const prevPlate = useCallback(() => {
    setPlateIndex((i) => (i === null ? null : (i + PLATES.length - 1) % PLATES.length));
  }, []);

  const nextPlate = useCallback(() => {
    setPlateIndex((i) => (i === null ? null : (i + 1) % PLATES.length));
  }, []);

  return (
    <div className="app" data-reduced={reduced ? 'true' : 'false'}>
      <a className="skip" href="#plates">
        Skip to specimen book
      </a>
      <Header onOpenCommission={() => openCommission('commission')} />
      <main id="main">
        <HeroBento reduced={reduced} onOpenVisit={() => openCommission('visit')} />
        <PlatesSection onInspect={openPlate} reduced={reduced} />
      </main>
      <Footer />
      <PlateDialog index={plateIndex} onClose={closePlate} onPrev={prevPlate} onNext={nextPlate} />
      <CommissionDialog
        open={commissionOpen}
        intent={commissionIntent}
        onClose={() => setCommissionOpen(false)}
      />
    </div>
  );
}
