import React, { useState } from 'react';
import BootScreen from './components/BootScreen';
import MainLayout from './components/MainLayout';

function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [currentView, setCurrentView] = useState('home');

  return (
    <>
      {!bootComplete && (
        <BootScreen onComplete={() => setBootComplete(true)} />
      )}

      {bootComplete && (
        <MainLayout currentView={currentView} navigateTo={setCurrentView} />
      )}
    </>
  );
}

export default App;
