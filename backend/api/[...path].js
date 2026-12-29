const app = require("../src/app");
const connectDB = require("../src/config/db");

let connectionPromise;

module.exports = async function handler(req, res) {
  if (!connectionPromise) {
    connectionPromise = connectDB().catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }

  await connectionPromise;
  return app(req, res);
};