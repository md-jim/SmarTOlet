import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiUser, FiHome, FiGrid, FiStar, FiInfo, FiMail } from 'react-icons/fi';
import Login from './Login';
import SignUp from './SignUp';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', icon: <FiHome /> },
    { name: 'Properties', href: '#properties', icon: <FiGrid /> },
    { name: 'Features', href: '#features', icon: <FiStar /> },
    { name: 'How It Works', href: '#how-it-works', icon: <FiInfo /> },
    { name: 'Contact', href: '#contact', icon: <FiMail /> },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const handleUserClick = () => {
    setShowLogin(true);
    setIsOpen(false);
  };

  const handleCloseModals = () => {
    setShowLogin(false);
    setShowSignup(false);
  };

  const switchToSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  const switchToLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="nav-container">
            {/* Logo with Image */}
            <div className="logo" onClick={() => scrollToSection('#home')}>
              <img 
                src="/logo.png" 
                alt="Logo" 
                className="logo-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <h2 className="logo-text-fallback" style={{ display: 'none' }}>
                <span className="logo-highlight">The</span>Tolet
              </h2>
            </div>

            {/* Navigation Menu */}
            <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
              {navLinks.map((link) => (
                <button 
                  key={link.name} 
                  className="nav-link"
                  onClick={() => scrollToSection(link.href)}
                >
                  <span className="nav-icon">{link.icon}</span>
                  {link.name}
                </button>
              ))}
            </div>

            {/* Navbar Actions */}
            <div className="nav-actions">
              <button className="icon-btn user-btn" aria-label="User Account" onClick={handleUserClick}>
                <FiUser />
              </button>
              <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <FiX /> : <FiMenu />}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Login Modal */}
      {showLogin && (
        <Login onClose={handleCloseModals} onSwitchToSignup={switchToSignup} />
      )}

      {/* Sign Up Modal */}
      {showSignup && (
        <SignUp onClose={handleCloseModals} onSwitchToLogin={switchToLogin} />
      )}
    </>
  );
};

export default Navbar;