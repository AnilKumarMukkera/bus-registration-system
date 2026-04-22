const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  bookSeat,
  cancelBooking,
  getUserBookings
} = require("../controllers/bookingController");

router.post("/book", auth, bookSeat);
router.post("/cancel", auth, cancelBooking);
router.get("/my-bookings", auth, getUserBookings);

module.exports = router;