import React, { useMemo } from 'react';

/**
 * FantasyBackground — Persistent animated sky, hills, clouds, and sparkle dust
 */
export default function FantasyBackground() {
  const sparkles = useMemo(() =>
    Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 2 + Math.random() * 3,
      duration: 2 + Math.random() * 4,
      delay: Math.random() * 5,
    })), []);

  const stars = useMemo(() =>
    Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 50}%`,
      size: 1 + Math.random() * 2,
      opacity: 0.3 + Math.random() * 0.7,
      twinkle: 2 + Math.random() * 4,
    })), []);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {/* Sky gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, #0a0a2e 0%, #1a1a3e 25%, #2d1b4e 50%, #1a2a1a 75%, #0d1a0d 100%)',
      }} />

      {/* Stars */}
      {stars.map(s => (
        <div key={`star-${s.id}`} style={{
          position: 'absolute', left: s.left, top: s.top,
          width: s.size, height: s.size,
          borderRadius: '50%',
          background: 'white',
          opacity: s.opacity,
          animation: `sparkle ${s.twinkle}s ease-in-out infinite`,
          animationDelay: `${s.id * 0.1}s`,
        }} />
      ))}

      {/* Moon */}
      <div style={{
        position: 'absolute', top: '8%', right: '12%',
        width: 80, height: 80, borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 35%, #FFF8DC, #F5E6C8 50%, #D4A542 100%)',
        boxShadow: '0 0 40px rgba(212,165,66,0.4), 0 0 100px rgba(212,165,66,0.2)',
      }} />

      {/* Clouds — layer 1 */}
      <svg style={{ position: 'absolute', top: '15%', width: '100%', height: 60, opacity: 0.08, animation: 'driftCloud 80s linear infinite' }} viewBox="0 0 800 60" preserveAspectRatio="none">
        <ellipse cx="200" cy="30" rx="120" ry="25" fill="white" />
        <ellipse cx="280" cy="25" rx="80" ry="20" fill="white" />
        <ellipse cx="600" cy="35" rx="100" ry="22" fill="white" />
      </svg>
      {/* Clouds — layer 2 */}
      <svg style={{ position: 'absolute', top: '22%', width: '100%', height: 50, opacity: 0.05, animation: 'driftCloud 120s linear infinite', animationDelay: '-30s' }} viewBox="0 0 800 50" preserveAspectRatio="none">
        <ellipse cx="400" cy="25" rx="140" ry="20" fill="white" />
        <ellipse cx="150" cy="30" rx="90" ry="18" fill="white" />
      </svg>

      {/* Hills — back layer */}
      <svg style={{ position: 'absolute', bottom: 0, width: '100%', height: '35%' }} viewBox="0 0 1440 400" preserveAspectRatio="none">
        <path d="M0,300 Q200,100 400,250 Q600,80 800,220 Q1000,100 1200,280 Q1350,150 1440,200 L1440,400 L0,400 Z"
          fill="rgba(25,50,25,0.7)" />
      </svg>
      {/* Hills — mid layer */}
      <svg style={{ position: 'absolute', bottom: 0, width: '100%', height: '28%' }} viewBox="0 0 1440 350" preserveAspectRatio="none">
        <path d="M0,280 Q180,150 360,230 Q540,120 720,260 Q900,150 1080,200 Q1260,130 1440,250 L1440,350 L0,350 Z"
          fill="rgba(30,60,30,0.8)" />
      </svg>
      {/* Hills — front layer */}
      <svg style={{ position: 'absolute', bottom: 0, width: '100%', height: '20%' }} viewBox="0 0 1440 250" preserveAspectRatio="none">
        <path d="M0,200 Q240,130 480,180 Q720,100 960,190 Q1200,140 1440,170 L1440,250 L0,250 Z"
          fill="rgba(20,45,20,0.95)" />
      </svg>

      {/* Magic sparkle particles */}
      {sparkles.map(p => (
        <div key={`sp-${p.id}`} style={{
          position: 'absolute',
          left: p.left, top: p.top,
          width: p.size, height: p.size,
          borderRadius: '50%',
          background: `rgba(212, 165, 66, ${0.4 + Math.random() * 0.4})`,
          animation: `sparkle ${p.duration}s ease-in-out infinite`,
          animationDelay: `${p.delay}s`,
          filter: 'blur(0.5px)',
        }} />
      ))}

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
      }} />
    </div>
  );
}
