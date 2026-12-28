import { useCallback, useState } from 'react';
import Header from './components/Header.jsx';
import ScrollFrameStage from './components/ScrollFrameStage.jsx';
import CompareSeam from './components/CompareSeam.jsx';
import SystemsLedger from './components/SystemsLedger.jsx';
import ProjectsGrid from './components/ProjectsGrid.jsx';
import LoadLab from './components/LoadLab.jsx';
import BidDialog from './components/BidDialog.jsx';
import Footer from './components/Footer.jsx';
import useSiteAudio from './hooks/useSiteAudio.js';

export default function App() {
  const [bidOpen, setBidOpen] = useState(false);
  const audio = useSiteAudio();
  const openBid = useCallback(() => setBidOpen(true), []);
  const closeBid = useCallback(() => setBidOpen(false), []);

  return (
    <div id="top" className="app">
      <Header onBid={openBid} audio={audio} />
      <main>
        <ScrollFrameStage onBid={openBid} />
        <CompareSeam />
        <SystemsLedger />
        <ProjectsGrid />
        <LoadLab />
      </main>
      <Footer onBid={openBid} />
      <BidDialog open={bidOpen} onClose={closeBid} />
    </div>
  );
}
