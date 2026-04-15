const Product = require("../models/Product");
const Order = require("../models/Order");

async function getDashboardMetrics() {
  const [products, orders] = await Promise.all([
    Product.find({}),
    Order.find({})
  ]);

  const lowStockCount = products.filter((p) => p.stock <= p.lowStockThreshold).length;
  const revenue = orders.reduce((acc, item) => acc + item.total, 0);

  return {
    revenue,
    totalOrders: orders.length,
    lowStockCount,
    recentOrders: orders.slice(-5).reverse()
  };
}

module.exports = { getDashboardMetrics };
