const jwt = require("jsonwebtoken");

const SECRET = "pos_secret_key_v7";

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token manquant" });
  }

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (error) {
    return res.status(403).json({ message: "Token invalide" });
  }
}

module.exports = { authenticate, SECRET };