import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    age: '',
    service: '',
    date: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Scroll animations
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate email sending API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 1500);
  };

  const getWhatsAppLink = () => {
    const serviceName = formData.service.replace('_', ' ') || 'a treatment';
    const message = `Hello, I booked an appointment for ${serviceName} on ${formData.date}. My name is ${formData.name}.`;
    return `https://wa.me/919750735909?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-subtitle">WELCOME TO GOBIGO DENTAL CARE</div>
            <h1 className="hero-title">Changing lives one <br/>smile at a time.</h1>
            <p className="hero-desc">Experience premium, affordable dentistry with state-of-the-art technology in Moolakazhani.</p>
            <div className="hero-buttons">
              <a href="tel:09750735909" className="btn btn-primary btn-large"><i className="fas fa-phone-alt"></i> 097507 35909</a>
              <Link to="/appointment" className="btn btn-outline btn-large">Book Appointment</Link>
            </div>
          </div>
        </div>
        
        {/* Quick Action Cards */}
        <div className="quick-actions-container">
          <div className="container quick-actions">
            <Link to="/appointment" className="action-card primary-card">
              <div className="action-icon"><i className="far fa-calendar-alt"></i></div>
              <div className="action-text">
                <h3>Request Appointment</h3>
                <p>Book your visit online easily.</p>
              </div>
            </Link>
            <Link to="/about" className="action-card secondary-card">
              <div className="action-icon"><i className="fas fa-user-md"></i></div>
              <div className="action-text">
                <h3>Meet The Doctor</h3>
                <p>Learn about our specialists.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section Summary */}
      <section id="about" className="about-section">
        <div className="container about-container">
          <div className="about-image animate-on-scroll">
            <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop" alt="Doctor providing dental care" />
            <div className="experience-badge">
              <span className="exp-number">10+</span>
              <span className="exp-text">Years of<br/>Excellence</span>
            </div>
          </div>
          <div className="about-content animate-on-scroll delay-1">
            <h4 className="section-subtitle">ABOUT US</h4>
            <h2 className="section-title">Affordable & Premium <span className="text-blue">Dentistry</span> For All</h2>
            <p>At GOBIGO DENTAL CARE, we believe everyone deserves a healthy, beautiful GOBIGO. Located in Iyyapa Nagar, Moolakazhani, we offer top-tier personalized care using the latest dental technology.</p>
            
            <ul className="about-features">
              <li><i className="fas fa-check-circle"></i> Highly Experienced Specialists</li>
              <li><i className="fas fa-check-circle"></i> Modern Equipment & Hygiene</li>
              <li><i className="fas fa-check-circle"></i> Affordable Treatment Plans</li>
            </ul>
            
            <Link to="/about" className="btn btn-primary">More About Us <i className="fas fa-arrow-right"></i></Link>
          </div>
        </div>
      </section>

      {/* Appointment Section & Map */}
      <section id="appointment" className="booking-section" style={{ backgroundColor: 'var(--light-blue)' }}>
        <div className="container booking-container">
          
          {/* Left: Appointment Form */}
          <div className="booking-form-wrapper animate-on-scroll">
            <h4 className="section-subtitle">BOOK A VISIT</h4>
            <h2 className="section-title">Request An Appointment</h2>
            
            {!formSubmitted ? (
              <form id="appointment-form" className="appointment-form" onSubmit={handleFormSubmit}>
                <div className="form-row">
                  <div className="input-group">
                    <input type="text" id="name" required placeholder="Full Name" value={formData.name} onChange={handleInputChange} />
                  </div>
                  <div className="input-group">
                    <input type="tel" id="phone" required placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="input-group">
                    <input type="number" id="age" placeholder="Age" value={formData.age} onChange={handleInputChange} />
                  </div>
                  <div className="input-group">
                    <select id="service" required value={formData.service} onChange={handleInputChange}>
                      <option value="" disabled>Select Treatment</option>
                      <option value="root_canal">Root Canal Treatment</option>
                      <option value="child_dentistry">Child Dentistry</option>
                      <option value="implants">Dental Implant & Replacement</option>
                      <option value="ortho">Tooth Alignment (Ortho)</option>
                      <option value="rehab">Oral Rehabilitation</option>
                      <option value="surgery">Maxillofacial Surgery / Impaction</option>
                      <option value="whitening">Tooth Cleaning & Whitening</option>
                      <option value="tobacco">Tobacco Counselling</option>
                      <option value="consultation">General Consultation</option>
                    </select>
                  </div>
                </div>
                <div className="input-group">
                  <input type="date" id="date" required value={formData.date} onChange={handleInputChange} />
                </div>
                <button type="submit" className="btn btn-primary btn-block btn-large" disabled={isSubmitting}>
                  {isSubmitting ? <><i className="fas fa-spinner fa-spin"></i> Booking...</> : 'Submit Request'}
                </button>
              </form>
            ) : (
              <div className="success-message" style={{ textAlign: 'center', padding: '40px 20px', background: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '20px' }}>
                <i className="fas fa-check-circle" style={{ fontSize: '48px', color: '#25D366', marginBottom: '20px' }}></i>
                <h3>Request Sent Successfully!</h3>
                <p style={{ marginBottom: '20px', color: '#64748b' }}>Your details have been sent to our clinic.</p>
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-block btn-large" style={{ backgroundColor: '#25D366', color: '#fff', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                  <i className="fab fa-whatsapp" style={{ fontSize: '1.2rem' }}></i> Confirm on WhatsApp
                </a>
              </div>
            )}
          </div>

          {/* Right: Contact Info & Map */}
          <div id="contact" className="booking-contact-wrapper animate-on-scroll delay-1">
            <h4 className="section-subtitle">GET IN TOUCH</h4>
            <h2 className="section-title">Clinic Location</h2>
            
            <div className="contact-cards">
              <div className="contact-card">
                <div className="icon"><i className="fas fa-map-marker-alt"></i></div>
                <div className="details">
                  <h4>Location</h4>
                  <p>Iyyapa Nagar, Moolakazhani, Tamil Nadu</p>
                </div>
              </div>
              <div className="contact-card">
                <div className="icon"><i className="fas fa-phone-alt"></i></div>
                <div className="details">
                  <h4>Call Us</h4>
                  <p>097507 35909</p>
                </div>
              </div>
            </div>

            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.4693140169925!2d80.07201068065557!3d12.812921355226784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f7d92cf3c16b%3A0xd118ff4325626ff6!2sGobigo%20dental%20care!5e0!3m2!1sen!2sin!4v1777665353339!5m2!1sen!2sin" 
                width="100%" 
                height="250" 
                style={{ border: 0, borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Home;
