const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  ticketId: { type: String, unique: true }, // Auto-generated support ticket ID
  userEmail: { type: String, required: true },
  userName: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Booking Issue', 'Payment Problem', 'General Inquiry', 'Technical Support', 'Complaint', 'Feedback'],
    required: true 
  },
  priority: { 
    type: String, 
    enum: ['Low', 'Medium', 'High', 'Urgent'], 
    default: 'Medium' 
  },
  status: { 
    type: String, 
    enum: ['Open', 'In Progress', 'Resolved', 'Closed'], 
    default: 'Open' 
  },
  assignedTo: String, // Admin/staff member handling the case
  responses: [{
    responder: String, // Admin name
    message: String,
    timestamp: { type: Date, default: Date.now },
    isAdminResponse: { type: Boolean, default: false }
  }],
  relatedBookingId: String, // If related to a specific booking
  attachments: [String], // File URLs for screenshots, documents
  resolvedAt: Date,
  resolvedBy: String
}, { timestamps: true });

// Auto-generate ticket ID
messageSchema.pre('save', function(next) {
  if (!this.ticketId) {
    this.ticketId = 'TK' + Date.now() + Math.floor(Math.random() * 1000);
  }
  next();
});

module.exports = mongoose.model('Message', messageSchema);
