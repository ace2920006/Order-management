const express = require("express");
const controller = require("../controllers/aiController");

const router = express.Router();
router.post("/predict-demand", controller.predictDemand);
router.post("/auto-reply", controller.autoReply);
router.get("/supplier-suggestions", controller.supplierSuggestions);

module.exports = router;
