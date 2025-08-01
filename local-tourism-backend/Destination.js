const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: String,
  rating: Number,
  comment: String,
  date: { type: Date, default: Date.now }
});

const destinationSchema = new mongoose.Schema({
  id: Number,
  name: String,
  image: String,
  days: String,
  price: String,
  location: String,
  pere: String, // description
  activity: String, // e.g. "Boating", "City Tour", etc.
  tripType: String, // e.g. "Luxury", "Premium", "Standard"
  reviews: [reviewSchema]
}, {
  timestamps: true // Add creation/update timestamps
});

module.exports = mongoose.model('Destination', destinationSchema);