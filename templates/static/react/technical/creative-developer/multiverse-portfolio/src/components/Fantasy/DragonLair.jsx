import React, { useState, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import projects from '../../data/projects';

// Lazily load the heavy 3D sky scene
const DragonSky = lazy(() => import('./DragonSky'));

/**
 * DragonLair — Fantasy Projects View
 * Toggles between a grid view (Spellbooks) and a 3D Sky View.
 */
const DragonLair = () => {
  const [viewType, setViewType] = useState('grid'); // 'grid' | 'sky'
  const [hoveredSpellbook, setHoveredSpellbook] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', width: '100%', overflow: 'hidden' }}>
      
      {/* ── HEADER ── */}
      <div style={{
        position: 'relative', zIndex: 20,
        padding: '14px 20px', borderBottom: '1px solid rgba(212,165,66,0.2)',
        background: 'rgba(10,6,22,0.85)', backdropFilter: 'blur(12px)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0,
      }}>
        <div>
          <h2 style={{
            fontFamily: "'Cinzel Decorative', serif", fontSize: 'clamp(15px, 2.5vw, 22px)',
            fontWeight: 700, color: '#D4A542', margin: 0,
            textShadow: '0 0 20px rgba(212,165,66,0.5)',
          }}>
            🐉 Dragon's Lair
          </h2>
          <p style={{ fontFamily: "'Crimson Text', serif", fontSize: 12, color: '#8B7355', margin: 0, fontStyle: 'italic' }}>
            // NAVIGATING ENCHANTED REALMS
          </p>
        </div>

        {/* View Controls */}
        <div style={{ display: 'flex', gap: 4, background: 'rgba(0,0,0,0.5)', padding: 4, borderRadius: 8, border: '1px solid rgba(212,165,66,0.15)' }}>
          <button 
            onClick={() => setViewType('sky')}
            title="Sky View"
            style={{
              padding: '6px 10px', borderRadius: 5, border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: viewType === 'sky' ? 'rgba(212,165,66,0.15)' : 'transparent',
              color: viewType === 'sky' ? '#D4A542' : '#8B7355',
              transition: 'all 0.3s',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>cloud</span>
          </button>
          <button 
            onClick={() => setViewType('grid')}
            title="Grid View"
            style={{
              padding: '6px 10px', borderRadius: 5, border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: viewType === 'grid' ? 'rgba(212,165,66,0.15)' : 'transparent',
              color: viewType === 'grid' ? '#D4A542' : '#8B7355',
              transition: 'all 0.3s',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>grid_view</span>
          </button>
        </div>
      </div>

      {/* ── MAIN CONTENT AREA ── */}
      <div 
        onMouseMove={handleMouseMove}
        style={{ position: 'relative', flex: 1, overflow: 'hidden', zIndex: 10, background: '#080512' }}
      >
        <AnimatePresence mode="wait">
          {viewType === 'sky' ? (
            <motion.div
              key="sky-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <Suspense fallback={
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D4A542' }}>
                  Summoning Sky Realm...
                </div>
              }>
                <DragonSky />
              </Suspense>
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '20px' }}
            >
              {/* Spellbook Grid */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                gap: '20px', 
                maxWidth: '1200px', 
                margin: '0 auto',
                paddingBottom: '60px'
              }}>
                {projects.map((project, i) => (
                  <motion.div 
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -5, boxShadow: '0 10px 25px rgba(212,165,66,0.15)' }}
                    onMouseEnter={() => setHoveredSpellbook(project.id)}
                    onMouseLeave={() => setHoveredSpellbook(null)}
                    style={{
                      background: 'rgba(20,14,10,0.6)',
                      border: '1px solid rgba(212,165,66,0.15)',
                      borderRadius: 12, 
                      padding: 20, 
                      position: 'relative', 
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%'
                    }}
                  >
                    {/* Badge */}
                    <div style={{
                      position: 'absolute', top: 12, right: 12,
                      fontFamily: "'MedievalSharp', cursive", fontSize: 10,
                      color: project.isFake ? '#8B7355' : '#FFD700',
                      background: project.isFake ? 'rgba(100,80,60,0.1)' : 'rgba(212,165,66,0.1)',
                      border: `1px solid ${project.isFake ? 'rgba(100,80,60,0.2)' : 'rgba(212,165,66,0.3)'}`,
                      padding: '3px 8px', borderRadius: 6,
                    }}>{project.isFake ? '📜 Mythical' : '⭐ Authentic'}</div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 15 }}>
                      <span style={{ fontSize: 28 }}>📖</span>
                      <div>
                        <div style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: 16, color: '#D4A542', fontWeight: 700 }}>
                          {project.title}
                        </div>
                        <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: '#8B7355', fontStyle: 'italic' }}>
                          {project.subtitle}
                        </div>
                      </div>
                    </div>

                    <p style={{ fontFamily: "'Crimson Text', serif", fontSize: 14, color: '#b8a080', lineHeight: 1.6, flex: 1 }}>
                      {project.description}
                    </p>

                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '15px 0' }}>
                      {project.tags.map(tag => (
                        <span key={tag} style={{
                          fontFamily: "'MedievalSharp', cursive", fontSize: 11,
                          color: '#D4A542', background: 'rgba(212,165,66,0.07)',
                          border: '1px solid rgba(212,165,66,0.15)',
                          padding: '3px 8px', borderRadius: 4,
                        }}>✦ {tag}</span>
                      ))}
                    </div>

                    {project.link && project.link !== '#' && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer"
                        style={{
                          fontFamily: "'MedievalSharp', cursive", fontSize: 13,
                          color: '#D4A542', textDecoration: 'none', textAlign: 'center',
                          border: '1px solid rgba(212,165,66,0.3)', background: 'rgba(212,165,66,0.05)',
                          padding: '8px 16px', borderRadius: 6, display: 'block',
                          transition: 'all 0.3s', mt: 'auto'
                        }}
                        onMouseEnter={e => { e.target.style.background = 'rgba(212,165,66,0.15)'; }}
                        onMouseLeave={e => { e.target.style.background = 'rgba(212,165,66,0.05)'; }}>
                        🔗 Visit Portal
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Live Preview Tooltip (Fantasy Theme) */}
        {hoveredSpellbook && typeof window !== 'undefined' && projects.find(p => p.id === hoveredSpellbook)?.link && projects.find(p => p.id === hoveredSpellbook)?.link !== '#' && (
          <div 
            className="fixed z-50 pointer-events-none rounded-xl overflow-hidden hidden md:flex"
            style={{ 
              left: Math.min(mousePos.x + 20, window.innerWidth - 420), 
              top: Math.min(mousePos.y + 20, window.innerHeight - 270),
              width: '400px',
              height: '250px',
              transition: 'opacity 0.2s',
              animation: 'fadeIn 0.2s ease-out',
              flexDirection: 'column',
              background: 'rgba(20, 15, 8, 0.95)',
              border: '1px solid rgba(212, 165, 66, 0.5)',
              boxShadow: '0 0 30px rgba(212,165,66,0.2), inset 0 0 20px rgba(212,165,66,0.1)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {/* Header bar */}
            <div style={{
              padding: '8px 12px', background: 'rgba(212, 165, 66, 0.08)',
              borderBottom: '1px solid rgba(212, 165, 66, 0.3)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
            }}>
              <span style={{ 
                fontFamily: "'Cinzel Decorative', serif", fontSize: '10px', 
                color: '#D4A542', display: 'flex', alignItems: 'center', gap: '8px', 
                letterSpacing: '0.1em'
              }}>
                <span style={{
                  width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80',
                  boxShadow: '0 0 5px #4ade80', animation: 'pulse 2s infinite'
                }}></span>
                CRYSTAL_ORB_VISION_ESTABLISHED
              </span>
            </div>
            {/* iframe scaled from 1280x800 → 400x218 (scale 0.3125) */}
            <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: 'rgba(0,0,0,0.8)' }}>
              <iframe 
                src={projects.find(p => p.id === hoveredSpellbook)?.link} 
                title="Preview"
                style={{ 
                  position: 'absolute', top: 0, left: 0,
                  width: '1280px', height: '800px',
                  border: 'none', opacity: 0.9, pointerEvents: 'none',
                  transform: 'scale(0.3125)', transformOrigin: '0 0'
                }}
                sandbox="allow-same-origin allow-scripts"
              />
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default DragonLair;
