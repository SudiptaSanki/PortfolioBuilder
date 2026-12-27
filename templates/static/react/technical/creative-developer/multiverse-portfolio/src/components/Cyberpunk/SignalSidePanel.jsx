import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';
import TurnstileWidget from '../Shared/TurnstileWidget';

// ---------------------------------------------------------------
// EmailJS Configuration
// ---------------------------------------------------------------
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY   = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const SignalSidePanel = ({ navigateTo }) => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [turnstileToken, setTurnstileToken] = useState(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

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
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: import.meta.env.VITE_CONTACT_TO_EMAIL || 'hello@example.com',
          'cf-turnstile-response': turnstileToken || '',
        },
        EMAILJS_PUBLIC_KEY
      );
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
    width: '100%',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'white',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(0,240,255,0.15)',
    padding: '10px 12px',
    borderRadius: 2,
    outline: 'none',
    transition: 'border-color 0.3s, box-shadow 0.3s',
  };

  const inputFocusStyle = {
    borderColor: 'rgba(0,240,255,0.5)',
    boxShadow: '0 0 10px rgba(0,240,255,0.15)',
  };

  return (
    <aside style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      background: 'rgba(5,8,12,0.6)',
      borderLeft: '1px solid rgba(255,255,255,0.08)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0, background: 'rgba(0,0,0,0.2)',
      }}>
        <h3 style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: 11, fontWeight: 700,
          color: '#00F0FF', letterSpacing: '0.15em',
          borderBottom: '1px solid #00F0FF',
          paddingBottom: 2, margin: 0,
        }}>
          [ SIGNAL_TRANSMISSION ]
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#64748b', margin: 0 }}>ENCRYPTION</p>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#4ade80', margin: 0 }}>AES-256</p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo && navigateTo('home')}
            title="Return to Command Center"
            style={{
              width: 30, height: 30,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.5)',
              border: '1px solid rgba(0,240,255,0.3)',
              color: '#00F0FF',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>power_settings_new</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5 sm:py-4 flex flex-col gap-4 pb-24">

        {/* === Contact Form === */}
        <div>
          <h4 style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 10, fontWeight: 700, color: '#64748b',
            letterSpacing: '0.15em', marginBottom: 12,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>mail</span>
            :: DIRECT_UPLINK ::
          </h4>
          <div style={{ height: 1, background: 'linear-gradient(to right, rgba(0,240,255,0.4), transparent)', marginBottom: 16 }} />

          <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Name */}
            <div>
              <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#64748b', letterSpacing: '0.1em', display: 'block', marginBottom: 4 }}>
                IDENTIFIER
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name..."
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={e => { e.target.style.borderColor = 'rgba(0,240,255,0.15)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#64748b', letterSpacing: '0.1em', display: 'block', marginBottom: 4 }}>
                RETURN_FREQUENCY
              </label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={e => { e.target.style.borderColor = 'rgba(0,240,255,0.15)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>

            {/* Message */}
            <div>
              <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#64748b', letterSpacing: '0.1em', display: 'block', marginBottom: 4 }}>
                TRANSMISSION_DATA
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message..."
                rows={4}
                style={{ ...inputStyle, resize: 'vertical', minHeight: 80 }}
                onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={e => { e.target.style.borderColor = 'rgba(0,240,255,0.15)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>

            {/* Turnstile */}
            <TurnstileWidget onVerify={setTurnstileToken} theme="dark" />

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(0,240,255,0.5)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 11, fontWeight: 700,
                color: sending ? '#64748b' : '#020204',
                background: sending ? 'rgba(0,240,255,0.2)' : '#00F0FF',
                border: 'none',
                padding: '12px 0',
                cursor: sending ? 'not-allowed' : 'pointer',
                letterSpacing: '0.2em',
                borderRadius: 2,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: '0 0 15px rgba(0,240,255,0.3)',
                transition: 'all 0.3s',
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                {sending ? 'hourglass_top' : 'send'}
              </span>
              {sending ? 'TRANSMITTING...' : 'TRANSMIT'}
            </motion.button>

            {/* Status messages */}
            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    padding: '10px 14px',
                    background: 'rgba(74,222,128,0.1)',
                    border: '1px solid rgba(74,222,128,0.3)',
                    borderRadius: 4,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10, color: '#4ade80',
                    textAlign: 'center',
                  }}
                >
                  ✅ TRANSMISSION SUCCESSFUL — Message delivered to TARIQ
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    padding: '10px 14px',
                    background: 'rgba(239,68,68,0.1)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    borderRadius: 4,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10, color: '#ef4444',
                    textAlign: 'center',
                  }}
                >
                  ❌ TRANSMISSION FAILED — Please check all fields and try again
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

        {/* === Social Links === */}
        <div style={{ marginTop: 8 }}>
          <h4 style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 10, fontWeight: 700, color: '#64748b',
            letterSpacing: '0.15em', marginBottom: 12,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>hub</span>
            :: NETWORK_NODES ::
          </h4>
          <div style={{ height: 1, background: 'linear-gradient(to right, rgba(0,240,255,0.4), transparent)', marginBottom: 12 }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* GitHub */}
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              textDecoration: 'none',
              transition: 'all 0.3s',
              position: 'relative', overflow: 'hidden',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,240,255,0.4)'; e.currentTarget.style.background = 'rgba(0,240,255,0.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
            >
              <div style={{ width: 36, height: 36, background: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg fill="white" height="18" viewBox="0 0 24 24" width="18"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 10, fontWeight: 700, color: 'white', letterSpacing: '0.1em' }}>GITHUB_REPO</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#64748b' }}>&gt;&gt; ACCESS_SOURCE_CODE</div>
              </div>
            </a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              textDecoration: 'none',
              transition: 'all 0.3s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,240,255,0.4)'; e.currentTarget.style.background = 'rgba(0,240,255,0.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
            >
              <div style={{ width: 36, height: 36, background: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg fill="white" height="18" viewBox="0 0 24 24" width="18"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 10, fontWeight: 700, color: 'white', letterSpacing: '0.1em' }}>PROFESSIONAL_NET</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#64748b' }}>&gt;&gt; ESTABLISH_CONNECTION</div>
              </div>
            </a>

            {/* Discord */}
            <a href="https://discord.gg/your-invite" target="_blank" rel="noopener noreferrer" style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              textDecoration: 'none',
              transition: 'all 0.3s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,240,255,0.4)'; e.currentTarget.style.background = 'rgba(0,240,255,0.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
            >
              <div style={{ width: 36, height: 36, background: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg fill="#5865F2" height="18" viewBox="0 0 24 24" width="18"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"></path></svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 10, fontWeight: 700, color: 'white', letterSpacing: '0.1em' }}>DISCORD_SERVER</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#64748b' }}>&gt;&gt; JOIN_COMMUNITY</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: '10px 20px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(0,0,0,0.2)',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 9, color: '#475569',
        display: 'flex', justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <span>UPTIME: 99.9%</span>
        <span>SECURE_CONN_V.4</span>
      </div>
    </aside>
  );
};

export default SignalSidePanel;
