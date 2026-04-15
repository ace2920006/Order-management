const Product = require("../models/Product");

async function listProducts(query = {}) {
  const filter = {};
  if (query.search) {
    filter.$or = [
      { name: { $regex: query.search, $options: "i" } },
      { sku: { $regex: query.search, $options: "i" } }
    ];
  }
  return Product.find(filter).sort({ createdAt: -1 });
}

async function addProduct(payload) {
  return Product.create(payload);
}

async function updateStock(productId, stock) {
  const updated = await Product.findByIdAndUpdate(
    productId,
    { stock },
    { new: true, runValidators: true }
  );
  if (!updated) {
    const err = new Error("Product not found");
    err.status = 404;
    throw err;
  }
  return updated;
}

module.exports = {
  listProducts,
  addProduct,
  updateStock
};
const Product = require("../models/Product");

async function listInventory(query = {}) {
  const filter = {};
  if (query.search) {
    filter.$or = [
      { name: { $regex: query.search, $options: "i" } },
      { sku: { $regex: query.search, $options: "i" } }
    ];
  }
  return Product.find(filter).sort({ createdAt: -1 });
}

async function addProduct(payload) {
  return Product.create(payload);
}

async function updateStock(productId, partial) {
  const updated = await Product.findByIdAndUpdate(productId, partial, { new: true });
  if (!updated) {
    const err = new Error("Product not found");
    err.status = 404;
    throw err;
  }
  return updated;
}

module.exports = { listInventory, addProduct, updateStock };
