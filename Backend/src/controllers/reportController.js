const reportService = require("../services/reportService");

function daily(req, res) {
  try {
    res.json(reportService.getDailyReport(req.user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { daily };