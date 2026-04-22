const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: String,
  busId: String,
  seatNumber: Number,
  status: { type: String, default: "BOOKED" },
  bookingDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);