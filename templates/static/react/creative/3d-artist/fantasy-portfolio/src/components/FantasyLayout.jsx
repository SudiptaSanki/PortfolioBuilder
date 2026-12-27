import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FantasyBackground from './FantasyBackground';
import FairyGuide from './FairyGuide';
import KingdomHome from './KingdomHome';
import DragonLair from './DragonLair';
import GiantGrove from './GiantGrove';

/**
 * FantasyLayout — The main wrapper for the Fantasy dimension
 * Counterpart to MainLayout.jsx in the Sci-Fi dimension
 */
const FantasyLayout = ({ onBack }) => {
  const [currentView, setCurrentView] = useState('home');

  const navItems = [
    { id: 'home', label: '🏰 Kingdom', shortLabel: 'Kingdom' },
    { id: 'projects', label: "🐉 Dragon's Lair", shortLabel: 'Lair' },
    { id: 'contact', label: "🌿 Giant's Grove", shortLabel: 'Grove' },
  ];

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#0a0a2e', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* Animated Background */}
      <FantasyBackground />

      <header className="px-4 py-3 md:px-6 border-b border-[#D4A542]/20 bg-[#0a0814]/70 backdrop-blur-md flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-4 shrink-0 z-50">
        
        {/* Back to Nexus */}
        {onBack && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="font-fantasy text-[9px] md:text-[10px] text-[#8B7355] hover:text-[#D4A542] bg-[#D4A542]/5 hover:bg-[#D4A542]/10 border border-[#D4A542]/20 hover:border-[#D4A542]/40 px-2 py-1 md:px-3 md:py-1 cursor-pointer rounded transition-all tracking-wider shrink-0"
          >
            <span className="hidden sm:inline">← Return to Nexus</span>
            <span className="inline sm:hidden">← Nexus</span>
          </motion.button>
        )}

        {/* Brand */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0 mr-auto">
          <motion.span
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-lg md:text-2xl"
          >⚔️</motion.span>
          <span className="font-fantasy text-[#D4A542] text-[10px] md:text-sm font-bold tracking-widest drop-shadow-[0_0_10px_rgba(212,165,66,0.4)] whitespace-nowrap">
            FAIRY TALES
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-4 md:gap-6 overflow-x-auto no-scrollbar shrink-0">
          {navItems.map(({ id, label, shortLabel }) => (
            <button
              key={id}
              onClick={() => setCurrentView(id)}
              className={`font-fantasy text-[10px] md:text-xs tracking-wider px-1 py-1 md:px-0 bg-transparent border-none cursor-pointer transition-colors border-b ${
                currentView === id 
                  ? 'text-[#D4A542] border-[#D4A542] drop-shadow-[0_0_8px_rgba(212,165,66,0.5)]' 
                  : 'text-[#8B7355] border-transparent hover:text-[#b89060]'
              }`}
            >
              <span className="hidden sm:inline">{label}</span>
              <span className="inline sm:hidden">{shortLabel}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', width: '100%' }}>
        {currentView === 'home' && <KingdomHome navigateTo={setCurrentView} />}
        {currentView === 'projects' && <DragonLair />}
        {currentView === 'contact' && <GiantGrove />}
      </main>

      {/* Floating Dock removed as per user request */}

      {/* Fairy Tour Guide Overlay */}
      <FairyGuide currentView={currentView} />

      {/* Corner decorations */}
      <div style={{
        position: 'fixed', top: 60, left: 16, zIndex: 10,
        fontFamily: "'MedievalSharp', cursive", fontSize: 9, color: 'rgba(212,165,66,0.25)', lineHeight: 1.8,
      }}>
        <p>✦ REALM.ID: FAIRY-TALES</p>
        <p>✦ DIMENSION: FANTASY</p>
      </div>
      <div style={{
        position: 'fixed', bottom: 80, right: 16, zIndex: 10,
        fontFamily: "'MedievalSharp', cursive", fontSize: 9, color: 'rgba(212,165,66,0.25)', textAlign: 'right', lineHeight: 1.8,
      }}>
        <p>REALM INTEGRITY: 100% ✦</p>
        <p>© CLARA LINDHOLM ✦</p>
      </div>
    </div>
  );
};

export default FantasyLayout;
