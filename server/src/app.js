const express = require("express");
const cors = require("cors");

const inventoryRoutes = require("./routes/inventory.routes");
const ordersRoutes = require("./routes/orders.routes");
const authRoutes = require("./routes/auth.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const aiRoutes = require("./routes/ai.routes");
const webhookRoutes = require("./routes/webhook.routes");
const { errorHandler } = require("./middlewares/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ success: true, message: "healthy" }));
app.use("/inventory", inventoryRoutes);
app.use("/", ordersRoutes);
app.use("/", authRoutes);
app.use("/", dashboardRoutes);
app.use("/", aiRoutes);
app.use("/", webhookRoutes);

app.use(errorHandler);

module.exports = app;
