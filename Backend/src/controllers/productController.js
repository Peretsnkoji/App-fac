const productService = require("../services/productService");

function getAll(req, res) {
  try {
    res.json(productService.getAll(req.user.outlet_id, req.query.search || ""));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

function create(req, res) {
  try {
    res.json(productService.create(req.user.outlet_id, req.body));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

function update(req, res) {
  try {
    res.json(productService.update(req.user.outlet_id, req.params.id, req.body));
  } catch (error) {
    res.status(error.message === "Produit introuvable" ? 404 : 400).json({ message: error.message });
  }
}

function remove(req, res) {
  try {
    res.json(productService.remove(req.user.outlet_id, req.params.id));
  } catch (error) {
    res.status(error.message === "Produit introuvable" ? 404 : 400).json({ message: error.message });
  }
}

module.exports = { getAll, create, update, remove };