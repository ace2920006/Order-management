function autoReply(ctx) {
  return `Hi ${ctx.customerName || "there"}, your request is being handled.`;
}

module.exports = autoReply;
