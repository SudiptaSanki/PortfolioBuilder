import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * KingdomHome — The castle-themed home/bio page
 */
const KingdomHome = ({ navigateTo }) => {
  const skills = [
    { title: "Programming Sorcery", desc: "Python, JavaScript, C++", icon: "⚡" },
    { title: "Web Weaving", desc: "React, HTML5, CSS3, Modern UI", icon: "🌐" },
    { title: "Mind Arts", desc: "Analytical & Algorithmic Thinking", icon: "🧠" },
    { title: "Backend Alchemy", desc: "Node.js, Database Management", icon: "⚗️" },
    { title: "Cloud Conjuring", desc: "Git, Firebase, Hosting", icon: "☁️" },
    { title: "Automation Magic", desc: "Python & Shell Scripts", icon: "🔮" },
  ];

  const castleWindows = useMemo(() =>
    Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 2,
    })), []);

  return (
    <div style={{ position: 'relative', display: 'flex', height: '100%', width: '100%', overflow: 'hidden' }}>

      {/* LEFT PANEL — Bio */}
      <div style={{ flex: 1, padding: 'clamp(20px, 4vw, 56px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', overflowY: 'auto', zIndex: 10 }}>

        {/* Subtitle */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 12, color: 'rgba(212,165,66,0.6)', letterSpacing: '0.2em', marginBottom: 8 }}>
          ⚔ THE ARCHMAGE'S DOMAIN ⚔
        </motion.div>

        {/* Title */}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            fontFamily: "'Cinzel Decorative', serif", fontSize: 'clamp(32px, 5vw, 60px)',
            fontWeight: 900, color: '#D4A542', marginBottom: 4, letterSpacing: '0.1em',
            textShadow: '0 0 30px rgba(212,165,66,0.4), 0 2px 4px rgba(0,0,0,0.5)',
          }}>
          TARIQ
        </motion.h1>
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            fontFamily: "'Crimson Text', serif", fontSize: 'clamp(14px, 2vw, 18px)',
            color: '#a89060', marginBottom: 32, letterSpacing: '0.08em', fontStyle: 'italic',
          }}>
          Archmage of Code <span style={{ color: 'rgba(212,165,66,0.3)' }}>|</span> Keeper of the Digital Realm
        </motion.h2>

        {/* Bio Scroll Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            marginBottom: 28, padding: '20px 24px',
            background: 'linear-gradient(135deg, rgba(245,230,200,0.06), rgba(212,165,66,0.03))',
            border: '1px solid rgba(212,165,66,0.2)',
            borderRadius: 8, position: 'relative', overflow: 'hidden',
            boxShadow: 'inset 0 0 20px rgba(212,165,66,0.03)',
          }}>
          {/* Scroll decoration */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, rgba(212,165,66,0.4), transparent)' }} />
          <div style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 10, color: 'rgba(212,165,66,0.5)', marginBottom: 12, letterSpacing: '0.15em' }}>
            ✦ ANCIENT SCROLL ✦
          </div>
          <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 14, color: '#b8a080', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div><span style={{ color: '#D4A542' }}>⚜</span> <span style={{ color: 'rgba(255,255,255,0.5)' }}>ORIGIN:</span> GLOBAL REALM</div>
            <div><span style={{ color: '#D4A542' }}>⚜</span> <span style={{ color: 'rgba(255,255,255,0.5)' }}>STATUS:</span> <span style={{ color: '#4ade80' }}>READY FOR QUESTS</span></div>
            <div><span style={{ color: '#D4A542' }}>⚜</span> <span style={{ color: 'rgba(255,255,255,0.5)' }}>SPECIALIZATION:</span> Efficient & Scalable Solutions</div>
          </div>
          <p style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: '#8B7355', lineHeight: 1.7, marginTop: 12 }}>
            I am a passionate and dedicated coder. With a strong foundation in programming, I specialize in creating efficient and scalable solutions. My journey in the tech world has been marked by continuous learning and innovation. I enjoy solving complex problems and building applications that make a difference.
          </p>
        </motion.div>

        {/* Skills — Enchantments */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <div style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 10, color: 'rgba(212,165,66,0.5)', marginBottom: 12, letterSpacing: '0.15em' }}>
            ✦ ENCHANTMENTS ✦
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
            {skills.map((skill, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                whileHover={{ scale: 1.03, borderColor: 'rgba(212,165,66,0.5)', boxShadow: '0 0 15px rgba(212,165,66,0.15)' }}
                style={{
                  padding: '12px 14px',
                  background: 'rgba(212,165,66,0.03)',
                  border: '1px solid rgba(212,165,66,0.12)',
                  borderRadius: 6, cursor: 'default',
                  transition: 'all 0.3s',
                }}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{skill.icon}</div>
                <div style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 11, color: '#D4A542', letterSpacing: '0.05em', marginBottom: 4 }}>
                  {skill.title}
                </div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 12, color: '#8B7355' }}>
                  {skill.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          style={{ display: 'flex', gap: 16, marginTop: 28, flexWrap: 'wrap' }}>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(212,165,66,0.4)' }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigateTo('projects')}
            style={{
              fontFamily: "'MedievalSharp', cursive", fontSize: 13, fontWeight: 700,
              color: '#1a0f08', background: 'linear-gradient(135deg, #D4A542, #F5D77A)',
              border: 'none', padding: '12px 28px', cursor: 'pointer',
              borderRadius: 6, letterSpacing: '0.05em',
              boxShadow: '0 0 15px rgba(212,165,66,0.3)',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
            🐉 Explore the Lair
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04, borderColor: 'rgba(212,165,66,0.6)' }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigateTo('contact')}
            style={{
              fontFamily: "'MedievalSharp', cursive", fontSize: 13, fontWeight: 700,
              color: '#D4A542', background: 'transparent',
              border: '1px solid rgba(212,165,66,0.4)', padding: '12px 28px', cursor: 'pointer',
              borderRadius: 6, letterSpacing: '0.05em',
              display: 'flex', alignItems: 'center', gap: 8,
              transition: 'all 0.3s',
            }}>
            🐦 Send a Raven
          </motion.button>
        </motion.div>
      </div>

      {/* RIGHT PANEL — Castle & Orb */}
      <div style={{
        display: 'none', width: 420,
        borderLeft: '1px solid rgba(212,165,66,0.1)',
        padding: 24, flexDirection: 'column', gap: 16, flexShrink: 0, zIndex: 10,
      }}
        className="hidden lg:!flex"
      >
        {/* Castle SVG */}
        <div style={{
          flex: 1, border: '1px solid rgba(212,165,66,0.15)',
          background: 'rgba(10,8,20,0.4)', borderRadius: 8,
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
          overflow: 'hidden', position: 'relative',
          boxShadow: 'inset 0 0 30px rgba(212,165,66,0.03)',
        }}>
          <div style={{ position: 'absolute', top: 10, left: 14, fontFamily: "'MedievalSharp', cursive", fontSize: 10, color: 'rgba(212,165,66,0.4)', letterSpacing: '0.1em' }}>
            ✦ THE CASTLE ✦
          </div>

          {/* Castle SVG */}
          <svg viewBox="0 0 300 280" width="280" style={{ marginBottom: 0 }}>
            {/* Main castle body */}
            <rect x="80" y="120" width="140" height="160" fill="#2a2040" stroke="#D4A542" strokeWidth="0.8" />
            {/* Left tower */}
            <rect x="50" y="60" width="50" height="220" fill="#221838" stroke="#D4A542" strokeWidth="0.8" />
            <polygon points="50,60 75,20 100,60" fill="#1a1030" stroke="#D4A542" strokeWidth="0.8" />
            {/* Right tower */}
            <rect x="200" y="60" width="50" height="220" fill="#221838" stroke="#D4A542" strokeWidth="0.8" />
            <polygon points="200,60 225,20 250,60" fill="#1a1030" stroke="#D4A542" strokeWidth="0.8" />
            {/* Center tower */}
            <rect x="120" y="50" width="60" height="230" fill="#2a2040" stroke="#D4A542" strokeWidth="0.8" />
            <polygon points="120,50 150,10 180,50" fill="#1a1030" stroke="#D4A542" strokeWidth="0.8" />
            {/* Gate */}
            <path d="M130,280 L130,210 Q150,190 170,210 L170,280" fill="#0a0815" stroke="#D4A542" strokeWidth="0.8" />

            {/* Windows with animated glow */}
            {[
              { x: 65, y: 100 }, { x: 65, y: 160 }, { x: 65, y: 220 },
              { x: 215, y: 100 }, { x: 215, y: 160 }, { x: 215, y: 220 },
              { x: 140, y: 90 }, { x: 140, y: 140 },
            ].map((w, i) => (
              <g key={i}>
                <rect x={w.x} y={w.y} width="20" height="25" rx="10" ry="10" fill="#FFD700" opacity="0.15">
                  <animate attributeName="opacity" values="0.1;0.25;0.1" dur={`${castleWindows[i]?.duration || 3}s`}
                    begin={`${castleWindows[i]?.delay || 0}s`} repeatCount="indefinite" />
                </rect>
                <rect x={w.x} y={w.y} width="20" height="25" rx="10" ry="10" fill="none" stroke="rgba(212,165,66,0.3)" strokeWidth="0.5" />
              </g>
            ))}

            {/* Flags */}
            {[{ x: 75, y: 20 }, { x: 225, y: 20 }, { x: 150, y: 10 }].map((f, i) => (
              <g key={`flag-${i}`} style={{ animation: `flagWave ${2 + i * 0.3}s ease-in-out infinite` }}>
                <line x1={f.x} y1={f.y} x2={f.x} y2={f.y - 18} stroke="#D4A542" strokeWidth="0.8" />
                <polygon points={`${f.x},${f.y - 18} ${f.x + 15},${f.y - 14} ${f.x},${f.y - 10}`} fill="#8B0000" opacity="0.8" />
              </g>
            ))}
          </svg>
        </div>

        {/* Magic Orb Stats */}
        <div style={{
          border: '1px solid rgba(212,165,66,0.15)',
          background: 'rgba(10,8,20,0.4)', borderRadius: 8, padding: 16,
        }}>
          <div style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 10, color: 'rgba(212,165,66,0.5)', letterSpacing: '0.1em', marginBottom: 12 }}>
            ✦ REALM STATISTICS ✦
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { label: 'QUESTS COMPLETED', value: '3+', color: '#D4A542' },
              { label: 'REALMS CONQUERED', value: 'WEB / CLOUD', color: '#8B5CF6' },
              { label: 'KINGDOM UPTIME', value: '99.9%', color: '#4ade80' },
              { label: 'THREAT LEVEL', value: 'PEACEFUL', color: '#F59E0B' },
            ].map((stat, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                fontFamily: "'Crimson Text', serif", fontSize: 13,
                borderBottom: '1px solid rgba(212,165,66,0.08)', paddingBottom: 8,
              }}>
                <span style={{ color: '#8B7355' }}>{stat.label}</span>
                <span style={{ color: stat.color, textShadow: `0 0 8px ${stat.color}30`, fontWeight: 600 }}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive class hack for lg:flex */}
      <style>{`
        @media (min-width: 1024px) {
          .lg\\:!flex { display: flex !important; }
        }
      `}</style>
    </div>
  );
};

export default KingdomHome;
