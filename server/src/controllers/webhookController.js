const crypto = require("crypto");
const orderService = require("../services/orderService");
const parserService = require("../services/orderParserService");
const aiService = require("../services/aiService");
const { ORDER_SOURCE } = require("@shuubh/shared");
const { ok } = require("../utils/http");

const processedKeys = new Set();

function ensureIdempotent(key) {
  if (processedKeys.has(key)) {
    const err = new Error("Duplicate webhook event");
    err.status = 409;
    throw err;
  }
  processedKeys.add(key);
}

function verifySignature(raw, signature, secret) {
  if (!signature || !secret) return true;
  const digest = crypto.createHmac("sha256", secret).update(raw).digest("hex");
  return digest === signature;
}

async function whatsappWebhook(req, res) {
  const text = req.body.message || "";
  const payload = await parserService.parseWhatsappMessage(text);
  const order = await orderService.createOrder(payload, ORDER_SOURCE.WHATSAPP);
  const reply = aiService.autoReply({
    customerName: payload.customer.name,
    intent: "order_confirmed",
    status: order.status
  });

  res.status(201).json(ok({ order, reply }, "WhatsApp order processed"));
}

async function emailWebhook(req, res) {
  const signature = req.headers["x-shuubh-signature"];
  const raw = JSON.stringify(req.body);
  const secret = process.env.EMAIL_WEBHOOK_SECRET;
  if (!verifySignature(raw, signature, secret)) {
    return res.status(401).json({ success: false, message: "Invalid signature" });
  }

  const key = req.headers["x-idempotency-key"] || `email-${Date.now()}`;
  ensureIdempotent(key);

  const payload = await parserService.parseEmailOrder(req.body);
  const order = await orderService.createOrder(payload, ORDER_SOURCE.EMAIL);
  return res.status(201).json(ok({ order }, "Email order processed"));
}

module.exports = {
  whatsappWebhook,
  emailWebhook
};
