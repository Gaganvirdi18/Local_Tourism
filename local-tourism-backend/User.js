const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  favorites: [{ 
    destinationId: { type: Number, required: true },
    addedAt: { type: Date, default: Date.now }
  }], // Store tour IDs with timestamp
  isAdmin: { type: Boolean, default: false }, // Add admin role
  status: { type: String, default: 'active' } // Add status field
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password method
userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);