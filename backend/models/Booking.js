const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  destination: String,
  tripType: String,
  checkIn: Date,
  checkOut: Date,
  adults: Number,
  children: Number,
  budget: Number,
});

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
