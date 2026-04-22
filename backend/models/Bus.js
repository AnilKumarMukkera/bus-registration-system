const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  name: String,
  source: String,
  destination: String,
  fare: Number,
  totalSeats: Number,
  bookedSeats: [Number]
});

module.exports = mongoose.model("Bus", busSchema);