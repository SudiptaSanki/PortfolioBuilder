import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import SkillsNow from './components/SkillsNow.jsx';
import Notes from './components/Notes.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CaseDialog from './components/CaseDialog.jsx';
import EssayDialog from './components/EssayDialog.jsx';
import CoffeeDialog from './components/CoffeeDialog.jsx';
import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import { useActiveSection } from './hooks/useActiveSection.js';
import { useReveal } from './hooks/useReveal.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';

export default function App() {
  const activeSection = useActiveSection();
  const reduceMotion = useReducedMotion();
  const [ready, setReady] = useState(reduceMotion);
  const [caseBuild, setCaseBuild] = useState(null);
  const [essay, setEssay] = useState(null);
  const [coffeeOpen, setCoffeeOpen] = useState(false);

  useReveal();

  useEffect(() => {
    if (reduceMotion) setReady(true);
  }, [reduceMotion]);

  const openCoffee = useCallback(() => setCoffeeOpen(true), []);
  const closeCoffee = useCallback(() => setCoffeeOpen(false), []);
  const closeCase = useCallback(() => setCaseBuild(null), []);
  const closeEssay = useCallback(() => setEssay(null), []);
  const handlePreloaderDone = useCallback(() => setReady(true), []);

  const modalOpen = Boolean(caseBuild || essay || coffeeOpen);
  useEffect(() => {
    document.body.classList.toggle('modal-open', modalOpen);
    return () => document.body.classList.remove('modal-open');
  }, [modalOpen]);

  return (
    <div className={`app ${ready ? 'is-ready' : ''}`} id="top">
      {!reduceMotion && <Preloader onDone={handlePreloaderDone} />}
      <Cursor />

      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header activeSection={activeSection} onOpenCoffee={openCoffee} />

      <main id="main" tabIndex={-1}>
        <Hero ready={ready} reduceMotion={reduceMotion} onOpenCoffee={openCoffee} />
        <About />
        <Work onOpenCase={setCaseBuild} />
        <SkillsNow onOpenCoffee={openCoffee} />
        <Notes onOpenEssay={setEssay} />
        <Testimonials />
        <Contact onOpenCoffee={openCoffee} />
      </main>

      <Footer />

      <CaseDialog build={caseBuild} onClose={closeCase} onNavigate={setCaseBuild} />
      <EssayDialog essay={essay} onClose={closeEssay} onNavigate={setEssay} />
      <CoffeeDialog open={coffeeOpen} onClose={closeCoffee} />
    </div>
  );
}
