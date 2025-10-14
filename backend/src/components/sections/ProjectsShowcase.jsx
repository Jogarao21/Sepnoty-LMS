// components/sections/ProjectsShowcase.jsx
import React from 'react';
import './ProjectsShowcase.css';

// Import images from assets folder
import ELearningPlatform from '../../assets/ELearningPlatform.png';
import AIChatbot from '../../assets/AIChatbot.png';
import InteractiveQuizApplication from '../../assets/InteractiveQuizApplication.png';
import CourseProgressDashboard from '../../assets/CourseProgressDashboard.png';
import MobileLearningApp from '../../assets/MobileLearningApp.png';
import AutomatedCertificateGenerator from '../../assets/AutomatedCertificateGenerator.png';

const ProjectsShowcase = () => {
  const projects = [
    {
      title: "E-Learning Platform",
      description: "Develop a full-stack online learning portal with user authentication, course management, and interactive content.",
      image: ELearningPlatform
    },
    {
      title: "AI Chatbot for Student Support",
      description: "Build a smart chatbot that answers student queries and provides course recommendations using NLP.",
      image: AIChatbot
    },
    {
      title: "Interactive Quiz Application", 
      description: "Create a dynamic quiz system with real-time scoring, leaderboards, and analytics for learners.",
      image: InteractiveQuizApplication
    },
    {
      title: "Course Progress Dashboard",
      description: "Design a dashboard to visualize student progress, course completion rates, and engagement metrics.",
      image: CourseProgressDashboard
    },
    {
      title: "Mobile Learning App",
      description: "Develop a cross-platform mobile app for accessing courses, tracking assignments, and receiving notifications.",
      image: MobileLearningApp
    },
    {
      title: "Automated Certificate Generator",
      description: "Implement a system to automatically generate and email certificates to students upon course completion.",
      image: AutomatedCertificateGenerator
    }
  ];

  return (
    <section className="skills-showcase-wrapper">
      <div className="skills-showcase-container">
        <div className="skills-showcase-header">
          <h2 className="skills-showcase-title">Showcase Your Skills with Real Projects</h2>
        </div>
        
        <div className="skills-projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="skills-project-card">
              <div className="skills-project-image-wrapper">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="skills-project-image"
                />
              </div>
              <div className="skills-project-content">
                <h3 className="skills-project-title">{project.title}</h3>
                <p className="skills-project-description">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;
