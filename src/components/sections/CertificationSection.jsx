// components/sections/CertificationSection.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CertificationSection.css';


// Import certificate image
import Certificate from '../../assets/Certificate.jpg';

const CertificationSection = () => {
  const navigate = useNavigate();
  const benefits = [
    {
      title: "Industry-Recognized",
      description: "Certificates that hold weight in the professional world.",
      icon: "🏆"
    },
    {
      title: "Shareable Achievement", 
      description: "Easily share your accomplishment on LinkedIn, resumes, and more.",
      icon: "🔗"
    },
    {
      title: "Stand Out",
      description: "Differentiate yourself in job applications and professional networks.",
      icon: "👤"
    }
  ];
    // Handle Get Certified button click
  const handleGetCertified = () => {
    // Navigate to login page
    navigate('/login');
    
    // Alternative: If you prefer to use window.location
    // window.location.href = '/login';
  };

  return (
    <section className="certification-section">
      <div className="container">
        <div className="certification-content">
          <div className="certification-left">
            <div className="section-header">
              <h2 className="section-title">Gain Recognition. Grow Professionally</h2>
              <p className="section-subtitle">
                Your successful completion will be marked with a certified document, 
                suitable for resumes and professional profiles.
              </p>
            </div>
            
            <div className="certification-benefits">
              {benefits.map((benefit, index) => (
                <div key={index} className="benefit-item">
                  <div className="benefit-icon">{benefit.icon}</div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">{benefit.title}</h3>
                    <p className="benefit-description">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="certificate-preview">
            <div className="certificate-container">
              <img 
                src={Certificate} 
                alt="Sepnoty Technologies Certificate" 
                className="certificate-image"
              />
            </div>
          </div>
        </div>
        
        <div className="certification-cta">
          <button className="get-certified-btn" onClick={handleGetCertified}>Get Certified Today</button>
        </div>
      </div>
    </section>
  );
};

export default CertificationSection;
