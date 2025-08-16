const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  guide: { type: mongoose.Schema.Types.ObjectId, ref: 'GuideProfile' },
  date: Date,
  time: String,
  status: { type: String, enum: ['Pending', 'Confirmed', 'Completed'], default: 'Pending' },
  paymentStatus: String,
  callLink: String,
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);

router.post('/create', async (req, res) => {
  const { user, guide, date, time } = req.body;
  try {
    const callLink = `https://meet.jit.si/travhelp_${Date.now()}`;
    const booking = new Booking({
      user,
      guide,
      date,
      time,
      status: 'Pending',
      call_link: callLink
    });
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).send(err.message);
  }
});
