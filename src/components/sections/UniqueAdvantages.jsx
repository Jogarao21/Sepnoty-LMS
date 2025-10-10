// components/sections/UniqueAdvantages.jsx
import React, { useState, useEffect, useRef } from 'react';
import './UniqueAdvantages.css';

// Import images from assets folder
import DynamicLearningExperiences from '../../assets/DynamicLearningExperiences.png';
import DetailedProgressChecks from '../../assets/DetailedProgressChecks.png';
import MindsetForSuccess from '../../assets/MindsetForSuccess.png';
import ShowcaseYourSkills from '../../assets/ShowcaseYourSkills.png';
import EliteTechCommunity from '../../assets/EliteTechCommunity.png';
import IndustryAlignedCurriculum from '../../assets/IndustryAlignedCurriculum.png';

const UniqueAdvantages = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const advantages = [
    {
      title: "Dynamic Learning Experiences",
      description: "Participate in hands-on sessions that make concepts come alive.",
      image: DynamicLearningExperiences
    },
    {
      title: "Detailed Progress Checks", 
      description: "Regular, focused assessments to ensure deep understanding.",
      image: DetailedProgressChecks
    },
    {
      title: "Mindset for Success",
      description: "Develop resilience and adaptability with proven strategies.",
      image: MindsetForSuccess
    },
    {
      title: "Showcase Your Skills",
      description: "Build a portfolio and share your achievements on top platforms.",
      image: ShowcaseYourSkills
    },
    {
      title: "Elite Tech Community",
      description: "Join a network of passionate learners and industry leaders.",
      image: EliteTechCommunity
    },
    {
      title: "Industry-Aligned Curriculum",
      description: "Learn with content designed in collaboration with top companies.",
      image: IndustryAlignedCurriculum
    }
  ];

  // Intersection Observer for animations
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

  return (
    <section className="unique-advantages-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className={`section-title ${isVisible ? 'animate-in' : ''}`}>
            Boost Your Career With Our Unique Advantages
          </h2>
          <p className={`section-subtitle ${isVisible ? 'animate-in' : ''}`}>
            Why Sepnoty Technologies stands out in transforming your learning experience.
          </p>
        </div>
        
        <div className="advantages-grid">
          {advantages.map((advantage, index) => (
            <div 
              key={index} 
              className={`advantage-card ${isVisible ? 'animate-in' : ''}`}
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="advantage-image-container">
                <img 
                  src={advantage.image} 
                  alt={advantage.title}
                  className="advantage-image"
                />
              </div>
              <div className="advantage-content">
                <h3 className="advantage-title">{advantage.title}</h3>
                <p className="advantage-description">{advantage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UniqueAdvantages;
