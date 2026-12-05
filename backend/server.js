require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const todoRoutes = require("./routes/todoRoutes");

const app = express();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI;

// Middleware
app.use(cors()); // allow the frontend (different domain) to call this API
app.use(express.json());

// Health check (useful for AWS)
app.get("/", (req, res) => {
  res.status(200).json({ message: "Todo API is running" });
});

// API routes
app.use("/api/todos", todoRoutes);

// Unknown route
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI. Add it to your .env file or AWS environment variables.");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  });


  app.get("/api/health", (req, res) => {
  const connected = require("mongoose").connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "error",
    database: connected ? "connected" : "disconnected",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});