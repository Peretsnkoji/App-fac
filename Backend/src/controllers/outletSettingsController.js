const service = require("../services/outletSettingsService");

function get(req, res) {
  res.json(service.getSettings(req.user.outlet_id));
}

function update(req, res) {
  res.json(service.updateSettings(req.user.outlet_id, req.body));
}

module.exports = { get, update };