import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import { motion } from 'framer-motion';

const scanline = keyframes`
  0% { transform: translateY(-100%); opacity: 0; }
  50% { opacity: 1; }
  100% { transform: translateY(200%); opacity: 0; }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0.4); }
  70% { box-shadow: 0 0 0 6px rgba(0, 242, 254, 0); }
  100% { box-shadow: 0 0 0 0 rgba(0, 242, 254, 0); }
`;

const CardContainer = styled(motion.div)`
  background: rgba(10, 10, 12, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 242, 254, 0.15);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  
  /* Tech Corners */
  &::before, &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border: 2px solid var(--accent-cyan);
    transition: all 0.3s ease;
    opacity: 0.5;
    pointer-events: none;
  }
  
  &::before {
    top: -2px;
    left: -2px;
    border-right: none;
    border-bottom: none;
  }
  
  &::after {
    bottom: -2px;
    right: -2px;
    border-left: none;
    border-top: none;
  }
  
  &:hover::before, &:hover::after {
    width: 100%;
    height: 100%;
    opacity: 1;
    border-color: var(--accent-blue);
  }
  
  /* Scanline Effect */
  &:hover .scanline {
    animation: ${scanline} 2s linear infinite;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding-bottom: 0.5rem;
`;

const Label = styled.div`
  font-family: 'Courier New', monospace;
  font-size: 0.7rem;
  color: var(--text-muted);
  letter-spacing: 1.5px;
  text-transform: uppercase;
`;

const StatusLight = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${props => props.$active ? 'var(--accent-cyan)' : '#333'};
  box-shadow: ${props => props.$active && css`${pulse} 2s infinite`};
`;

const Scanline = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 50%;
  background: linear-gradient(to bottom, transparent, rgba(0, 242, 254, 0.1), transparent);
  pointer-events: none;
  opacity: 0;
`;

const MachineCard = ({ children, title = "MODULE", id = "001", active = true, gridSpan = "span 4", style }) => {
  return (
    <CardContainer
      style={{ gridColumn: gridSpan, ...style }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <Scanline className="scanline" />
      <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Header>
          <Label>ID: {id} // {title}</Label>
          <StatusLight $active={active} />
        </Header>
        {children}
      </div>
    </CardContainer>
  );
};

export default MachineCard;
