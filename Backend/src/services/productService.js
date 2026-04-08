const { db } = require("../config/db");

function getAll(outletId, search = "") {
  return db.prepare(`
    SELECT * FROM products
    WHERE outlet_id = ? AND is_active = 1 AND name LIKE ?
    ORDER BY id DESC
  `).all(outletId, `%${search}%`);
}

function create(outletId, data) {
  const { sku, name, category, price, stock, tax_rate } = data;

  if (!name || price === undefined || stock === undefined) {
    throw new Error("Champs produit obligatoires");
  }

  const result = db.prepare(`
    INSERT INTO products (outlet_id, sku, name, category, price, stock, tax_rate, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `).run(
    outletId,
    sku || null,
    name,
    category || null,
    price,
    stock,
    tax_rate ?? 16
  );

  return db.prepare("SELECT * FROM products WHERE id = ?").get(result.lastInsertRowid);
}

function update(outletId, id, data) {
  const found = db.prepare("SELECT * FROM products WHERE id = ? AND outlet_id = ?").get(id, outletId);
  if (!found) throw new Error("Produit introuvable");

  db.prepare(`
    UPDATE products
    SET sku = ?, name = ?, category = ?, price = ?, stock = ?, tax_rate = ?, updated_at = datetime('now')
    WHERE id = ? AND outlet_id = ?
  `).run(
    data.sku || null,
    data.name,
    data.category || null,
    data.price,
    data.stock,
    data.tax_rate ?? 16,
    id,
    outletId
  );

  return db.prepare("SELECT * FROM products WHERE id = ?").get(id);
}

function remove(outletId, id) {
  const found = db.prepare("SELECT * FROM products WHERE id = ? AND outlet_id = ?").get(id, outletId);
  if (!found) throw new Error("Produit introuvable");

  db.prepare("UPDATE products SET is_active = 0 WHERE id = ? AND outlet_id = ?").run(id, outletId);
  return { message: "Produit supprimé" };
}

module.exports = { getAll, create, update, remove };