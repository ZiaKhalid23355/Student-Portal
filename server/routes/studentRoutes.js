const express = require("express");
const router = express.Router();
const authMiddleware =
  require("../middleware/authMiddleware");

const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// CREATE Student
router.post("/", createStudent);

// READ All Students
router.get("/", authMiddleware, getAllStudents);

// READ One Student
router.get("/:id", authMiddleware, getStudentById);

// UPDATE Student
router.put("/:id", authMiddleware, updateStudent);

// DELETE Student
router.delete("/:id", authMiddleware, deleteStudent);

module.exports = router;