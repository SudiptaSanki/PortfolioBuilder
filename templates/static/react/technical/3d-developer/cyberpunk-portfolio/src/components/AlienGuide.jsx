import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AlienShip from './AlienShip';
import AlienChat from './AlienChat';

// ---------------------------------------------------------------
// Tour step definitions per page view
// ---------------------------------------------------------------
const TOUR_STEPS = {
  home: [
    {
      x: '50%', y: '16px',
      message: "Welcome aboard, earthling! 🛸 This is the COMMAND NAV — use these buttons to jump between sections of the dimension.",
      pointer: 'top',
    },
    {
      x: '30%', y: '35%',
      message: "Here's the AGENT PROFILE — DEVON is a Full-Stack Developer working globally. Check out the bio data and status!",
      pointer: 'left',
    },
    {
      x: '30%', y: '65%',
      message: "These are the CORE CAPABILITIES. 6 skill modules loaded — hover over each to see the tech stack!",
      pointer: 'left',
    },
    {
      x: '85%', y: '40%',
      message: "Click [ CONNECT ] to initialize the SATELLITE UPLINK and see a 3D Earth globe! Click it again to expand. 🌍",
      pointer: 'right',
    },
    {
      x: '50%', y: '92%',
      message: "The FLOATING DOCK — quick navigation! Home, Projects, and Contact. One click to warp between sections. Tour complete! 🎉",
      pointer: 'bottom',
    },
  ],
  projects: [
    {
      x: '90%', y: '12%',
      message: "Toggle between GALAXY MAP (3D star clusters) and GRID VIEW (project cards) here!",
      pointer: 'right',
    },
    {
      x: '50%', y: '50%',
      message: "Here you can see all projects.",
      pointer: 'center',
    },
  ],
  contact: [
    {
      x: '75%', y: '40%',
      message: "Fill in your details here and hit TRANSMIT to send a message directly to DEVON. Encrypted channel! 📡",
      pointer: 'right',
    },
    {
      x: '75%', y: '70%',
      message: "Or connect through these NETWORK NODES — GitHub, LinkedIn, or direct email. Tour complete! 🖖",
      pointer: 'right',
    },
  ],
};

// ---------------------------------------------------------------
// Speech Bubble Component
// ---------------------------------------------------------------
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
        width: isMobile ? 260 : 300,
        maxWidth: 'calc(100vw - 32px)',
        background: 'rgba(5,8,15,0.95)',
        border: '1px solid rgba(0,240,255,0.3)',
        borderRadius: 10,
        padding: '14px 16px',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 0 20px rgba(0,240,255,0.15)',
        zIndex: 100,
      }}
    >
      {/* Arrow */}
      <div style={{
        position: 'absolute',
        ...(p === 'bottom' || p === 'center' ? { bottom: -8, left: arrowLeft, transform: 'translateX(-50%)', borderTop: '8px solid rgba(0,240,255,0.3)', borderLeft: '8px solid transparent', borderRight: '8px solid transparent' } : {}),
        ...(p === 'top' ? { top: -8, left: arrowLeft, transform: 'translateX(-50%)', borderBottom: '8px solid rgba(0,240,255,0.3)', borderLeft: '8px solid transparent', borderRight: '8px solid transparent' } : {}),
        ...(p === 'left' ? { left: -8, top: '50%', transform: 'translateY(-50%)', borderRight: '8px solid rgba(0,240,255,0.3)', borderTop: '8px solid transparent', borderBottom: '8px solid transparent' } : {}),
        ...(p === 'right' ? { right: -8, top: '50%', transform: 'translateY(-50%)', borderLeft: '8px solid rgba(0,240,255,0.3)', borderTop: '8px solid transparent', borderBottom: '8px solid transparent' } : {}),
        width: 0, height: 0,
    }} />

    <p style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 11,
      lineHeight: 1.6,
      color: '#a0e8f0',
      margin: 0,
      marginBottom: 12,
    }}>
      {message}
    </p>

    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 9, color: '#475569',
        flex: 1
      }}>
        {stepIndex + 1} / {totalSteps}
      </span>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={onSkip}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 9, color: '#64748b',
            background: 'none', border: '1px solid rgba(255,255,255,0.1)',
            padding: '4px 10px', cursor: 'pointer',
            borderRadius: 3, letterSpacing: '0.1em',
          }}
        >
          SKIP
        </button>
        <button
          onClick={onNext}
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 9, fontWeight: 700,
            color: '#020204', background: '#00F0FF',
            border: 'none', padding: '4px 14px',
            cursor: 'pointer', borderRadius: 3,
            letterSpacing: '0.1em',
          }}
        >
          {stepIndex < totalSteps - 1 ? 'NEXT' : 'DONE'}
        </button>
      </div>
    </div>
  </motion.div>
  );
};

// ---------------------------------------------------------------
// Highlight Pulse — shown around tour target areas
// ---------------------------------------------------------------
const HighlightPulse = ({ x, y }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.8, 1.2, 0.8] }}
    transition={{ duration: 2, repeat: Infinity }}
    style={{
      position: 'fixed',
      left: x,
      top: y,
      transform: 'translate(-50%, -50%)',
      width: 80,
      height: 80,
      borderRadius: '50%',
      border: '2px solid rgba(0,240,255,0.3)',
      background: 'rgba(0,240,255,0.05)',
      pointerEvents: 'none',
      zIndex: 89,
    }}
  />
);

// ---------------------------------------------------------------
// Main AlienGuide Orchestrator
// ---------------------------------------------------------------
const AlienGuide = ({ currentView }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [shipPos, setShipPos] = useState({ x: 'calc(100% - 100px)', y: 'calc(100% - 140px)' });
  const [isMoving, setIsMoving] = useState(false);
  const [showShip, setShowShip] = useState(false);
  const moveTimeout = useRef(null);

  // Check if first visit
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowShip(true);
      const tourDone = localStorage.getItem('alienTourComplete');
      if (!tourDone) {
        // Auto-start tour after a brief delay
        setTimeout(() => startTour(), 1500);
      }
    }, 2000); // Wait for page to settle
    return () => clearTimeout(timer);
  }, []);

  const currentSteps = TOUR_STEPS[currentView] || TOUR_STEPS.home;

  const flyTo = useCallback((x, y, callback) => {
    setIsMoving(true);
    setShipPos({ x, y });
    clearTimeout(moveTimeout.current);
    moveTimeout.current = setTimeout(() => {
      setIsMoving(false);
      callback && callback();
    }, 1200);
  }, []);

  const startTour = useCallback(() => {
    setChatOpen(false);
    setTourActive(true);
    setTourStep(0);
    const step = (TOUR_STEPS[currentView] || TOUR_STEPS.home)[0];
    if (step) {
      flyTo(step.x, step.y);
    }
  }, [currentView, flyTo]);

  const nextStep = useCallback(() => {
    const steps = TOUR_STEPS[currentView] || TOUR_STEPS.home;
    const next = tourStep + 1;
    if (next < steps.length) {
      setTourStep(next);
      flyTo(steps[next].x, steps[next].y);
    } else {
      // Tour complete
      setTourActive(false);
      localStorage.setItem('alienTourComplete', 'true');
      flyTo('calc(100% - 100px)', 'calc(100% - 140px)');
    }
  }, [currentView, tourStep, flyTo]);

  const skipTour = useCallback(() => {
    setTourActive(false);
    localStorage.setItem('alienTourComplete', 'true');
    flyTo('calc(100% - 100px)', 'calc(100% - 140px)');
  }, [flyTo]);

  const handleShipClick = () => {
    if (tourActive) return; // Don't open chat during tour
    setChatOpen(!chatOpen);
  };

  const handleRestartTour = () => {
    setChatOpen(false);
    localStorage.removeItem('alienTourComplete');
    startTour();
  };

  // When view changes during tour, restart with that page's steps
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

  if (!showShip) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0,
      pointerEvents: 'none',
      zIndex: 90,
    }}>
      {/* Tour highlight */}
      <AnimatePresence>
        {tourActive && !isMoving && currentSteps[tourStep] && (
          <HighlightPulse
            x={currentSteps[tourStep].x}
            y={currentSteps[tourStep].y}
          />
        )}
      </AnimatePresence>

      {/* Ship container — animates position */}
      <motion.div
        animate={{
          left: shipPos.x,
          top: shipPos.y,
        }}
        transition={{
          duration: 1.2,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        style={{
          position: 'fixed',
          transform: 'translate(-50%, -50%)',
          zIndex: 95,
          pointerEvents: 'auto',
        }}
      >
        {/* Speech bubble during tour */}
        <AnimatePresence>
          {tourActive && !isMoving && currentSteps[tourStep] && (
            <SpeechBubble
              message={currentSteps[tourStep].message}
              pointer={currentSteps[tourStep].pointer}
              xPos={currentSteps[tourStep].x}
              onNext={nextStep}
              onSkip={skipTour}
              stepIndex={tourStep}
              totalSteps={currentSteps.length}
            />
          )}
        </AnimatePresence>

        {/* The spaceship */}
        <div style={{ position: 'relative' }}>
          <AlienShip
            isMoving={isMoving}
            onClick={handleShipClick}
            size={70}
          />
        </div>

        {/* Chat panel */}
        <AlienChat
          isOpen={chatOpen}
          onClose={() => setChatOpen(false)}
          onRestartTour={handleRestartTour}
        />
      </motion.div>

      {/* Particle trail during movement */}
      <AnimatePresence>
        {isMoving && (
          <>
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={`trail-${i}`}
                initial={{ opacity: 0.6, scale: 1 }}
                animate={{ opacity: 0, scale: 0, y: 30 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: i * 0.06 }}
                style={{
                  position: 'fixed',
                  left: shipPos.x,
                  top: shipPos.y,
                  transform: `translate(${-20 + Math.random() * 40}px, ${10 + Math.random() * 20}px)`,
                  width: 4 + Math.random() * 4,
                  height: 4 + Math.random() * 4,
                  borderRadius: '50%',
                  background: '#00F0FF',
                  filter: 'blur(2px)',
                  pointerEvents: 'none',
                  zIndex: 88,
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AlienGuide;
