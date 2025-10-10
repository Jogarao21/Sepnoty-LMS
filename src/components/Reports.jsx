import React, { useState } from 'react';
import './Reports.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const Reports = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('Reports');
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

  // Quiz attempts data matching the screenshot
  const quizAttempts = [
    {
      id: 1,
      quizName: 'Assessment -trees and trees operations (JAVA) - Quiz (12) - NEC College',
      marks: '8/20',
      percentage: '80%',
      timeTaken: '1m 42s',
      result: 'PASS'
    },
    {
      id: 2,
      quizName: 'Assessment -Permutations time complexity, N-Queens constraints, backtracking with recursion and rollback, two pointers for target comparison (JAVA) - Quiz (10) - NEC College',
      marks: '20/20',
      percentage: '100%',
      timeTaken: '1m 59s',
      result: 'PASS'
    },
    {
      id: 3,
      quizName: 'Assessment -Recursive Fibonacci, Recursion uses Stack, Tail Recursion, Factorial Base Case, Power of Two (bitwise), Java Queue with LinkedList (JAVA) - Quiz (9) - NEC College',
      marks: '18/20',
      percentage: '90%',
      timeTaken: '1m 52s',
      result: 'PASS'
    },
    {
      id: 4,
      quizName: 'Assessment -Balanced Parentheses, Valid Parentheses, Min Stack, Queue Operations, Queue using Stacks (JAVA) - Quiz (8) - NEC College',
      marks: '18/20',
      percentage: '90%',
      timeTaken: '1m 49s',
      result: 'PASS'
    },
    // Add more quiz attempts to reach 25 total
    ...Array.from({ length: 21 }, (_, index) => ({
      id: index + 5,
      quizName: `Assessment Sample Quiz ${index + 5} - JAVA Programming - NEC College`,
      marks: `${Math.floor(Math.random() * 8) + 13}/20`,
      percentage: `${Math.floor(Math.random() * 40) + 60}%`,
      timeTaken: `${Math.floor(Math.random() * 3) + 1}m ${Math.floor(Math.random() * 60)}s`,
      result: 'PASS'
    }))
  ];

  const totalItems = quizAttempts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = quizAttempts.slice(startIndex, endIndex);

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/reports') {
      window.location.href = path;
    }
  };

  const handleViewReport = (quizId) => {
    console.log(`View report for quiz ${quizId}`);
    // Add report viewing logic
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
    <div className="reports-container">
      {/* Left Sidebar */}
      <aside className={`reports-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="reports-sidebar-header">
          <div className="reports-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="reports-logo-img" />
            {!sidebarCollapsed && <span className="reports-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="reports-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="reports-search-container">
            <div className="reports-search-wrapper">
              <svg className="reports-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="reports-search-input"
              />
            </div>
          </div>
        )}

        <nav className="reports-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`reports-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="reports-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="reports-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="reports-sidebar-user">
          <div className="reports-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="reports-user-info">
              <span className="reports-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="reports-main">
        {/* Top Search Bar */}
        <header className="reports-header">
          <div className="reports-header-search">
            <div className="reports-top-search-wrapper">
              <svg className="reports-top-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search"
                className="reports-top-search-input"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="reports-content">
          {/* Quiz Attempts Section */}
          <section className="reports-quiz-section">
            <h1 className="reports-section-title">Quiz attempts: {totalItems}</h1>
            
            {/* Quiz Attempts Table */}
            <div className="reports-table-container">
              <table className="reports-quiz-table">
                <thead className="reports-table-head">
                  <tr className="reports-table-header-row">
                    <th className="reports-table-header reports-sno-col">S.NO</th>
                    <th className="reports-table-header reports-quiz-col">Quiz Name</th>
                    <th className="reports-table-header reports-marks-col">Marks</th>
                    <th className="reports-table-header reports-percentage-col">Percentage</th>
                    <th className="reports-table-header reports-time-col">Time Taken</th>
                    <th className="reports-table-header reports-result-col">Result</th>
                    <th className="reports-table-header reports-report-col">Report</th>
                  </tr>
                </thead>
                <tbody className="reports-table-body">
                  {currentItems.map((quiz, index) => (
                    <tr key={quiz.id} className="reports-table-row">
                      <td className="reports-table-cell reports-sno-cell">
                        {startIndex + index + 1}
                      </td>
                      <td className="reports-table-cell reports-quiz-cell">
                        {quiz.quizName}
                      </td>
                      <td className="reports-table-cell reports-marks-cell">
                        {quiz.marks}
                      </td>
                      <td className="reports-table-cell reports-percentage-cell">
                        {quiz.percentage}
                      </td>
                      <td className="reports-table-cell reports-time-cell">
                        {quiz.timeTaken}
                      </td>
                      <td className="reports-table-cell reports-result-cell">
                        <span className="reports-result-badge">
                          {quiz.result}
                        </span>
                      </td>
                      <td className="reports-table-cell reports-report-cell">
                        <button 
                          className="reports-view-btn"
                          onClick={() => handleViewReport(quiz.id)}
                        >
                          <svg className="reports-eye-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="reports-pagination">
              <div className="reports-pagination-info">
                {startIndex + 1}–{endIndex} of {totalItems}
              </div>
              <div className="reports-pagination-controls">
                <button 
                  className="reports-pagination-btn reports-prev-btn"
                  onClick={goToPrevPage}
                  disabled={currentPage === 1}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15,18 9,12 15,6"/>
                  </svg>
                </button>
                <button 
                  className="reports-pagination-btn reports-next-btn"
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9,18 15,12 9,6"/>
                  </svg>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Reports;
