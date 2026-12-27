import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// ---------------------------------------------------------------
// SVG Spaceship with Alien Pilot + Animated Booster Flames
// ---------------------------------------------------------------
const AlienShip = ({ isMoving = false, onClick, size = 80 }) => {
  // Randomized flame particle positions for booster effect
  const flameParticles = useMemo(() =>
    Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: 30 + Math.random() * 20,
      delay: Math.random() * 0.5,
      size: 2 + Math.random() * 3,
    })), []
  );

  return (
    <motion.div
      onClick={onClick}
      animate={isMoving ? {} : { y: [0, -6, 0] }}
      transition={isMoving ? {} : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        cursor: 'pointer',
        position: 'relative',
        width: size,
        height: size + 20,
        filter: 'drop-shadow(0 0 12px rgba(0,240,255,0.5))',
      }}
    >
      {/* Main spaceship SVG */}
      <svg viewBox="0 0 80 80" width={size} height={size} style={{ overflow: 'visible' }}>
        {/* Underglow */}
        <ellipse cx="40" cy="60" rx="22" ry="4"
          fill="rgba(0,240,255,0.15)"
          style={{ filter: 'blur(4px)' }}
        />

        {/* Ship body — saucer shape */}
        <ellipse cx="40" cy="45" rx="28" ry="10"
          fill="#0a1628" stroke="#00F0FF" strokeWidth="1.2"
        />
        {/* Dome / cockpit */}
        <ellipse cx="40" cy="40" rx="16" ry="14"
          fill="rgba(0,240,255,0.08)" stroke="#00F0FF" strokeWidth="0.8"
        />
        {/* Inner dome highlight */}
        <ellipse cx="40" cy="38" rx="12" ry="10"
          fill="rgba(0,240,255,0.04)" stroke="rgba(0,240,255,0.3)" strokeWidth="0.5"
        />

        {/* Alien body */}
        <ellipse cx="40" cy="38" rx="6" ry="8" fill="#1aff7a" opacity="0.7" />
        {/* Alien head */}
        <ellipse cx="40" cy="30" rx="7" ry="8" fill="#2aff8a" opacity="0.85" />
        {/* Eyes */}
        <ellipse cx="37" cy="29" rx="2.8" ry="3.5" fill="#0a0a0a" />
        <ellipse cx="43" cy="29" rx="2.8" ry="3.5" fill="#0a0a0a" />
        {/* Eye shine */}
        <circle cx="37.8" cy="28" r="1" fill="white" opacity="0.8" />
        <circle cx="43.8" cy="28" r="1" fill="white" opacity="0.8" />

        {/* Ship lights */}
        {[18, 30, 50, 62].map((x, i) => (
          <circle key={i} cx={x} cy="47" r="1.5" fill="#00F0FF" opacity="0.8">
            <animate attributeName="opacity" values="0.4;1;0.4" dur={`${0.8 + i * 0.2}s`} repeatCount="indefinite" />
          </circle>
        ))}

        {/* Ship ring detail */}
        <ellipse cx="40" cy="48" rx="25" ry="6" fill="none" stroke="rgba(0,240,255,0.2)" strokeWidth="0.5" strokeDasharray="3,3" />
      </svg>

      {/* Booster flames — visible when moving */}
      {isMoving && (
        <div style={{
          position: 'absolute',
          bottom: -5,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 40,
          height: 30,
          pointerEvents: 'none',
        }}>
          {/* Main flame */}
          <motion.div
            animate={{ scaleY: [1, 1.4, 0.9, 1.2], opacity: [0.8, 1, 0.7, 0.9] }}
            transition={{ duration: 0.3, repeat: Infinity }}
            style={{
              position: 'absolute',
              left: '50%', bottom: 0,
              transform: 'translateX(-50%)',
              width: 16, height: 24,
              background: 'linear-gradient(to bottom, #00F0FF, #00aaff 40%, rgba(255,150,0,0.8) 70%, transparent)',
              borderRadius: '50% 50% 50% 50%',
              filter: 'blur(3px)',
            }}
          />
          {/* Flame particles */}
          {flameParticles.map(p => (
            <motion.div
              key={p.id}
              animate={{ y: [0, 20, 40], opacity: [0.8, 0.4, 0], scale: [1, 0.5, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: p.delay }}
              style={{
                position: 'absolute',
                left: p.x - 10,
                bottom: -5,
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                background: '#00F0FF',
                filter: 'blur(1px)',
              }}
            />
          ))}
        </div>
      )}

      {/* Idle glow pulse when not moving */}
      {!isMoving && (
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 50,
            height: 8,
            borderRadius: '50%',
            background: 'rgba(0,240,255,0.2)',
            filter: 'blur(6px)',
            pointerEvents: 'none',
          }}
        />
      )}
    </motion.div>
  );
};

export default AlienShip;
