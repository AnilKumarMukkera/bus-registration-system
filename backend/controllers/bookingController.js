const Booking = require("../models/Booking");
const Bus = require("../models/Bus");
const User = require("../models/User");

exports.bookSeat = async (req, res) => {
  const { userId, busId, seatNumber } = req.body;
  const bus = await Bus.findById(busId);

  if (bus.bookedSeats.includes(seatNumber))
    return res.status(400).json("Seat already booked");

  bus.bookedSeats.push(seatNumber);
  await bus.save();

  await Booking.create({ userId, busId, seatNumber });
  res.json("Booking Successful");
};

exports.cancelBooking = async (req, res) => {
  const booking = await Booking.findById(req.body.bookingId);
  booking.status = "CANCELLED";
  await booking.save();

  const user = await User.findById(booking.userId);
  user.wallet += 500; // refund
  await user.save();

  res.json("Ticket Cancelled & Refund Successful");
};

exports.getUserBookings = async (req, res) => {
  const bookings = await Booking.find({ userId: req.user.id });
  res.json(bookings);
};