import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ---------------------------------------------------------------
// Knowledge base for the alien tour guide chatbot
// ---------------------------------------------------------------
const KNOWLEDGE = [
  { keywords: ['hello', 'hi', 'hey', 'greetings', 'sup'], response: "Greetings, earthling! 👽 I'm ZYX-404, your alien guide. Ask me anything about this cyber dimension!" },
  { keywords: ['who', 'devon', 'owner', 'creator', 'developer'], response: "This dimension was created by DEVON SATO — a System Architect & Full-Stack Developer working globally. A truly advanced species! 🧠" },
  { keywords: ['command', 'home', 'dashboard', 'main'], response: "The COMMAND CENTER is the main hub! It shows DEVON's profile, bio data, core capabilities, and the satellite uplink globe. Click [01_COMMAND] to go there." },
  { keywords: ['project', 'galaxy', 'portfolio', 'work'], response: "The PROJECT GALAXY is a 3D star map! Each cluster represents a category of projects. You can switch to GRID VIEW for a list. Click [02_PROJECTS] to explore!" },
  { keywords: ['contact', 'email', 'message', 'signal', 'reach'], response: "Click [03_CONTACT] to open the SIGNAL TRANSMISSION panel. Fill in the form and hit TRANSMIT to send a message directly to DEVON!" },
  { keywords: ['globe', 'earth', 'satellite', 'uplink'], response: "The 3D Earth globe is in the satellite uplink panel! Click [ CONNECT ] to initialize it, then click the globe to expand it. You can drag to rotate and scroll to zoom! 🌍" },
  { keywords: ['navigate', 'nav', 'menu', 'button', 'dock'], response: "Use the top navigation bar ([01_COMMAND], [02_PROJECTS], [03_CONTACT]) to jump between sections!" },
  { keywords: ['skill', 'tech', 'capability', 'stack'], response: "DEVON's capabilities include: Programming (Python, JS, C++), Web Dev (React, HTML5, CSS3), Backend Tech (Node.js), Cloud & Tools (Git, Firebase), Problem Solving, and Automation!" },
  { keywords: ['tour', 'guide', 'show', 'help'], response: "Want the grand tour? Click the '🔄 RESTART TOUR' button below and I'll fly you through every section of this cyber dimension!" },
  { keywords: ['github', 'code', 'source', 'repo'], response: "Check out DEVON's code on GitHub! Visit the SIGNAL panel ([03_CONTACT]) and click the GITHUB_REPO link." },
  { keywords: ['linkedin', 'professional', 'connect'], response: "Connect with DEVON on LinkedIn! Head to the SIGNAL panel and click PROFESSIONAL_NET." },
  { keywords: ['alien', 'you', 'name', 'what are you', 'bot'], response: "I'm ZYX-404! An interdimensional guide piloting this cyber-spaceship. I've been observing Earth technology for eons, and I must say — this portfolio is impressive even by galactic standards! 🛸" },
  { keywords: ['fantasy', 'magic', 'other'], response: "This is the standalone sci-fi dimension. If you use the combined Multiverse build, you can switch into the Fantasy dimension from the Nexus gateway." },
  { keywords: ['bye', 'goodbye', 'later', 'thanks'], response: "Safe travels through cyberspace, human! Remember, I'm always floating around if you need me. May your code compile on the first try! 🖖👽" },
];

const FALLBACK_RESPONSES = [
  "Interesting query, earthling! I'm not sure about that one. Try asking about the Command Center, Project Galaxy, or Contact panel!",
  "My alien brain doesn't compute that yet. Ask me about navigation, projects, skills, or the globe!",
  "Bzzt! Signal unclear. Try asking about how to use this website — I know every pixel of it! 🛸",
  "That question is beyond even intergalactic knowledge! Try asking about DEVON's projects or how to navigate this dimension.",
];

function getResponse(input) {
  const lower = input.toLowerCase();
  // Split into words and remove punctuation
  const words = lower.replace(/[^\w\s]/gi, '').split(/\s+/);
  
  for (const entry of KNOWLEDGE) {
    if (entry.keywords.some(kw => words.includes(kw.toLowerCase()))) {
      return entry.response;
    }
  }
  return null;
}

// ---------------------------------------------------------------
// Chat Panel Component
// ---------------------------------------------------------------
const AlienChat = ({ isOpen, onClose, onRestartTour }) => {
  const [messages, setMessages] = useState([
    { from: 'alien', text: "👽 Greetings! I'm ZYX-404. Ask me anything about this dimension or click RESTART TOUR for a guided flythrough!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => { scrollToBottom(); }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    const newMessages = [...messages, { from: 'user', text: userMsg }];
    setMessages(newMessages);
    setIsTyping(true);

    // 1. Check local knowledge first for exact keywords
    const localMatch = getResponse(userMsg);
    if (localMatch) {
      setTimeout(() => {
        setMessages(prev => [...prev, { from: 'alien', text: localMatch }]);
        setIsTyping(false);
      }, 600);
      return;
    }

    // 2. If no local match, use Cloudflare AI for off-topic questions
    try {
      if (import.meta.env.VITE_ENABLE_AI_CHAT !== 'true') {
        throw new Error('Static local-only guide mode');
      }
      const apiMessages = newMessages.map(msg => ({
        role: msg.from === 'user' ? 'user' : 'assistant',
        content: msg.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages, theme: 'scifi' })
      });
      
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      
      const reply = data.response || FALLBACK_RESPONSES[0];
      setMessages(prev => [...prev, { from: 'alien', text: reply }]);
    } catch (err) {
      // 3. If AI fails (e.g. running locally without wrangler), use fallback
      setTimeout(() => {
        const fallback = FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
        setMessages(prev => [...prev, { from: 'alien', text: fallback }]);
      }, 800 + Math.random() * 600);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            bottom: typeof window !== 'undefined' && window.innerWidth < 768 ? 80 : 100,
            right: typeof window !== 'undefined' && window.innerWidth < 768 ? 16 : 16,
            width: typeof window !== 'undefined' && window.innerWidth < 768 ? 'calc(100vw - 32px)' : 340,
            maxWidth: 340,
            height: typeof window !== 'undefined' && window.innerWidth < 768 ? 'calc(100vh - 160px)' : 420,
            maxHeight: 'calc(100vh - 120px)',
            background: 'rgba(5,8,15,0.95)',
            border: '1px solid rgba(0,240,255,0.25)',
            borderRadius: 8,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 0 30px rgba(0,240,255,0.15), 0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          {/* Header */}
          <div style={{
            padding: '10px 14px',
            borderBottom: '1px solid rgba(0,240,255,0.15)',
            background: 'rgba(0,240,255,0.04)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>👽</span>
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 10, color: '#00F0FF', letterSpacing: '0.15em', fontWeight: 700 }}>ZYX-404</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: '#4ade80', letterSpacing: '0.1em' }}>● ONLINE</div>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#64748b', fontSize: 18,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = '#00F0FF'}
              onMouseLeave={e => e.target.style.color = '#64748b'}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
            </button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: 'auto', padding: '12px 14px',
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                style={{
                  alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '8px 12px',
                  borderRadius: msg.from === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                  background: msg.from === 'user'
                    ? 'rgba(255,255,255,0.08)'
                    : 'rgba(0,240,255,0.08)',
                  border: msg.from === 'user'
                    ? '1px solid rgba(255,255,255,0.1)'
                    : '1px solid rgba(0,240,255,0.15)',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  lineHeight: 1.5,
                  color: msg.from === 'user' ? '#d1d5db' : '#a0e8f0',
                }}
              >
                {msg.text}
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  padding: '8px 12px',
                  borderRadius: '12px 12px 12px 2px',
                  background: 'rgba(0,240,255,0.05)',
                  border: '1px solid rgba(0,240,255,0.1)',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11, color: '#00F0FF',
                }}
              >
                <motion.span
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                >
                  ZYX-404 is transmitting...
                </motion.span>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Restart Tour button */}
          <div style={{ padding: '0 14px 6px' }}>
            <button
              onClick={onRestartTour}
              style={{
                width: '100%',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9, color: '#00F0FF',
                background: 'rgba(0,240,255,0.05)',
                border: '1px solid rgba(0,240,255,0.15)',
                padding: '5px 0',
                cursor: 'pointer',
                letterSpacing: '0.15em',
                borderRadius: 4,
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(0,240,255,0.1)'}
              onMouseLeave={e => e.target.style.background = 'rgba(0,240,255,0.05)'}
            >
              🔄 RESTART TOUR
            </button>
          </div>

          {/* Input */}
          <div style={{
            padding: '8px 10px',
            borderTop: '1px solid rgba(0,240,255,0.12)',
            background: 'rgba(0,0,0,0.3)',
            display: 'flex', gap: 8,
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask ZYX-404..."
              style={{
                flex: 1,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: 'white',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '8px 12px',
                borderRadius: 4,
                outline: 'none',
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(0,240,255,0.4)'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
            />
            <button
              onClick={handleSend}
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 9, fontWeight: 700,
                color: '#020204',
                background: '#00F0FF',
                border: 'none',
                padding: '8px 14px',
                cursor: 'pointer',
                letterSpacing: '0.1em',
                borderRadius: 4,
                whiteSpace: 'nowrap',
              }}
            >
              TRANSMIT
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AlienChat;
