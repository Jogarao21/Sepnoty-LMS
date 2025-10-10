// components/LandingPage.jsx
import React from 'react';
import Navbar from './sections/Navbar';
import HeroSection from './sections/HeroSection';

import SuccessStudents from './sections/SuccessStudents';
import CareerRoadmap from './sections/CareerRoadmap';
import UniqueAdvantages from './sections/UniqueAdvantages';
import ProjectsShowcase from './sections/ProjectsShowcase';
import CertificationSection from './sections/CertificationSection';

import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navbar />
      <HeroSection />
    
      <SuccessStudents />
      <CareerRoadmap />
      <UniqueAdvantages />
      <ProjectsShowcase />
      <CertificationSection />

    </div>
  );
};

export default LandingPage;
