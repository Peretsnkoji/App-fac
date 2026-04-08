const express = require("express");
const controller = require("../controllers/outletSettingsController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();
router.get("/", authenticate, controller.get);
router.put("/", authenticate, authorize("admin", "manager"), controller.update);

module.exports = router;