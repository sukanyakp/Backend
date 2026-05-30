import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    niche: {
      type: String,
      default: 'Tech & AI',
    },
    avatar: {
      type: String,
      default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    bio: {
      type: String,
      default: 'Digital storyteller mapping viral horizons.',
    },
    followersCount: {
      type: String,
      default: '12.4K',
    },
    preferredTones: {
      type: [String],
      default: ['Curious', 'Bold', 'Analytical'],
    },
    aiModelPreference: {
      type: String,
      enum: ['Gemini 2.5 Flash', 'Gemini 2.5 Pro', 'Gemini Ultra 1.0'],
      default: 'Gemini 2.5 Flash',
    },
    notificationsEnabled: {
      type: Boolean,
      default: true,
    },
    twoFactorEnabled: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Compare password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Encrypt password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);

export default User;
