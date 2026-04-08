const express = require("express");
const controller = require("../controllers/clientController");
const { authenticate } = require("../middleware/authMiddleware");

const router = express.Router();
router.get("/", authenticate, controller.getAll);
router.post("/", authenticate, controller.create);

module.exports = router;