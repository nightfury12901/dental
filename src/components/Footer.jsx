import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col brand-col">
          <div className="logo footer-logo">
            <div className="logo-icon"><i className="fas fa-tooth"></i></div>
            <div className="logo-text-wrapper">
              <span className="logo-text text-white">GOBIGO</span>
              <span className="logo-subtext text-gray">DENTAL CARE</span>
            </div>
          </div>
          <p className="footer-text">Providing premium, affordable dental care with a commitment to excellence and patient comfort in Moolakazhani.</p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/gobigo_dental_clinic/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
            <a href="https://wa.me/919750735909"><i className="fab fa-whatsapp"></i></a>
          </div>
        </div>
        
        <div className="footer-col links-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/"><i className="fas fa-chevron-right"></i> Home</Link></li>
            <li><Link to="/about"><i className="fas fa-chevron-right"></i> About Us</Link></li>
            <li><Link to="/services"><i className="fas fa-chevron-right"></i> Treatments</Link></li>
            <li><Link to="/gallery"><i className="fas fa-chevron-right"></i> Gallery</Link></li>
            <li><Link to="/contact"><i className="fas fa-chevron-right"></i> Contact Us</Link></li>
          </ul>
        </div>
        
        <div className="footer-col contact-col">
          <h3>Get In Touch</h3>
          <div className="footer-contact-item">
            <i className="fas fa-map-marker-alt"></i>
            <div>
              <strong>Moolakazhani Branch</strong><br/>
              Iyyapa Nagar, Moolakazhani, Tamil Nadu 603202
            </div>
          </div>
          <div className="footer-contact-item">
            <i className="fas fa-clock"></i>
            <div>
              <strong>Opening Hours</strong><br/>
              5:00 PM - 9:00 PM<br/>(Sunday only Appointments)
            </div>
          </div>
          <div className="footer-contact-item">
            <i className="fas fa-phone-alt"></i>
            <div>
              <strong>Phone</strong><br/>
              097507 35909
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2024 GOBIGO DENTAL CARE. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
