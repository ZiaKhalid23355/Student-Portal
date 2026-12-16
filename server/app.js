// The Express app itself: middleware and routes, but no app.listen().
// - Locally, server.js imports this app and starts it on a port.
// - On Vercel, api/index.js imports it and runs it as a serverless function.
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const studentRoutes = require("./routes/studentRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Make sure MongoDB is connected before any API route runs.
// connectDB() reuses one connection, so this is cheap after the first request.
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database Connection Failed");
    console.error(error);
    res.status(503).json({
      message: "Database is unavailable. Please try again shortly.",
    });
  }
});

// Student Routes
app.use("/api/students", studentRoutes);
app.use("/api/attendance", attendanceRoutes);
// Mount user routes at /api/users to follow REST conventions
app.use("/api/users", userRoutes);

// Routes
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.get("/api/test", (req, res) => {
  res.json({
    message: "Hello from backend",
  });
});

// Unknown API routes return JSON instead of an HTML error page
app.use("/api", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Last-resort error handler, so unexpected errors still return JSON
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: "Something went wrong on the server." });
});

module.exports = app;
