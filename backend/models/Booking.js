// Booking Model 
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  expert: { type: mongoose.Schema.Types.ObjectId, ref: 'Expert', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  timeSlot: { type: String, required: true },
  notes: { type: String },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Completed'], default: 'Pending' }
}, { timestamps: true });

// ⚠ CRITICAL REQUIREMENT: Prevent Double Booking (Race Condition)
// This compound index forces MongoDB to reject any save attempt if a document 
// already exists with the exact same expert, date, and timeSlot combination.
bookingSchema.index({ expert: 1, date: 1, timeSlot: 1 }, { unique: true });

module.exports = mongoose.model('Booking', bookingSchema);