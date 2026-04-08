const service = require("../services/organizationService");

function getCurrent(req, res) {
  try {
    res.json(service.getCurrent(req.user.organization_id));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

function updateCurrent(req, res) {
  try {
    res.json(service.updateCurrent(req.user.organization_id, req.body));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getCurrent, updateCurrent };