import React, { useState } from 'react';
import './Login.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Demo credentials for testing
  const demoCredentials = {
    email: 'student@sepnoty.com',
    password: '123456'
  };

  const handleLogin = async () => {
    // Basic validation
    if (!email) {
      setMessage('Please enter your email');
      return;
    }

    if (!password) {
      setMessage('Please enter your password');
      return;
    }

    setIsLoading(true);
    setMessage('');

    // Simulate loading delay for better UX
    setTimeout(() => {
      // Simple authentication check (for demo purposes)
      if (email === demoCredentials.email && password === demoCredentials.password) {
        // Store user data for dashboard
        const userData = {
          email: email,
          name: 'Jogarao Kappa', // You can extract from email or use full name
          loginTime: new Date().toISOString()
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        
        setMessage('Login successful! Redirecting...');
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1000);
      } else {
        setMessage('Invalid email or password. Try: student@sepnoty.com / 123456');
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  const handleCreateAccountClick = () => {
    alert('Signup feature coming soon! Please use demo login for now.');
  };

  const handleQuickLogin = () => {
    setEmail(demoCredentials.email);
    setPassword(demoCredentials.password);
    setMessage('Demo credentials loaded! Click Login to continue.');
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="logo">
          <img src={SepnotyLogo} alt="Sepnoty Logo" className="logo-image" />
          <span className="logo-text">Sepnoty</span>
        </div>

        <h1>Welcome back!</h1>
        <p>Login to continue learning</p>

        {/* Demo credentials helper */}
        <div className="demo-hint">
          <small>
            <strong>Demo Login:</strong> student@sepnoty.com / 123456
            <br />
            <button className="quick-demo-btn" onClick={handleQuickLogin}>
              Quick Demo Login
            </button>
          </small>
        </div>

        {message && (
          <div className={`message ${message.toLowerCase().includes('success') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <div className="input-box">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          />
        </div>

        <div className="input-box">
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          />
        </div>

        <button
          className="otp-btn"
          onClick={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>

        <p className="signup-text">
          New Register? <span className="signup-link" onClick={handleCreateAccountClick}>Create Account</span>
        </p>

        <div className="features-hint">
          <small>✨ After login: Dashboard, Assessments, Profile Management & More!</small>
        </div>
      </div>
    </div>
  );
};

export default Login;
