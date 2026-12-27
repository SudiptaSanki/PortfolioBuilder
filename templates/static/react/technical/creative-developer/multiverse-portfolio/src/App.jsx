import React, { useState } from 'react';
import { ReactLenis } from 'lenis/react';
import BootScreen from './components/Gateway/BootScreen';
import NeuralNexus from './components/Gateway/NeuralNexus';
import MainLayout from './components/Cyberpunk/MainLayout';
import FantasyLayout from './components/Fantasy/FantasyLayout';

function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [themeSelected, setThemeSelected] = useState(null); // null | 'scifi' | 'fantasy'
  const [currentView, setCurrentView] = useState('home');

  const navigateTo = (view) => {
    setCurrentView(view);
  };

  return (
    <>
      {!bootComplete && (
        <BootScreen onComplete={() => setBootComplete(true)} />
      )}
      
      {bootComplete && !themeSelected && (
        <ReactLenis root>
          <NeuralNexus onSelect={setThemeSelected} />
        </ReactLenis>
      )}

      {bootComplete && themeSelected === 'scifi' && (
        <MainLayout currentView={currentView} navigateTo={navigateTo} onBack={() => setThemeSelected(null)} />
      )}

      {bootComplete && themeSelected === 'fantasy' && (
        <FantasyLayout onBack={() => setThemeSelected(null)} />
      )}
    </>
  );
}

export default App;
