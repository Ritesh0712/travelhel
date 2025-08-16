const express = require('express');
const router = express.Router();
const GuideProfile = require('../models/GuideProfile');

// Create Guide Profile
router.post('/create', async (req, res) => {
  const { user, bio, expertise, city, pricing, availableSlots, image } = req.body;
  try {
    const guide = new GuideProfile({ user, bio, expertise, city, pricing, availableSlots, image });
    await guide.save();
    res.json(guide);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Get All Guides
router.get('/', async (req, res) => {
  try {
    const guides = await GuideProfile.find().populate('user reviews');
    res.json(guides);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Get Guide by ID
router.get('/:id', async (req, res) => {
  try {
    const guide = await GuideProfile.findById(req.params.id).populate('user reviews');
    res.json(guide);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;
