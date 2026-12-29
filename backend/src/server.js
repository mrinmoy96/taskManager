require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 8082;

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Task Manager API listening on port ${PORT}`));
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
