const outletService = require("../services/outletService");

function getAll(req, res) {
  try {
    res.json(outletService.getAll(req.user.organization_id));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

function create(req, res) {
  try {
    res.json(outletService.create(req.user.organization_id, req.body));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getAll, create };