const express = require("express");
const controller = require("../controllers/userController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();
router.get("/", authenticate, authorize("admin", "manager"), controller.getAll);
router.post("/", authenticate, authorize("admin", "manager"), controller.create);

module.exports = router;