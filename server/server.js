const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");



const studentRoutes = require("./routes/studentRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const userRoutes = require("./routes/userRoutes");




dotenv.config();

connectDB();

const app = express();




// Middleware
app.use(cors());
app.use(express.json());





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

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});