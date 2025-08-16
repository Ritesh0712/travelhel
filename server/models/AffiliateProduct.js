const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
  price: Number,
  affiliate_link: String,
  category: String,
}, { timestamps: true });

module.exports = mongoose.model('AffiliateProduct', productSchema);
