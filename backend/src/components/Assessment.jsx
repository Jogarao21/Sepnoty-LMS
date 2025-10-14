import React, { useState, useEffect } from 'react';
import './Assessment.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const Assessment = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('Assessment');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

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

  // Features data with icons
  const features = [
    {
      id: 1,
      emoji: '💡',
      title: 'Adaptive Assessments',
      description: 'Dynamic tests that adjust difficulty based on your performance — ensuring a truly personalized challenge.',
      icon: (
        <svg className="premium-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 12l2 2 4-4"/>
          <path d="M12 2a3 3 0 0 0-3 3c0 1.642-1.358 3-3 3s-3-1.358-3-3 1.358-3 3-3"/>
          <path d="M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0"/>
        </svg>
      )
    },
    {
      id: 2,
      emoji: '📈',
      title: 'Insightful Performance Analytics',
      description: 'Get instant reports with accuracy, completion time, and detailed topic-level insights to track your growth.',
      icon: (
        <svg className="premium-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3v18h18"/>
          <path d="M8 17l4-4 4 4 4-4"/>
          <circle cx="8" cy="17" r="2"/>
          <circle cx="12" cy="13" r="2"/>
          <circle cx="16" cy="17" r="2"/>
          <circle cx="20" cy="13" r="2"/>
        </svg>
      )
    },
    {
      id: 3,
      emoji: '🧩',
      title: 'Real-World Scenario Challenges',
      description: 'Apply what you\'ve learned through coding tasks, case studies, and problem-solving exercises.',
      icon: (
        <svg className="premium-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="16,18 22,12 16,6"/>
          <polyline points="8,6 2,12 8,18"/>
          <line x1="12" y1="2" x2="12" y2="6"/>
          <line x1="12" y1="18" x2="12" y2="22"/>
        </svg>
      )
    },
    {
      id: 4,
      emoji: '🏅',
      title: 'Certification & Skill Badges',
      description: 'Unlock achievements, share your progress, and showcase verified skills on LinkedIn and portfolios.',
      icon: (
        <svg className="premium-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="7"/>
          <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/>
        </svg>
      )
    },
    {
      id: 5,
      emoji: '🎯',
      title: 'Mock Tests & Practice Series',
      description: 'Strengthen your exam and interview readiness with timed mock tests and skill-based practice sets.',
      icon: (
        <svg className="premium-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <circle cx="12" cy="12" r="6"/>
          <circle cx="12" cy="12" r="2"/>
        </svg>
      )
    }
  ];

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/assessment') {
      window.location.href = path;
    }
  };

  const handleStartAssessment = () => {
    console.log('Starting first assessment...');
    alert('🚀 Starting your personalized assessment journey! Let\'s evaluate your learning and enhance your strengths.');
  };

  return (
    <div className="premium-assessment-container">
      {/* Left Sidebar */}
      <aside className={`premium-assessment-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="premium-assessment-sidebar-header">
          <div className="premium-assessment-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="premium-assessment-logo-img" />
            {!sidebarCollapsed && <span className="premium-assessment-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="premium-assessment-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="premium-assessment-search-container">
            <div className="premium-assessment-search-wrapper">
              <svg className="premium-assessment-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="premium-assessment-search-input"
              />
            </div>
          </div>
        )}

        <nav className="premium-assessment-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`premium-assessment-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="premium-assessment-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="premium-assessment-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="premium-assessment-sidebar-user">
          <div className="premium-assessment-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="premium-assessment-user-info">
              <span className="premium-assessment-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="premium-assessment-main">
        <div className="premium-assessment-content">
          {/* Hero Section */}
          <section className={`premium-assessment-hero ${isVisible ? 'visible' : ''}`}>
            <div className="premium-assessment-hero-wrapper">
              {/* Left Column - Content */}
              <div className="premium-assessment-text-section">
                <h1 className="premium-main-heading">
                  Test. Improve. Achieve Excellence.
                </h1>
                
                <h2 className="premium-sub-heading">
                  Level up your learning experience through smart, personalized assessments that strengthen your knowledge, boost confidence, and prepare you for real-world challenges.
                </h2>
                
                <div className="premium-description">
                  <p>
                    At <strong>Sepnoty</strong>, we believe that progress begins with practice.
                  </p>
                  <p>
                    Our intelligent assessment platform transforms traditional testing into an interactive, data-driven, and growth-focused experience. Each assessment is designed to measure real understanding, pinpoint weak areas, and recommend personalized learning paths — so you keep improving with every click.
                  </p>
                </div>

                {/* Features Grid */}
                <div className="premium-features-grid">
                  {features.map((feature, index) => (
                    <div 
                      key={feature.id} 
                      className={`premium-feature-card ${isVisible ? 'animate' : ''}`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="premium-feature-icon-wrapper">
                        <span className="premium-feature-emoji">{feature.emoji}</span>
                      </div>
                      <div className="premium-feature-content">
                        <h3 className="premium-feature-title">{feature.title}</h3>
                        <p className="premium-feature-description">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Call to Action */}
                <div className="premium-cta-section">
                  <h3 className="premium-cta-heading">Start Your First Assessment Today</h3>
                  <p className="premium-cta-text">
                    Evaluate your learning, enhance your strengths, and take the next step toward mastery.
                  </p>
                  <button 
                    className="premium-cta-button"
                    onClick={handleStartAssessment}
                  >
                    <span>Start Your First Assessment</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9,18 15,12 9,6"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Right Column - Premium Illustration */}
              <div className="premium-illustration-section">
                <div className="premium-illustration-wrapper">
                  {/* Premium LMS Assessment Illustration */}
                  <svg className="premium-main-illustration" viewBox="0 0 500 400" fill="none">
                    <defs>
                      <linearGradient id="premiumGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4f46e5" />
                        <stop offset="50%" stopColor="#7c3aed" />
                        <stop offset="100%" stopColor="#9333ea" />
                      </linearGradient>
                      <linearGradient id="premiumGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                      <linearGradient id="premiumGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#eef2ff" />
                        <stop offset="100%" stopColor="#ddd6fe" />
                      </linearGradient>
                    </defs>
                    
                    {/* Background Elements */}
                    <circle cx="400" cy="100" r="80" fill="url(#premiumGradient3)" opacity="0.3" className="premium-animate-pulse"/>
                    <circle cx="100" cy="300" r="60" fill="url(#premiumGradient3)" opacity="0.4" className="premium-animate-float"/>
                    
                    {/* Main Assessment Dashboard */}
                    <rect x="150" y="80" width="200" height="240" rx="20" fill="white" stroke="url(#premiumGradient1)" strokeWidth="3" className="premium-animate-slide-up"/>
                    
                    {/* Dashboard Header */}
                    <rect x="170" y="100" width="160" height="30" rx="8" fill="url(#premiumGradient1)" className="premium-animate-width"/>
                    <text x="250" y="120" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Assessment Dashboard</text>
                    
                    {/* Progress Metrics */}
                    <circle cx="200" cy="180" r="25" fill="none" stroke="#e5e7eb" strokeWidth="4"/>
                    <circle cx="200" cy="180" r="25" fill="none" stroke="url(#premiumGradient1)" strokeWidth="4" strokeDasharray="110" strokeDashoffset="30" className="premium-animate-circle"/>
                    <text x="200" y="185" textAnchor="middle" fill="#4f46e5" fontSize="14" fontWeight="700">85%</text>
                    
                    <circle cx="300" cy="180" r="25" fill="none" stroke="#e5e7eb" strokeWidth="4"/>
                    <circle cx="300" cy="180" r="25" fill="none" stroke="url(#premiumGradient2)" strokeWidth="4" strokeDasharray="110" strokeDashoffset="45" className="premium-animate-circle" style={{animationDelay: '0.3s'}}/>
                    <text x="300" y="185" textAnchor="middle" fill="#06b6d4" fontSize="14" fontWeight="700">70%</text>
                    
                    {/* Performance Bars */}
                    <rect x="170" y="220" width="160" height="8" rx="4" fill="#f1f5f9"/>
                    <rect x="170" y="220" width="120" height="8" rx="4" fill="url(#premiumGradient1)" className="premium-animate-width" style={{animationDelay: '0.5s'}}/>
                    <text x="170" y="240" fill="#475569" fontSize="10">Problem Solving</text>
                    
                    <rect x="170" y="250" width="160" height="8" rx="4" fill="#f1f5f9"/>
                    <rect x="170" y="250" width="100" height="8" rx="4" fill="url(#premiumGradient2)" className="premium-animate-width" style={{animationDelay: '0.7s'}}/>
                    <text x="170" y="270" fill="#475569" fontSize="10">Code Quality</text>
                    
                    <rect x="170" y="280" width="160" height="8" rx="4" fill="#f1f5f9"/>
                    <rect x="170" y="280" width="140" height="8" rx="4" fill="url(#premiumGradient1)" className="premium-animate-width" style={{animationDelay: '0.9s'}}/>
                    <text x="170" y="300" fill="#475569" fontSize="10">Algorithm Design</text>
                    
                    {/* Achievements */}
                    <g className="premium-animate-bounce" style={{animationDelay: '1s'}}>
                      <circle cx="390" cy="200" r="20" fill="url(#premiumGradient1)"/>
                      <path d="M385 200l3 3 6-6" stroke="white" strokeWidth="2" fill="none"/>
                    </g>
                    
                    <g className="premium-animate-bounce" style={{animationDelay: '1.2s'}}>
                      <circle cx="420" cy="230" r="15" fill="url(#premiumGradient2)"/>
                      <path d="M413 230l4-4 8 8-4 4-8-8z" fill="white"/>
                    </g>
                    
                    {/* Floating Quiz Elements */}
                    <g className="premium-animate-float" style={{animationDelay: '0.8s'}}>
                      <rect x="80" y="150" width="40" height="30" rx="8" fill="white" stroke="url(#premiumGradient1)" strokeWidth="2"/>
                      <circle cx="90" cy="160" r="3" fill="url(#premiumGradient1)"/>
                      <circle cx="100" cy="160" r="3" fill="#e5e7eb"/>
                      <circle cx="110" cy="160" r="3" fill="#e5e7eb"/>
                      <line x1="85" y1="170" x2="115" y2="170" stroke="#e5e7eb" strokeWidth="1"/>
                    </g>
                    
                    {/* Performance Chart */}
                    <g className="premium-animate-slide-up" style={{animationDelay: '1.5s'}}>
                      <rect x="380" y="280" width="80" height="60" rx="8" fill="white" stroke="url(#premiumGradient2)" strokeWidth="2"/>
                      <polyline points="390,320 400,300 410,310 420,290 430,300 440,280" fill="none" stroke="url(#premiumGradient2)" strokeWidth="2"/>
                      <circle cx="390" cy="320" r="2" fill="url(#premiumGradient2)"/>
                      <circle cx="400" cy="300" r="2" fill="url(#premiumGradient2)"/>
                      <circle cx="410" cy="310" r="2" fill="url(#premiumGradient2)"/>
                      <circle cx="420" cy="290" r="2" fill="url(#premiumGradient2)"/>
                      <circle cx="430" cy="300" r="2" fill="url(#premiumGradient2)"/>
                      <circle cx="440" cy="280" r="2" fill="url(#premiumGradient2)"/>
                    </g>
                    
                    {/* Student Avatar */}
                    <g className="premium-animate-bounce" style={{animationDelay: '2s'}}>
                      <circle cx="70" cy="80" r="25" fill="url(#premiumGradient1)"/>
                      <path d="M60 75c0-5 4-9 10-9s10 4 10 9" fill="white"/>
                      <circle cx="65" cy="78" r="2" fill="url(#premiumGradient1)"/>
                      <circle cx="75" cy="78" r="2" fill="url(#premiumGradient1)"/>
                      <path d="M63 85c2 2 6 2 8 0" stroke="url(#premiumGradient1)" strokeWidth="1" fill="none"/>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Assessment;
