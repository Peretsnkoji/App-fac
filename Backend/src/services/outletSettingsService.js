const { db } = require("../config/db");

function getSettings(outletId) {
  return db.prepare(`
    SELECT * FROM outlet_dgi_settings
    WHERE outlet_id = ?
  `).get(outletId);
}

function updateSettings(outletId, data) {
  db.prepare(`
    UPDATE outlet_dgi_settings
    SET
      seller_name = ?,
      seller_nif = ?,
      seller_rccm = ?,
      seller_address = ?,
      device_id = ?,
      api_base_url = ?,
      api_key = ?,
      api_secret = ?,
      client_id = ?,
      client_secret = ?,
      environment = ?,
      is_enabled = ?,
      updated_at = datetime('now')
    WHERE outlet_id = ?
  `).run(
    data.seller_name || "",
    data.seller_nif || "",
    data.seller_rccm || "",
    data.seller_address || "",
    data.device_id || "",
    data.api_base_url || "",
    data.api_key || "",
    data.api_secret || "",
    data.client_id || "",
    data.client_secret || "",
    data.environment || "sandbox",
    data.is_enabled ? 1 : 0,
    outletId
  );

  return getSettings(outletId);
}

module.exports = { getSettings, updateSettings };