const { db } = require("../config/db");

function getAll(organizationId) {
  return db.prepare(`
    SELECT * FROM outlets
    WHERE organization_id = ? AND is_active = 1
    ORDER BY id DESC
  `).all(organizationId);
}

function create(organizationId, data) {
  const { name, outlet_type, address, phone } = data;
  if (!name || !outlet_type) {
    throw new Error("Nom du point de vente et type obligatoires");
  }

  const result = db.prepare(`
    INSERT INTO outlets (organization_id, name, outlet_type, address, phone)
    VALUES (?, ?, ?, ?, ?)
  `).run(organizationId, name, outlet_type, address || "", phone || "");

  const outletId = result.lastInsertRowid;

  db.prepare(`
    INSERT INTO outlet_dgi_settings (
      outlet_id, seller_name, seller_nif, seller_rccm, seller_address,
      environment, is_enabled, updated_at
    ) VALUES (?, '', '', '', '', 'sandbox', 0, datetime('now'))
  `).run(outletId);

  return db.prepare("SELECT * FROM outlets WHERE id = ?").get(outletId);
}

module.exports = { getAll, create };