import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Generate Token helper
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new creator
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res) => {
  const { fullName, email, password, niche } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email address' });
    }

    const user = await User.create({
      fullName,
      email,
      password,
      niche,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        niche: user.niche,
        avatar: user.avatar,
        bio: user.bio,
        followersCount: user.followersCount,
        preferredTones: user.preferredTones,
        aiModelPreference: user.aiModelPreference,
        notificationsEnabled: user.notificationsEnabled,
        twoFactorEnabled: user.twoFactorEnabled,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user registration parameters' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        niche: user.niche,
        avatar: user.avatar,
        bio: user.bio,
        followersCount: user.followersCount,
        preferredTones: user.preferredTones,
        aiModelPreference: user.aiModelPreference,
        notificationsEnabled: user.notificationsEnabled,
        twoFactorEnabled: user.twoFactorEnabled,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        niche: user.niche,
        avatar: user.avatar,
        bio: user.bio,
        followersCount: user.followersCount,
        preferredTones: user.preferredTones,
        aiModelPreference: user.aiModelPreference,
        notificationsEnabled: user.notificationsEnabled,
        twoFactorEnabled: user.twoFactorEnabled,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.fullName = req.body.fullName || user.fullName;
      user.niche = req.body.niche || user.niche;
      user.avatar = req.body.avatar || user.avatar;
      user.bio = req.body.bio || user.bio;
      user.followersCount = req.body.followersCount || user.followersCount;
      user.preferredTones = req.body.preferredTones || user.preferredTones;
      user.aiModelPreference = req.body.aiModelPreference || user.aiModelPreference;
      
      if (req.body.notificationsEnabled !== undefined) {
        user.notificationsEnabled = req.body.notificationsEnabled;
      }
      if (req.body.twoFactorEnabled !== undefined) {
        user.twoFactorEnabled = req.body.twoFactorEnabled;
      }

      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        niche: updatedUser.niche,
        avatar: updatedUser.avatar,
        bio: updatedUser.bio,
        followersCount: updatedUser.followersCount,
        preferredTones: updatedUser.preferredTones,
        aiModelPreference: updatedUser.aiModelPreference,
        notificationsEnabled: updatedUser.notificationsEnabled,
        twoFactorEnabled: updatedUser.twoFactorEnabled,
        token: generateToken(updatedUser._id),
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
