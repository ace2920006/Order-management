const mongoose = require("mongoose");
const { ORDER_SOURCE, ORDER_STATUS } = require("@shuubh/shared");

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, required: true },
    sku: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    source: {
      type: String,
      enum: Object.values(ORDER_SOURCE),
      default: ORDER_SOURCE.MANUAL
    },
    status: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      default: ORDER_STATUS.PENDING
    },
    customer: {
      name: { type: String, required: true },
      phone: { type: String },
      email: { type: String }
    },
    items: { type: [orderItemSchema], required: true },
    total: { type: Number, required: true, min: 0 },
    metadata: { type: Object, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
