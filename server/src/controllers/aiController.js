const aiService = require("../services/aiService");
const Product = require("../models/Product");
const { ok } = require("../utils/http");

async function predictDemand(req, res) {
  const products = await Product.find({});
  const predictions = aiService.predictDemand(products);
  res.json(ok(predictions));
}

async function autoReply(req, res) {
  const reply = aiService.autoReply(req.body || {});
  res.json(ok({ reply }));
}

async function supplierSuggestions(req, res) {
  const products = await Product.find({});
  const suggestions = aiService.supplierSuggestions(products);
  res.json(ok(suggestions));
}

module.exports = {
  predictDemand,
  autoReply,
  supplierSuggestions
};
