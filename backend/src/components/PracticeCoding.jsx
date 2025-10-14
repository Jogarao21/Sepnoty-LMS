import React, { useState, useRef, useEffect } from 'react';
import './PracticeCoding.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const PracticeCoding = () => {
  const [user, setUser] = useState({
    name: 'Jogarao Kappa',
    email: 'kappajogarao21@gmail.com',
    initials: 'JK'
  });

  const [activeMenuItem, setActiveMenuItem] = useState('Practice Coding');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Contests');

  // Refs for smooth scrolling to sections
  const contestsRef = useRef(null);
  const companyRef = useRef(null);
  const labsRef = useRef(null);
  const playgroundRef = useRef(null);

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

  const tabs = [
    { id: 'Contests', label: 'Contests', icon: '🏆', ref: contestsRef },
    { id: 'Company Wise Challen...', label: 'Company Wise Challen...', icon: '🏢', ref: companyRef },
    { id: 'Labs', label: 'Labs', icon: '🧪', ref: labsRef },
    { id: 'Practice Playground', label: 'Practice Playground', icon: '🎯', ref: playgroundRef }
  ];

  const sectionsData = {
    'Contests': {
      title: 'Contests',
      subtitle: 'Participate in the contest to gain more hand on experience.',
      cards: [
        {
          id: 1,
          title: '100days',
          description: 'Level up your skills daily with our 100-Day Coding Sprint.',
          gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          icon: '🎯'
        },
        {
          id: 2,
          title: '20-Day Logic & Problem Solving',
          description: 'Sharpen your reasoning and coding skills with daily algorithmic challenges designed...',
          gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          icon: '🧠'
        },
        {
          id: 3,
          title: 'Python Mastery League –',
          description: 'Compete with top developers, solve real-world challenges, and showcase your...',
          gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          icon: '🐍'
        },
        {
          id: 4,
          title: 'LiveCode League –',
          description: 'Instant feedback, real challenges, one leaderboard.',
          gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
          icon: '⚡'
        },
        {
          id: 5,
          title: 'StackMasters –',
          description: 'Build end-to-end applications and showcase your full stack expertise.',
          gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          icon: '🚀'
        },
        {
          id: 6,
          title: 'CodeStack League –',
          description: 'Complete to create seamless, production-grade applications.',
          gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
          icon: '💻'
        }
      ]
    },
    'Company Wise Challen...': {
      title: 'Company Wise Challenges',
      subtitle: 'Prepare for real interviews with top tech companies.',
      cards: [
        {
          id: 1,
          title: 'Amazon Challenge',
          description: 'Solve coding rounds inspired by Amazon interviews.',
          gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
          icon: '📦'
        },
        {
          id: 2,
          title: 'Google Coding Series',
          description: 'Sharpen problem-solving with Google-style challenges.',
          gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
          icon: '🔍'
        },
        {
          id: 3,
          title: 'Microsoft Prep Sprint',
          description: 'Master data structures and system design questions.',
          gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
          icon: '💼'
        },
        {
          id: 4,
          title: 'Meta CodeQuest',
          description: 'Work through real interview problems from Meta engineers.',
          gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          icon: '🌐'
        },
        {
          id: 5,
          title: 'Tesla Techathon',
          description: 'Innovate with AI, IoT, and automation challenges.',
          gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          icon: '⚡'
        },
        {
          id: 6,
          title: 'Netflix Optimization Battle',
          description: 'Optimize algorithms for scale and performance.',
          gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          icon: '🎬'
        }
      ]
    },
    'Labs': {
      title: 'Labs',
      subtitle: 'Experiment, build, and test your coding ideas in guided environments.',
      cards: [
        {
          id: 1,
          title: 'AI Playground',
          description: 'Build neural networks and explore ML concepts hands-on.',
          gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
          icon: '🤖'
        },
        {
          id: 2,
          title: 'WebLab',
          description: 'Develop front-end and back-end projects interactively.',
          gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          icon: '🌐'
        },
        {
          id: 3,
          title: 'DataViz Lab',
          description: 'Visualize data using Python and JavaScript.',
          gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
          icon: '📊'
        },
        {
          id: 4,
          title: 'DevOps Lab',
          description: 'Learn CI/CD, Docker, and Kubernetes by doing.',
          gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
          icon: '🔧'
        },
        {
          id: 5,
          title: 'Security Sandbox',
          description: 'Test vulnerabilities and learn ethical hacking safely.',
          gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
          icon: '🔒'
        },
        {
          id: 6,
          title: 'CloudLab',
          description: 'Deploy and scale cloud apps in AWS and Azure environments.',
          gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
          icon: '☁️'
        }
      ]
    },
    'Practice Playground': {
      title: 'Practice Playground',
      subtitle: 'Hone your skills daily with personalized practice sessions.',
      cards: [
        {
          id: 1,
          title: 'Daily Coding Dose',
          description: 'New coding problems every day.',
          gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          icon: '📅'
        },
        {
          id: 2,
          title: 'Algorithm Arena',
          description: 'Solve structured DSA questions.',
          gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          icon: '⚔️'
        },
        {
          id: 3,
          title: 'Frontend Forge',
          description: 'Build UI challenges with HTML, CSS, and React.',
          gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          icon: '🎨'
        },
        {
          id: 4,
          title: 'Backend Battles',
          description: 'Design scalable APIs with Node.js or Django.',
          gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
          icon: '⚙️'
        },
        {
          id: 5,
          title: 'SQL Playground',
          description: 'Master database queries with real examples.',
          gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          icon: '🗃️'
        },
        {
          id: 6,
          title: 'Bug Fix Blitz',
          description: 'Debug broken code snippets to learn fast.',
          gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
          icon: '🐛'
        }
      ]
    }
  };

  const userInitials = getUserInitials(user);

  const handleMenuClick = (menuName, path) => {
    setActiveMenuItem(menuName);
    if (path !== '/practice') {
      window.location.href = path;
    }
  };

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    
    // Smooth scroll to section
    const tab = tabs.find(t => t.id === tabId);
    if (tab && tab.ref.current) {
      tab.ref.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  const handleCardOpen = (cardId, sectionTitle) => {
    console.log(`Opening card ${cardId} from ${sectionTitle}`);
    // Add card opening logic
  };

  const renderSection = (sectionKey, ref) => {
    const section = sectionsData[sectionKey];
    return (
      <section key={sectionKey} ref={ref} className="practice-coding-section">
        <div className="practice-coding-section-header">
          <div className="practice-coding-section-info">
            <h2 className="practice-coding-section-title">{section.title}</h2>
            <p className="practice-coding-section-subtitle">{section.subtitle}</p>
          </div>
          <div className="practice-coding-nav-buttons">
            <button className="practice-coding-nav-btn practice-coding-prev-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15,18 9,12 15,6"/>
              </svg>
            </button>
            <button className="practice-coding-nav-btn practice-coding-next-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9,18 15,12 9,6"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="practice-coding-cards-grid">
          {section.cards.map((card) => (
            <div key={card.id} className="practice-coding-card">
              <div 
                className="practice-coding-card-border" 
                style={{ background: card.gradient }}
              ></div>
              <div className="practice-coding-card-content">
                <div className="practice-coding-card-icon">
                  {card.icon}
                </div>
                <h3 className="practice-coding-card-title">{card.title}</h3>
                <p className="practice-coding-card-description">{card.description}</p>
                <button 
                  className="practice-coding-card-btn"
                  onClick={() => handleCardOpen(card.id, section.title)}
                >
                  Open
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9,18 15,12 9,6"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="practice-coding-container">
      {/* Sticky Left Sidebar */}
      <aside className={`practice-coding-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="practice-coding-sidebar-header">
          <div className="practice-coding-sidebar-logo">
            <img src={SepnotyLogo} alt="Sepnoty" className="practice-coding-logo-img" />
            {!sidebarCollapsed && <span className="practice-coding-logo-text">SEPNOTY</span>}
          </div>
          <button 
            className="practice-coding-sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Search Bar */}
        {!sidebarCollapsed && (
          <div className="practice-coding-search-container">
            <div className="practice-coding-search-wrapper">
              <svg className="practice-coding-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder='Search for "Arrays"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="practice-coding-search-input"
              />
            </div>
          </div>
        )}

        <nav className="practice-coding-sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`practice-coding-nav-item ${activeMenuItem === item.name ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.name, item.path)}
            >
              <span className="practice-coding-nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="practice-coding-nav-text">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* User Profile at bottom */}
        <div className="practice-coding-sidebar-user">
          <div className="practice-coding-user-avatar">
            <span>{userInitials}</span>
          </div>
          {!sidebarCollapsed && (
            <div className="practice-coding-user-info">
              <span className="practice-coding-user-name">{user.name}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content - Full Width */}
      <main className="practice-coding-main">
        <div className="practice-coding-content">
          {/* Category Tabs */}
          <div className="practice-coding-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`practice-coding-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => handleTabClick(tab.id)}
              >
                <span className="practice-coding-tab-icon">{tab.icon}</span>
                <span className="practice-coding-tab-label">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content Sections */}
          <div className="practice-coding-sections">
            {renderSection('Contests', contestsRef)}
            {renderSection('Company Wise Challen...', companyRef)}
            {renderSection('Labs', labsRef)}
            {renderSection('Practice Playground', playgroundRef)}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PracticeCoding;
