import React from 'react';

const About = () => {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p>Meet our team and learn about our commitment to your GOBIGO.</p>
        </div>
      </div>
      
      <section className="about-section">
        <div className="container about-container">
          <div className="about-image animate-on-scroll is-visible">
            <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop" alt="Doctor providing dental care" />
            <div className="experience-badge">
              <span className="exp-number">10+</span>
              <span className="exp-text">Years of<br/>Excellence</span>
            </div>
          </div>
          <div className="about-content animate-on-scroll is-visible delay-1">
            <h4 className="section-subtitle">MEET THE DOCTOR</h4>
            <h2 className="section-title">Dedicated to Your <span className="text-blue">Dental Health</span></h2>
            <p>Our lead specialist has over 10 years of experience in providing comprehensive dental care to patients in Moolakazhani and surrounding areas.</p>
            <p>We pride ourselves on creating a comfortable, anxiety-free environment where patients of all ages can receive top-tier treatment using the latest advancements in dental technology.</p>
            
            <ul className="about-features">
              <li><i className="fas fa-check-circle"></i> Graduate of Top Dental Institutes</li>
              <li><i className="fas fa-check-circle"></i> Specialized in Painless Procedures</li>
              <li><i className="fas fa-check-circle"></i> Committed to Continuous Learning</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
