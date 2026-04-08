const express = require("express");
const controller = require("../controllers/saleController");
const { authenticate } = require("../middleware/authMiddleware");

const router = express.Router();
router.get("/", authenticate, controller.getAll);
router.post("/", authenticate, controller.create);
router.post("/sync", authenticate, controller.sync);

module.exports = router;