const express = require("express");
const { getDashboardMetrics } = require("../controllers/dashboardController");

const router = express.Router();
router.get("/dashboard-metrics", getDashboardMetrics);

module.exports = router;
