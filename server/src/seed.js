require("dotenv").config();
const bcrypt = require("bcryptjs");
const { connectDB } = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");

async function seed() {
  await connectDB(process.env.MONGODB_URI || "mongodb://localhost:27017/shuubh");

  await User.deleteMany({});
  await Product.deleteMany({});

  const passwordHash = await bcrypt.hash("admin123", 10);
  await User.create({
    email: "admin@shuubh.com",
    passwordHash,
    role: "admin"
  });

  await Product.insertMany([
    { name: "Rice 25kg", sku: "RICE25", stock: 40, lowStockThreshold: 10, supplier: "FreshFarm", price: 1200 },
    { name: "Sugar 5kg", sku: "SUGAR5", stock: 8, lowStockThreshold: 12, supplier: "SweetSource", price: 300 },
    { name: "Cooking Oil 1L", sku: "OIL1L", stock: 25, lowStockThreshold: 8, supplier: "PureDrop", price: 160 }
  ]);

  console.log("Seed complete");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
