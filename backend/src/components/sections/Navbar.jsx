// components/sections/Navbar.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this import
import './Navbar.css';
// Import logo from assets folder
import SepnotyLogo from '../../assets/SepnotyLogo.jpg';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate(); // Add this hook

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSignIn = () => {
    // Use React Router navigation instead of window.location.href
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-left">
          <img src={SepnotyLogo} alt="Sepnoty Logo" className="nav-logo" />
          <span className="company-name">Sepnoty Technologies</span>
        </div>

        <div className="nav-right">
          <button className="signin-btn" onClick={handleSignIn}>
            <span className="signin-icon">→</span>
            Sign In
          </button>
          
          {/* Hamburger removed from mobile/tablet devices */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
