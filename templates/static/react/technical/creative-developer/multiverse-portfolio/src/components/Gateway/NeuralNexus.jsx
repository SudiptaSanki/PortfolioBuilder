import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NeuralBackground from './NeuralBackground';
import SimplePortfolio from './SimplePortfolio';

const terminalLines = [
  { num: '001', text: '> NEURAL NEXUS ONLINE...', color: '#00F0FF' },
  { num: '002', text: '> SCANNING REALITY MATRICES...', color: '#cbd5e1' },
  { num: '003', text: '> TWO DIMENSIONS DETECTED', color: '#cbd5e1' },
  { num: '004', text: '> AWAITING USER SELECTION_', color: '#4ade80' },
];

export default function NeuralNexus({ onSelect }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [showCards, setShowCards] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timeouts = [];
    terminalLines.forEach((line, i) => {
      const id = setTimeout(() => {
        setVisibleLines(prev => {
          if (prev.some(p => p.num === line.num)) return prev;
          return [...prev, line];
        });
      }, 350 * (i + 1));
      timeouts.push(id);
    });
    const finalId = setTimeout(() => setShowCards(true), 350 * terminalLines.length + 400);
    timeouts.push(finalId);
    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#050507] relative">
      
      {/* Background elements stay fixed */}
      <NeuralBackground color="0, 240, 255" opacity={0.25} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(255,255,255,0) 50%, rgba(0,0,0,0.08) 50%)', backgroundSize: '100% 4px' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'radial-gradient(circle, transparent 40%, black 100%)' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.15, backgroundImage: 'radial-gradient(#1f2937 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Screen 1: The Gateway */}
      <div className="w-full min-h-screen relative flex flex-col items-center justify-center z-10 py-12 px-4">
        <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 900, padding: '0 24px', textAlign: 'center' }}>
          {/* Terminal Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            style={{ background: 'rgba(10,12,16,0.85)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, overflow: 'hidden', marginBottom: 48, backdropFilter: 'blur(12px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.03)' }}>
              {['rgba(239,68,68,0.5)', 'rgba(234,179,8,0.5)', 'rgba(34,197,94,0.5)'].map((c, i) => (
                <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
              ))}
              <span style={{ marginLeft: 'auto', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#64748b', letterSpacing: '0.1em' }}>
                NEURAL_NEXUS // v4.0 — FANTASY UNLOCKED
              </span>
            </div>
            <div style={{ padding: '20px 24px', textAlign: 'left' }}>
              {visibleLines.map((line, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}
                  style={{ display: 'flex', gap: 12, marginBottom: 6, fontFamily: "'JetBrains Mono', monospace", fontSize: 13, lineHeight: 1.6 }}>
                  <span style={{ color: '#475569', userSelect: 'none' }}>{line.num}</span>
                  <span style={{ color: line.color }}>{line.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Title */}
          <AnimatePresence>
            {showCards && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(20px, 3vw, 32px)', fontWeight: 900, color: '#00F0FF', letterSpacing: '0.25em', marginBottom: 8, textShadow: '0 0 30px rgba(0,240,255,0.5)' }}>
                  SELECT YOUR DIMENSION
                </h1>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#64748b', letterSpacing: '0.15em', marginBottom: 40 }}>
                  // CHOOSE YOUR REALITY MATRIX
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Theme Cards */}
          <AnimatePresence>
            {showCards && (
              <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap', paddingBottom: 24 }}>
                {/* SciFi Card */}
                <motion.button
                  initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  whileHover={{ scale: 1.04, boxShadow: '0 0 50px rgba(0,240,255,0.4)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSelect('scifi')}
                  style={{ width: 'clamp(280px, 80vw, 340px)', minHeight: 240, background: 'rgba(0,240,255,0.04)', border: '1px solid rgba(0,240,255,0.25)', borderRadius: 4, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'clamp(20px, 4vw, 32px)', position: 'relative', overflow: 'hidden', transition: 'border-color 0.3s' }}>
                  <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,240,255,0.12) 0%, transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />
                  <span className="material-symbols-outlined" style={{ fontSize: 56, color: '#00F0FF', marginBottom: 16, filter: 'drop-shadow(0 0 15px rgba(0,240,255,0.7))' }}>rocket_launch</span>
                  <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 22, fontWeight: 900, color: 'white', letterSpacing: '0.2em', marginBottom: 8 }}>SCI-FI</h2>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#64748b', letterSpacing: '0.1em', lineHeight: 1.6 }}>CYBERPUNK • NEON • SPACE</p>
                  <div style={{ marginTop: 20, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#00F0FF', border: '1px solid rgba(0,240,255,0.3)', padding: '4px 16px', letterSpacing: '0.15em' }}>[ ENTER ]</div>
                </motion.button>

                {/* Fantasy Card — UNLOCKED */}
                <motion.button
                  initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  whileHover={{ scale: 1.04, boxShadow: '0 0 50px rgba(212,165,66,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSelect('fantasy')}
                  style={{ width: 'clamp(280px, 80vw, 340px)', minHeight: 240, background: 'rgba(212,165,66,0.04)', border: '1px solid rgba(212,165,66,0.3)', borderRadius: 4, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'clamp(20px, 4vw, 32px)', position: 'relative', overflow: 'hidden', transition: 'border-color 0.3s' }}>
                  <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,165,66,0.12) 0%, transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />
                  <span className="material-symbols-outlined" style={{ fontSize: 56, color: '#D4A542', marginBottom: 16, filter: 'drop-shadow(0 0 15px rgba(212,165,66,0.7))' }}>auto_awesome</span>
                  <h2 style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: 20, fontWeight: 900, color: 'white', letterSpacing: '0.15em', marginBottom: 8 }}>FANTASY</h2>
                  <p style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: '#a89060', letterSpacing: '0.05em', lineHeight: 1.6 }}>CASTLES • DRAGONS • MAGIC</p>
                  <div style={{ marginTop: 20, fontFamily: "'MedievalSharp', cursive", fontSize: 11, color: '#D4A542', border: '1px solid rgba(212,165,66,0.4)', padding: '4px 16px', letterSpacing: '0.1em' }}>⚔ ENTER THE REALM ⚔</div>
                </motion.button>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Scroll indicator */}
        <AnimatePresence>
          {showCards && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} 
              className="absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center gap-2 cursor-pointer text-gray-500 hover:text-white transition-colors hidden md:flex"
              onClick={() => {
                window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
              }}
            >
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.12em' }}>SCROLL DOWN FOR SIMPLER VIEW</span>
              <motion.span 
                className="material-symbols-outlined"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                keyboard_arrow_down
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Screen 2: Simple Portfolio */}
      <div className="w-full min-h-screen relative z-10 bg-[#050507]">
        <SimplePortfolio onSelect={onSelect} />
      </div>

      {/* Fixed HUD Overlays - Fade out on scroll */}
      <div style={{ 
        position: 'fixed', top: 24, left: 24, zIndex: 50, 
        fontFamily: "'JetBrains Mono', monospace", fontSize: 9, 
        color: '#4b5563', lineHeight: 1.8, pointerEvents: 'none',
        opacity: Math.max(0, 1 - scrollY / 300),
        transition: 'opacity 0.1s'
      }}>
        <p>SYS.ID: NEXUS-994</p>
        <p>DIMENSION: NULL_VOID</p>
      </div>
      <div style={{ 
        position: 'fixed', bottom: 24, right: 24, zIndex: 50, 
        fontFamily: "'JetBrains Mono', monospace", fontSize: 9, 
        color: '#4b5563', textAlign: 'right', lineHeight: 1.8, pointerEvents: 'none',
        opacity: Math.max(0, 1 - scrollY / 300),
        transition: 'opacity 0.1s'
      }}>
        <p>MATRIX_INTEGRITY: 100%</p>
        <p>© TARIQ MENSAH</p>
      </div>
    </div>
  );
}
