import React, { useEffect, useState } from 'react';
import { Calendar, Maximize, Menu, Minimize, Phone, X } from 'lucide-react';

import { CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand-logo">
          <span className="brand-logo-mark">🦷</span>
          <span>
            {CLINIC_INFO.name}
            <span className="brand-logo-sub">{CLINIC_INFO.subtitle}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#services" className="nav-link">
            Treatments
          </a>
          <a href="#orthodontics" className="nav-link">
            Orthodontics
          </a>
          <a href="#smile-journey" className="nav-link">
            Care Process
          </a>
          <a href="#doctors" className="nav-link">
            Our Doctor
          </a>
          <a href="#book-appointment" className="nav-link">
            Book Visit
          </a>
        </nav>

        <div className="header-actions">
          <a
            href={CLINIC_INFO.phoneHref}
            className="btn btn-ghost header-phone-link"
            aria-label={`Call clinic at ${CLINIC_INFO.phoneDisplay}`}
          >
            <Phone size={15} aria-hidden="true" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <button type="button" className="btn btn-primary" onClick={onBookClick}>
            <Calendar size={17} aria-hidden="true" />
            Book Visit
          </button>
          <button
            type="button"
            className="btn btn-ghost fullscreen-btn"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            onClick={toggleFullscreen}
          >
            {isFullscreen ? <Minimize size={17} aria-hidden="true" /> : <Maximize size={17} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Mobile navigation">
          <a href="#services" className="nav-link" onClick={handleNavClick}>
            Treatments
          </a>
          <a href="#orthodontics" className="nav-link" onClick={handleNavClick}>
            Orthodontics (Braces &amp; Aligners)
          </a>
          <a href="#smile-journey" className="nav-link" onClick={handleNavClick}>
            Care Process
          </a>
          <a href="#doctors" className="nav-link" onClick={handleNavClick}>
            Our Doctor
          </a>
          <a href="#book-appointment" className="nav-link" onClick={handleNavClick}>
            Book Appointment
          </a>
          <a href={CLINIC_INFO.phoneHref} className="nav-link" onClick={handleNavClick}>
            Call {CLINIC_INFO.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
};
