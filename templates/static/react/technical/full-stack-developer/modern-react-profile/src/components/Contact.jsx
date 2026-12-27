import React from 'react';
import styled from 'styled-components';
import { Github, Linkedin, Mail } from 'lucide-react';

const Section = styled.section`
  padding: 4rem 2rem;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.25rem;
  margin-bottom: 1.25rem;
  color: var(--text-color);
  letter-spacing: -0.02em;
`;

const Text = styled.p`
  font-size: 1.2rem;
  color: var(--text-color);
  margin-bottom: 2rem;
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 3rem;
`;

const SocialIcon = styled.a`
  color: var(--text-color);
  transition: transform 0.3s, color 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    color: var(--primary-color);
  }
`;

const Button = styled.a`
  display: inline-block;
  padding: 1rem 2.5rem;
  background: var(--primary-color);
  color: white;
  text-decoration: none;
  font-weight: bold;
  border-radius: 50px;
  box-shadow: 0 4px 10px rgba(37, 99, 235, 0.3);
  transition: background 0.3s, transform 0.2s;

  &:hover {
    background: var(--primary-dark);
    transform: translateY(-2px);
  }
`;

const Contact = () => {
  return (
    <Section id="contact">
      <Title>Get In Touch</Title>
      <Text>Let's connect and create amazing things together!</Text>
      
      <SocialLinks>
        <SocialIcon href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <Github size={28} />
        </SocialIcon>
        <SocialIcon href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <Linkedin size={28} />
        </SocialIcon>
        <SocialIcon href="mailto:hello@example.com" aria-label="Email">
          <Mail size={28} />
        </SocialIcon>
      </SocialLinks>

      <Button href="mailto:hello@example.com">Contact Me</Button>
    </Section>
  );
};

export default Contact;
