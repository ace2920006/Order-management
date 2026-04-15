function recommendation(items) {
  return items.map((item) => ({
    sku: item.sku,
    vendor: item.supplier || "Preferred Vendor"
  }));
}

module.exports = recommendation;
