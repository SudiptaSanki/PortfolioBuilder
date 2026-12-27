import React from 'react';
import styled from 'styled-components';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const FooterContainer = styled.footer`
  position: relative;
  z-index: 2;
  background: var(--surface-elevated);
  border-top: 1px solid var(--border-subtle);
  margin-top: 4rem;
  padding: 2.5rem 1.5rem;
`;

const FooterInner = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
`;

const TopRow = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;

  @media (max-width: 640px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Brand = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-color);
  letter-spacing: -0.02em;
`;

const NavRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
`;

const FooterLink = styled.a`
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: var(--primary-color);
  }
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const IconLink = styled.a`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--card-bg);
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: var(--primary-color);
    border-color: var(--primary-color);
    transform: translateY(-2px);
  }
`;

const BottomRow = styled.div`
  width: 100%;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.85rem;
  color: var(--text-muted);

  @media (max-width: 640px) {
    flex-direction: column;
    text-align: center;
  }
`;

const BackToTop = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: none;
  border: 1px solid var(--border-subtle);
  color: var(--text-muted);
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: var(--text-color);
    border-color: var(--primary-color);
  }
`;

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <FooterContainer>
      <FooterInner>
        <TopRow>
          <Brand>Alex Rivera</Brand>

          <NavRow>
            <FooterLink href="#about">About</FooterLink>
            <FooterLink href="#skills">Skills</FooterLink>
            <FooterLink href="#projects">Projects</FooterLink>
            <FooterLink href="#contact">Contact</FooterLink>
          </NavRow>

          <SocialRow>
            <IconLink href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={17} />
            </IconLink>
            <IconLink href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </IconLink>
            <IconLink href="mailto:hello@example.com" aria-label="Email">
              <Mail size={17} />
            </IconLink>
          </SocialRow>
        </TopRow>

        <BottomRow>
          <span>&copy; {new Date().getFullYear()} Alex Rivera. All rights reserved.</span>
          <BackToTop type="button" onClick={scrollToTop}>
            <ArrowUp size={14} />
            Back to top
          </BackToTop>
        </BottomRow>
      </FooterInner>
    </FooterContainer>
  );
};

export default Footer;
