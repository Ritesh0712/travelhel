const express = require('express');
const router = express.Router();
const Product = require('../models/AffiliateProduct');

// Get All Products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Add New Product (Admin)
router.post('/add', async (req, res) => {
  const { name, description, image, price, affiliate_link, category } = req.body;
  try {
    const product = new Product({ name, description, image, price, affiliate_link, category });
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;
