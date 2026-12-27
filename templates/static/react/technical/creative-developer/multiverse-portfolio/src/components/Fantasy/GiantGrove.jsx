import React, { useState, useRef, useMemo } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';
import TurnstileWidget from '../Shared/TurnstileWidget';

// EmailJS Configuration
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY   = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/**
 * GiantGrove — Contact page with giant character, enchanted scroll form, and forest atmosphere
 */
const GiantGrove = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [turnstileToken, setTurnstileToken] = useState(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const fireflies = useMemo(() =>
    Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${20 + Math.random() * 70}%`,
      size: 2 + Math.random() * 3,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 5,
    })), []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: formData.name, from_email: formData.email,
        message: formData.message, to_email: import.meta.env.VITE_CONTACT_TO_EMAIL || 'hello@example.com',
        'cf-turnstile-response': turnstileToken || '',
      }, EMAILJS_PUBLIC_KEY);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    } finally {
      setSending(false);
    }
  };

  const inputStyle = {
    width: '100%', fontFamily: "'Crimson Text', serif", fontSize: 14,
    color: '#F5E6C8', background: 'rgba(245,230,200,0.04)',
    border: '1px solid rgba(212,165,66,0.2)', padding: '10px 14px',
    borderRadius: 6, outline: 'none', transition: 'all 0.3s',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', width: '100%', overflow: 'auto' }}>

      {/* Fireflies */}
      {fireflies.map(f => (
        <div key={`ff-${f.id}`} style={{
          position: 'absolute', left: f.left, top: f.top,
          width: f.size, height: f.size, borderRadius: '50%',
          background: '#90EE90',
          animation: `firefly ${f.duration}s ease-in-out infinite`,
          animationDelay: `${f.delay}s`,
          boxShadow: '0 0 6px rgba(144,238,144,0.6)',
          pointerEvents: 'none', zIndex: 1,
        }} />
      ))}

      {/* Forest trees SVG backdrop */}
      <svg style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '60%', zIndex: 0, opacity: 0.15, pointerEvents: 'none' }}
        viewBox="0 0 800 300" preserveAspectRatio="none">
        {/* Trees */}
        {[80, 180, 300, 420, 550, 680, 760].map((x, i) => (
          <g key={i}>
            <polygon points={`${x},${300 - 40 - i * 8} ${x - 25 - i * 3},300 ${x + 25 + i * 3},300`} fill="#1a4a1a" />
            <polygon points={`${x},${300 - 70 - i * 6} ${x - 20 - i * 2},${300 - 30 - i * 5} ${x + 20 + i * 2},${300 - 30 - i * 5}`} fill="#1a5a1a" />
            <rect x={x - 3} y={300 - 40 - i * 8} width="6" height={40 + i * 8} fill="#3a2a1a" />
          </g>
        ))}
        {/* Mushrooms */}
        {[150, 350, 600].map((x, i) => (
          <g key={`mush-${i}`}>
            <rect x={x - 2} y={285} width="4" height="15" fill="#F5E6C8" opacity="0.4" />
            <ellipse cx={x} cy={285} rx={8 + i * 2} ry={5 + i} fill="#8B0000" opacity="0.3" />
            <circle cx={x - 3} cy={283} r="1.5" fill="white" opacity="0.2" />
            <circle cx={x + 4} cy={284} r="1" fill="white" opacity="0.2" />
          </g>
        ))}
      </svg>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center overflow-y-auto px-4 py-6 sm:px-5 sm:py-6 pb-24 sm:pb-20 z-10">

        {/* Giant SVG */}
        <svg viewBox="0 0 200 140" width="160" style={{ marginBottom: 8, filter: 'drop-shadow(0 0 10px rgba(107,63,160,0.3))', flexShrink: 0 }}>
          {/* Giant body */}
          <ellipse cx="100" cy="100" rx="40" ry="35" fill="#4a3a2a" stroke="#6B3FA0" strokeWidth="0.5" />
          {/* Giant head */}
          <circle cx="100" cy="55" r="28" fill="#5a4a3a" stroke="#6B3FA0" strokeWidth="0.5" />
          {/* Eyes — gentle */}
          <ellipse cx="90" cy="50" rx="5" ry="6" fill="#2d1b4e" />
          <ellipse cx="110" cy="50" rx="5" ry="6" fill="#2d1b4e" />
          <circle cx="91" cy="49" r="2" fill="white" opacity="0.7" />
          <circle cx="111" cy="49" r="2" fill="white" opacity="0.7" />
          {/* Friendly smile */}
          <path d="M85,65 Q100,78 115,65" stroke="#8B7355" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Bushy eyebrows */}
          <path d="M82,42 Q90,38 98,42" stroke="#3a2a1a" strokeWidth="2" fill="none" />
          <path d="M102,42 Q110,38 118,42" stroke="#3a2a1a" strokeWidth="2" fill="none" />
          {/* Nose */}
          <ellipse cx="100" cy="57" rx="4" ry="3" fill="#4a3a2a" opacity="0.5" />
          {/* Arms */}
          <path d="M60,95 Q45,80 50,110" stroke="#4a3a2a" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M140,95 Q155,80 150,110" stroke="#4a3a2a" strokeWidth="8" fill="none" strokeLinecap="round" />
          {/* Beard */}
          <path d="M80,65 Q90,85 100,88 Q110,85 120,65" fill="#3a2a1a" opacity="0.4" />
          {/* Breathing */}
          <animateTransform attributeName="transform" type="scale" values="1;1.01;1" dur="4s" repeatCount="indefinite" additive="sum" />
        </svg>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: '#8B7355', fontStyle: 'italic', marginBottom: 16, textAlign: 'center' }}>
          "Hello there, little one! I am the keeper of messages in this grove."
        </motion.div>

        {/* Two-column layout for Form and Gateways */}
        <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 lg:gap-16 justify-center items-center lg:items-start z-20">
          
          {/* Enchanted Grimoire Contact Form */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="w-full max-w-[480px] p-8 sm:p-10 relative rounded-2xl"
          style={{
            background: 'linear-gradient(145deg, rgba(30, 20, 15, 0.95) 0%, rgba(15, 10, 5, 0.98) 100%)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(212,165,66,0.3), inset 0 0 20px rgba(212,165,66,0.1)',
            border: '2px solid rgba(212,165,66,0.5)',
            backdropFilter: 'blur(10px)',
          }}>
          
          {/* Decorative Corner Ornaments */}
          <div style={{ position: 'absolute', top: -4, left: -4, width: 20, height: 20, borderTop: '3px solid #D4A542', borderLeft: '3px solid #D4A542', borderRadius: '4px 0 0 0' }} />
          <div style={{ position: 'absolute', top: -4, right: -4, width: 20, height: 20, borderTop: '3px solid #D4A542', borderRight: '3px solid #D4A542', borderRadius: '0 4px 0 0' }} />
          <div style={{ position: 'absolute', bottom: -4, left: -4, width: 20, height: 20, borderBottom: '3px solid #D4A542', borderLeft: '3px solid #D4A542', borderRadius: '0 0 0 4px' }} />
          <div style={{ position: 'absolute', bottom: -4, right: -4, width: 20, height: 20, borderBottom: '3px solid #D4A542', borderRight: '3px solid #D4A542', borderRadius: '0 0 4px 0' }} />

          <h3 style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: 22, color: '#D4A542', marginBottom: 8, textAlign: 'center', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            ✨ Enchanted Grimoire ✨
          </h3>
          <p style={{ fontFamily: "'Crimson Text', serif", fontSize: 14, color: '#A89F91', marginBottom: 24, textAlign: 'center', fontStyle: 'italic' }}>
            Inscribe your message, and the forest spirits shall deliver it...
          </p>

          <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 13, color: '#D4A542', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
                ⚜ Traveler's True Name
              </label>
              <input name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Gandalf the Grey" style={inputStyle} required
                onFocus={e => { e.target.style.borderColor = '#D4A542'; e.target.style.boxShadow = '0 0 15px rgba(212,165,66,0.2)'; e.target.style.background = 'rgba(212,165,66,0.05)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(212,165,66,0.2)'; e.target.style.boxShadow = 'none'; e.target.style.background = 'rgba(245,230,200,0.04)'; }} />
            </div>
            <div>
              <label style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 13, color: '#D4A542', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
                🕊 Mystical Pigeon Post
              </label>
              <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" style={inputStyle} required
                onFocus={e => { e.target.style.borderColor = '#D4A542'; e.target.style.boxShadow = '0 0 15px rgba(212,165,66,0.2)'; e.target.style.background = 'rgba(212,165,66,0.05)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(212,165,66,0.2)'; e.target.style.boxShadow = 'none'; e.target.style.background = 'rgba(245,230,200,0.04)'; }} />
            </div>
            <div>
              <label style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 13, color: '#D4A542', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
                📜 Your Message to the Archmage
              </label>
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write your incantation..." rows={5} required
                style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
                onFocus={e => { e.target.style.borderColor = '#D4A542'; e.target.style.boxShadow = '0 0 15px rgba(212,165,66,0.2)'; e.target.style.background = 'rgba(212,165,66,0.05)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(212,165,66,0.2)'; e.target.style.boxShadow = 'none'; e.target.style.background = 'rgba(245,230,200,0.04)'; }} />
            </div>

            <div className="flex justify-center w-full">
               <TurnstileWidget onVerify={setTurnstileToken} theme="dark" />
            </div>

            <motion.button type="submit" disabled={sending}
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(212,165,66,0.5)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                fontFamily: "'Cinzel Decorative', serif", fontSize: 15, fontWeight: 700,
                color: sending ? '#A89F91' : '#1a0f08',
                background: sending ? 'rgba(212,165,66,0.2)' : 'linear-gradient(135deg, #D4A542, #F5D77A, #D4A542)',
                backgroundSize: '200% auto',
                border: '1px solid #F5D77A', padding: '14px 0', cursor: sending ? 'not-allowed' : 'pointer',
                letterSpacing: '0.1em', borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                textTransform: 'uppercase',
                marginTop: 10
              }}>
              {sending ? '🕊 Channeling Magic...' : '🐦 Send by Raven'}
            </motion.button>

            <AnimatePresence>
              {status === 'success' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  style={{ padding: '12px 16px', background: 'rgba(74,222,128,0.15)', border: '1px solid #4ade80', borderRadius: 8, fontFamily: "'Crimson Text', serif", fontSize: 15, color: '#4ade80', textAlign: 'center', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                  ✅ Your raven has reached the Archmage! Message delivered.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  style={{ padding: '12px 16px', background: 'rgba(239,68,68,0.15)', border: '1px solid #ef4444', borderRadius: 8, fontFamily: "'Crimson Text', serif", fontSize: 15, color: '#ef4444', textAlign: 'center', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                  ❌ The magic fizzled! Please check all fields and try again.
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

          {/* Social Portal Gateways */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ width: '100%', maxWidth: 420 }} className="lg:mt-0">
            <div style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 10, color: 'rgba(212,165,66,0.5)', letterSpacing: '0.1em', marginBottom: 12, textAlign: 'center' }}>
            ✦ PORTAL GATEWAYS ✦
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                background: 'rgba(245,230,200,0.03)', border: '1px solid rgba(212,165,66,0.12)',
                borderRadius: 8, textDecoration: 'none', transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,165,66,0.4)'; e.currentTarget.style.background = 'rgba(212,165,66,0.05)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,165,66,0.12)'; e.currentTarget.style.background = 'rgba(245,230,200,0.03)'; }}>
              <div style={{ width: 40, height: 40, background: 'rgba(10,8,20,0.6)', border: '1px solid rgba(212,165,66,0.2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📚</div>
              <div>
                <div style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: 12, color: '#D4A542', fontWeight: 700 }}>GitHub Archives</div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 11, color: '#8B7355', fontStyle: 'italic' }}>Browse the spell manuscripts</div>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                background: 'rgba(245,230,200,0.03)', border: '1px solid rgba(212,165,66,0.12)',
                borderRadius: 8, textDecoration: 'none', transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,165,66,0.4)'; e.currentTarget.style.background = 'rgba(212,165,66,0.05)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,165,66,0.12)'; e.currentTarget.style.background = 'rgba(245,230,200,0.03)'; }}>
              <div style={{ width: 40, height: 40, background: 'rgba(10,8,20,0.6)', border: '1px solid rgba(212,165,66,0.2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🏛</div>
              <div>
                <div style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: 12, color: '#D4A542', fontWeight: 700 }}>Guild Hall</div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 11, color: '#8B7355', fontStyle: 'italic' }}>Join the professional guild</div>
              </div>
            </a>

            <a href="https://discord.gg/your-invite" target="_blank" rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                background: 'rgba(245,230,200,0.03)', border: '1px solid rgba(212,165,66,0.12)',
                borderRadius: 8, textDecoration: 'none', transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,165,66,0.4)'; e.currentTarget.style.background = 'rgba(212,165,66,0.05)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,165,66,0.12)'; e.currentTarget.style.background = 'rgba(245,230,200,0.03)'; }}>
              <div style={{ width: 40, height: 40, background: 'rgba(10,8,20,0.6)', border: '1px solid rgba(212,165,66,0.2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🐉</div>
              <div>
                <div style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: 12, color: '#D4A542', fontWeight: 700 }}>Dragon's Den</div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 11, color: '#8B7355', fontStyle: 'italic' }}>Join the Discord Realm</div>
              </div>
            </a>
          </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default GiantGrove;
