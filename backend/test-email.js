// backend/test-email.js
const nodemailer = require('nodemailer');
require('dotenv').config();

const testEmail = async () => {
  try {
    console.log('📧 Testing email with credentials:');
    console.log('Email:', process.env.EMAIL_USER);
    console.log('Password length:', process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 'Not set');

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Verify connection
    await transporter.verify();
    console.log('✅ SMTP connection verified!');

    // Send test email
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: '🧪 Test Email from Sepnoty',
      text: 'This is a test email. If you receive this, your setup is working!'
    });

    console.log('✅ Test email sent:', info.messageId);
    console.log('🎉 Email setup is working correctly!');

  } catch (error) {
    console.error('❌ Email test failed:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('🔑 Authentication failed. Check your credentials:');
      console.log('1. Make sure 2-Factor Authentication is enabled');
      console.log('2. Generate a new App Password');
      console.log('3. Use the App Password, not your regular password');
    }
  }
};

testEmail();
