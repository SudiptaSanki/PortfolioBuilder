import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import HeroStage from './components/HeroStage.jsx';
import Commissions from './components/Commissions.jsx';
import Process from './components/Process.jsx';
import FoundryIndex from './components/FoundryIndex.jsx';
import Inquiry from './components/Inquiry.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [filter, setFilter] = useState('All');
  const [presetType, setPresetType] = useState('');
  const presetTick = useRef(0);

  // reveal-on-scroll: transform + opacity only, so it never shifts layout
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.is-in)'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  const askOpenCall = useCallback(() => {
    presetTick.current += 1;
    setPresetType('Foundry edition');
    const el = document.getElementById('inquiry');
    if (el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }, []);

  return (
    <div className="site" id="top">
      <a className="skip" href="#commissions">
        Skip to commissions
      </a>
      <Header />
      <main id="main">
        <HeroStage />
        <Commissions filter={filter} setFilter={setFilter} />
        <Process />
        <FoundryIndex onAskOpenCall={askOpenCall} />
        <Inquiry presetType={presetType} presetTick={presetTick.current} />
      </main>
      <Footer />
    </div>
  );
}
