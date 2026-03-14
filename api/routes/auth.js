import express from 'express';
import { User, Profile } from '../models/associations.js';

const router = express.Router();

// Mock OTP generation (In production, use Twilio, Africa's Talking, etc.)
const generateOTP = () => Math.floor(1000 + Math.random() * 9000).toString();

// In-memory store for OTPs (In production, use Redis)
const otpStore = new Map();

// @route   POST /api/auth/request-otp
// @desc    Request an OTP for login or signup
router.post('/request-otp', async (req, res) => {
  try {
    const { phone } = req.body;
    
    if (!phone) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    const otp = generateOTP();
    otpStore.set(phone, otp);
    
    // Simulate sending SMS
    console.log(`[MOCK SMS] Sending OTP ${otp} to ${phone}`);

    res.json({ message: 'OTP sent successfully', mock_otp: otp }); // Returning mock_otp for easy MVP testing
  } catch (error) {
    console.error('OTP Request Error:', error);
    res.status(500).json({ error: 'Failed to request OTP' });
  }
});

// @route   POST /api/auth/verify-otp
// @desc    Verify OTP and return user (create if new)
router.post('/verify-otp', async (req, res) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({ error: 'Phone and OTP are required' });
    }

    const storedOtp = otpStore.get(phone);

    if (storedOtp !== otp) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // OTP is valid, clear it
    otpStore.delete(phone);

    // Find or create user
    let [user, created] = await User.findOrCreate({
      where: { phone },
      defaults: {
        authProvider: 'phone'
      }
    });

    let profile = null;
    if (!created) {
      profile = await Profile.findOne({ where: { userId: user.id } });
    }

    // In a real app, generate a JWT here
    const token = `mock-jwt-token-${user.id}`;

    res.json({
      message: 'Authentication successful',
      token,
      user,
      profile,
      isNewUser: created
    });

  } catch (error) {
    console.error('OTP Verify Error:', error);
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
});

export default router;
