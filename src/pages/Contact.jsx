import React from 'react';

const Contact = () => {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with us for any inquiries or to book an appointment.</p>
        </div>
      </div>
      
      <section className="booking-section">
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          
          <div className="booking-contact-wrapper" style={{ width: '100%', maxWidth: '800px' }}>
            <h4 className="section-subtitle center">GET IN TOUCH</h4>
            <h2 className="section-title center">Clinic Location</h2>
            
            <div className="contact-cards">
              <div className="contact-card">
                <div className="icon"><i className="fas fa-map-marker-alt"></i></div>
                <div className="details">
                  <h4>Location</h4>
                  <p>Iyyapa Nagar, Moolakazhani, Tamil Nadu 603202</p>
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

            <div className="map-container" style={{ marginTop: '40px' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.4693140169925!2d80.07201068065557!3d12.812921355226784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f7d92cf3c16b%3A0xd118ff4325626ff6!2sGobigo%20dental%20care!5e0!3m2!1sen!2sin!4v1777665353339!5m2!1sen!2sin" 
                width="100%" 
                height="450" 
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

export default Contact;
