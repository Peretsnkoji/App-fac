const reportService = require("../services/reportService");

function getDashboard(req, res) {
  try {
    res.json(reportService.getDashboard(req.user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { getDashboard };