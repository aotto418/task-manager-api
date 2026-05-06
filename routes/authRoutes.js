const express = require("express");
const { registerUser, loginUser, getUserProfile, updateUserProfile } = require("../controller/authController");
const { protect } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");
const router = express.Router();

//AuthRoutes
router.post("/register", registerUser); // Register a new user
router.post("/login", loginUser); // Login User
router.get("/profile", protect, getUserProfile); // Get user profile (protected route)
router.put("/profile", protect, updateUserProfile); // Update user profile (protected route)

router.post("/upload-profile-pics", upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }
    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    res.status(200).json({ imageUrl });
});

module.exports = router;