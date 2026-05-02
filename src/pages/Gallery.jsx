import React from 'react';

const Gallery = () => {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>GOBIGO Gallery</h1>
          <p>Take a tour of our clinic and see our happy patients.</p>
        </div>
      </div>
      
      <section className="gallery-section">
        <div className="container">
          <div className="section-header center">
            <h4 className="section-subtitle">GOBIGO GALLERY</h4>
            <h2>Our Clinic & <span className="text-blue">Happy Patients</span></h2>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600&auto=format&fit=crop" alt="Clinic Room" />
              <div className="gallery-overlay"><i className="fas fa-search-plus"></i></div>
            </div>
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600&auto=format&fit=crop" alt="Dental Tools" />
              <div className="gallery-overlay"><i className="fas fa-search-plus"></i></div>
            </div>
            <div className="gallery-item">
              <img src="https://plus.unsplash.com/premium_photo-1661778972821-2a6237583626?q=80&w=600&auto=format&fit=crop" alt="Patient Smiling" />
              <div className="gallery-overlay"><i className="fas fa-search-plus"></i></div>
            </div>
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?q=80&w=600&auto=format&fit=crop" alt="Dental Chair" />
              <div className="gallery-overlay"><i className="fas fa-search-plus"></i></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
