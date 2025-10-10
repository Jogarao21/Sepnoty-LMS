import React, { useState, useEffect, useRef } from 'react';
import './Dashboard.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const Dashboard = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeMenuItem, setActiveMenuItem] = useState('Dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [calendarStartDate, setCalendarStartDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState('Dashboard');
  
  const profileDropdownRef = useRef(null);

  // Get user initials from email or name
  const getUserInitials = (user) => {
    if (user.name) {
      return user.name.split(' ').map(n => n[0]).join('').toUpperCase();
    } else if (user.email) {
      return user.email.substring(0, 2).toUpperCase();
    }
    return 'JK';
  };

  // Generate 10 consecutive calendar dates
  const getCalendarDates = () => {
    const dates = [];
    for (let i = 0; i < 10; i++) {
      const date = new Date(calendarStartDate);
      date.setDate(calendarStartDate.getDate() + i);
      
      const isSelected = date.toDateString() === selectedDate.toDateString();
      const isToday = date.toDateString() === new Date().toDateString();
      
      dates.push({
        date: date.getDate(),
        day: date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
        fullDate: new Date(date),
        isSelected: isSelected,
        isToday: isToday
      });
    }
    return dates;
  };

  // Calendar navigation - moves by 10 days
  const navigateCalendar = (direction) => {
    const newStartDate = new Date(calendarStartDate);
    newStartDate.setDate(calendarStartDate.getDate() + (direction * 10));
    setCalendarStartDate(newStartDate);
  };

  // Handle date selection
  const handleDateSelect = (dateObj) => {
    setSelectedDate(dateObj.fullDate);
  };

  // Handle menu click with navigation
const handleMenuClick = (menuName, path) => {
  setActiveMenuItem(menuName);
  setCurrentPage(menuName);
  
  // Handle navigation based on path
  if (path === '/quizzes') {
    window.location.href = '/quizzes';
  } else if (path === '/login') {
    window.location.href = '/login';
  } else if (path === '/courses') {
    // Navigate to student profile when "My Courses" is clicked
    window.location.href = '/student-profile';
  } else if (path === '/resources') {
    window.location.href = '/resources';
  } else if (path === '/assignments') {
    window.location.href = '/assignments';
  } else if (path === '/reports') {
    window.location.href = '/reports';
  } else if (path === '/ai-assessment') {
    window.location.href = '/ai-assessment';
  } else if (path === '/daily-test') {
    window.location.href = '/daily-test';
  } else if (path === '/assessment') {
    window.location.href = '/assessment';
  } else if (path === '/practice') {
    window.location.href = '/practice';
  } else if (path === '/studio') {
    window.location.href = '/studio';
  } else {
    // Stay on dashboard but show different content
    console.log(`Navigating to ${menuName}`);
  }
};
  // Handle profile dropdown
  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  // Handle logout
  const handleLogout = () => {
    // Clear user data and redirect to login
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  // Handle profile click
const handleProfile = () => {
  setShowProfileDropdown(false);
  // Navigate to the student profile page
  window.location.href = '/student-profile';
};

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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
    { name: 'AI Assessment Gen...', icon: (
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
        <path d="M8 14h.01"/>
        <path d="M12 14h.01"/>
        <path d="M16 14h.01"/>
        <path d="M8 18h.01"/>
        <path d="M12 18h.01"/>
        <path d="M16 18h.01"/>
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

  const courseVideos = [
    {
      date: '29-08-2025',
      title: 'Memorization',
      duration: '19min 3s'
    },
    {
      date: '31-08-2025',
      title: 'Introduction to deploying apps/dashboards, cloud certification roadmaps',
      duration: '1h 30min 42s'
    },
    {
      date: '28-08-2025',
      title: 'Introduction to greedy algorithms',
      duration: '36min 36s'
    },
    {
      date: '25-08-2025',
      title: 'Introduction to Dynamic Programming',
      duration: '36min 52s'
    }
  ];

  const userInitials = getUserInitials(user);

  // Render placeholder content for different pages
  const renderPageContent = () => {
    switch (currentPage) {
      case 'My Courses':
        return (
          <div className="placeholder-page">
            <h1 className="placeholder-title">My Courses</h1>
            <p className="placeholder-subtitle">Access and manage your enrolled courses</p>
            <div className="placeholder-content">
              <div className="placeholder-card">
                <h3>📚 Course Content</h3>
                <p>Your enrolled courses will appear here</p>
              </div>
            </div>
          </div>
        );
      
      case 'Reports':
        return (
          <div className="placeholder-page">
            <h1 className="placeholder-title">Reports</h1>
            <p className="placeholder-subtitle">View your academic progress and performance reports</p>
            <div className="placeholder-content">
              <div className="placeholder-card">
                <h3>📊 Progress Reports</h3>
                <p>Detailed analytics and performance metrics</p>
              </div>
            </div>
          </div>
        );
      
      case 'Assignments':
        return (
          <div className="placeholder-page">
            <h1 className="placeholder-title">Assignments</h1>
            <p className="placeholder-subtitle">Manage and submit your assignments</p>
            <div className="placeholder-content">
              <div className="placeholder-card">
                <h3>📝 Assignment List</h3>
                <p>Your assignments and submissions</p>
              </div>
            </div>
          </div>
        );
      
      case 'Resources':
        return (
          <div className="placeholder-page">
            <h1 className="placeholder-title">Resources</h1>
            <p className="placeholder-subtitle">Access learning materials and resources</p>
            <div className="placeholder-content">
              <div className="placeholder-card">
                <h3>📦 Learning Resources</h3>
                <p>Study materials, documents, and references</p>
              </div>
            </div>
          </div>
        );
      
      case 'AI Assessment Gen...':
        return (
          <div className="placeholder-page">
            <h1 className="placeholder-title">AI Assessment Generator</h1>
            <p className="placeholder-subtitle">Generate assessments using AI technology</p>
            <div className="placeholder-content">
              <div className="placeholder-card">
                <h3>🤖 AI Tools</h3>
                <p>Create custom assessments with AI assistance</p>
              </div>
            </div>
          </div>
        );
      
      case 'Daily Test':
        return (
          <div className="placeholder-page">
            <h1 className="placeholder-title">Daily Test</h1>
            <p className="placeholder-subtitle">Take your daily practice tests</p>
            <div className="placeholder-content">
              <div className="placeholder-card">
                <h3>📅 Today's Test</h3>
                <p>Complete your daily assessment</p>
              </div>
            </div>
          </div>
        );
      
      case 'Assessment':
        return (
          <div className="placeholder-page">
            <h1 className="placeholder-title">Assessment</h1>
            <p className="placeholder-subtitle">View and take assessments</p>
            <div className="placeholder-content">
              <div className="placeholder-card">
                <h3>✅ Assessment Center</h3>
                <p>Access all your assessments and evaluations</p>
              </div>
            </div>
          </div>
        );
      
      case 'Practice Coding':
        return (
          <div className="placeholder-page">
            <h1 className="placeholder-title">Practice Coding</h1>
            <p className="placeholder-subtitle">Enhance your coding skills with practice problems</p>
            <div className="placeholder-content">
              <div className="placeholder-card">
                <h3>💻 Coding Practice</h3>
                <p>Solve coding challenges and improve your skills</p>
              </div>
            </div>
          </div>
        );
      
      case 'Studio':
        return (
          <div className="placeholder-page">
            <h1 className="placeholder-title">Studio</h1>
            <p className="placeholder-subtitle">Create and manage your content</p>
            <div className="placeholder-content">
              <div className="placeholder-card">
                <h3>🎬 Content Studio</h3>
                <p>Design and publish your learning content</p>
              </div>
            </div>
          </div>
        );
      
      default:
        // Dashboard content
        return (
          <>
            {/* Top Header */}
            <header className="main-header">
              <h1 className="page-title">New Assessments</h1>
              <div className="header-user" ref={profileDropdownRef}>
                <div className="user-profile" onClick={toggleProfileDropdown}>
                  <div className="user-avatar-main">
                    <span>{userInitials}</span>
                  </div>
                  <div className="user-details">
                    <span className="user-name-main">{user.name}</span>
                    <span className="user-email">{user.email}</span>
                  </div>
                  <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6,9 12,15 18,9"/>
                  </svg>
                </div>
                
                {/* Profile Dropdown */}
                {showProfileDropdown && (
                  <div className="profile-dropdown">
                    <button className="dropdown-item" onClick={handleProfile}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                      Profile
                    </button>
                    <button className="dropdown-item logout" onClick={handleLogout}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                        <polyline points="16,17 21,12 16,7"/>
                        <line x1="21" y1="12" x2="9" y2="12"/>
                      </svg>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </header>

            {/* Dashboard Content Grid */}
            <div className="dashboard-content">
              {/* Left Content */}
              <div className="content-left">
                {/* New Assessments Section */}
                <section className="assessment-section">
                  <div className="section-card">
                    <p className="no-assessments">No new assessments available at the moment.</p>
                  </div>
                </section>

                {/* Your Schedule Section with 10-Day Calendar */}
                <section className="schedule-section">
                  <div className="section-header">
                    <h2>Your Schedule</h2>
                    <div className="calendar-controls">
                      <button 
                        className="calendar-nav-btn"
                        onClick={() => navigateCalendar(-1)}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="15,18 9,12 15,6"/>
                        </svg>
                      </button>
                      <button className="calendar-btn">
                        📅 Calendar
                      </button>
                      <button 
                        className="calendar-nav-btn"
                        onClick={() => navigateCalendar(1)}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="9,18 15,12 9,6"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="calendar-strip">
                    {getCalendarDates().map((dateObj, index) => (
                      <div 
                        key={index} 
                        className={`calendar-date ${dateObj.isSelected ? 'selected' : ''} ${dateObj.isToday ? 'today' : ''}`}
                        onClick={() => handleDateSelect(dateObj)}
                      >
                        <span className="date-day">{dateObj.day}</span>
                        <span className="date-number">{dateObj.date}</span>
                        <div className="date-indicator"></div>
                      </div>
                    ))}
                  </div>

                  <div className="current-date">
                    {selectedDate.toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </div>
                </section>

                {/* Latest Course Videos */}
                <section className="videos-section">
                  <h2>Latest Course Videos</h2>
                  
                  <div className="course-header">
                    <span className="course-label">COURSE</span>
                    <h3 className="course-title">Java Fullstack - 100 Days of Code Challenge</h3>
                  </div>

                  <div className="video-list">
                    {courseVideos.map((video, index) => (
                      <div key={index} className="video-item">
                        <button className="video-play">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="5,3 19,12 5,21"/>
                          </svg>
                        </button>
                        <div className="video-info">
                          <span className="video-date">{video.date} {video.title}</span>
                          <span className="video-duration">⏱ {video.duration}</span>
                        </div>
                        <button className="video-arrow">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="9,18 15,12 9,6"/>
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right Sidebar */}
              <aside className="content-right">
                {/* Achievements */}
                <div className="achievements-section">
                  <h3>Achievements</h3>
                  <div className="achievements-grid">
                    <div className="achievement-card streak">
                      <span className="achievement-icon">🔥</span>
                      <div className="achievement-info">
                        <span className="achievement-number">1</span>
                        <span className="achievement-label">Streak</span>
                      </div>
                    </div>
                    <div className="achievement-card points">
                      <span className="achievement-icon">💎</span>
                      <div className="achievement-info">
                        <span className="achievement-number">6,051</span>
                        <span className="achievement-label">Points</span>
                      </div>
                    </div>
                    <div className="achievement-card coins">
                      <span className="achievement-icon">💰</span>
                      <div className="achievement-info">
                        <span className="achievement-number">610</span>
                        <span className="achievement-label">Coins</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Daily Goal */}
                <div className="daily-goal-section">
                  <div className="goal-header">
                    <h3>Daily Goal</h3>
                    <span className="goal-info">ℹ</span>
                  </div>
                  
                  <div className="goal-progress">
                    <div className="progress-circle">
                      <svg className="progress-ring" width="120" height="120">
                        <circle
                          className="progress-ring-bg"
                          cx="60"
                          cy="60"
                          r="50"
                        />
                        <circle
                          className="progress-ring-fill"
                          cx="60"
                          cy="60"
                          r="50"
                        />
                      </svg>
                      <div className="progress-text">
                        <span className="progress-number">100/100</span>
                      </div>
                    </div>
                    
                    <div className="goal-reward">
                      <span className="reward-icon">💰</span>
                      <span className="reward-number">50</span>
                    </div>
                  </div>

                  <p className="goal-achieved">Yayy! Daily Goal Achieved!!</p>
                  <button className="share-progress">📤 Share Progress</button>
                </div>

                {/* Weekly Goal */}
                <div className="weekly-goal-section">
                  <h3>Weekly Goal</h3>
                  <span className="weekly-info">ℹ</span>
                  
                  <div className="weekly-progress">
                    <span className="weekly-days">1/5 Days</span>
                    <span className="weekly-period">This Week</span>
                  </div>

                  <div className="weekly-calendar">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                      <div 
                        key={day} 
                        className={`weekly-day ${index === 2 ? 'active' : ''}`}
                      >
                        {day}
                        {index === 2 && <div className="day-check">✓</div>}
                      </div>
                    ))}
                  </div>

                  <div className="weekly-reward">
                    <span>Weekly Goal Reward — </span>
                    <span className="reward-coins">💰 300</span>
                  </div>

                  <p className="weekly-status">No. of Weekly Goals Achieved - 0 Weeks</p>
                </div>

                {/* Store */}
                <div className="store-section">
                  <div className="store-header">
                    <h3>Store</h3>
                    <span className="store-icon">🛒</span>
                  </div>
                </div>
              </aside>
            </div>
          </>
        );
    }
  };

  return (
    <div className="dashboard-container">
      {/* Left Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="logo-img" />
            {!sidebarCollapsed && <span className="logo-text">Sepnoty LMS</span>}
          </div>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="search-container">
            <div className="search-wrapper">
              <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
        )}

        <nav className="sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="sidebar-user">
          <div className="user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="user-info">
              <span className="user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {renderPageContent()}
      </main>
    </div>
  );
};

export default Dashboard;
