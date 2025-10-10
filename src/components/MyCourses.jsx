import React, { useState } from 'react';
import './MyCourses.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const MyCourses = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('My Courses');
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

  // Course data matching the screenshot
  const enrolledCourses = [
    {
      id: 1,
      title: 'Java Fullstack - 100 Days of Code Challenge',
      courseCode: 'JWxBf42YP9',
      batchName: 'Nec - java full stack - batch 1',
      totalHours: '17.11 total hours',
      lectureCount: '17 Lectures',
      collegeInfo: 'NEC Java Fullstack Batch 118 & 122',
      category: 'Java Full Stack',
      progress: 45, // percentage
      thumbnail: '/api/placeholder/150/150' // Placeholder for course image
    }
  ];

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/courses') {
      window.location.href = path;
    }
  };

  const handleContinueLearning = (courseId) => {
    console.log(`Continue learning course ${courseId}`);
    // Add navigation logic to course content
  };

  return (
    <div className="mycourses-container">
      {/* Left Sidebar */}
      <aside className={`mycourses-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="mycourses-sidebar-header">
          <div className="mycourses-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="mycourses-logo-img" />
            {!sidebarCollapsed && <span className="mycourses-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="mycourses-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="mycourses-search-container">
            <div className="mycourses-search-wrapper">
              <svg className="mycourses-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mycourses-search-input"
              />
            </div>
          </div>
        )}

        <nav className="mycourses-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`mycourses-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="mycourses-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="mycourses-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="mycourses-sidebar-user">
          <div className="mycourses-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="mycourses-user-info">
              <span className="mycourses-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="mycourses-main">
        {/* Top Search Bar */}
        <header className="mycourses-header">
          <div className="mycourses-header-search">
            <div className="mycourses-top-search-wrapper">
              <svg className="mycourses-top-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search"
                className="mycourses-top-search-input"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="mycourses-content">
          <div className="mycourses-page-header">
            <h1 className="mycourses-page-title">Enrolled courses: {enrolledCourses.length}</h1>
            <p className="mycourses-page-subtitle">Courses for batch undefined</p>
          </div>

          {/* Courses Grid */}
          <section className="mycourses-courses-section">
            <div className="mycourses-courses-grid">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="mycourses-course-card">
                  {/* Left Section - Course Thumbnail */}
                  <div className="mycourses-course-thumbnail">
                    <div className="mycourses-thumbnail-container">
                      {/* Course Category Badge */}
                      <div className="mycourses-category-badge">
                        {course.category}
                      </div>
                      
                      {/* Course Image/Icon */}
                      <div className="mycourses-course-image">
                        <div className="mycourses-course-icon">
                          {/* Java Logo Circle */}
                          <div className="mycourses-java-logo">
                            <span className="mycourses-java-text">JAVA</span>
                            <div className="mycourses-tech-icons">
                              {/* Tech icons around Java */}
                              <div className="mycourses-tech-icon">⚡</div>
                              <div className="mycourses-tech-icon">🌐</div>
                              <div className="mycourses-tech-icon">⚙️</div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Monitor/Code Icon */}
                        <div className="mycourses-monitor-icon">
                          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                            <line x1="8" y1="21" x2="16" y2="21"/>
                            <line x1="12" y1="17" x2="12" y2="21"/>
                            <polyline points="10,7 14,10 10,13"/>
                          </svg>
                        </div>
                      </div>
                      
                      {/* Red decorative elements */}
                      <div className="mycourses-red-decoration-1"></div>
                      <div className="mycourses-red-decoration-2"></div>
                    </div>
                  </div>

                  {/* Right Section - Course Info */}
                  <div className="mycourses-course-info">
                    <div className="mycourses-course-details">
                      <h3 className="mycourses-course-title">{course.title}</h3>
                      <p className="mycourses-course-code">{course.courseCode}</p>
                      <p className="mycourses-batch-info">
                        <span className="mycourses-batch-label">Batch:</span> 
                        <span className="mycourses-batch-name">{course.batchName}</span>
                      </p>
                      
                      <div className="mycourses-course-meta">
                        <span className="mycourses-meta-item">{course.totalHours}</span>
                        <span className="mycourses-meta-separator">•</span>
                        <span className="mycourses-meta-item">{course.lectureCount}</span>
                      </div>
                      
                      <p className="mycourses-college-info">{course.collegeInfo}</p>
                    </div>

                    {/* Continue Learning Button */}
                    <div className="mycourses-course-action">
                      <button 
                        className="mycourses-continue-btn"
                        onClick={() => handleContinueLearning(course.id)}
                      >
                        Continue Learning
                        <svg className="mycourses-continue-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="9,18 15,12 9,6"/>
                        </svg>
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

export default MyCourses;
