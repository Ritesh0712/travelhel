const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  profilePhoto: String,
  role: { type: String, enum: ['traveller', 'guide', 'admin'] },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
