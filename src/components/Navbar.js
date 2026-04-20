import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSearch, FiUser, FiPlusCircle, FiHome, FiGrid, FiStar, FiInfo, FiMail } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  // Function to scroll to top of page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // Smooth scrolling to top
    });
    setIsOpen(false);
  };

  // Function for smooth scroll to other sections
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  // Handle click based on link
  const handleClick = (link) => {
    if (link.name === 'Home') {
      scrollToTop(); // Scroll to top for Home
    } else {
      scrollToSection(link.href); // Smooth scroll to section
    }
    setIsOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-container">
          {/* Logo - Click to scroll to top */}
          <div className="logo" onClick={scrollToTop}>
            <span className="logo-icon">🏠</span>
            <h2><span className="logo-highlight">The</span>Tolet</h2>
          </div>

          <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                className="nav-link"
                onClick={() => handleClick(link)}
              >
                <span className="nav-icon">{link.icon}</span>
                {link.name}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <button className="icon-btn" aria-label="Search">
              <FiSearch />
            </button>
            <button className="icon-btn" aria-label="User Account">
              <FiUser />
            </button>
            <button className="btn-add-property">
              <FiPlusCircle className="btn-icon" />
              Add
            </button>
            <button className="btn-post">List</button>
            <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FiX /> : <FiMenu />}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;