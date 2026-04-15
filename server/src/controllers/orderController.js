const orderService = require("../services/orderService");
const { ORDER_SOURCE } = require("@shuubh/shared");
const { ok } = require("../utils/http");

async function createOrder(req, res) {
  const source = req.body.source || ORDER_SOURCE.MANUAL;
  const order = await orderService.createOrder(req.body, source);
  res.status(201).json(ok(order, "Order created"));
}

async function getOrders(req, res) {
  const orders = await orderService.listOrders(req.query);
  res.json(ok(orders));
}

async function patchOrder(req, res) {
  const order = await orderService.updateOrderStatus(req.params.id, req.body.status);
  res.json(ok(order, "Order status updated"));
}

module.exports = {
  createOrder,
  getOrders,
  patchOrder
};
