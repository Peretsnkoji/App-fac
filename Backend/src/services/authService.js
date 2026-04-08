const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { db } = require("../config/db");
const { SECRET } = require("../middleware/authMiddleware");

function ensureAdminExists() {
  let org = db.prepare("SELECT * FROM organizations WHERE name = ?").get("Mon Entreprise Demo");

  if (!org) {
    const result = db.prepare(`
      INSERT INTO organizations (name, nif, rccm, address, phone, email)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      "Mon Entreprise Demo",
      "A0000001X",
      "CD/KIN/RCCM/0001",
      "Kinshasa",
      "000000000",
      "demo@example.com"
    );

    org = db.prepare("SELECT * FROM organizations WHERE id = ?").get(result.lastInsertRowid);
  }

  let outlet = db.prepare(`
    SELECT * FROM outlets WHERE organization_id = ? AND name = ?
  `).get(org.id, "Point de vente principal");

  if (!outlet) {
    const result = db.prepare(`
      INSERT INTO outlets (organization_id, name, outlet_type, address, phone)
      VALUES (?, ?, ?, ?, ?)
    `).run(org.id, "Point de vente principal", "boutique", "Kinshasa", "000000000");

    outlet = db.prepare("SELECT * FROM outlets WHERE id = ?").get(result.lastInsertRowid);

    db.prepare(`
      INSERT INTO outlet_dgi_settings (
        outlet_id, seller_name, seller_nif, seller_rccm, seller_address,
        environment, is_enabled, updated_at
      ) VALUES (?, '', '', '', '', 'sandbox', 0, datetime('now'))
    `).run(outlet.id);
  }

  const admin = db.prepare("SELECT * FROM users WHERE username = ?").get("admin");

  if (!admin) {
    const password = bcrypt.hashSync("1234", 10);
    db.prepare(`
      INSERT INTO users (organization_id, outlet_id, username, password, role)
      VALUES (?, ?, ?, ?, ?)
    `).run(org.id, outlet.id, "admin", password, "admin");
  }
}

function login(username, password) {
  const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username);

  if (!user) throw new Error("Utilisateur introuvable");

  const ok = bcrypt.compareSync(password, user.password);
  if (!ok) throw new Error("Mot de passe incorrect");

  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
      organization_id: user.organization_id,
      outlet_id: user.outlet_id
    },
    SECRET,
    { expiresIn: "1d" }
  );

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      organization_id: user.organization_id,
      outlet_id: user.outlet_id
    }
  };
}

module.exports = { ensureAdminExists, login };