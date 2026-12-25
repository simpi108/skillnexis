
const express = require("express");
const router = express.Router();

const {
    getCart,
    addToCart,
    removeFromCart
} = require("../controllers/cartController");

const { protect } = require("../middleware/authMiddleware");

// Get user's cart
router.get("/", protect, getCart);

// Add product to cart
router.post("/add", protect, addToCart);

// Remove product from cart
router.delete("/remove/:productId", protect, removeFromCart);

module.exports = router;
