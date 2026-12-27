import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Fantasy knowledge base for the fairy chatbot
const KNOWLEDGE = [
  { keywords: ['hello', 'hi', 'hey', 'greetings'], response: "✨ Greetings, noble traveler! I am Lumina, your fairy guide through this enchanted realm. Ask me anything about the kingdom!" },
  { keywords: ['who', 'clara', 'owner', 'creator', 'developer'], response: "🏰 This realm was forged by CLARA LINDHOLM — the Archmage of Code and Keeper of the Digital Realm. A master of the programming arts!" },
  { keywords: ['kingdom', 'home', 'castle', 'main'], response: "🏰 The Kingdom is the great hall! Here you'll find the Archmage's profile, enchantments (skills), and a Magic Orb of power. Navigate there using the castle icon!" },
  { keywords: ['project', 'dragon', 'lair', 'work', 'spellbook'], response: "🐉 The Dragon's Lair holds ancient spellbooks — each one a project crafted by the Archmage! Brave the dragon to discover the treasures within!" },
  { keywords: ['contact', 'email', 'message', 'giant', 'grove', 'raven'], response: "🌿 Visit the Giant's Grove to send a message via enchanted scroll! The gentle giant will help deliver your words to the Archmage." },
  { keywords: ['skill', 'tech', 'enchantment', 'magic', 'ability'], response: "⚡ The Archmage wields six powerful enchantments: Programming Sorcery, Web Weaving, Mind Arts, Backend Alchemy, Cloud Conjuring, and Automation Magic!" },
  { keywords: ['tour', 'guide', 'show', 'help'], response: "🧚 Want the grand tour? Click the '🔄 Restart Tour' button below and I'll fly you through every corner of this magical realm!" },
  { keywords: ['github', 'code', 'source'], response: "📜 The Archmage's spell manuscripts are kept in the GitHub Archives! Visit the Giant's Grove and seek the Portal Gateway." },
  { keywords: ['fairy', 'you', 'name', 'what are you', 'lumina'], response: "🧚 I am Lumina! A fairy of the ancient code forests. I've watched over digital realms for centuries. This one is particularly magnificent! ✨" },
  { keywords: ['scifi', 'cyber', 'other', 'alien'], response: "🛸 The Sci-Fi dimension exists beyond the portal! Return to the Nexus gateway to cross over to that neon-lit world." },
  { keywords: ['bye', 'goodbye', 'later', 'thanks'], response: "🌟 May your path be lit with stardust, noble traveler! I'll be fluttering about if you need me. Farewell! ✨" },
  { keywords: ['dragon', 'fire'], response: "🐉 Fear not! The dragon guards the Archmage's projects with fierce loyalty. It may look fearsome, but it's actually quite friendly once you get to know it!" },
  { keywords: ['giant'], response: "🌿 The Giant of the Grove is a gentle soul. Standing tall among the ancient trees, they help travelers send messages across the realm!" },
];

const FALLBACK_RESPONSES = [
  "✨ Hmm, that question is beyond even my fairy magic! Try asking about the Kingdom, Dragon's Lair, or Giant's Grove!",
  "🌟 My wings are tingling, but I don't quite understand. Ask about navigation, projects, or the Archmage!",
  "🧚 Even ancient fairy wisdom has its limits! Try asking about how to explore this enchanted realm.",
  "✨ That riddle stumps even me! Ask about the castle, dragon, or how to send a message!",
];

function getResponse(input) {
  const lower = input.toLowerCase();
  const words = lower.replace(/[^\w\s]/gi, '').split(/\s+/);

  for (const entry of KNOWLEDGE) {
    if (entry.keywords.some(kw => words.includes(kw.toLowerCase()))) return entry.response;
  }
  return null;
}

const FairyChat = ({ isOpen, onClose, onRestartTour }) => {
  const [messages, setMessages] = useState([
    { from: 'fairy', text: "✨ Greetings, noble traveler! I'm Lumina, your fairy guide. Ask me anything about this realm or tap Restart Tour!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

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
        setMessages(prev => [...prev, { from: 'fairy', text: localMatch }]);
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
        body: JSON.stringify({ messages: apiMessages, theme: 'fantasy' })
      });
      
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      
      const reply = data.response || FALLBACK_RESPONSES[0];
      setMessages(prev => [...prev, { from: 'fairy', text: reply }]);
    } catch (err) {
      // 3. If AI fails, use fallback
      setTimeout(() => {
        const fallback = FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
        setMessages(prev => [...prev, { from: 'fairy', text: fallback }]);
      }, 500);
    } finally {
      setIsTyping(false);
    }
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
            background: 'rgba(20, 15, 8, 0.95)',
            border: '1px solid rgba(212, 165, 66, 0.35)',
            borderRadius: 12, display: 'flex', flexDirection: 'column',
            overflow: 'hidden', backdropFilter: 'blur(16px)',
            boxShadow: '0 0 30px rgba(212,165,66,0.15), 0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          {/* Header */}
          <div style={{
            padding: '10px 14px', borderBottom: '1px solid rgba(212,165,66,0.2)',
            background: 'rgba(212,165,66,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>🧚</span>
              <div>
                <div style={{ fontFamily: "'Cinzel Decorative', serif", fontSize: 11, color: '#D4A542', letterSpacing: '0.1em', fontWeight: 700 }}>LUMINA</div>
                <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 10, color: '#4ade80', letterSpacing: '0.05em' }}>● Enchanted</div>
              </div>
            </div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8B7355', fontSize: 18, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#D4A542'}
              onMouseLeave={e => e.target.style.color = '#8B7355'}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}
                style={{
                  alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%', padding: '8px 12px',
                  borderRadius: msg.from === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                  background: msg.from === 'user' ? 'rgba(255,255,255,0.08)' : 'rgba(212,165,66,0.08)',
                  border: msg.from === 'user' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(212,165,66,0.2)',
                  fontFamily: "'Crimson Text', serif", fontSize: 13, lineHeight: 1.5,
                  color: msg.from === 'user' ? '#d1d5db' : '#e8d5a8',
                }}>
                {msg.text}
              </motion.div>
            ))}
            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ padding: '8px 12px', borderRadius: '12px 12px 12px 2px', background: 'rgba(212,165,66,0.05)', border: '1px solid rgba(212,165,66,0.15)', fontFamily: "'Crimson Text', serif", fontSize: 13, color: '#D4A542' }}>
                <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity }}>
                  Lumina is weaving a response...
                </motion.span>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Restart Tour */}
          <div style={{ padding: '0 14px 6px' }}>
            <button onClick={onRestartTour}
              style={{ width: '100%', fontFamily: "'MedievalSharp', cursive", fontSize: 11, color: '#D4A542', background: 'rgba(212,165,66,0.06)', border: '1px solid rgba(212,165,66,0.2)', padding: '5px 0', cursor: 'pointer', letterSpacing: '0.1em', borderRadius: 6, transition: 'background 0.2s' }}
              onMouseEnter={e => e.target.style.background = 'rgba(212,165,66,0.12)'}
              onMouseLeave={e => e.target.style.background = 'rgba(212,165,66,0.06)'}>
              🔄 Restart Tour
            </button>
          </div>

          {/* Input */}
          <div style={{ padding: '8px 10px', borderTop: '1px solid rgba(212,165,66,0.15)', background: 'rgba(0,0,0,0.3)', display: 'flex', gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask Lumina..."
              style={{ flex: 1, fontFamily: "'Crimson Text', serif", fontSize: 13, color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '8px 12px', borderRadius: 6, outline: 'none' }}
              onFocus={e => e.target.style.borderColor = 'rgba(212,165,66,0.4)'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
            <button onClick={handleSend}
              style={{ fontFamily: "'MedievalSharp', cursive", fontSize: 11, fontWeight: 700, color: '#1a0f08', background: '#D4A542', border: 'none', padding: '8px 14px', cursor: 'pointer', letterSpacing: '0.05em', borderRadius: 6, whiteSpace: 'nowrap' }}>
              Send ✨
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FairyChat;
