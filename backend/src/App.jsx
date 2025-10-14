// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Signup from './components/Signup'; 
import Dashboard from './components/Dashboard';
import Quizzes from './components/Quizzes';
import MyCourses from './components/MyCourses';
import Reports from './components/Reports';
import Assignments from './components/Assignments';
import Resources from './components/Resources';
import AIAssessmentGenerator from './components/AIAssessmentGenerator';
import PracticeCoding from './components/PracticeCoding';
import Studio from './components/Studio';
import DailyTests from './components/DailyTests';
import Assessment from './components/Assessment';
import StudentProfile from './components/StudentProfile';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/courses" element={<MyCourses />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/ai-assessment" element={<AIAssessmentGenerator />} />
          <Route path="/daily-test" element={<DailyTests />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/practice" element={<PracticeCoding />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/student-profile" element={<StudentProfile />} />
          <Route path="/signup" element={<div className="temp-page">Signup Page - Coming Soon</div>} />
          <Route path="/curriculum" element={<div className="temp-page">Curriculum Page - Coming Soon</div>} />
          <Route path="/features" element={<div className="temp-page">Features Page - Coming Soon</div>} />
          <Route path="/projects" element={<div className="temp-page">Projects Page - Coming Soon</div>} />
          <Route path="/about" element={<div className="temp-page">About Page - Coming Soon</div>} />
          <Route path="/courses" element={<div className="temp-page">Courses Page - Coming Soon</div>} />
          <Route path="/dashboard" element={<div className="temp-page">Dashboard - Coming Soon</div>} />
          <Route path="*" element={<div className="not-found">Page Not Found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
