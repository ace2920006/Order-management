const ORDER_SOURCE = {
  MANUAL: "manual",
  WHATSAPP: "whatsapp",
  EMAIL: "email"
};

const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled"
};

module.exports = {
  ORDER_SOURCE,
  ORDER_STATUS
};
