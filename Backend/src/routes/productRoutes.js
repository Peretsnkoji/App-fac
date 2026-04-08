const express = require("express");
const controller = require("../controllers/productController");
const { authenticate } = require("../middleware/authMiddleware");

const router = express.Router();
router.get("/", authenticate, controller.getAll);
router.post("/", authenticate, controller.create);
router.put("/:id", authenticate, controller.update);
router.delete("/:id", authenticate, controller.remove);

module.exports = router;