// app.js
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/auth_app";

// ---- Middlewares ----
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---- Test Route ----
app.get("/", (req, res) => {
  res.json({ message: "Auth API running 🚀" });
});

// ---- DB + Server Init ----
async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to connect to MongoDB", err);
    process.exit(1); // stop app if DB fails
  }
}

startServer();
