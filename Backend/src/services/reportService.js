const { db } = require("../config/db");

function getDashboard(user) {
  const outletId = user.outlet_id;

  const productsCount = db.prepare("SELECT COUNT(*) AS total FROM products WHERE outlet_id = ? AND is_active = 1").get(outletId).total;
  const clientsCount = db.prepare("SELECT COUNT(*) AS total FROM clients WHERE outlet_id = ?").get(outletId).total;
  const salesCount = db.prepare("SELECT COUNT(*) AS total FROM sales WHERE outlet_id = ?").get(outletId).total;
  const stockValue = db.prepare("SELECT COALESCE(SUM(price * stock), 0) AS total FROM products WHERE outlet_id = ? AND is_active = 1").get(outletId).total;

  return { productsCount, clientsCount, salesCount, stockValue };
}

function getDailyReport(user) {
  return db.prepare(`
    SELECT COUNT(*) AS count, COALESCE(SUM(total), 0) AS total
    FROM sales
    WHERE outlet_id = ? AND date(created_at) = date('now')
  `).get(user.outlet_id);
}

module.exports = { getDashboard, getDailyReport };