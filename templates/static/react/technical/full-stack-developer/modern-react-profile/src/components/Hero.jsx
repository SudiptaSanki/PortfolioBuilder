import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const HeroSection = styled.section`
  min-height: 80vh; /* Reduced from 100vh to fit better with navbar */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 0 1rem;
`;

const Title = styled(motion.h2)`
  font-size: 3.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(120deg, var(--primary-color), var(--primary-dark));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.5rem;
  color: var(--primary-dark);
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const Location = styled(motion.p)`
  font-size: 1.15rem;
  color: var(--text-muted);
`;

const Hero = () => {
  return (
    <HeroSection id="hero">
      <Title
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hello, I'm Maya
      </Title>
      <Subtitle
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Aspiring Software Engineer
      </Subtitle>
      <Location
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Available Worldwide
      </Location>
    </HeroSection>
  );
};

export default Hero;
