import React, { useState } from 'react';
import './Signup.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCreateAccount = async () => {
    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.email) {
      setMessage('Please fill all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setMessage('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      // Simulate account creation (you can add backend API call here)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setMessage('Account created successfully! Redirecting to login...');
      
      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (error) {
      setMessage('Failed to create account. Please try again.');
      console.error('Signup error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignInClick = () => {
    navigate('/login');
  };

  return (
    <div className="signup-page">
      <div className="signup-box">
        {/* Sepnoty Logo */}
        <div className="signup-logo">
          <img src={SepnotyLogo} alt="Sepnoty Logo" className="signup-logo-image" />
          <span className="signup-logo-text">Sepnoty</span>
        </div>

        {/* Title */}
        <h1 className="signup-title">Create Account!</h1>
        <p className="signup-subtitle">Join us to start learning</p>

        {/* Message */}
        {message && (
          <div className={`signup-message ${
            message.includes('success') ? 'success' : 'error'
          }`}>
            {message}
          </div>
        )}

        {/* Form Fields */}
        <div className="signup-form">
          {/* First Name */}
          <div className="signup-input-group">
            <div className="signup-input-wrapper">
              <div className="signup-input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <input
                type="text"
                name="firstName"
                placeholder="Enter your first name"
                value={formData.firstName}
                onChange={handleInputChange}
                disabled={isLoading}
                className="signup-input"
                required
              />
            </div>
          </div>

          {/* Last Name */}
          <div className="signup-input-group">
            <div className="signup-input-wrapper">
              <div className="signup-input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <input
                type="text"
                name="lastName"
                placeholder="Enter your last name"
                value={formData.lastName}
                onChange={handleInputChange}
                disabled={isLoading}
                className="signup-input"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="signup-input-group">
            <div className="signup-input-wrapper">
              <div className="signup-input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleInputChange}
                disabled={isLoading}
                className="signup-input"
                required
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="signup-input-group">
            <div className="signup-input-wrapper">
              <div className="signup-input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number (optional)"
                value={formData.phone}
                onChange={handleInputChange}
                disabled={isLoading}
                className="signup-input"
              />
            </div>
          </div>
        </div>

        {/* Create Account Button */}
        <button 
          className="signup-create-btn"
          onClick={handleCreateAccount}
          disabled={isLoading}
        >
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </button>

        {/* Sign In Link */}
        <p className="signup-signin-text">
          Already have an account? 
          <span 
            className="signup-signin-link" 
            onClick={handleSignInClick}
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
