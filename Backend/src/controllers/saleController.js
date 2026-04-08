const saleService = require("../services/saleService");

async function getAll(req, res) {
  try {
    res.json(saleService.getAllSales(req.user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function create(req, res) {
  try {
    const result = await saleService.createSale(req.user, req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function sync(req, res) {
  try {
    const result = await saleService.syncOfflineSales(req.user, req.body.offlineSales);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = { getAll, create, sync };