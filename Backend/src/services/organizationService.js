const { db } = require("../config/db");

function getCurrent(organizationId) {
  return db.prepare("SELECT * FROM organizations WHERE id = ?").get(organizationId);
}

function updateCurrent(organizationId, data) {
  const existing = getCurrent(organizationId);
  if (!existing) throw new Error("Organisation introuvable");

  db.prepare(`
    UPDATE organizations
    SET name = ?, nif = ?, rccm = ?, address = ?, phone = ?, email = ?
    WHERE id = ?
  `).run(
    data.name,
    data.nif || "",
    data.rccm || "",
    data.address || "",
    data.phone || "",
    data.email || "",
    organizationId
  );

  return getCurrent(organizationId);
}

module.exports = { getCurrent, updateCurrent };