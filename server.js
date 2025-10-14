const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000; // ✅ Dynamic port for Render

// ✅ Middleware
app.use(cors({
  origin: '*', // allow Netlify frontend to connect
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// ✅ In-memory OTP store
const otpStore = new Map();

// ✅ Helper function: Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// ✅ Root route (test)
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Sepnoty OTP Server Running on Render!',
    status: 'Demo Mode - No email needed'
  });
});

// ✅ Send OTP Route (Demo Mode)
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
    
    // Store OTP with 5-minute expiry
    otpStore.set(email, {
      otp: otp,
      expires: Date.now() + 5 * 60 * 1000
    });

    // Log OTP (demo only)
    console.log(`🎯 OTP for ${email}: ${otp}`);
    console.log(`⏰ Valid for 5 minutes`);

    // Simulate sending delay
    setTimeout(() => {
      res.json({
        success: true,
        message: `OTP sent successfully! (Demo Mode) Your OTP is: ${otp}`
      });
    }, 1000);

  } catch (error) {
    console.error('❌ Error sending OTP:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// ✅ Verify OTP Route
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
    console.error('❌ Verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Verification failed'
    });
  }
});

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`🌍 Health check: http://localhost:${PORT}/`);
  console.log(`📱 Demo mode active – OTPs will appear in console`);
});
