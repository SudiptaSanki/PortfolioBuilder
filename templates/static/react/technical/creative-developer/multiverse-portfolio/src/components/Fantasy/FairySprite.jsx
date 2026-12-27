import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * FairySprite — SVG fairy character with animated fluttering wings
 */
const FairySprite = ({ isMoving = false, onClick, size = 70 }) => {
  const trailParticles = useMemo(() =>
    Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      x: -15 + Math.random() * 30,
      delay: Math.random() * 0.5,
      size: 2 + Math.random() * 3,
    })), []);

  return (
    <motion.div
      onClick={onClick}
      animate={isMoving ? {} : { y: [0, -8, 0] }}
      transition={isMoving ? {} : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        cursor: 'pointer',
        position: 'relative',
        width: size,
        height: size + 20,
        filter: 'drop-shadow(0 0 15px rgba(255,215,0,0.6))',
      }}
    >
      <svg viewBox="0 0 80 90" width={size} height={size} style={{ overflow: 'visible' }}>
        {/* Fairy glow aura */}
        <circle cx="40" cy="40" r="28" fill="rgba(255,215,0,0.08)" style={{ filter: 'blur(8px)' }}>
          <animate attributeName="r" values="26;30;26" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.5;0.8;0.5" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* Left wing */}
        <g style={{ transformOrigin: '35px 35px', animation: 'wingFlutter 0.3s ease-in-out infinite' }}>
          <ellipse cx="22" cy="30" rx="16" ry="22"
            fill="rgba(200,230,255,0.25)" stroke="rgba(200,230,255,0.5)" strokeWidth="0.5"
            transform="rotate(-15, 22, 30)" />
          <ellipse cx="18" cy="26" rx="10" ry="15"
            fill="rgba(255,215,0,0.1)" stroke="rgba(255,215,0,0.3)" strokeWidth="0.3"
            transform="rotate(-20, 18, 26)" />
        </g>

        {/* Right wing */}
        <g style={{ transformOrigin: '45px 35px', animation: 'wingFlutter 0.3s ease-in-out infinite', animationDelay: '0.05s' }}>
          <ellipse cx="58" cy="30" rx="16" ry="22"
            fill="rgba(200,230,255,0.25)" stroke="rgba(200,230,255,0.5)" strokeWidth="0.5"
            transform="rotate(15, 58, 30)" />
          <ellipse cx="62" cy="26" rx="10" ry="15"
            fill="rgba(255,215,0,0.1)" stroke="rgba(255,215,0,0.3)" strokeWidth="0.3"
            transform="rotate(20, 62, 26)" />
        </g>

        {/* Body */}
        <ellipse cx="40" cy="45" rx="6" ry="12" fill="#FFD700" opacity="0.9" />
        {/* Dress / gown */}
        <path d="M34,50 Q40,42 46,50 Q44,60 40,62 Q36,60 34,50 Z" fill="#B8860B" opacity="0.7" />

        {/* Head */}
        <circle cx="40" cy="32" r="8" fill="#FFE4B5" />
        {/* Hair */}
        <path d="M32,30 Q33,22 40,20 Q47,22 48,30 Q46,26 40,25 Q34,26 32,30 Z" fill="#DAA520" />

        {/* Eyes */}
        <ellipse cx="37" cy="31" rx="1.5" ry="2" fill="#2d1b4e" />
        <ellipse cx="43" cy="31" rx="1.5" ry="2" fill="#2d1b4e" />
        {/* Eye sparkle */}
        <circle cx="37.5" cy="30.5" r="0.6" fill="white" opacity="0.9" />
        <circle cx="43.5" cy="30.5" r="0.6" fill="white" opacity="0.9" />

        {/* Smile */}
        <path d="M38,34 Q40,36 42,34" stroke="#b87333" strokeWidth="0.5" fill="none" />

        {/* Fairy wand */}
        <line x1="48" y1="42" x2="58" y2="28" stroke="#DAA520" strokeWidth="1" />
        {/* Wand star */}
        <polygon points="58,24 59.5,27 62,28 59.5,29 58,32 56.5,29 54,28 56.5,27"
          fill="#FFD700" stroke="#FFF8DC" strokeWidth="0.3">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="rotate" values="0,58,28;360,58,28" dur="4s" repeatCount="indefinite" />
        </polygon>

        {/* Small glow dots around fairy */}
        {[
          { cx: 28, cy: 20, r: 1.2 },
          { cx: 52, cy: 18, r: 1 },
          { cx: 25, cy: 48, r: 0.8 },
          { cx: 55, cy: 50, r: 1.1 },
        ].map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#FFD700" opacity="0.6">
            <animate attributeName="opacity" values="0.2;0.8;0.2" dur={`${1.5 + i * 0.4}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>

      {/* Sparkle trail when moving */}
      {isMoving && (
        <div style={{
          position: 'absolute', bottom: -5, left: '50%', transform: 'translateX(-50%)',
          width: 40, height: 30, pointerEvents: 'none',
        }}>
          {trailParticles.map(p => (
            <motion.div
              key={p.id}
              animate={{ y: [0, 25, 50], opacity: [0.9, 0.4, 0], scale: [1, 0.5, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: p.delay }}
              style={{
                position: 'absolute',
                left: 20 + p.x, bottom: -5,
                width: p.size, height: p.size,
                borderRadius: '50%',
                background: '#FFD700',
                filter: 'blur(1px)',
              }}
            />
          ))}
        </div>
      )}

      {/* Idle fairy dust underneath */}
      {!isMoving && (
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)',
            width: 40, height: 6, borderRadius: '50%',
            background: 'rgba(255,215,0,0.2)',
            filter: 'blur(4px)',
            pointerEvents: 'none',
          }}
        />
      )}
    </motion.div>
  );
};

export default FairySprite;
