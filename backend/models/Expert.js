// Expert Model 
const mongoose = require('mongoose');

const expertSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  experience: { type: Number, required: true }, // in years
  rating: { type: Number, default: 0 },
  // Structure will look like: { "2026-05-10": ["10:00 AM", "11:00 AM", "02:00 PM"] }
  availableSlots: { type: Map, of: [String], default: {} } 
});

module.exports = mongoose.model('Expert', expertSchema);