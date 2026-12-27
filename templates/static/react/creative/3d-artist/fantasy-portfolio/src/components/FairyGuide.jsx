import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FairySprite from './FairySprite';
import FairyChat from './FairyChat';

// Tour step definitions per fantasy page view
const TOUR_STEPS = {
  home: [
    { x: '50%', y: '16px', message: "✨ Welcome to the Kingdom, traveler! This enchanted header lets you navigate between the realms — Kingdom, Dragon's Lair, and Giant's Grove!", pointer: 'top' },
    { x: '30%', y: '35%', message: "🏰 Behold the Archmage's profile! CLARA is a master coder working globally — read the ancient scroll to learn more!", pointer: 'left' },
    { x: '30%', y: '65%', message: "⚡ These are the Six Enchantments — powerful skills the Archmage has mastered. Hover over each to feel their magic!", pointer: 'left' },
    { x: '85%', y: '40%', message: "🔮 The Magic Orb of Power! Gaze into it to see the Archmage's realm statistics. A window into digital sorcery!", pointer: 'right' },
    { x: '50%', y: '92%', message: "✨ The Navigation Orbs — magical portals to each realm! Kingdom, Dragon's Lair, and Giant's Grove await. Tour complete! 🌟", pointer: 'bottom' },
  ],
  projects: [
    { x: '90%', y: '12%', message: "📖 Switch between Spellbook View (enchanted tomes) and Constellation View (floating orbs) here!", pointer: 'right' },
    { x: '50%', y: '50%', message: "🐉 Each spellbook is a project crafted by the Archmage. Hover to open them and discover the magic within! ✨", pointer: 'center' },
  ],
  contact: [
    { x: '50%', y: '40%', message: "📜 The Enchanted Scroll! Write your message here and send it by raven to reach the Archmage directly!", pointer: 'right' },
    { x: '50%', y: '75%', message: "🌿 These Portal Gateways lead to the Archmage's other domains — GitHub Archives and the Professional Guild Hall! Tour complete! 🌟", pointer: 'right' },
  ],
};

// Speech Bubble
const SpeechBubble = ({ message, onNext, onSkip, stepIndex, totalSteps, pointer = 'bottom', xPos }) => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const p = isMobile ? 'bottom' : pointer;
  
  let translateX = '-50%';
  let arrowLeft = '50%';
  if (isMobile && xPos && xPos.includes('%')) {
    const xVal = parseInt(xPos);
    if (xVal > 70) { translateX = '-85%'; arrowLeft = '85%'; }
    else if (xVal < 30) { translateX = '-15%'; arrowLeft = '15%'; }
  }
  
  return (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, y: p === 'bottom' ? 10 : -10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.8, y: p === 'bottom' ? 10 : -10 }}
    transition={{ duration: 0.3 }}
    style={{
      position: 'absolute',
      ...(p === 'bottom' ? { bottom: isMobile ? 70 : 85 } : {}),
      ...(p === 'top' ? { top: 85 } : {}),
      ...(p === 'left' ? { left: 85, top: '50%', transform: 'translateY(-50%)' } : {}),
      ...(p === 'right' ? { right: 85, top: '50%', transform: 'translateY(-50%)' } : {}),
      ...(p === 'top' || p === 'bottom' || p === 'center' ? { left: '50%', transform: `translateX(${translateX})` } : {}),
      width: isMobile ? 260 : 310,
      maxWidth: 'calc(100vw - 32px)', background: 'rgba(20, 15, 8, 0.95)',
      border: '1px solid rgba(212,165,66,0.35)', borderRadius: 12,
      padding: '14px 16px', backdropFilter: 'blur(12px)',
      boxShadow: '0 0 20px rgba(212,165,66,0.15)', zIndex: 100,
    }}
  >
    <div style={{
      position: 'absolute',
      ...(p === 'bottom' || p === 'center' ? { bottom: -8, left: arrowLeft, transform: 'translateX(-50%)', borderTop: '8px solid rgba(212,165,66,0.35)', borderLeft: '8px solid transparent', borderRight: '8px solid transparent' } : {}),
      ...(p === 'top' ? { top: -8, left: arrowLeft, transform: 'translateX(-50%)', borderBottom: '8px solid rgba(212,165,66,0.35)', borderLeft: '8px solid transparent', borderRight: '8px solid transparent' } : {}),
      ...(p === 'left' ? { left: -8, top: '50%', transform: 'translateY(-50%)', borderRight: '8px solid rgba(212,165,66,0.35)', borderTop: '8px solid transparent', borderBottom: '8px solid transparent' } : {}),
      ...(p === 'right' ? { right: -8, top: '50%', transform: 'translateY(-50%)', borderLeft: '8px solid rgba(212,165,66,0.35)', borderTop: '8px solid transparent', borderBottom: '8px solid transparent' } : {}),
      width: 0, height: 0,
    }} />
    <p style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, lineHeight: 1.6, color: '#e8d5a8', margin: 0, marginBottom: 12 }}>
      {message}
    </p>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 10, color: '#8B7355' }}>
        {stepIndex + 1} / {totalSteps}
      </span>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={onSkip} style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 10, color: '#8B7355', background: 'none', border: '1px solid rgba(212,165,66,0.2)', padding: '4px 10px', cursor: 'pointer', borderRadius: 4 }}>Skip</button>
        <button onClick={onNext} style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 10, fontWeight: 700, color: '#1a0f08', background: '#D4A542', border: 'none', padding: '4px 14px', cursor: 'pointer', borderRadius: 4 }}>
          {stepIndex < totalSteps - 1 ? 'Next ✨' : 'Done 🌟'}
        </button>
      </div>
    </div>
  </motion.div>
  );
};

// Highlight Pulse
const HighlightPulse = ({ x, y }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.8, 1.2, 0.8] }}
    transition={{ duration: 2, repeat: Infinity }}
    style={{
      position: 'fixed', left: x, top: y, transform: 'translate(-50%, -50%)',
      width: 80, height: 80, borderRadius: '50%',
      border: '2px solid rgba(212,165,66,0.4)', background: 'rgba(212,165,66,0.05)',
      pointerEvents: 'none', zIndex: 89,
    }}
  />
);

// Main FairyGuide Orchestrator
const FairyGuide = ({ currentView }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [shipPos, setShipPos] = useState({ x: 'calc(100% - 100px)', y: 'calc(100% - 140px)' });
  const [isMoving, setIsMoving] = useState(false);
  const [showFairy, setShowFairy] = useState(false);
  const moveTimeout = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFairy(true);
      const tourDone = localStorage.getItem('fairyTourComplete');
      if (!tourDone) setTimeout(() => startTour(), 1500);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const currentSteps = TOUR_STEPS[currentView] || TOUR_STEPS.home;

  const flyTo = useCallback((x, y, callback) => {
    setIsMoving(true);
    setShipPos({ x, y });
    clearTimeout(moveTimeout.current);
    moveTimeout.current = setTimeout(() => { setIsMoving(false); callback && callback(); }, 1200);
  }, []);

  const startTour = useCallback(() => {
    setChatOpen(false);
    setTourActive(true);
    setTourStep(0);
    const step = (TOUR_STEPS[currentView] || TOUR_STEPS.home)[0];
    if (step) flyTo(step.x, step.y);
  }, [currentView, flyTo]);

  const nextStep = useCallback(() => {
    const steps = TOUR_STEPS[currentView] || TOUR_STEPS.home;
    const next = tourStep + 1;
    if (next < steps.length) {
      setTourStep(next);
      flyTo(steps[next].x, steps[next].y);
    } else {
      setTourActive(false);
      localStorage.setItem('fairyTourComplete', 'true');
      flyTo('calc(100% - 100px)', 'calc(100% - 140px)');
    }
  }, [currentView, tourStep, flyTo]);

  const skipTour = useCallback(() => {
    setTourActive(false);
    localStorage.setItem('fairyTourComplete', 'true');
    flyTo('calc(100% - 100px)', 'calc(100% - 140px)');
  }, [flyTo]);

  const handleClick = () => { if (!tourActive) setChatOpen(!chatOpen); };

  const handleRestartTour = () => {
    setChatOpen(false);
    localStorage.removeItem('fairyTourComplete');
    startTour();
  };

  const prevView = useRef(currentView);
  useEffect(() => {
    if (prevView.current !== currentView) {
      prevView.current = currentView;
      if (tourActive) {
        setTourStep(0);
        const step = (TOUR_STEPS[currentView] || TOUR_STEPS.home)[0];
        if (step) flyTo(step.x, step.y);
      }
    }
  }, [currentView, tourActive, flyTo]);

  if (!showFairy) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 90 }}>
      <AnimatePresence>
        {tourActive && !isMoving && currentSteps[tourStep] && (
          <HighlightPulse x={currentSteps[tourStep].x} y={currentSteps[tourStep].y} />
        )}
      </AnimatePresence>

      <motion.div
        animate={{ left: shipPos.x, top: shipPos.y }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ position: 'fixed', transform: 'translate(-50%, -50%)', zIndex: 95, pointerEvents: 'auto' }}
      >
        <AnimatePresence>
          {tourActive && !isMoving && currentSteps[tourStep] && (
            <SpeechBubble message={currentSteps[tourStep].message} pointer={currentSteps[tourStep].pointer} xPos={currentSteps[tourStep].x} onNext={nextStep} onSkip={skipTour} stepIndex={tourStep} totalSteps={currentSteps.length} />
          )}
        </AnimatePresence>
        <div style={{ position: 'relative' }}>
          <FairySprite isMoving={isMoving} onClick={handleClick} size={70} />
        </div>
        <FairyChat isOpen={chatOpen} onClose={() => setChatOpen(false)} onRestartTour={handleRestartTour} />
      </motion.div>

      {/* Sparkle trail during movement */}
      <AnimatePresence>
        {isMoving && (
          <>
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div key={`trail-${i}`}
                initial={{ opacity: 0.7, scale: 1 }}
                animate={{ opacity: 0, scale: 0, y: 30 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: i * 0.06 }}
                style={{
                  position: 'fixed', left: shipPos.x, top: shipPos.y,
                  transform: `translate(${-20 + Math.random() * 40}px, ${10 + Math.random() * 20}px)`,
                  width: 3 + Math.random() * 4, height: 3 + Math.random() * 4,
                  borderRadius: '50%', background: '#FFD700', filter: 'blur(2px)',
                  pointerEvents: 'none', zIndex: 88,
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FairyGuide;
