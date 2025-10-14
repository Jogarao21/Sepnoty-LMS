import React, { useState } from 'react';
import './AIAssessmentGenerator.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const AIAssessmentGenerator = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('AI Assessment G...');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    topic: '',
    difficultyLevel: '',
    numberOfQuestions: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  // Get user initials from email or name
  const getUserInitials = (user) => {
    if (user.name) {
      return user.name.split(' ').map(n => n[0]).join('').toUpperCase();
    } else if (user.email) {
      return user.email.substring(0, 2).toUpperCase();
    }
    return 'JK';
  };

  const menuItems = [
    { name: 'Dashboard', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
      </svg>
    ), path: '/dashboard' },
    { name: 'Quizzes', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 12l2 2 4-4"/>
        <path d="M21 12c.552 0 1-.448 1-1V5c0-.552-.448-1-1-1H3c-.552 0-1 .448-1 1v6c0 .552.448 1 1 1h18z"/>
        <path d="M3 12v7c0 .552.448 1 1 1h16c.552 0 1-.448 1-1v-7"/>
      </svg>
    ), path: '/quizzes' },
    { name: 'My Courses', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ), path: '/courses' },
    { name: 'Reports', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ), path: '/reports' },
    { name: 'Assignments', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14,2 14,8 20,8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10,9 9,9 8,9"/>
      </svg>
    ), path: '/assignments' },
    { name: 'Resources', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
      </svg>
    ), path: '/resources' },
    { name: 'AI Assessment G...', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a3 3 0 0 0-3 3c0 1.642-1.358 3-3 3s-3-1.358-3-3 1.358-3 3-3"/>
        <path d="M12 22a3 3 0 0 0 3-3c0-1.642 1.358-3 3-3s3 1.358 3 3-1.358 3-3 3"/>
        <path d="M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0"/>
      </svg>
    ), path: '/ai-assessment' },
    { name: 'Daily Test', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ), path: '/daily-test' },
    { name: 'Assessment', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22,4 12,14.01 9,11.01"/>
      </svg>
    ), path: '/assessment' },
    { name: 'Practice Coding', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16,18 22,12 16,6"/>
        <polyline points="8,6 2,12 8,18"/>
      </svg>
    ), path: '/practice' },
    { name: 'Studio', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M23 7l-7 5 7 5V7z"/>
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
      </svg>
    ), path: '/studio' }
  ];

  const difficultyOptions = [
    'Beginner',
    'Intermediate', 
    'Advanced',
    'Expert'
  ];

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/ai-assessment') {
      window.location.href = path;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.topic || !formData.difficultyLevel || !formData.numberOfQuestions) {
      alert('Please fill in all fields');
      return;
    }

    const numQuestions = parseInt(formData.numberOfQuestions);
    if (isNaN(numQuestions) || numQuestions < 1 || numQuestions > 50) {
      alert('Please enter a valid number of questions (1-50)');
      return;
    }

    setIsLoading(true);
    
    // Simulate AI generation
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      alert(`Assignment generated successfully!\n\nTopic: ${formData.topic}\nDifficulty: ${formData.difficultyLevel}\nQuestions: ${formData.numberOfQuestions}`);
      
      // Reset form
      setFormData({
        topic: '',
        difficultyLevel: '',
        numberOfQuestions: ''
      });
    } catch (error) {
      alert('Error generating assignment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ai-generator-container">
      {/* Left Sidebar */}
      <aside className={`ai-generator-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="ai-generator-sidebar-header">
          <div className="ai-generator-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="ai-generator-logo-img" />
            {!sidebarCollapsed && <span className="ai-generator-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="ai-generator-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="ai-generator-search-container">
            <div className="ai-generator-search-wrapper">
              <svg className="ai-generator-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ai-generator-search-input"
              />
            </div>
          </div>
        )}

        <nav className="ai-generator-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`ai-generator-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="ai-generator-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="ai-generator-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="ai-generator-sidebar-user">
          <div className="ai-generator-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="ai-generator-user-info">
              <span className="ai-generator-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="ai-generator-main">
        <div className="ai-generator-content">
          {/* Header Section */}
          <div className="ai-generator-header">
            <div className="ai-generator-icon">
              <svg className="ai-generator-star-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
              </svg>
            </div>
            <h1 className="ai-generator-title">Assignment Generator</h1>
            <p className="ai-generator-subtitle">
              Generate personalized programming assignments powered by artificial intelligence
            </p>
          </div>

          {/* Form Card */}
          <div className="ai-generator-card">
            <h2 className="ai-generator-card-title">Create Assignment</h2>
            
            <form onSubmit={handleSubmit} className="ai-generator-form">
              {/* Topic Field */}
              <div className="ai-generator-field">
                <label className="ai-generator-label">Topic</label>
                <input
                  type="text"
                  name="topic"
                  value={formData.topic}
                  onChange={handleInputChange}
                  placeholder="JavaScript, React, Node.js, Python..."
                  className="ai-generator-input"
                  disabled={isLoading}
                />
              </div>

              {/* Difficulty Level Field */}
              <div className="ai-generator-field">
                <label className="ai-generator-label">Difficulty Level</label>
                <select
                  name="difficultyLevel"
                  value={formData.difficultyLevel}
                  onChange={handleInputChange}
                  className="ai-generator-select"
                  disabled={isLoading}
                >
                  <option value="">Select difficulty level</option>
                  {difficultyOptions.map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Number of Questions Field */}
              <div className="ai-generator-field">
                <label className="ai-generator-label">Number of Questions</label>
                <input
                  type="number"
                  name="numberOfQuestions"
                  value={formData.numberOfQuestions}
                  onChange={handleInputChange}
                  placeholder="Enter number of questions"
                  min="1"
                  max="50"
                  className="ai-generator-input"
                  disabled={isLoading}
                />
                <p className="ai-generator-hint">Maximum 50 questions</p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="ai-generator-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Generating...' : 'Generate Assignment'}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIAssessmentGenerator;
