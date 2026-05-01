/**
 * Server Entry Point – Express.js backend for portfolio contact form.
 * Handles CORS, JSON parsing, and mounts the /api/contact route.
 */

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const contactRouter = require("./routes/contact");

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------

// Enable CORS – allow requests from Vercel-deployed frontend and localhost dev
app.use(
  cors({
    origin: [
      "http://localhost:5173", // Vite dev server
      "http://localhost:3000",
      process.env.CLIENT_URL || "https://khuzaima-portfolio.vercel.app",
    ],
    methods: ["GET", "POST"],
  })
);

// Parse incoming JSON bodies
app.use(express.json());

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

// Health-check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Portfolio server is running 🚀" });
});

// Contact form route → POST /api/contact
app.use("/api/contact", contactRouter);

// 404 fallback for unmatched routes
app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// ---------------------------------------------------------------------------
// Start Server
// ---------------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

// Export for Vercel serverless handler
module.exports = app;
