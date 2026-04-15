const Product = require("../models/Product");

async function parseWhatsappMessage(text) {
  const skuMatch = text.match(/sku[:=\s-]*([a-zA-Z0-9_-]+)/i);
  const qtyMatch = text.match(/qty[:=\s-]*(\d+)/i);
  const nameMatch = text.match(/name[:=\s-]*([a-zA-Z ]+)/i);
  const customerMatch = text.match(/customer[:=\s-]*([a-zA-Z ]+)/i);

  if (!skuMatch || !qtyMatch) {
    const err = new Error("Could not parse order. Use format: SKU <code> QTY <number>.");
    err.status = 400;
    throw err;
  }

  const sku = skuMatch[1].trim();
  const quantity = Number(qtyMatch[1]);
  const product = await Product.findOne({ sku });

  if (!product) {
    const err = new Error(`Product with SKU ${sku} not found`);
    err.status = 404;
    throw err;
  }

  return {
    customer: {
      name: (customerMatch && customerMatch[1].trim()) || "WhatsApp Customer",
      phone: "unknown"
    },
    items: [
      {
        productId: product._id,
        name: (nameMatch && nameMatch[1].trim()) || product.name,
        sku: product.sku,
        quantity,
        unitPrice: product.price
      }
    ]
  };
}

async function parseEmailOrder(payload) {
  const items = payload.items || [];
  if (!Array.isArray(items) || !items.length) {
    const err = new Error("Email payload missing items");
    err.status = 400;
    throw err;
  }
  return {
    customer: {
      name: payload.customerName || "Email Customer",
      email: payload.customerEmail || ""
    },
    items
  };
}

module.exports = {
  parseWhatsappMessage,
  parseEmailOrder
};
