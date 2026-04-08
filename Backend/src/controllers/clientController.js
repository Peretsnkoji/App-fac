const clientService = require("../services/clientService");

function getAll(req, res) {
  try {
    res.json(clientService.getAll(req.user.outlet_id));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

function create(req, res) {
  try {
    res.json(clientService.create(req.user.outlet_id, req.body));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getAll, create };