const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

// Create Review
router.post('/create', async (req, res) => {
  const { booking, user, guide, rating, comment } = req.body;
  try {
    const review = new Review({ booking, user, guide, rating, comment });
    await review.save();
    res.json(review);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Get Reviews for Guide
router.get('/guide/:guideId', async (req, res) => {
  try {
    const reviews = await Review.find({ guide: req.params.guideId }).populate('user');
    res.json(reviews);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;
