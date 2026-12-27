import React, { useState } from 'react';
import styled from 'styled-components';
import { Menu, X, Sun, Moon } from 'lucide-react';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.9rem 2rem;
  background: var(--surface-elevated);
  backdrop-filter: blur(12px);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid var(--border-subtle);
  transition: background 0.25s ease;
`;

const Logo = styled.a`
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-color);
  text-decoration: none;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1.75rem;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-muted);
  transition: color 0.2s ease;

  &:hover {
    color: var(--primary-color);
  }
`;

const ThemeToggle = styled.button`
  background: var(--card-bg);
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
  padding: 0.45rem;
  cursor: pointer;
  color: var(--text-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-size: 0.85rem;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: var(--primary-color);
    transform: translateY(-1px);
  }
`;

const MobileMenuBtn = styled.button`
  display: none;
  background: var(--card-bg);
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
  padding: 0.4rem;
  color: var(--text-color);
  cursor: pointer;

  @media (max-width: 768px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;

const MobileMenu = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: var(--card-bg);
  border-bottom: 1px solid var(--border-subtle);
  padding: 1rem 1.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  box-shadow: 0 12px 24px var(--shadow-color);
  transform: ${({ $open }) => $open ? 'translateY(0)' : 'translateY(-8px)'};
  opacity: ${({ $open }) => $open ? 1 : 0};
  pointer-events: ${({ $open }) => $open ? 'auto' : 'none'};
  transition: opacity 0.2s ease, transform 0.2s ease;
  z-index: 999;
`;

const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Nav>
      <Logo href="#hero">Alex Rivera</Logo>

      <NavLinks>
        <NavLink href="#about">About</NavLink>
        <NavLink href="#skills">Skills</NavLink>
        <NavLink href="#projects">Projects</NavLink>
        <NavLink href="#contact">Contact</NavLink>
        <ThemeToggle type="button" onClick={toggleTheme} aria-label="Toggle color theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </ThemeToggle>
      </NavLinks>

      <MobileMenuBtn type="button" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </MobileMenuBtn>

      <MobileMenu $open={isOpen}>
        <NavLink href="#about" onClick={() => setIsOpen(false)}>About</NavLink>
        <NavLink href="#skills" onClick={() => setIsOpen(false)}>Skills</NavLink>
        <NavLink href="#projects" onClick={() => setIsOpen(false)}>Projects</NavLink>
        <NavLink href="#contact" onClick={() => setIsOpen(false)}>Contact</NavLink>
        <ThemeToggle
          type="button"
          onClick={() => { toggleTheme(); setIsOpen(false); }}
          style={{ width: 'fit-content', padding: '0.45rem 0.85rem' }}
        >
          {theme === 'dark' ? <><Sun size={16} /> Light mode</> : <><Moon size={16} /> Dark mode</>}
        </ThemeToggle>
      </MobileMenu>
    </Nav>
  );
};

export default Navbar;
