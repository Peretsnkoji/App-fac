const { db } = require("../config/db");

function getAll(outletId) {
  return db.prepare(`
    SELECT * FROM clients
    WHERE outlet_id = ?
    ORDER BY id DESC
  `).all(outletId);
}

function create(outletId, data) {
  const { name, phone, address, nif } = data;
  if (!name) throw new Error("Nom du client obligatoire");

  const result = db.prepare(`
    INSERT INTO clients (outlet_id, name, phone, address, nif, created_at)
    VALUES (?, ?, ?, ?, ?, datetime('now'))
  `).run(outletId, name, phone || "", address || "", nif || "");

  return db.prepare("SELECT * FROM clients WHERE id = ?").get(result.lastInsertRowid);
}

module.exports = { getAll, create };