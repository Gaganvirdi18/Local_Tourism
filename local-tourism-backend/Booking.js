const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, unique: true },
  tourId: Number,
  tourName: String,
  userName: String,
  userEmail: String,
  adults: Number,
  children: Number,
  total: Number,
  date: { type: Date, default: Date.now },
  status: { type: String, default: 'confirmed' }
});

// Pre-save middleware to generate booking ID
bookingSchema.pre('save', function(next) {
  if (!this.bookingId) {
    this.bookingId = 'BK' + Date.now() + Math.floor(Math.random() * 1000);
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);