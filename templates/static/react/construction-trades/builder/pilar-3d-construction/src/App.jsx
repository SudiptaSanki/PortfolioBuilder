import { useState } from 'react';
import Header from './components/Header.jsx';
import ExperienceStage from './components/ExperienceStage.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import Footer from './components/Footer.jsx';
import BidDialog from './components/BidDialog.jsx';

export default function App() {
  const [bidOpen, setBidOpen] = useState(false);

  return (
    <div class="app">
      <a class="skip-link" href="#method">
        Skip the 3D experience
      </a>
      <Header onOpenBid={() => setBidOpen(true)} />
      <main>
        <ExperienceStage />
        <ServicesSection />
        <ProjectsSection />
      </main>
      <Footer onOpenBid={() => setBidOpen(true)} />
      <BidDialog open={bidOpen} onClose={() => setBidOpen(false)} />
    </div>
  );
}
