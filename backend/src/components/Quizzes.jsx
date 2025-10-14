import React, { useState } from 'react';
import './Quizzes.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const Quizzes = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('Quizzes');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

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

  const quizzesData = [
    {
      id: 1,
      title: 'Assessment -trees and trees operations (JAVA) - Quiz (12) - NEC College',
      description: 'No description available',
      totalMarks: 20,
      status: 'completed',
      attempts: 0,
      statusText: 'Quiz Completed',
      statusBadge: 'Completed (1/1 Attempts)'
    },
    {
      id: 2,
      title: 'Assessment -N Queens using backtracking, Two Sum with HashMap, Container with Most Water using two pointers, Maximum Subarray with Kadane\'s algorithm(JAVA) - Quiz (11) - NEC College',
      description: 'No description available',
      totalMarks: 20,
      status: 'available',
      attempts: 1,
      statusText: 'Quiz Completed',
      statusBadge: '1 Attempt Left'
    },
    {
      id: 3,
      title: 'Assessment - Permutations time complexity, N-Queens constraints, backtracking with recursion and rollback, two pointers for target comparison (JAVA) - Quiz (10) - NEC College',
      description: 'No description available',
      totalMarks: 20,
      status: 'completed',
      attempts: 0,
      statusText: 'Quiz Completed',
      statusBadge: 'Completed (1/1 Attempts)'
    }
  ];

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/quizzes') {
      // Navigate to other pages
      window.location.href = path;
    }
  };

  return (
    <div className="quizzes-container">
      {/* Left Sidebar */}
      <aside className={`quizzes-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="quizzes-sidebar-header">
          <div className="quizzes-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="quizzes-logo-img" />
            {!sidebarCollapsed && <span className="quizzes-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="quizzes-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="quizzes-search-container">
            <div className="quizzes-search-wrapper">
              <svg className="quizzes-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                ircle cx="11"1" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="quizzes-search-input"
              />
            </div>
          </div>
        )}

        <nav className="quizzes-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`quizzes-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="quizzes-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="quizzes-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="quizzes-sidebar-user">
          <div className="quizzes-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="quizzes-user-info">
              <span className="quizzes-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="quizzes-main">
        {/* Top Search Bar */}
        <header className="quizzes-header">
          <div className="quizzes-header-search">
            <div className="quizzes-top-search-wrapper">
              <svg className="quizzes-top-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                ircle cx="11" cy="="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search quizzes..."
                className="quizzes-top-search-input"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="quizzes-content">
          <div className="quizzes-page-header">
            <h1 className="quizzes-page-title">Quizzes</h1>
            <p className="quizzes-page-subtitle">Track your progress and take quizzes to test your knowledge.</p>
          </div>

          {/* Available Quizzes Section */}
          <section className="quizzes-available-section">
            <div className="quizzes-section-header">
              <div className="quizzes-checkmark-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9,11 12,14 22,4"/>
                  <path d="M21,12v7a2,2 0 0,1 -2,2H5a2,2 0 0,1 -2,-2V5a2,2 0 0,1 2,-2h11"/>
                </svg>
              </div>
              <h2 className="quizzes-section-title">Available Quizzes</h2>
            </div>

            {/* Quiz Cards */}
            <div className="quizzes-grid">
              {quizzesData.map((quiz) => (
                <div key={quiz.id} className="quizzes-card">
                  <div className="quizzes-card-content">
                    <div className="quizzes-card-header">
                      <div className="quizzes-status-badge-wrapper">
                        {quiz.status === 'completed' ? (
                          <span className="quizzes-status-badge completed">
                            {quiz.statusBadge}
                          </span>
                        ) : (
                          <span className="quizzes-status-badge available">
                            {quiz.statusBadge}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="quizzes-card-title">{quiz.title}</h3>
                    
                    <div className="quizzes-card-meta">
                      <div className="quizzes-description-wrapper">
                        <svg className="quizzes-clock-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          ircle cx="12" cy="12" r="1010"/>
                          <polyline points="12,6 12,12 16,14"/>
                        </svg>
                        <span className="quizzes-description">{quiz.description}</span>
                      </div>
                      <div className="quizzes-marks">
                        <span>Total Marks: {quiz.totalMarks}</span>
                      </div>
                    </div>

                    <div className="quizzes-card-footer">
                      <button 
                        className={`quizzes-action-btn ${quiz.status === 'completed' ? 'completed' : 'available'}`}
                        disabled={quiz.status === 'completed'}
                      >
                        {quiz.statusText}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Quizzes;
