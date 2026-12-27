import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatButton = styled.button`
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 58px;
  height: 58px;
  padding: 0;
  border-radius: 50%;
  background: #0f172a;
  border: 2px solid rgba(56, 189, 248, 0.45);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.35);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1100;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &:hover {
    transform: translateY(-2px) scale(1.04);
    border-color: #38bdf8;
    box-shadow: 0 12px 32px rgba(14, 165, 233, 0.35);
  }
`;

const ChatWindow = styled(motion.div)`
  position: fixed;
  bottom: 92px;
  right: 24px;
  width: 360px;
  max-width: calc(100vw - 32px);
  height: 490px;
  max-height: calc(100vh - 120px);
  background: var(--card-bg);
  border-radius: 16px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.28);
  display: flex;
  flex-direction: column;
  z-index: 1100;
  overflow: hidden;
  border: 1px solid var(--border-subtle);

  @media (max-width: 480px) {
    right: 16px;
    bottom: 84px;
  }
`;

const ChatHeader = styled.div`
  padding: 0.9rem 1rem;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(148, 163, 184, 0.18);
`;

const HeaderTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
`;

const HeaderAvatar = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid rgba(56, 189, 248, 0.55);
  background: #0f172a;
`;

const HeaderName = styled.div`
  font-size: 0.95rem;
  font-weight: 600;
  color: #f8fafc;
  line-height: 1.2;
`;

const HeaderSub = styled.div`
  font-size: 0.75rem;
  color: #94a3b8;
`;

const CloseBtn = styled.button`
  background: rgba(255, 255, 255, 0.08);
  border: none;
  color: #e2e8f0;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.16);
  }
`;

const MessagesArea = styled.div`
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: var(--chat-surface);
`;

const MessageBubble = styled.div`
  max-width: 82%;
  padding: 0.7rem 0.95rem;
  border-radius: 14px;
  font-size: 0.9rem;
  line-height: 1.45;
  white-space: pre-line;
  align-self: ${props => props.$isBot ? 'flex-start' : 'flex-end'};
  background: ${props => props.$isBot ? 'var(--chat-bot-bg)' : '#1e40af'};
  color: ${props => props.$isBot ? 'var(--text-color)' : '#ffffff'};
  border: 1px solid ${props => props.$isBot ? 'var(--border-subtle)' : 'transparent'};
  border-bottom-left-radius: ${props => props.$isBot ? '4px' : '14px'};
  border-bottom-right-radius: ${props => props.$isBot ? '14px' : '4px'};
`;

const QuickRow = styled.div`
  display: flex;
  gap: 0.4rem;
  padding: 0.5rem 1rem 0;
  background: var(--card-bg);
  border-top: 1px solid var(--border-subtle);
  overflow-x: auto;
`;

const QuickChip = styled.button`
  background: var(--chat-surface);
  color: var(--text-muted);
  border: 1px solid var(--border-subtle);
  border-radius: 999px;
  padding: 0.3rem 0.7rem;
  font-size: 0.75rem;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: var(--primary-color);
    border-color: var(--primary-color);
  }
`;

const InputArea = styled.form`
  padding: 0.75rem 1rem 0.9rem;
  display: flex;
  gap: 0.5rem;
  background: var(--card-bg);
`;

const Input = styled.input`
  flex: 1;
  padding: 0.65rem 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  background: var(--chat-surface);
  color: var(--text-color);
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: var(--primary-color);
  }
`;

const SendBtn = styled.button`
  background: #1e40af;
  color: #ffffff;
  border: none;
  border-radius: 10px;
  width: 42px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    background: #1d4ed8;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

const responses = {
  hi: "Hello. I'm Nova, the portfolio assistant. Ask about skills, projects, or how to get in touch.",
  hello: "Hi there. Ask about Maya's skills, projects, or contact details.",
  help: "Try asking about:\n- Projects\n- Skills\n- Contact info\n- About",
  about: "Maya builds responsive web applications and scalable backend tools with React, Node.js, and Python.",
  skills: "Core stack includes Python, JavaScript, React, Node.js, C++, and cloud deployment tools.",
  projects: "Check the Projects section above to browse Atlas Learning, KeyPulse Trainer, and Studio North.",
  contact: "You can reach out by email or LinkedIn in the Contact section below.",
  default: "I can answer questions about skills, projects, about, or contact info. Try one of the quick buttons below."
};

const getBotResponse = (input) => {
  const lowerInput = input.toLowerCase();
  for (const key in responses) {
    if (lowerInput.includes(key) && key !== 'default') {
      return responses[key];
    }
  }
  return responses.default;
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi, I'm Nova. How can I help you explore this portfolio?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages(prev => [...prev, { text: trimmed, isBot: false }]);
    setInputValue('');

    setTimeout(() => {
      setMessages(prev => [...prev, { text: getBotResponse(trimmed), isBot: true }]);
    }, 350);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <>
      {!isOpen && (
        <ChatButton type="button" onClick={() => setIsOpen(true)} aria-label="Open portfolio assistant">
          <img src="./bot-avatar.jpg" alt="Nova assistant" />
        </ChatButton>
      )}

      <AnimatePresence>
        {isOpen && (
          <ChatWindow
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="Portfolio assistant chat"
          >
            <ChatHeader>
              <HeaderTitle>
                <HeaderAvatar src="./bot-avatar.jpg" alt="Nova bot avatar" />
                <div>
                  <HeaderName>Nova</HeaderName>
                  <HeaderSub>Portfolio Assistant</HeaderSub>
                </div>
              </HeaderTitle>
              <CloseBtn type="button" onClick={() => setIsOpen(false)} aria-label="Close chat">
                <X size={18} />
              </CloseBtn>
            </ChatHeader>

            <MessagesArea>
              {messages.map((msg, idx) => (
                <MessageBubble key={idx} $isBot={msg.isBot}>
                  {msg.text}
                </MessageBubble>
              ))}
              <div ref={messagesEndRef} />
            </MessagesArea>

            <QuickRow>
              {['Skills', 'Projects', 'Contact'].map((label) => (
                <QuickChip key={label} type="button" onClick={() => sendMessage(label)}>
                  {label}
                </QuickChip>
              ))}
            </QuickRow>

            <InputArea onSubmit={handleSubmit}>
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask a question..."
                aria-label="Chat message"
              />
              <SendBtn type="submit" disabled={!inputValue.trim()} aria-label="Send message">
                <Send size={17} />
              </SendBtn>
            </InputArea>
          </ChatWindow>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
