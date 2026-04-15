const express = require("express");
const controller = require("../controllers/orderController");

const router = express.Router();

router.post("/order", controller.createOrder);
router.get("/orders", controller.getOrders);
router.patch("/order/:id", controller.patchOrder);

module.exports = router;
