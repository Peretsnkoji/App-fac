const service = require("../services/userService");

function getAll(req, res) {
  try {
    res.json(service.getAll(req.user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

function create(req, res) {
  try {
    res.json(service.create(req.user, req.body));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getAll, create };