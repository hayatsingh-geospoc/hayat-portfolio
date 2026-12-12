import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const NavBarContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: calc(14px + env(safe-area-inset-top))
    max(4vw, env(safe-area-inset-right)) 14px
    max(4vw, env(safe-area-inset-left));
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  z-index: 100;
  background: ${({ $solid }) =>
    $solid
      ? 'rgba(20, 20, 20, 0.96)'
      : 'linear-gradient(180deg, rgba(0, 0, 0, 0.75), transparent)'};
  transition: background 0.3s ease;
`;

const Brand = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
`;

const Logo = styled.div`
  font-size: 1.7rem;
  font-weight: 800;
  color: #e50914;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1;
`;

const LogoMark = styled.img`
  width: 46px;
  height: 46px;
  object-fit: cover;
  object-position: center 16%;
  border-radius: 0;
  opacity: 0.72;

  @media (max-width: 380px) {
    width: 40px;
    height: 40px;
  }
`;

const NavLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px 22px;

  @media (max-width: 1024px) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    flex-direction: column;
    align-items: flex-start;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #141414;
    padding: 12px 4vw 18px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
`;

const NavLink = styled.a`
  color: #e5e5e5;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  padding: 10px 0;

  &:hover,
  &.active {
    color: #fff;
  }

  &.active {
    box-shadow: inset 0 -2px 0 #e50914;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #fff;
  font-size: 24px;
  cursor: pointer;

  min-width: 44px;
  min-height: 44px;

  @media (max-width: 1024px) {
    display: block;
  }
`;

const Navbar = ({ sections }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  useEffect(() => {
    let frame = 0;
    let lastY = -1;
    let lastSolid = false;
    let lastId = 'home';

    const tick = () => {
      const y = window.scrollY;
      if (y !== lastY) {
        lastY = y;
        const solidNow = y > 40;
        if (solidNow !== lastSolid) {
          lastSolid = solidNow;
          setSolid(solidNow);
        }

        const scrollPosition = y + 120;
        for (let i = sections.length - 1; i >= 0; i -= 1) {
          const section = sections[i];
          if (section.ref.current) {
            const offsetTop =
              section.ref.current.getBoundingClientRect().top + y;
            if (scrollPosition >= offsetTop) {
              if (section.id !== lastId) {
                lastId = section.id;
                setActiveSection(section.id);
              }
              break;
            }
          }
        }
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [sections]);

  return (
    <NavBarContainer $solid={solid}>
      <Brand>
        <Logo>Hayat</Logo>
        <LogoMark src='/hayat-logo.jpg' alt='Hayat Singh' />
      </Brand>
      <MobileMenuButton onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '☰'}
      </MobileMenuButton>
      <NavLinks $open={isOpen}>
        {sections.map((section) => (
          <NavLink
            key={section.id}
            onClick={() => scrollToSection(section.ref)}
            className={activeSection === section.id ? 'active' : ''}
          >
            {section.label}
          </NavLink>
        ))}
      </NavLinks>
    </NavBarContainer>
  );
};

export default Navbar;
