const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Store OTPs temporarily
const otpStore = new Map();

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Sepnoty OTP Server Running!',
    status: 'Demo Mode - No email needed'
  });
});

// Send OTP Route - DEMO VERSION
app.post('/api/send-otp', async (req, res) => {
  try {
    const { email } = req.body;
    console.log('📧 OTP Request for:', email);

    if (!email) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email is required' 
      });
    }

    // Generate OTP
    const otp = generateOTP();
    
    // Store OTP with 5 minute expiry
    otpStore.set(email, {
      otp: otp,
      expires: Date.now() + 5 * 60 * 1000
    });

    // DEMO MODE - Show in console
    console.log(`🎯 OTP for ${email}: ${otp}`);
    console.log(`⏰ Valid for 5 minutes`);

    // Simulate sending delay
    setTimeout(() => {
      res.json({
        success: true,
        message: `OTP sent successfully! Your OTP is: ${otp}`
      });
    }, 1000);

  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Verify OTP Route
app.post('/api/verify-otp', (req, res) => {
  try {
    const { email, otp } = req.body;
    console.log('🔍 Verifying:', email, 'OTP:', otp);

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Email and OTP required'
      });
    }

    const stored = otpStore.get(email);

    if (!stored) {
      return res.status(400).json({
        success: false,
        message: 'OTP not found. Request new OTP.'
      });
    }

    if (Date.now() > stored.expires) {
      otpStore.delete(email);
      return res.status(400).json({
        success: false,
        message: 'OTP expired. Request new OTP.'
      });
    }

    if (stored.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP. Try again.'
      });
    }

    // Success
    otpStore.delete(email);
    console.log('✅ Login successful for:', email);
    
    res.json({
      success: true,
      message: 'Login successful!'
    });

  } catch (error) {
    console.error('❌ Verify error:', error);
    res.status(500).json({
      success: false,
      message: 'Verification failed'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`🎯 Demo Mode: OTPs shown in console`);
  console.log(`📱 Ready for login testing!`);
});
