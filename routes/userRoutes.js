const express = require("express");
const router = express.Router();
const {
  register,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  login,
} = require("../controller/authController");
const { jwtAuthMiddleware } = require("../middleware/authMiddleware");

router.post("/signup", register);
router.post("/login", login);

// GET all users
router.get("/",jwtAuthMiddleware, getUsers);
// GET single user by ID
router.get("/:id",jwtAuthMiddleware, getUserById);
// UPDATE user
router.put("/:id",jwtAuthMiddleware, updateUser);
// DELETE user
router.delete("/:id",jwtAuthMiddleware, deleteUser);
//login route

module.exports = router;
