import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import app from "./app.js";

const port = process.env.PORT || 5000;
const DATABASE_URL = process.env.DATABASE_URL;

const startServer = async () => {
  try {
    await mongoose.connect(DATABASE_URL);

    app.listen(port, () => {
      console.log(`🚀 Server running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

startServer();
