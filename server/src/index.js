import dotenv from "dotenv";
dotenv.config();

import { createApp } from "./app.js";
import { connectDB } from "./config/db.js";

const app = createApp();
const PORT = process.env.PORT || 8000;

async function main() {
  await connectDB();
  app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
}

main().catch((err) => {
  console.error("🔥 Failed to start:", err);
  process.exit(1);
});
