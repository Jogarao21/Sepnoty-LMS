import React, { useState } from 'react';
import './Assignments.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const Assignments = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('Assignments');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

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

  // Assignments data matching the screenshot
  const assignmentsData = [
    { id: 1, title: 'Day 100 of 100 - Problem List' },
    { id: 2, title: 'Day 99 of 100 - Problem List' },
    { id: 3, title: 'Day 98 of 100 - Problem List' },
    { id: 4, title: 'Day 97 of 100 - Problem List' },
    { id: 5, title: 'Day 96 of 100 - Problem List' },
    { id: 6, title: 'Day 95 of 100 - Problem List' },
    { id: 7, title: 'Day 94 of 100 - Problem List' },
    { id: 8, title: 'Day 93 of 100 - Problem List' },
    // Add more assignments to reach 62 total
    ...Array.from({ length: 54 }, (_, index) => ({
      id: index + 9,
      title: `Day ${92 - index} of 100 - Problem List`
    }))
  ];

  const totalItems = assignmentsData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = assignmentsData.slice(startIndex, endIndex);

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/assignments') {
      window.location.href = path;
    }
  };

  const handleOpenAssignment = (assignmentId) => {
    console.log(`Open assignment ${assignmentId}`);
    // Add assignment opening logic
  };

  const handleSubmitAnswers = (assignmentId) => {
    console.log(`Submit answers for assignment ${assignmentId}`);
    // Add answer submission logic
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="assignments-container">
      {/* Left Sidebar */}
      <aside className={`assignments-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="assignments-sidebar-header">
          <div className="assignments-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="assignments-logo-img" />
            {!sidebarCollapsed && <span className="assignments-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="assignments-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="assignments-search-container">
            <div className="assignments-search-wrapper">
              <svg className="assignments-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="assignments-search-input"
              />
            </div>
          </div>
        )}

        <nav className="assignments-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`assignments-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="assignments-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="assignments-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="assignments-sidebar-user">
          <div className="assignments-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="assignments-user-info">
              <span className="assignments-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="assignments-main">
        {/* Top Search Bar */}
        <header className="assignments-header">
          <div className="assignments-header-search">
            <div className="assignments-top-search-wrapper">
              <svg className="assignments-top-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search assignments..."
                className="assignments-top-search-input"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="assignments-content">
          {/* Assignments Section */}
          <section className="assignments-section">
            <h1 className="assignments-section-title">Available assignments: {totalItems}</h1>
            
            {/* Assignments Table */}
            <div className="assignments-table-container">
              <table className="assignments-table">
                <thead className="assignments-table-head">
                  <tr className="assignments-table-header-row">
                    <th className="assignments-table-header assignments-sno-col">S.NO</th>
                    <th className="assignments-table-header assignments-title-col">Title</th>
                    <th className="assignments-table-header assignments-assignment-col">Assignment</th>
                    <th className="assignments-table-header assignments-submit-col">Submit Answers</th>
                    <th className="assignments-table-header assignments-marks-col">Marks</th>
                  </tr>
                </thead>
                <tbody className="assignments-table-body">
                  {currentItems.map((assignment, index) => (
                    <tr key={assignment.id} className="assignments-table-row">
                      <td className="assignments-table-cell assignments-sno-cell">
                        {startIndex + index + 1}
                      </td>
                      <td className="assignments-table-cell assignments-title-cell">
                        {assignment.title}
                      </td>
                      <td className="assignments-table-cell assignments-assignment-cell">
                        <button 
                          className="assignments-open-btn"
                          onClick={() => handleOpenAssignment(assignment.id)}
                        >
                          <svg className="assignments-doc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                            <polyline points="14,2 14,8 20,8"/>
                            <line x1="16" y1="13" x2="8" y2="13"/>
                            <line x1="16" y1="17" x2="8" y2="17"/>
                            <polyline points="10,9 9,9 8,9"/>
                          </svg>
                          <span className="assignments-open-text">OPEN ASSIGNMENT</span>
                        </button>
                      </td>
                      <td className="assignments-table-cell assignments-submit-cell">
                        <button 
                          className="assignments-submit-btn"
                          onClick={() => handleSubmitAnswers(assignment.id)}
                        >
                          <svg className="assignments-upload-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7,10 12,15 17,10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                          </svg>
                        </button>
                      </td>
                      <td className="assignments-table-cell assignments-marks-cell">
                        -
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="assignments-pagination">
              <button 
                className="assignments-pagination-arrow assignments-prev-arrow"
                onClick={goToPrevPage}
                disabled={currentPage === 1}
              >
                ‹
              </button>
              <span className="assignments-pagination-info">
                {startIndex + 1}–{endIndex} of {totalItems}
              </span>
              <button 
                className="assignments-pagination-arrow assignments-next-arrow"
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
              >
                ›
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Assignments;
