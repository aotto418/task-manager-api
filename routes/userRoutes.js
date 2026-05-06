const express = require('express');
const { getUsers, getUserById, deleteUser } = require("../controller/userController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

const router = express.Router();

// User Management Routes
router.get("/", protect, adminOnly, getUsers); // Get all users (admin only)
router.get("/:id", protect, adminOnly, getUserById); // Get user by ID (admin only)
router.delete("/:id", protect, adminOnly, deleteUser); // Delete user (admin only)

module.exports = router;