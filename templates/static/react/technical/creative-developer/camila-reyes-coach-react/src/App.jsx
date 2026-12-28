import { useCallback, useEffect, useState } from 'react';
import useReducedMotion from './hooks/useReducedMotion.js';
import useReveal from './hooks/useInView.js';
import { FORMATS, NOTES } from './data/content.js';
import Header from './components/Header.jsx';
import MenuSheet from './components/MenuSheet.jsx';
import Hero from './components/Hero.jsx';
import Formats from './components/Formats.jsx';
import FormatDialog from './components/FormatDialog.jsx';
import Notes from './components/Notes.jsx';
import EssayDialog from './components/EssayDialog.jsx';
import Voices from './components/Voices.jsx';
import About from './components/About.jsx';
import ConsultBand from './components/ConsultBand.jsx';
import ConsultDialog from './components/ConsultDialog.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formatId, setFormatId] = useState(null);
  const [noteId, setNoteId] = useState(null);
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultFormat, setConsultFormat] = useState('unsure');

  useReveal(reduced);

  // Fonts ready -> hero entrance (no flash of unstyled type, no layout shift).
  useEffect(() => {
    let alive = true;
    const done = () => {
      if (alive) setReady(true);
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(done);
    }
    const t = setTimeout(done, 1400);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, []);

  // Header gains a quiet backdrop once the hero is behind us.
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const anyDialogOpen = menuOpen || !!formatId || !!noteId || consultOpen;

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', anyDialogOpen);
    return () => document.documentElement.classList.remove('is-locked');
  }, [anyDialogOpen]);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openFormat = useCallback((id) => setFormatId(id), []);
  const closeFormat = useCallback(() => setFormatId(null), []);
  const openNote = useCallback((id) => setNoteId(id), []);
  const closeNote = useCallback(() => setNoteId(null), []);
  const openConsult = useCallback((preset) => {
    setConsultFormat(preset || 'unsure');
    setConsultOpen(true);
  }, []);
  const closeConsult = useCallback(() => setConsultOpen(false), []);

  const fromFormatToConsult = useCallback((id) => {
    const preset = id === 'founder-advisory' ? 'founder-advisory' : id;
    setFormatId(null);
    setConsultFormat(preset);
    // let the format sheet finish closing before the consultation sheet opens
    window.setTimeout(() => setConsultOpen(true), 60);
  }, []);

  const goToSection = useCallback(
    (id) => {
      setMenuOpen(false);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }, 80);
    },
    [reduced]
  );

  const activeFormat = FORMATS.find((f) => f.id === formatId) || null;
  const activeNote = NOTES.find((n) => n.id === noteId) || null;

  return (
    <div className="app" data-ready={ready ? '1' : '0'} data-reduced={reduced ? '1' : '0'} data-dialog-open={anyDialogOpen ? '1' : '0'}>
      <a className="skip-link" href="#advisory">
        Skip to content
      </a>
      <Header stuck={stuck} onOpenMenu={openMenu} menuOpen={menuOpen} />
      <main>
        <Hero reduced={reduced} ready={ready} />
        <Formats onOpen={openFormat} />
        <Notes onOpen={openNote} />
        <Voices />
        <About />
        <ConsultBand onOpen={() => openConsult()} />
      </main>
      <Footer onOpenConsult={() => openConsult()} />

      <MenuSheet open={menuOpen} onClose={closeMenu} onNavigate={goToSection} />
      <FormatDialog format={activeFormat} onClose={closeFormat} onConsult={fromFormatToConsult} />
      <EssayDialog note={activeNote} onClose={closeNote} />
      <ConsultDialog open={consultOpen} initialFormat={consultFormat} onClose={closeConsult} />
    </div>
  );
}
