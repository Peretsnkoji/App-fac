const { db } = require("../config/db");

function getOutletDGISettings(outletId) {
  return db.prepare(`
    SELECT * FROM outlet_dgi_settings
    WHERE outlet_id = ?
  `).get(outletId);
}

function mapSaleToDGIPayload({ sale, items, organization, settings, client }) {
  return {
    seller: {
      name: settings?.seller_name || organization.name,
      nif: settings?.seller_nif || organization.nif,
      rccm: settings?.seller_rccm || organization.rccm,
      address: settings?.seller_address || organization.address,
      device_id: settings?.device_id || null
    },
    buyer: {
      name: client?.name || "Client comptoir",
      nif: client?.nif || null,
      address: client?.address || null,
      phone: client?.phone || null
    },
    invoice: {
      local_sale_id: sale.id,
      date: sale.created_at,
      currency: sale.currency,
      subtotal: sale.subtotal,
      tax_total: sale.tax_total,
      total: sale.total
    },
    items: items.map((item) => ({
      product_id: item.product_id,
      designation: item.product_name,
      quantity: item.quantity,
      unit_price: item.unit_price,
      tax_rate: item.tax_rate,
      line_subtotal: item.line_subtotal,
      line_tax: item.line_tax,
      line_total: item.line_total
    }))
  };
}

async function sendInvoiceToDGI(payload, settings) {
  if (!settings || !settings.is_enabled) {
    return {
      success: false,
      status: "pending",
      message: "Configuration DGI absente ou désactivée"
    };
  }

  return {
    success: true,
    status: "approved",
    invoice_number: `DGI-DEMO-${Date.now()}`,
    qr_code: "QR-DEMO-CONTENT",
    verification_code: "AUTH-DEMO-123456",
    raw_response: JSON.stringify({ demo: true, payload })
  };
}

module.exports = {
  getOutletDGISettings,
  mapSaleToDGIPayload,
  sendInvoiceToDGI
};