const express = require("express");
const router = express.Router();

const {
  createAttendance,
  getAllAttendance,
  getAttendanceById,
  updateAttendance,
  deleteAttendance,
} = require("../controllers/attendanceController");

// CREATE Attendance
router.post("/", createAttendance);

// READ All Attendance
router.get("/", getAllAttendance);

// READ One Attendance Record
router.get("/:id", getAttendanceById);

// UPDATE Attendance
router.put("/:id", updateAttendance);

// DELETE Attendance
router.delete("/:id", deleteAttendance);

module.exports = router;