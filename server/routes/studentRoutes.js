const express = require("express");
const router = express.Router();
const authMiddleware =
  require("../middleware/authMiddleware");
const authorizeRoles =
  require("../middleware/roleMiddleware");

const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// Every student route needs a logged-in faculty member.
router.use(authMiddleware, authorizeRoles("faculty"));

// CREATE Student
router.post("/", createStudent);

// READ All Students
router.get("/", getAllStudents);

// READ One Student
router.get("/:id", getStudentById);

// UPDATE Student
router.put("/:id", updateStudent);

// DELETE Student
router.delete("/:id", deleteStudent);

module.exports = router;
