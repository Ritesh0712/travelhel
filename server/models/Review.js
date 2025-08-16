const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  guide: { type: mongoose.Schema.Types.ObjectId, ref: 'GuideProfile' },
  rating: Number,
  comment: String,
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
