const express = require("express");
const router = express.Router();
const authMiddleware =
  require("../middleware/authMiddleware");
const authorizeRoles =
  require("../middleware/roleMiddleware");

const {
  loginUser,
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// Public routes
// LOGIN User
router.post("/login", loginUser);

// CREATE User (Register) - always creates a student account
router.post("/", createUser);

// Faculty-only routes for managing accounts
// READ All Users
router.get("/", authMiddleware, authorizeRoles("faculty"), getAllUsers);

// READ One User
router.get("/:id", authMiddleware, authorizeRoles("faculty"), getUserById);

// UPDATE User
router.put("/:id", authMiddleware, authorizeRoles("faculty"), updateUser);

// DELETE User
router.delete("/:id", authMiddleware, authorizeRoles("faculty"), deleteUser);

module.exports = router;
