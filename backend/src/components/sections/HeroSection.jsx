// components/sections/HeroSection.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => {
  const navigate = useNavigate();
  const sentences = [
    "Get started with your immersive learning journey now!",
    "Access cutting-edge training solutions and personalized learning experiences.",
    "Master new skills with industry experts and hands-on projects.",
    "Transform your career with our comprehensive tech programs.",
    "Join thousands of successful students who landed their dream jobs."
  ];

  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [charIndex, setCharIndex] = useState(0);

  // Stats animation state
  const [animatedStats, setAnimatedStats] = useState({
    courses: 0,
    students: 0,
    instructors: 0,
    successRate: 0
  });
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef(null);

  // Multi-directional title animation state
  const [wordsVisible, setWordsVisible] = useState([false, false, false]);

  // Initialize multi-directional word animation
  useEffect(() => {
    const timers = [
      setTimeout(() => setWordsVisible(prev => [true, prev[1], prev[2]]), 300),   // "Sepnoty" from left
      setTimeout(() => setWordsVisible(prev => [prev[0], true, prev[2]]), 600),   // "Technologies" from top  
      setTimeout(() => setWordsVisible(prev => [prev[0], prev[1], true]), 900),   // "LMS Website" from right
    ];
    
    return () => timers.forEach(timer => clearTimeout(timer));
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentSentence = sentences[currentSentenceIndex];
    
    if (isTyping) {
      if (charIndex < currentSentence.length) {
        const timer = setTimeout(() => {
          setCurrentText(currentSentence.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        }, 50);
        return () => clearTimeout(timer);
      } else {
        const holdTimer = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
        return () => clearTimeout(holdTimer);
      }
    } else {
      if (charIndex > 0) {
        const timer = setTimeout(() => {
          setCurrentText(currentSentence.slice(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        }, 30);
        return () => clearTimeout(timer);
      } else {
        setCurrentSentenceIndex((prev) => (prev + 1) % sentences.length);
        setIsTyping(true);
        setCharIndex(0);
      }
    }
  }, [charIndex, isTyping, currentSentenceIndex, sentences]);

  // Intersection Observer for stats animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isStatsVisible) {
          setIsStatsVisible(true);
          animateStats();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [isStatsVisible]);

  // Stats animation function
  const animateStats = () => {
    const animateCounter = (key, finalValue, duration = 2000) => {
      let start = 0;
      const increment = finalValue / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= finalValue) {
          start = finalValue;
          clearInterval(timer);
        }
        setAnimatedStats(prev => ({
          ...prev,
          [key]: Math.floor(start)
        }));
      }, 16);
    };

    // Stagger the animations
    setTimeout(() => animateCounter('courses', 500, 1500), 200);
    setTimeout(() => animateCounter('students', 50000, 2000), 400);
    setTimeout(() => animateCounter('instructors', 100, 1200), 600);
    setTimeout(() => animateCounter('successRate', 95, 1800), 800);
  };
    // Handle Get Certified button click
  const handleGetCertified = () => {
    // Navigate to login page
    navigate('/login');
    
    // Alternative: If you prefer to use window.location
    // window.location.href = '/login';
  };

  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="title-container">
            <h1 className="hero-title">
              <span className={`word-animate from-left ${wordsVisible[0] ? 'visible' : ''}`}>
                <span className="animated-gradient-text">Sepnoty</span>
              </span>
              <span className={`word-animate from-top ${wordsVisible[1] ? 'visible' : ''}`}>
                <span className="animated-gradient-text">Technologies</span>
              </span>
              <span className={`word-animate from-right ${wordsVisible[2] ? 'visible' : ''}`}>
                <span className="animated-gradient-text">LMS Website</span>
              </span>
            </h1>
          </div>
          
          <div className="hero-description-container">
            <p className="hero-description">
              <span className="typewriter-text">{currentText}</span>
              
            </p>
          </div>
          <button className="cta-button" onClick={handleGetCertified}>Get Started</button>
        </div>

        {/* Elegant Statistics Section - Reduced Font Sizes */}
        <div className="hero-stats-section" ref={statsRef}>
          <div className="stats-elegant-grid">
            <div className={`stat-elegant-item ${isStatsVisible ? 'animate-in' : ''}`} style={{animationDelay: '0.2s'}}>
              <div className="stat-elegant-number">{animatedStats.courses}+</div>
              <div className="stat-elegant-label">Courses</div>
            </div>
            
            <div className={`stat-elegant-item ${isStatsVisible ? 'animate-in' : ''}`} style={{animationDelay: '0.4s'}}>
              <div className="stat-elegant-number">{animatedStats.students.toLocaleString()}+</div>
              <div className="stat-elegant-label">Students</div>
            </div>
            
            <div className={`stat-elegant-item ${isStatsVisible ? 'animate-in' : ''}`} style={{animationDelay: '0.6s'}}>
              <div className="stat-elegant-number">{animatedStats.instructors}+</div>
              <div className="stat-elegant-label">Instructors</div>
            </div>
            
            <div className={`stat-elegant-item ${isStatsVisible ? 'animate-in' : ''}`} style={{animationDelay: '0.8s'}}>
              <div className="stat-elegant-number">{animatedStats.successRate}%</div>
              <div className="stat-elegant-label">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
