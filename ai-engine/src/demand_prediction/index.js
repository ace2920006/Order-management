function demandPrediction(input) {
  return input.map((item) => ({
    sku: item.sku,
    projectedOrdersNextWeek: Math.max(4, Math.floor(item.stock * 0.5))
  }));
}

module.exports = demandPrediction;
