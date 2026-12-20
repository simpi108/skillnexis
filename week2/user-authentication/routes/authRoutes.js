
const express = require("express");
const router = express.Router();

const { registerUser, loginUser } =
    require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
console.log("registerUser:", typeof registerUser);
console.log("loginUser:", typeof loginUser);
console.log("protect:", typeof protect);

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Protected Profile
router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        message: "Profile accessed successfully",
        user: req.user
    });
});

module.exports = router;



