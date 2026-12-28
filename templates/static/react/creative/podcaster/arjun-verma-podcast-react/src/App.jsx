import { useCallback, useState } from 'react';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { useFinePointer } from './hooks/useFinePointer.js';
import { usePointerDrift } from './hooks/usePointerDrift.js';
import { useReveal } from './hooks/useReveal.js';
import TopBar from './components/TopBar.jsx';
import Hero from './components/Hero.jsx';
import EpisodeIndex from './components/EpisodeIndex.jsx';
import Guests from './components/Guests.jsx';
import ShowFormat from './components/ShowFormat.jsx';
import Inquiry from './components/Inquiry.jsx';
import Footer from './components/Footer.jsx';
import EpisodeSheet from './components/EpisodeSheet.jsx';
import IndexSheet from './components/IndexSheet.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const driftEnabled = fine && !reduced;
  const driftRef = usePointerDrift(driftEnabled);

  const [episodeNo, setEpisodeNo] = useState(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  useReveal([]);

  const openEpisode = useCallback((no) => {
    setIndexOpen(false);
    setEpisodeNo(no);
  }, []);

  const navigate = useCallback(
    (id) => {
      setIndexOpen(false);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }, 40);
    },
    [reduced]
  );

  return (
    <>
      <a className="skip" href="#episodes">
        Skip to episodes
      </a>
      <div className="grain" aria-hidden="true" />
      <TopBar onOpenIndex={() => setIndexOpen(true)} />
      <main>
        <Hero driftRef={driftRef} driftEnabled={driftEnabled} />
        <EpisodeIndex onOpen={openEpisode} />
        <Guests onOpen={openEpisode} />
        <ShowFormat />
        <Inquiry
          open={inquiryOpen}
          onOpen={() => setInquiryOpen(true)}
          onClose={() => setInquiryOpen(false)}
        />
      </main>
      <Footer />
      <EpisodeSheet episodeNo={episodeNo} onClose={() => setEpisodeNo(null)} />
      <IndexSheet
        open={indexOpen}
        onClose={() => setIndexOpen(false)}
        onNavigate={navigate}
        onOpenEpisode={openEpisode}
      />
    </>
  );
}
