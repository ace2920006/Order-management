function predictDemand(items) {
  return (items || []).map((item) => ({
    sku: item.sku,
    predictedDemand: Math.max(5, Math.floor((item.stock || 0) * 0.6 + 8)),
    confidence: 0.72
  }));
}

function autoReply(context) {
  const customerName = context.customerName || "Customer";
  if (context.intent === "track_order") {
    return `Hi ${customerName}, your order is in ${context.status || "processing"} stage.`;
  }
  if (context.intent === "stock_check") {
    return `Hi ${customerName}, ${context.product || "the product"} is currently ${context.available ? "available" : "out of stock"}.`;
  }
  return `Hi ${customerName}, we have received your message and our team is on it.`;
}

function supplierSuggestions(products) {
  return (products || []).slice(0, 5).map((product) => ({
    sku: product.sku,
    supplier: product.supplier || "Default Supplier",
    reason: product.stock <= product.lowStockThreshold ? "Low stock risk" : "Stable supply option"
  }));
}

module.exports = {
  predictDemand,
  autoReply,
  supplierSuggestions
};
