const express = require("express");
const controller = require("../controllers/organizationController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();
router.get("/current", authenticate, controller.getCurrent);
router.put("/current", authenticate, authorize("admin", "manager"), controller.updateCurrent);

module.exports = router;