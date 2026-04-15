const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data.data;
}

export const api = {
  getInventory: () => request("/inventory"),
  createProduct: (payload) => request("/inventory", { method: "POST", body: JSON.stringify(payload) }),
  updateStock: (id, stock) => request(`/inventory/${id}`, { method: "PATCH", body: JSON.stringify({ stock }) }),
  getOrders: () => request("/orders"),
  createOrder: (payload) => request("/order", { method: "POST", body: JSON.stringify(payload) }),
  getDashboardMetrics: () => request("/dashboard-metrics"),
  autoReply: (payload) => request("/auto-reply", { method: "POST", body: JSON.stringify(payload) }),
  processWhatsappOrder: (message) => request("/webhook/whatsapp", { method: "POST", body: JSON.stringify({ message }) })
};
