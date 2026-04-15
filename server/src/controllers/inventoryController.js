const inventoryService = require("../services/inventoryService");
const { ok } = require("../utils/http");

async function getInventory(req, res) {
  const data = await inventoryService.listProducts(req.query);
  res.json(ok(data));
}

async function createInventoryItem(req, res) {
  const data = await inventoryService.addProduct(req.body);
  res.status(201).json(ok(data, "Product created"));
}

async function patchInventoryStock(req, res) {
  const data = await inventoryService.updateStock(req.params.id, req.body.stock);
  res.json(ok(data, "Stock updated"));
}

module.exports = {
  getInventory,
  createInventoryItem,
  patchInventoryStock
};
