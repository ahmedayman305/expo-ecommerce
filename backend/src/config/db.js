import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(ENV.DB_URL, {
      dbName: "ecommerce_db",
    });
    console.log(`✅ Connected to monogoDB : ${conn.connection.host}`);
  } catch (error) {
    console.error("💥 monogoDB connection error");
    process.exit(1); // exit code 1 fail - exit code 0 success
  }
};
