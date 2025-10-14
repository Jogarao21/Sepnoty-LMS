import React, { useState } from 'react';
import './Resources.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const Resources = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('Resources');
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

  // Resources data matching the screenshot
  const resourcesData = [
    { id: 1, title: 'Java_Notes' },
    { id: 2, title: 'Java_Notes_Day11' },
    { id: 3, title: 'java_Day12' },
    { id: 4, title: 'Data types' },
    { id: 5, title: 'JVM Architecture,, Conditional statements' },
    { id: 6, title: 'Constructors in Java:' },
    // Add more resources to reach 55 total
    ...Array.from({ length: 49 }, (_, index) => ({
      id: index + 7,
      title: `Java Topic ${index + 7} - Study Material`
    }))
  ];

  const totalItems = resourcesData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = resourcesData.slice(startIndex, endIndex);

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/resources') {
      window.location.href = path;
    }
  };

  const handleOpenResource = (resourceId) => {
    console.log(`Open resource ${resourceId}`);
    // Add resource opening logic
  };

  const handleDownload = (resourceId) => {
    console.log(`Download resource ${resourceId}`);
    // Add download logic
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
    <div className="resources-container">
      {/* Left Sidebar */}
      <aside className={`resources-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="resources-sidebar-header">
          <div className="resources-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="resources-logo-img" />
            {!sidebarCollapsed && <span className="resources-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="resources-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="resources-search-container">
            <div className="resources-search-wrapper">
              <svg className="resources-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="resources-search-input"
              />
            </div>
          </div>
        )}

        <nav className="resources-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`resources-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="resources-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="resources-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="resources-sidebar-user">
          <div className="resources-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="resources-user-info">
              <span className="resources-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="resources-main">
        {/* Top Search Bar */}
        <header className="resources-header">
          <div className="resources-header-search">
            <div className="resources-top-search-wrapper">
              <svg className="resources-top-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search resources..."
                className="resources-top-search-input"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="resources-content">
          {/* Resources Section */}
          <section className="resources-section">
            <h1 className="resources-section-title">Available resources: {totalItems}</h1>
            
            {/* Resources Table */}
            <div className="resources-table-container">
              <table className="resources-table">
                <thead className="resources-table-head">
                  <tr className="resources-table-header-row">
                    <th className="resources-table-header resources-sno-col">S.NO</th>
                    <th className="resources-table-header resources-title-col">Title</th>
                    <th className="resources-table-header resources-resource-col">Resource</th>
                    <th className="resources-table-header resources-actions-col">Actions</th>
                  </tr>
                </thead>
                <tbody className="resources-table-body">
                  {currentItems.map((resource, index) => (
                    <tr key={resource.id} className="resources-table-row">
                      <td className="resources-table-cell resources-sno-cell">
                        {startIndex + index + 1}
                      </td>
                      <td className="resources-table-cell resources-title-cell">
                        {resource.title}
                      </td>
                      <td className="resources-table-cell resources-resource-cell">
                        <button 
                          className="resources-open-btn"
                          onClick={() => handleOpenResource(resource.id)}
                        >
                          <svg className="resources-doc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                            <polyline points="14,2 14,8 20,8"/>
                            <line x1="16" y1="13" x2="8" y2="13"/>
                            <line x1="16" y1="17" x2="8" y2="17"/>
                            <polyline points="10,9 9,9 8,9"/>
                          </svg>
                          <span className="resources-open-text">OPEN RESOURCE</span>
                        </button>
                      </td>
                      <td className="resources-table-cell resources-actions-cell">
                        <button 
                          className="resources-download-btn"
                          onClick={() => handleDownload(resource.id)}
                        >
                          <svg className="resources-download-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7,10 12,15 17,10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="resources-pagination">
              <button 
                className="resources-pagination-arrow resources-prev-arrow"
                onClick={goToPrevPage}
                disabled={currentPage === 1}
              >
                ‹
              </button>
              <span className="resources-pagination-info">
                {startIndex + 1}–{endIndex} of {totalItems}
              </span>
              <button 
                className="resources-pagination-arrow resources-next-arrow"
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

export default Resources;
