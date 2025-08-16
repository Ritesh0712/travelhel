const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// Create Booking
router.post('/create', async (req, res) => {
  const { user, guide, date, time } = req.body;
  try {
    const booking = new Booking({ user, guide, date, time, status: 'Pending' });
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Get User Bookings
router.get('/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId }).populate('guide');
    res.json(bookings);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Get Guide Bookings
router.get('/guide/:guideId', async (req, res) => {
  try {
    const bookings = await Booking.find({ guide: req.params.guideId }).populate('user');
    res.json(bookings);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;
