import React from 'react';
import NeuralBackground from './components/NeuralBackground';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="app-shell">
      <NeuralBackground />
      <main className="container" style={{ padding: '4rem 1rem', position: 'relative', zIndex: 10 }}>
        <Dashboard />
      </main>
      
      <footer style={{ 
        position: 'relative',
        zIndex: 10,
        textAlign: 'center', 
        padding: '2rem', 
        color: 'var(--text-muted)', 
        fontSize: '0.85rem',
        opacity: 0.75
      }}>
        &copy; {new Date().getFullYear()} Modern AI Architecture &bull; Rohan Mehta
      </footer>
    </div>
  );
}

export default App;
