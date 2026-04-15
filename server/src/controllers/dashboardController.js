const dashboardService = require("../services/dashboardService");
const { ok } = require("../utils/http");

async function getDashboardMetrics(req, res) {
  const metrics = await dashboardService.getDashboardMetrics();
  res.json(ok(metrics));
}

module.exports = { getDashboardMetrics };
