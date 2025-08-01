const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
  name: String,
  location: String,
  activity: String, // e.g. "Boating"
  tripType: String, // e.g. "Premium"
  image: String,
  days: String
});

module.exports = mongoose.model('Tour', tourSchema);