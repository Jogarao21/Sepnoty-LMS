import React, { useState } from 'react';
import './Login.css';
import SepnotyLogo from '../assets/SepnotyLogo.jpg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isOTPSent, setIsOTPSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSendOTP = async () => {
    if (!email) {
      setMessage('Please enter your email');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      // UPDATED: Show OTP from backend in message (for demo mode)
      if (data.success) {
        setIsOTPSent(true);
        // Show the actual OTP in the message (for demo/server console mode)
        setMessage(
          data.message || 'OTP sent successfully! Check your email.'
        );
      } else {
        setMessage(data.message || 'Failed to send OTP');
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp) {
      setMessage('Please enter the OTP');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();

      if (data.success) {
        // UPDATED: Store user data for dashboard
        const userData = {
          email: email,
          name: email.split('@')[0], // Use email prefix as name
          loginTime: new Date().toISOString()
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        
        setMessage('Login successful!');
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1000);
      } else {
        setMessage(data.message || 'Invalid OTP');
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = () => {
    setIsOTPSent(false);
    setOtp('');
    setMessage('');
  };

  const handleCreateAccountClick = () => {
    window.location.href = '/signup';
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

        {message && (
          <div className={`message ${message.toLowerCase().includes('success') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        {!isOTPSent ? (
          <>
            <div className="input-box">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <button
              className="otp-btn"
              onClick={handleSendOTP}
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Send OTP'}
            </button>
          </>
        ) : (
          <>
            <div className="input-box">
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength="6"
                disabled={isLoading}
              />
            </div>

            <button
              className="otp-btn"
              onClick={handleVerifyOTP}
              disabled={isLoading}
            >
              {isLoading ? 'Verifying...' : 'Verify OTP'}
            </button>

            <button
              className="resend-btn"
              onClick={handleResendOTP}
              disabled={isLoading}
            >
              Resend OTP
            </button>
          </>
        )}

        <p className="signup-text">
          New Register? <span className="signup-link" onClick={handleCreateAccountClick}>Create Account</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
