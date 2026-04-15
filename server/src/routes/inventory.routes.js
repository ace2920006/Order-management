const express = require("express");
const controller = require("../controllers/inventoryController");

const router = express.Router();

router.get("/", controller.getInventory);
router.post("/", controller.createInventoryItem);
router.patch("/:id", controller.patchInventoryStock);

module.exports = router;
