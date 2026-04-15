const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { ORDER_SOURCE } = require("@shuubh/shared");

async function createOrder(payload, source = ORDER_SOURCE.MANUAL) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    let total = 0;
    for (const item of payload.items) {
      const product = await Product.findById(item.productId).session(session);
      if (!product) {
        const err = new Error(`Product missing: ${item.productId}`);
        err.status = 404;
        throw err;
      }
      if (product.stock < item.quantity) {
        const err = new Error(`Insufficient stock for ${product.sku}`);
        err.status = 400;
        throw err;
      }
      product.stock -= item.quantity;
      await product.save({ session });
      total += item.quantity * item.unitPrice;
    }

    const [order] = await Order.create(
      [
        {
          source,
          status: "pending",
          customer: payload.customer,
          items: payload.items,
          total,
          metadata: payload.metadata || {}
        }
      ],
      { session }
    );

    await session.commitTransaction();
    return order;
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
}

async function listOrders(filter = {}) {
  const query = {};
  if (filter.source) {
    query.source = filter.source;
  }
  return Order.find(query).sort({ createdAt: -1 });
}

async function updateOrderStatus(orderId, status) {
  const updated = await Order.findByIdAndUpdate(orderId, { status }, { new: true });
  if (!updated) {
    const err = new Error("Order not found");
    err.status = 404;
    throw err;
  }
  return updated;
}

module.exports = {
  createOrder,
  listOrders,
  updateOrderStatus
};
