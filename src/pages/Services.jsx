import React from 'react';

const Services = () => {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Our Treatments</h1>
          <p>Comprehensive dental services for your entire family.</p>
        </div>
      </div>
      
      <section className="services-section">
        <div className="container">
          <div className="services-grid">
            
            {/* Service 1 */}
            <div className="service-card">
              <div className="service-img">
                <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600&auto=format&fit=crop" alt="Root Canal Treatment" />
              </div>
              <div className="service-content">
                <div className="service-icon"><i className="fas fa-tooth"></i></div>
                <h3>Root Canal Treatment</h3>
                <p>Advanced pulp therapy to save natural teeth, relieving severe pain and infection.</p>
              </div>
            </div>
            
            {/* Service 2 */}
            <div className="service-card">
              <div className="service-img">
                <img src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=600&auto=format&fit=crop" alt="Tooth Alignment" />
              </div>
              <div className="service-content">
                <div className="service-icon"><i className="fas fa-teeth-open"></i></div>
                <h3>Tooth Alignment (Ortho)</h3>
                <p>Braces and aligners to fix crooked teeth and provide you with a perfectly straight smile.</p>
              </div>
            </div>

            {/* Service 3 */}
            <div className="service-card">
              <div className="service-img">
                <img src="https://plus.unsplash.com/premium_photo-1661778972821-2a6237583626?q=80&w=600&auto=format&fit=crop" alt="Tooth Cleaning & Whitening" />
              </div>
              <div className="service-content">
                <div className="service-icon"><i className="fas fa-magic"></i></div>
                <h3>Cleaning & Whitening</h3>
                <p>Professional bleaching and scaling for a bright, sparkling, and healthy smile.</p>
              </div>
            </div>
            
            {/* Service 4 */}
            <div className="service-card">
              <div className="service-img">
                <img src="https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?q=80&w=600&auto=format&fit=crop" alt="Dental Implant" />
              </div>
              <div className="service-content">
                <div className="service-icon"><i className="fas fa-smile"></i></div>
                <h3>Dental Implant & Replacement</h3>
                <p>Permanent and highly natural-looking replacements for missing teeth.</p>
              </div>
            </div>

            {/* Service 5 */}
            <div className="service-card">
              <div className="service-img">
                <img src="https://images.unsplash.com/photo-1581594549595-35f12dfce0db?q=80&w=600&auto=format&fit=crop" alt="Child Dentistry" />
              </div>
              <div className="service-content">
                <div className="service-icon"><i className="fas fa-child"></i></div>
                <h3>Child Dentistry</h3>
                <p>Gentle, patient, and friendly pediatric dental care specialized for children.</p>
              </div>
            </div>

            {/* Service 6 */}
            <div className="service-card">
              <div className="service-img">
                <img src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop" alt="Maxillofacial Surgery" />
              </div>
              <div className="service-content">
                <div className="service-icon"><i className="fas fa-syringe"></i></div>
                <h3>Maxillofacial Surgery & Impaction</h3>
                <p>Surgical treatments including per-apical surgery and complex wisdom tooth impactions.</p>
              </div>
            </div>

            {/* Service 7 */}
            <div className="service-card">
              <div className="service-img">
                <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600&auto=format&fit=crop" alt="Oral Rehabilitation" />
              </div>
              <div className="service-content">
                <div className="service-icon"><i className="fas fa-briefcase-medical"></i></div>
                <h3>Oral Rehabilitation</h3>
                <p>Full mouth rehabilitation to comprehensively restore the health and function of your mouth.</p>
              </div>
            </div>

            {/* Service 8 */}
            <div className="service-card">
              <div className="service-img">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop" alt="Tobacco Counselling" />
              </div>
              <div className="service-content">
                <div className="service-icon"><i className="fas fa-smoking-ban"></i></div>
                <h3>Tobacco Counselling</h3>
                <p>Professional guidance and support to help patients overcome tobacco habits for better oral health.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
