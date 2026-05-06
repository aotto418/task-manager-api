const express = require("express");
const { registerUser, loginUser, getUserProfile, updateUserProfile } = require("../controller/authController");
const { protect } = require("../middlewares/authMiddleware");
const router = express.Router();

//AuthRoutes
router.post("/register", registerUser); // Register a new user
router.post("/login", loginUser); // Login User
router.get("/profile", protect, getUserProfile); // Get user profile (protected route)
router.put("/profile", protect, updateUserProfile); // Update user profile (protected route)

module.exports = router;