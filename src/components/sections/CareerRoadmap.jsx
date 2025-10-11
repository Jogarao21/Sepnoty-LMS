// components/sections/CareerRoadmap.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './CareerRoadmap.css';

// Import images from assets folder
import CoreFoundations from '../../assets/CoreFoundations.png';
import FullStackMastery from '../../assets/FullStackMastery.png';
import TechSpecialization from '../../assets/TechSpecialization.png';
import ProjectAccelerator from '../../assets/ProjectAccelerator.png';
import CareerLaunchPad from '../../assets/CareerLaunchPad.png';

const CareerRoadmap = () => {
  const navigate = useNavigate();
  const [flippedCards, setFlippedCards] = useState(new Set());
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const roadmapSteps = [
    {
      title: "Code Foundations",
      duration: "30 Weeks",
      description: "Master programming fundamentals including variables, functions, loops, and basic algorithms. Build your first projects using HTML, CSS, and JavaScript.",
      image: CoreFoundations,
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      title: "Full Stack Mastery", 
      duration: "40 Weeks",
      description: "Learn both frontend and backend development. Master React, Node.js, databases, and API integration to build complete web applications.",
      image: FullStackMastery,
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      title: "Tech Specialization",
      duration: "40 Weeks", 
      description: "Choose your path: AI/Machine Learning, Cloud & DevOps, or Advanced Frontend. Deep dive into cutting-edge technologies and frameworks.",
      image: TechSpecialization,
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      title: "Project Accelerator",
      duration: "20 Weeks",
      description: "Build 3-5 industry-grade projects for your portfolio. Work on real client projects, collaborate in teams, and gain hands-on experience.", 
      image: ProjectAccelerator,
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    },
    {
      title: "Career Launchpad",
      duration: "Until Placement",
      description: "Comprehensive job preparation including resume building, interview coaching, coding challenges, and direct placement support with our hiring partners.",
      image: CareerLaunchPad,
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    }
  ];
    // Handle Get Certified button click
  const handleGetCertified = () => {
    // Navigate to login page
    navigate('/login');
    
    // Alternative: If you prefer to use window.location
    // window.location.href = '/login';
  };

  // Intersection Observer for section animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleCardHover = (index, isHovering) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (isHovering) {
        newSet.add(index);
      } else {
        newSet.delete(index);
      }
      return newSet;
    });
  };

  return (
    <section className="career-roadmap-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className={`section-title ${isVisible ? 'animate-in' : ''}`}>
            Your Career Roadmap
          </h2>
          <p className={`section-subtitle ${isVisible ? 'animate-in' : ''}`}>
            A structured path to launch your tech career with Sepnoty Technologies.
          </p>
        </div>
        
        <div className="roadmap-cards-container">
          <div className="roadmap-cards-wrapper">
            {roadmapSteps.map((step, index) => (
              <React.Fragment key={index}>
                <div 
                  className={`roadmap-card ${isVisible ? 'animate-in' : ''} ${flippedCards.has(index) ? 'flipped' : ''}`}
                  style={{animationDelay: `${index * 0.2}s`}}
                  onMouseEnter={() => handleCardHover(index, true)}
                  onMouseLeave={() => handleCardHover(index, false)}
                >
                  <div className="card-inner">
                    {/* Front Side */}
                    <div className="card-front">
                      <div 
                        className="card-gradient-overlay"
                        style={{background: step.gradient}}
                      ></div>
                      <div className="card-image-container">
                        <img 
                          src={step.image} 
                          alt={step.title}
                          className="card-illustration"
                        />
                      </div>
                      <div className="card-content">
                        <h3 className="card-title">{step.title}</h3>
                        <p className="card-duration">{step.duration}</p>
                      </div>
                      <div className="flip-indicator">
                        <span>Hover to learn more</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 4V2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.19 0 2.34-.21 3.41-.6.3-.11.49-.4.49-.72 0-.43-.35-.78-.78-.78-.17 0-.33.06-.46.14-.82.29-1.69.44-2.66.44-3.31 0-6-2.69-6-6s2.69-6 6-6z"/>
                          <path d="M22 12c0-.55-.45-1-1-1h-8c-.55 0-1 .45-1 1s.45 1 1 1h5.17l-1.59 1.59c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l3.59-3.59c.39-.39.39-1.02 0-1.41L18 7.41c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41L18.17 10H21c.55 0 1-.45 1-1z"/>
                        </svg>
                      </div>
                    </div>

                    {/* Back Side */}
                    <div className="card-back">
                      <div 
                        className="card-gradient-overlay"
                        style={{background: step.gradient}}
                      ></div>
                      <div className="card-back-content">
                        <h3 className="card-back-title">{step.title}</h3>
                        <p className="card-back-description">{step.description}</p>
                        <div className="card-back-footer">
                          <span className="back-duration">{step.duration}</span>
                          <div className="progress-dots">
                            {[...Array(5)].map((_, i) => (
                              <div 
                                key={i} 
                                className={`dot ${i <= index ? 'active' : ''}`}
                              ></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simple ">" arrow between cards (except after last card) */}
                {index < roadmapSteps.length - 1 && (
                  <div className="card-arrow">
                    <span>&gt;</span>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
        
        <div className={`roadmap-cta ${isVisible ? 'animate-in' : ''}`}>
          <button className="start-journey-btn" onClick={handleGetCertified}>Start Your Journey</button>
          <p className="cta-subtitle">Join 50,000+ successful students</p>
        </div>
      </div>
    </section>
  );
};

export default CareerRoadmap;
