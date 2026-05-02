import React, { useState } from 'react';

const Appointment = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    age: '',
    service: '',
    date: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      <div className="page-header">
        <div className="container">
          <h1>Book An Appointment</h1>
          <p>Schedule your visit online and we'll be ready for you.</p>
        </div>
      </div>
      
      <section className="booking-section">
        <div className="container booking-container" style={{ gridTemplateColumns: '1fr', maxWidth: '800px', margin: '0 auto' }}>
          
          <div className="booking-form-wrapper">
            <h4 className="section-subtitle center">BOOK A VISIT</h4>
            <h2 className="section-title center">Request An Appointment</h2>
            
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
        </div>
      </section>
    </>
  );
};

export default Appointment;
