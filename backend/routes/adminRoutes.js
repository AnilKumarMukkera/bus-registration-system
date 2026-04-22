const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const { addBus, getBuses } = require("../controllers/adminController");

router.post("/add-bus", auth, admin, addBus);
router.get("/buses", auth, admin, getBuses);

module.exports = router;