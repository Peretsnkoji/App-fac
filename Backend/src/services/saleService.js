const { db } = require("../config/db");
const {
  getOutletDGISettings,
  mapSaleToDGIPayload,
  sendInvoiceToDGI
} = require("./dgiService");

async function createSale(user, payload) {
  const { items, client_id } = payload;
  const outletId = user.outlet_id;

  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Aucun article dans la vente");
  }

  let subtotal = 0;
  let taxTotal = 0;

  for (const item of items) {
    const product = db.prepare(`
      SELECT * FROM products WHERE id = ? AND outlet_id = ? AND is_active = 1
    `).get(item.product_id, outletId);

    if (!product) throw new Error(`Produit ${item.product_id} introuvable`);
    if (product.stock < item.quantity) throw new Error(`Stock insuffisant pour ${product.name}`);

    const lineSubtotal = product.price * item.quantity;
    const lineTax = lineSubtotal * ((product.tax_rate ?? 16) / 100);
    subtotal += lineSubtotal;
    taxTotal += lineTax;
  }

  const total = subtotal + taxTotal;

  const insertSale = db.prepare(`
    INSERT INTO sales (
      outlet_id, user_id, client_id, subtotal, tax_total, total, currency, status,
      dgi_status, synced_to_dgi, created_at
    )
    VALUES (?, ?, ?, ?, ?, ?, 'CDF', 'completed', 'pending', 0, datetime('now'))
  `);

  const insertItem = db.prepare(`
    INSERT INTO sale_items (
      sale_id, product_id, product_name, quantity, unit_price, tax_rate,
      line_subtotal, line_tax, line_total
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const updateStock = db.prepare(`
    UPDATE products SET stock = stock - ?, updated_at = datetime('now')
    WHERE id = ? AND outlet_id = ?
  `);

  const trx = db.transaction(() => {
    const saleResult = insertSale.run(outletId, user.id, client_id || null, subtotal, taxTotal, total);
    const saleId = saleResult.lastInsertRowid;

    for (const item of items) {
      const product = db.prepare(`
        SELECT * FROM products WHERE id = ? AND outlet_id = ?
      `).get(item.product_id, outletId);

      const lineSubtotal = product.price * item.quantity;
      const lineTax = lineSubtotal * ((product.tax_rate ?? 16) / 100);
      const lineTotal = lineSubtotal + lineTax;

      insertItem.run(
        saleId,
        product.id,
        product.name,
        item.quantity,
        product.price,
        product.tax_rate ?? 16,
        lineSubtotal,
        lineTax,
        lineTotal
      );

      updateStock.run(item.quantity, product.id, outletId);
    }

    return saleId;
  });

  const saleId = trx();

  const sale = db.prepare("SELECT * FROM sales WHERE id = ?").get(saleId);
  const saleItems = db.prepare("SELECT * FROM sale_items WHERE sale_id = ?").all(saleId);
  const organization = db.prepare("SELECT * FROM organizations WHERE id = ?").get(user.organization_id);
  const client = client_id
    ? db.prepare("SELECT * FROM clients WHERE id = ? AND outlet_id = ?").get(client_id, outletId)
    : null;

  const settings = getOutletDGISettings(outletId);

  const dgiPayload = mapSaleToDGIPayload({
    sale,
    items: saleItems,
    organization,
    settings,
    client
  });

  const dgiResult = await sendInvoiceToDGI(dgiPayload, settings);

  db.prepare(`
    UPDATE sales
    SET dgi_status = ?, dgi_invoice_number = ?, dgi_qr_code = ?,
        dgi_verification_code = ?, dgi_device_id = ?, dgi_raw_response = ?,
        synced_to_dgi = ?
    WHERE id = ?
  `).run(
    dgiResult.status || "pending",
    dgiResult.invoice_number || null,
    dgiResult.qr_code || null,
    dgiResult.verification_code || null,
    settings?.device_id || null,
    dgiResult.raw_response || null,
    dgiResult.success ? 1 : 0,
    saleId
  );

  return db.prepare("SELECT * FROM sales WHERE id = ?").get(saleId);
}

function getAllSales(user) {
  const sales = db.prepare(`
    SELECT sales.*, clients.name AS client_name
    FROM sales
    LEFT JOIN clients ON sales.client_id = clients.id
    WHERE sales.outlet_id = ?
    ORDER BY sales.id DESC
  `).all(user.outlet_id);

  return sales.map((sale) => {
    const items = db.prepare("SELECT * FROM sale_items WHERE sale_id = ?").all(sale.id);
    return { ...sale, items };
  });
}

async function syncOfflineSales(user, offlineSales) {
  if (!Array.isArray(offlineSales) || offlineSales.length === 0) {
    return { message: "Aucune donnée à synchroniser", synced: 0 };
  }

  let synced = 0;

  for (const sale of offlineSales) {
    try {
      await createSale(user, sale);
      synced++;
    } catch (error) {
    }
  }

  return { message: "Synchronisation terminée", synced };
}

module.exports = { createSale, getAllSales, syncOfflineSales };