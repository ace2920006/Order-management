const express = require("express");
const controller = require("../controllers/webhookController");

const router = express.Router();
router.post("/webhook/whatsapp", controller.whatsappWebhook);
router.post("/webhook/email", controller.emailWebhook);

module.exports = router;
