require("dotenv").config();
const app = require("./app");
const { connectDB } = require("./config/db");

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  await connectDB(process.env.MONGODB_URI || "mongodb://localhost:27017/shuubh");
  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Startup failed:", err.message);
  process.exit(1);
});
