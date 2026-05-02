import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-info">
            <i className="fas fa-clock"></i> 5:00 PM - 9:00 PM (Sun: By Appt) | <i className="fas fa-map-marker-alt"></i> Moolakazhani, Tamil Nadu
          </div>
          <div className="top-social">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/gobigo_dental_clinic/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container nav-container">
          <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
            <div className="logo-icon"><i className="fas fa-tooth"></i></div>
            <div className="logo-text-wrapper">
              <span className="logo-text">GOBIGO</span>
              <span className="logo-subtext">DENTAL CARE</span>
            </div>
          </Link>
          <nav className="nav-menu">
            <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/appointment">Book Appointment</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </nav>
          <div className="header-contact">
            <div className="phone-icon"><i className="fas fa-phone-volume"></i></div>
            <div className="phone-text">
              <span className="call-now">Call Now</span>
              <a href="tel:09750735909" className="phone-number">097507 35909</a>
            </div>
          </div>
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
