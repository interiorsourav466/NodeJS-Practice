import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from 'url';

// 1. Setup __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 2. Point directly to the root .env (Adjust path if needed)
dotenv.config({ path: path.join(__dirname, '../.env') });

import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";

// 3. Import routes AFTER dotenv.config()
import authRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
import packageRoute from "./routes/package.route.js";
import ratingRoute from "./routes/rating.route.js";
import bookingRoute from "./routes/booking.route.js";

const app = express();

// 4. Use a different port if 8000 is stuck
const PORT = process.env.PORT || 8005; 

// Database Connection Check
if (!process.env.MONGO_URL) {
  console.error("❌ ERROR: MONGO_URL not found. Check your .env file location.");
}

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err.message));

app.use(cors({ origin: process.env.SERVER_URL || "*" }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
app.use("/api/package", packageRoute);
app.use("/api/rating", ratingRoute);
app.use("/api/booking", bookingRoute);

if (process.env.NODE_ENV_CUSTOM === "production") {
  app.use(express.static(path.join(__dirname, "../../client/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../../client/dist/index.html"));
  });
} else {
  app.get("/", (req, res) => res.send("Welcome to travel and tourism app"));
}

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});