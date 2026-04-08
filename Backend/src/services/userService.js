const { db } = require("../config/db");
const bcrypt = require("bcryptjs");

function getAll(user) {
  return db.prepare(`
    SELECT id, username, role, organization_id, outlet_id, created_at
    FROM users
    WHERE organization_id = ?
    ORDER BY id DESC
  `).all(user.organization_id);
}

function create(user, data) {
  if (!data.username || !data.password) {
    throw new Error("Nom utilisateur et mot de passe obligatoires");
  }

  const existing = db.prepare("SELECT * FROM users WHERE username = ?").get(data.username);
  if (existing) throw new Error("Nom utilisateur déjà utilisé");

  const password = bcrypt.hashSync(data.password, 10);

  db.prepare(`
    INSERT INTO users (organization_id, outlet_id, username, password, role)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    user.organization_id,
    data.outlet_id || user.outlet_id,
    data.username,
    password,
    data.role || "cashier"
  );

  return { message: "Utilisateur créé" };
}

module.exports = { getAll, create };