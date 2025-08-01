const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  id: { type: Number, unique: true, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userEmail: { type: String, required: true },
  userName: { type: String, required: true },
  itemType: { 
    type: String, 
    enum: ['destination', 'tour', 'booking'], 
    required: true 
  },
  itemId: { type: Number, required: true }, // destination ID, tour ID, etc.
  itemName: { type: String, required: true }, // destination/tour name for easy reference
  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  title: { type: String, required: true },
  comment: { type: String, required: true },
  isVerified: { type: Boolean, default: false }, // verified purchase/visit
  helpful: { type: Number, default: 0 }, // helpful votes from other users
  photos: [{ type: String }], // review photos
  visitDate: Date, // when they visited
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'approved'
  },
  adminResponse: {
    message: String,
    responder: String,
    date: Date
  }
}, { timestamps: true });

// Auto-generate review ID
reviewSchema.pre('save', async function(next) {
  if (!this.id) {
    try {
      const lastReview = await mongoose.model('Review').findOne({}, {}, { sort: { 'id': -1 } });
      this.id = lastReview ? lastReview.id + 1 : 1;
    } catch (error) {
      console.error('Error generating review ID:', error);
      this.id = Math.floor(Math.random() * 1000000) + 1; // Fallback random ID
    }
  }
  next();
});

module.exports = mongoose.model('Review', reviewSchema);
