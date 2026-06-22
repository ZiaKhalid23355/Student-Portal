const express = require("express");
const router = express.Router();

const {
  loginUser,
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// LOGIN User
router.post("/login", loginUser);

// CREATE User
router.post("/", createUser);

// READ All Users
router.get("/", getAllUsers);

// READ One User
router.get("/:id", getUserById);

// UPDATE User
router.put("/:id", updateUser);

// DELETE User
router.delete("/:id", deleteUser);

module.exports = router;