const mongoose = require('mongoose');

const guideProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  bio: String,
  expertise: String,
  city: String,
  pricing: Number,
  availableSlots: [String],
  image: String,
  ratings: Number,
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }]
}, { timestamps: true });

module.exports = mongoose.model('GuideProfile', guideProfileSchema);
