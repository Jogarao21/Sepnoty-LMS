import React, { useState } from 'react';
import './Studio.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const Studio = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('Studio');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [templateSearch, setTemplateSearch] = useState('');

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

  // Workspaces data
  const workspaces = [
    {
      id: 1,
      title: 'React',
      description: 'Build modern UI dashboards and SPA screens.',
      icon: '⚛️',
      status: 'Stopped',
      created: '1 day ago'
    },
    {
      id: 2,
      title: 'MongoDB',
      description: 'Document database for flexible data.',
      icon: '🟢',
      status: 'Stopped',
      created: '1 month ago'
    },
    {
      id: 3,
      title: 'NodeJS',
      description: 'Create REST APIs and backend services.',
      icon: '🟢',
      status: 'Stopped',
      created: '1 month ago'
    },
    {
      id: 4,
      title: 'PostgreSQL',
      description: 'Robust SQL database with extensions.',
      icon: '🐘',
      status: 'Stopped',
      created: '1 month ago'
    },
    {
      id: 5,
      title: 'React',
      description: 'Build modern UI dashboards and SPA screens.',
      icon: '⚛️',
      status: 'Stopped',
      created: '1 month ago'
    }
  ];

  // Templates data
  const templates = [
    {
      id: 1,
      title: 'Python',
      category: 'Language',
      description: 'Friendly language for scripts, data and backend APIs.',
      icon: '🐍',
      type: 'Language'
    },
    {
      id: 2,
      title: 'Jupyter',
      category: 'Python',
      description: 'Interactive notebooks for data exploration and ML.',
      icon: '📓',
      type: 'Python'
    },
    {
      id: 3,
      title: 'NodeJS',
      category: 'Backend',
      description: 'JavaScript runtime for fast backend services.',
      icon: '🟢',
      type: 'Backend'
    },
    {
      id: 4,
      title: 'React',
      category: 'Frontend',
      description: 'Component-based UI library for the web.',
      icon: '⚛️',
      type: 'Frontend'
    },
    {
      id: 5,
      title: 'Java',
      category: 'Backend',
      description: 'Robust, enterprise-grade applications.',
      icon: '☕',
      type: 'Backend'
    },
    {
      id: 6,
      title: 'Spring Boot',
      category: 'Backend',
      description: 'Opinionated Java framework for APIs and services.',
      icon: '🍃',
      type: 'Backend'
    },
    {
      id: 7,
      title: 'MongoDB',
      category: 'Database',
      description: 'Document database for flexible data structures.',
      icon: '🟢',
      type: 'Database'
    },
    {
      id: 8,
      title: 'MySQL',
      category: 'Database',
      description: 'Reliable SQL database for transactional apps.',
      icon: '🐬',
      type: 'Database'
    },
    {
      id: 9,
      title: 'Angular',
      category: 'Frontend',
      description: 'Full-featured framework for large web apps.',
      icon: '🅰️',
      type: 'Frontend'
    },
    {
      id: 10,
      title: 'Vue',
      category: 'Frontend',
      description: 'Lightweight progressive UI framework.',
      icon: '💚',
      type: 'Frontend'
    },
    {
      id: 11,
      title: 'Python Django',
      category: 'Backend',
      description: 'Batteries-included Python web framework.',
      icon: 'DJ',
      type: 'Backend'
    },
    {
      id: 12,
      title: 'Python Flask',
      category: 'Backend',
      description: 'Minimal Python micro-framework for APIs.',
      icon: '🍶',
      type: 'Backend'
    }
  ];

  const categories = ['All', 'Python', 'Backend', 'Frontend', 'Database', 'Other', 'Language', 'Mobile', 'Systems'];

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/studio') {
      window.location.href = path;
    }
  };

  const handleWorkspaceAction = (action, workspaceId) => {
    console.log(`${action} workspace ${workspaceId}`);
  };

  const handleTemplateClick = (templateId) => {
    console.log(`Open template ${templateId}`);
  };

  // Filter templates based on search and category
  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(templateSearch.toLowerCase()) ||
                         template.description.toLowerCase().includes(templateSearch.toLowerCase()) ||
                         template.category.toLowerCase().includes(templateSearch.toLowerCase());
    const matchesCategory = activeCategory === 'All' || template.type === activeCategory || template.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="studio-container">
      {/* Left Sidebar */}
      <aside className={`studio-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="studio-sidebar-header">
          <div className="studio-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="studio-logo-img" />
            {!sidebarCollapsed && <span className="studio-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="studio-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="studio-search-container">
            <div className="studio-search-wrapper">
              <svg className="studio-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="studio-search-input"
              />
            </div>
          </div>
        )}

        <nav className="studio-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`studio-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="studio-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="studio-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="studio-sidebar-user">
          <div className="studio-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="studio-user-info">
              <span className="studio-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="studio-main">
        <div className="studio-content">
          {/* Studio Header */}
          <div className="studio-header">
            <h1 className="studio-title">
              <span className="studio-emoji">🐧</span>
              Studio
            </h1>
            <p className="studio-subtitle">
              Studio gives you an online Visual Studio Code environment to build projects. Choose from the templates below to start building your project.
            </p>
          </div>

          {/* Your Workspaces Section */}
          <section className="studio-workspaces-section">
            <div className="studio-section-header">
              <h2 className="studio-section-title">Your Workspaces</h2>
              <div className="studio-nav-controls">
                <button className="studio-nav-arrow studio-nav-prev">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15,18 9,12 15,6"/>
                  </svg>
                </button>
                <button className="studio-nav-arrow studio-nav-next">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9,18 15,12 9,6"/>
                  </svg>
                </button>
              </div>
            </div>
            <p className="studio-workspaces-subtitle">
              Below, you'll find a list of your workspaces. Simply click on the workspace to resume your work
            </p>

            <div className="studio-workspaces-grid">
              {workspaces.map((workspace) => (
                <div key={workspace.id} className="studio-workspace-card">
                  <div className="studio-workspace-header">
                    <div className="studio-workspace-icon">
                      {workspace.icon}
                    </div>
                    <h3 className="studio-workspace-title">{workspace.title}</h3>
                  </div>
                  <p className="studio-workspace-description">{workspace.description}</p>
                  <div className="studio-workspace-status">
                    <span className="studio-status-badge">{workspace.status}</span>
                  </div>
                  <p className="studio-workspace-created">Created {workspace.created}</p>
                  <div className="studio-workspace-actions">
                    <button 
                      className="studio-action-btn studio-open-btn"
                      onClick={() => handleWorkspaceAction('open', workspace.id)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14,2 14,8 20,8"/>
                      </svg>
                      OPEN
                    </button>
                    <button 
                      className="studio-action-btn studio-download-btn"
                      onClick={() => handleWorkspaceAction('download', workspace.id)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7,10 12,15 17,10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                      </svg>
                    </button>
                    <button 
                      className="studio-action-btn studio-delete-btn"
                      onClick={() => handleWorkspaceAction('delete', workspace.id)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3,6 5,6 21,6"/>
                        <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Templates Section */}
          <section className="studio-templates-section">
            <h2 className="studio-templates-title">Templates</h2>
            
            {/* Search Bar */}
            <div className="studio-template-search">
              <div className="studio-template-search-wrapper">
                <svg className="studio-template-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search for a template..."
                  value={templateSearch}
                  onChange={(e) => setTemplateSearch(e.target.value)}
                  className="studio-template-search-input"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="studio-category-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`studio-category-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Templates Grid */}
            <div className="studio-templates-grid">
              {filteredTemplates.map((template) => (
                <div 
                  key={template.id} 
                  className="studio-template-card"
                  onClick={() => handleTemplateClick(template.id)}
                >
                  <div className="studio-template-header">
                    <div className="studio-template-icon">
                      {template.icon}
                    </div>
                    <div className="studio-template-info">
                      <h3 className="studio-template-title">{template.title}</h3>
                      <span className="studio-template-category">{template.category}</span>
                    </div>
                  </div>
                  <p className="studio-template-description">{template.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Studio;
