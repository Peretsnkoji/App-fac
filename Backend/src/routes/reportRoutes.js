const express = require("express");
const controller = require("../controllers/reportController");
const { authenticate } = require("../middleware/authMiddleware");

const router = express.Router();
router.get("/daily", authenticate, controller.daily);

module.exports = router;