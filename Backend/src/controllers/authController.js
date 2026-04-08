const authService = require("../services/authService");

function login(req, res) {
  try {
    res.json(authService.login(req.body.username, req.body.password));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { login };